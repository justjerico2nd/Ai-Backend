import mongoose from 'mongoose';

const freelancerProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  specialization: {
    type: String,
    enum: ['Web Developer', 'Mobile App Developer', 'Graphics Designer', 'Video Editor / Animator', 'Social Media Manager', 'Virtual Assistant'],
    required: true,
  },
  skills: [String],
  tools: [String], // Figma, Adobe, etc.
  bio: String,
  hourlyRate: Number,
  location: String,
  timezone: String,
  languages: [String],
  availability: String, // e.g., '20 hrs/week'
  rating: {
    type: Number,
    default: 0,
  },
  reviewCount: {
    type: Number,
    default: 0,
  },
  earnings: {
    type: Number,
    default: 0,
  },
});

const FreelancerProfile = mongoose.model('FreelancerProfile', freelancerProfileSchema);
export default FreelancerProfile;
