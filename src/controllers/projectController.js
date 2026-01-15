import Project from '../models/Project.js';

export const getProjects = async (req, res) => {
  try {
    const userId = req.user.id;
    const { role } = req.user;

    let query = {};
    if (role === 'freelancer') query.freelancer = userId;
    else if (role === 'client') query.client = userId;

    const projects = await Project.find(query)
      .populate('client', 'firstName lastName')
      .populate('freelancer', 'firstName lastName');

    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('client', 'firstName lastName')
      .populate('freelancer', 'firstName lastName')
      .populate('proposalId');

    if (!project) return res.status(404).json({ message: 'Project not found' });

    if (project.client._id.toString() !== req.user.id && project.freelancer._id.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateProjectStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const project = await Project.findById(req.params.id);

    if (!project) return res.status(404).json({ message: 'Project not found' });

    // Only Admin or involved parties can update?
    // Usually Client marks complete, Freelancer requests review.
    // For simplicity, allow both if authorized.
    if (project.client.toString() !== req.user.id && project.freelancer.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
    }

    project.status = status;
    await project.save();

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
