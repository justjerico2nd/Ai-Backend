import TimeTracking from '../models/TimeTracking.js';
import Project from '../models/Project.js';

export const logTime = async (req, res) => {
  try {
    const { projectId, description, startTime, endTime } = req.body;

    const project = await Project.findById(projectId);
    if (!project) return res.status(404).json({ message: 'Project not found' });

    if (project.freelancer.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
    }

    const start = new Date(startTime);
    const end = endTime ? new Date(endTime) : null;
    let duration = 0;
    if (end) {
        duration = (end - start) / (1000 * 60); // minutes
    }

    const timeLog = new TimeTracking({
        project: projectId,
        freelancer: req.user.id,
        description,
        startTime: start,
        endTime: end,
        duration,
        status: 'pending'
    });

    await timeLog.save();
    res.status(201).json(timeLog);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getTimeLogs = async (req, res) => {
  try {
    const { projectId } = req.params;
    const project = await Project.findById(projectId);

    if (!project) return res.status(404).json({ message: 'Project not found' });

    if (project.client.toString() !== req.user.id && project.freelancer.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
    }

    const logs = await TimeTracking.find({ project: projectId }).sort({ startTime: -1 });
    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const approveTimeLog = async (req, res) => {
  try {
    const { id } = req.params;
    const log = await TimeTracking.findById(id).populate('project');

    if (!log) return res.status(404).json({ message: 'Time log not found' });

    if (log.project.client.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Only client can approve time' });
    }

    log.status = req.body.status; // approved or rejected
    await log.save();

    res.json(log);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
