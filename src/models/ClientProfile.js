import mongoose from 'mongoose';

const clientProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  companyName: String,
  brand: String,
  projectPreferences: [String],
  paymentMethod: { // Stub for now
    type: Object,
    default: {}
  },
  notes: String,
  spend: {
    type: Number,
    default: 0,
  },
});

const ClientProfile = mongoose.model('ClientProfile', clientProfileSchema);
export default ClientProfile;
