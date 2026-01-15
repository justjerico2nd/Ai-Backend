import mongoose from 'mongoose';

const timeTrackingSchema = new mongoose.Schema({
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  freelancer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  description: String,
  startTime: { type: Date, required: true },
  endTime: Date,
  duration: Number, // in minutes

  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending',
  },

  createdAt: { type: Date, default: Date.now },
});

const TimeTracking = mongoose.model('TimeTracking', timeTrackingSchema);
export default TimeTracking;
