import Proposal from '../models/Proposal.js';
import Project from '../models/Project.js';
import Service from '../models/Service.js';

export const createProposal = async (req, res) => {
  try {
    const { clientId, serviceId, ...data } = req.body;

    // If serviceId is provided, populate some defaults if not present
    let serviceDefaults = {};
    if (serviceId) {
        const service = await Service.findById(serviceId);
        if (service) {
            serviceDefaults = {
                scope: service.description,
                pricingModel: service.pricingModel,
            }
        }
    }

    const proposal = new Proposal({
      ...serviceDefaults,
      ...data,
      client: clientId,
      freelancer: req.user.id,
      service: serviceId,
      status: 'sent', // Initial status
      history: [{ status: 'sent', note: 'Proposal created' }]
    });

    await proposal.save();
    res.status(201).json(proposal);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getProposals = async (req, res) => {
  try {
    const userId = req.user.id;
    const { role } = req.user;

    let query = {};
    if (role === 'freelancer') query.freelancer = userId;
    else if (role === 'client') query.client = userId;

    const proposals = await Proposal.find(query)
      .populate('client', 'firstName lastName')
      .populate('freelancer', 'firstName lastName')
      .populate('service', 'title');

    res.json(proposals);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getProposalById = async (req, res) => {
  try {
    const proposal = await Proposal.findById(req.params.id)
      .populate('client', 'firstName lastName')
      .populate('freelancer', 'firstName lastName');

    if (!proposal) return res.status(404).json({ message: 'Proposal not found' });

    // Check access
    if (proposal.client._id.toString() !== req.user.id && proposal.freelancer._id.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
    }

    res.json(proposal);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateProposal = async (req, res) => {
  try {
    const { status, note, ...updates } = req.body;
    const proposal = await Proposal.findById(req.params.id);

    if (!proposal) return res.status(404).json({ message: 'Proposal not found' });

    // Check access
    if (proposal.client.toString() !== req.user.id && proposal.freelancer.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
    }

    // Only allow updates if not accepted/rejected/expired (unless it's a status change logic)
    if (['accepted', 'rejected', 'expired'].includes(proposal.status)) {
        return res.status(400).json({ message: 'Cannot update finalized proposal' });
    }

    Object.assign(proposal, updates);

    if (status) {
        proposal.status = status;
        proposal.history.push({ status, note, timestamp: new Date() });
    } else {
        proposal.status = 'revised';
        proposal.history.push({ status: 'revised', note: 'Terms updated', timestamp: new Date() });
    }

    await proposal.save();
    res.json(proposal);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const acceptProposal = async (req, res) => {
  try {
    const proposal = await Proposal.findById(req.params.id);
    if (!proposal) return res.status(404).json({ message: 'Proposal not found' });

    if (req.user.role !== 'client' || proposal.client.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Only the client can accept this proposal' });
    }

    proposal.status = 'accepted';
    proposal.history.push({ status: 'accepted', note: 'Client accepted proposal', timestamp: new Date() });
    await proposal.save();

    // Create Project
    const project = new Project({
        proposalId: proposal._id,
        client: proposal.client,
        freelancer: proposal.freelancer,
        category: 'General', // Should come from service or proposal
        scope: proposal.scope,
        pricingModel: proposal.pricingModel,
        totalBudget: proposal.totalAmount,
        status: 'in-progress'
    });

    await project.save();

    res.json({ message: 'Proposal accepted and project started', project });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const rejectProposal = async (req, res) => {
  try {
    const proposal = await Proposal.findById(req.params.id);
    if (!proposal) return res.status(404).json({ message: 'Proposal not found' });

     if (proposal.client.toString() !== req.user.id && proposal.freelancer.toString() !== req.user.id) {
        return res.status(403).json({ message: 'Access denied' });
    }

    proposal.status = 'rejected';
    proposal.history.push({ status: 'rejected', note: req.body.note || 'Proposal rejected', timestamp: new Date() });
    await proposal.save();

    res.json({ message: 'Proposal rejected' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
