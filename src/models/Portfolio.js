import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema({
  freelancer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: String,
  description: String,
  category: String,
  files: [{
    url: String,
    type: String, // image, video, document, zip
    filename: String,
  }],
  metadata: Object, // Extra metadata
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Portfolio = mongoose.model('Portfolio', portfolioSchema);
export default Portfolio;
