const mongoose = require('mongoose');
const videoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  url: { type: String, required: true },
  thumbnail: String,
  channel: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  category: { type: String, enum: ['education', 'entertainment', 'gaming', 'music', 'tech', 'other'], default: 'other' },
  tags: [String],
  views: { type: Number, default: 0 },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  dislikes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  duration: Number,
  status: { type: String, enum: ['processing', 'published', 'private'], default: 'published' }
}, { timestamps: true });
videoSchema.index({ title: 'text', description: 'text' });
module.exports = mongoose.model('Video', videoSchema);
