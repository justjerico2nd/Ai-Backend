import FreelancerProfile from '../models/FreelancerProfile.js';
import ClientProfile from '../models/ClientProfile.js';
import User from '../models/User.js';

export const createProfile = async (req, res) => {
  try {
    const { role } = req.user;
    const userId = req.user.id;

    // Check if profile already exists
    let profile;
    if (role === 'freelancer') {
      profile = await FreelancerProfile.findOne({ user: userId });
      if (profile) return res.status(400).json({ message: 'Profile already exists' });

      profile = new FreelancerProfile({ ...req.body, user: userId });
    } else if (role === 'client') {
      profile = await ClientProfile.findOne({ user: userId });
      if (profile) return res.status(400).json({ message: 'Profile already exists' });

      profile = new ClientProfile({ ...req.body, user: userId });
    } else {
      return res.status(400).json({ message: 'Invalid role for profile creation' });
    }

    await profile.save();
    res.status(201).json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getMyProfile = async (req, res) => {
  try {
    const { role } = req.user;
    const userId = req.user.id;

    let profile;
    if (role === 'freelancer') {
      profile = await FreelancerProfile.findOne({ user: userId }).populate('user', '-password');
    } else if (role === 'client') {
      profile = await ClientProfile.findOne({ user: userId }).populate('user', '-password');
    }

    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { role } = req.user;
    const userId = req.user.id;

    let profile;
    if (role === 'freelancer') {
      profile = await FreelancerProfile.findOneAndUpdate(
        { user: userId },
        { $set: req.body },
        { new: true }
      );
    } else if (role === 'client') {
      profile = await ClientProfile.findOneAndUpdate(
        { user: userId },
        { $set: req.body },
        { new: true }
      );
    }

    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const getProfileById = async (req, res) => {
  try {
    const { id } = req.params;

    // Try finding freelancer first, then client
    let profile = await FreelancerProfile.findOne({ user: id }).populate('user', '-password');
    if (!profile) {
      profile = await ClientProfile.findOne({ user: id }).populate('user', '-password');
    }

    if (!profile) return res.status(404).json({ message: 'Profile not found' });
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
