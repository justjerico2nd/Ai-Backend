import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
  freelancer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  category: {
    type: String,
    enum: ['Web Developer', 'Mobile App Developer', 'Graphics Designer', 'Video Editor / Animator', 'Social Media Manager', 'Virtual Assistant'],
    required: true,
  },
  title: { type: String, required: true },
  description: String,
  skills: [String],
  tools: [String],
  pricingModel: {
    type: String,
    enum: ['hourly', 'project-based', 'milestone'],
    required: true,
  },
  minBudget: Number,
  timelineEstimate: String,
  revisionPolicy: String,
  sampleWork: [String], // URLs from Firebase
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Service = mongoose.model('Service', serviceSchema);
export default Service;
