import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  role: { type: String, enum: ['client', 'freelancer', 'admin'] },

  metrics: {
    type: Map,
    of: mongoose.Schema.Types.Mixed,
  },

  updatedAt: { type: Date, default: Date.now },
});

const Analytics = mongoose.model('Analytics', analyticsSchema);
export default Analytics;
