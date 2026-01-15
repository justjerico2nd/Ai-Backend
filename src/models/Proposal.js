import mongoose from 'mongoose';

const proposalSchema = new mongoose.Schema({
  client: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  freelancer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  service: { type: mongoose.Schema.Types.ObjectId, ref: 'Service' }, // Optional, if linked to a service

  scope: String,
  deliverables: String,
  timeline: String,
  pricingModel: {
    type: String,
    enum: ['hourly', 'project-based', 'milestone'],
    required: true,
  },
  totalAmount: Number,
  milestones: [{
    title: String,
    details: String,
    amount: Number,
    dueDate: Date,
  }],
  revisionPolicy: String,
  contractTerms: String,

  status: {
    type: String,
    enum: ['draft', 'sent', 'revised', 'accepted', 'rejected', 'expired'],
    default: 'draft',
  },

  history: [{
    status: String,
    timestamp: { type: Date, default: Date.now },
    note: String
  }],

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

const Proposal = mongoose.model('Proposal', proposalSchema);
export default Proposal;
