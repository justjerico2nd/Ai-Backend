import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' }, // Can be null if pre-contract? Maybe proposal?
  proposal: { type: mongoose.Schema.Types.ObjectId, ref: 'Proposal' }, // Allow discussion on proposal
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  recipient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  content: String,
  attachments: [{
    url: String,
    filename: String,
    type: String
  }],

  read: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

const Message = mongoose.model('Message', messageSchema);
export default Message;
