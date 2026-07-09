const express = require('express');
const mongoose = require('mongoose');
const { protect } = require('../middleware/auth');
const router = express.Router();

const historySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  video: { type: mongoose.Schema.Types.ObjectId, ref: 'Video', required: true },
  watchedAt: { type: Date, default: Date.now },
  progress: { type: Number, default: 0 }
});

historySchema.index({ user: 1, watchedAt: -1 });

const History = mongoose.models.History || mongoose.model('History', historySchema);

// Get user's watch history
router.get('/', protect, async (req, res) => {
  const history = await History.find({ user: req.user._id }).populate('video').sort({ watchedAt: -1 }).limit(50);
  res.json({ history });
});

// Add to history
router.post('/', protect, async (req, res) => {
  const entry = await History.findOneAndUpdate(
    { user: req.user._id, video: req.body.videoId },
    { watchedAt: new Date(), progress: req.body.progress || 0 },
    { upsert: true, new: true }
  );
  res.json({ entry });
});

// Clear history
router.delete('/', protect, async (req, res) => {
  await History.deleteMany({ user: req.user._id });
  res.json({ message: 'History cleared' });
});

// Remove single entry
router.delete('/:id', protect, async (req, res) => {
  await History.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  res.json({ message: 'Removed' });
});

module.exports = router;
