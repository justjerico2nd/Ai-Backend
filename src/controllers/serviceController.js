import Service from '../models/Service.js';

export const createService = async (req, res) => {
  try {
    const userId = req.user.id;
    const service = new Service({ ...req.body, freelancer: userId });
    await service.save();
    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getServices = async (req, res) => {
  try {
    const { category, minBudget, pricingModel, skills, tools } = req.query;
    let query = { isActive: true };

    if (category) query.category = category;
    if (minBudget) query.minBudget = { $gte: minBudget };
    if (pricingModel) query.pricingModel = pricingModel;
    if (skills) query.skills = { $in: skills.split(',') };
    if (tools) query.tools = { $in: tools.split(',') };

    const services = await Service.find(query).populate('freelancer', 'firstName lastName email');
    res.json(services);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id).populate('freelancer', '-password');
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json(service);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateService = async (req, res) => {
  try {
    const service = await Service.findOneAndUpdate(
      { _id: req.params.id, freelancer: req.user.id },
      { $set: req.body },
      { new: true }
    );
    if (!service) return res.status(404).json({ message: 'Service not found or unauthorized' });
    res.json(service);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const deleteService = async (req, res) => {
  try {
    const service = await Service.findOneAndDelete({ _id: req.params.id, freelancer: req.user.id });
    if (!service) return res.status(404).json({ message: 'Service not found or unauthorized' });
    res.json({ message: 'Service deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
