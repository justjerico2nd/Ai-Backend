import Review from '../models/Review.js';
import Project from '../models/Project.js';
import FreelancerProfile from '../models/FreelancerProfile.js';

export const createReview = async (req, res) => {
  try {
    const { projectId, rating, feedback } = req.body;
    const project = await Project.findById(projectId);

    if (!project) return res.status(404).json({ message: 'Project not found' });
    if (project.status !== 'completed') return res.status(400).json({ message: 'Project must be completed to review' });

    // Only client can review freelancer (implied by requirements: "displayed on freelancer profile")
    // Requirements say "Review + Rating Module ... displayed on freelancer profile"
    // Usually clients review freelancers. Freelancers might review clients too.
    // Let's assume Client -> Freelancer for now as per prompt "Client Profile includes history + reviews" and "Freelancer Profile includes rating".

    if (req.user.role !== 'client' || project.client.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Only client can leave a review' });
    }

    // Check if review already exists
    const existingReview = await Review.findOne({ project: projectId, client: req.user.id });
    if (existingReview) return res.status(400).json({ message: 'Review already exists' });

    const review = new Review({
      project: projectId,
      client: req.user.id,
      freelancer: project.freelancer,
      rating,
      feedback
    });

    await review.save();

    // Update Freelancer Profile Stats
    const freelancerProfile = await FreelancerProfile.findOne({ user: project.freelancer });
    if (freelancerProfile) {
        // Simple average calculation
        const totalRating = (freelancerProfile.rating * freelancerProfile.reviewCount) + rating;
        freelancerProfile.reviewCount += 1;
        freelancerProfile.rating = totalRating / freelancerProfile.reviewCount;
        await freelancerProfile.save();
    }

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getReviews = async (req, res) => {
  try {
    const { userId } = req.params;
    const reviews = await Review.find({ freelancer: userId })
        .populate('client', 'firstName lastName')
        .populate('project', 'title'); // Project might not have title, maybe category/scope

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
