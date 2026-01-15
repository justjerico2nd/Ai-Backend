import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  proposalId: { type: mongoose.Schema.Types.ObjectId, ref: 'Proposal' },
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  freelancer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  category: String,
  scope: String,
  techStack: [String],

  pricingModel: String,
  totalBudget: Number,
  paidAmount: { type: Number, default: 0 },

  startDate: { type: Date, default: Date.now },
  endDate: Date,

  status: {
    type: String,
    enum: ['in-progress', 'awaiting-review', 'revisions', 'completed', 'cancelled', 'paused'],
    default: 'in-progress',
  },

  createdAt: { type: Date, default: Date.now },
});

const Project = mongoose.model('Project', projectSchema);
export default Project;
