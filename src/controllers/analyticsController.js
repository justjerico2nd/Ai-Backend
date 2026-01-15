import Project from '../models/Project.js';
import FreelancerProfile from '../models/FreelancerProfile.js';

export const getAnalytics = async (req, res) => {
  try {
    const userId = req.user.id;
    const { role } = req.user;

    let stats = {};

    if (role === 'freelancer') {
        const profile = await FreelancerProfile.findOne({ user: userId });
        const projects = await Project.find({ freelancer: userId });

        stats = {
            earnings: profile ? profile.earnings : 0,
            completedProjects: projects.filter(p => p.status === 'completed').length,
            activeProjects: projects.filter(p => p.status === 'in-progress').length,
            rating: profile ? profile.rating : 0
        };
    } else if (role === 'client') {
        const projects = await Project.find({ client: userId });
        const completed = projects.filter(p => p.status === 'completed');

        // Calculate spend
        let totalSpend = 0;
        completed.forEach(p => {
             totalSpend += (p.paidAmount || 0); // Assuming paidAmount exists or sum of milestones
        });

        stats = {
            totalSpend,
            completedProjects: completed.length,
            activeProjects: projects.filter(p => p.status === 'in-progress').length
        };
    }

    res.json(stats);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
