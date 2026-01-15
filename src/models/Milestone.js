import mongoose from 'mongoose';

const milestoneSchema = new mongoose.Schema({
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  title: String,
  details: String,
  amount: Number,
  dueDate: Date,

  deliverables: [{
    url: String,
    filename: String,
    uploadedAt: { type: Date, default: Date.now },
    version: { type: Number, default: 1 }
  }],

  status: {
    type: String,
    enum: ['pending', 'delivered', 'review', 'rejected', 'approved', 'paid'],
    default: 'pending',
  },

  updatedAt: { type: Date, default: Date.now },
});

const Milestone = mongoose.model('Milestone', milestoneSchema);
export default Milestone;
