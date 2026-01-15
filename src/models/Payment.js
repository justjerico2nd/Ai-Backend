import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  milestone: { type: mongoose.Schema.Types.ObjectId, ref: 'Milestone' }, // Optional
  payer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  payee: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  amount: Number,
  currency: { type: String, default: 'USD' },

  status: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'refunded', 'escrow'],
    default: 'pending',
  },

  transactionId: String, // from Stripe/PayPal
  method: String,

  createdAt: { type: Date, default: Date.now },
});

const Payment = mongoose.model('Payment', paymentSchema);
export default Payment;
