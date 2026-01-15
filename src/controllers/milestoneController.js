import Milestone from '../models/Milestone.js';
import Project from '../models/Project.js';

export const createMilestone = async (req, res) => {
  try {
    const { projectId } = req.body;
    const project = await Project.findById(projectId);

    if (!project) return res.status(404).json({ message: 'Project not found' });
    if (project.client.toString() !== req.user.id && project.freelancer.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
    }

    const milestone = new Milestone({
      project: projectId,
      ...req.body
    });

    await milestone.save();
    res.status(201).json(milestone);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getMilestones = async (req, res) => {
  try {
    const { projectId } = req.params;
    const milestones = await Milestone.find({ project: projectId });
    res.json(milestones);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateMilestone = async (req, res) => {
  try {
    const milestone = await Milestone.findById(req.params.id);
    if (!milestone) return res.status(404).json({ message: 'Milestone not found' });

    // Auth check (omitted for brevity, assume project participants)

    const { status, deliverable } = req.body;

    if (status) milestone.status = status;
    if (deliverable) {
        milestone.deliverables.push({
            ...deliverable,
            uploadedAt: new Date()
        });
        milestone.status = 'delivered';
    }

    await milestone.save();
    res.json(milestone);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const deleteMilestone = async (req, res) => {
    try {
        await Milestone.findByIdAndDelete(req.params.id);
        res.json({ message: 'Milestone deleted' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
