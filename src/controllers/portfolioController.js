import Portfolio from '../models/Portfolio.js';

export const addPortfolioItem = async (req, res) => {
  try {
    const item = new Portfolio({
      ...req.body,
      freelancer: req.user.id
    });
    await item.save();
    res.status(201).json(item);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getPortfolioItems = async (req, res) => {
  try {
    const { freelancerId } = req.params;
    const items = await Portfolio.find({ freelancer: freelancerId });
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const deletePortfolioItem = async (req, res) => {
  try {
    const item = await Portfolio.findOneAndDelete({ _id: req.params.id, freelancer: req.user.id });
    if (!item) return res.status(404).json({ message: 'Item not found or unauthorized' });
    res.json({ message: 'Item deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
