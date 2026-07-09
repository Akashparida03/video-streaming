const express = require('express');
const mongoose = require('mongoose');
const { protect } = require('../middleware/auth');
const router = express.Router();

const playlistSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  visibility: { type: String, enum: ['private', 'public', 'unlisted'], default: 'private' },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  videos: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Video' }]
}, { timestamps: true });

const Playlist = mongoose.models.Playlist || mongoose.model('Playlist', playlistSchema);

// Get user's playlists
router.get('/', protect, async (req, res) => {
  const playlists = await Playlist.find({ owner: req.user._id }).populate('videos').sort({ createdAt: -1 });
  res.json({ playlists });
});

// Create playlist
router.post('/', protect, async (req, res) => {
  const playlist = await Playlist.create({ ...req.body, owner: req.user._id });
  res.status(201).json({ playlist });
});

// Add video to playlist
router.put('/:id/add', protect, async (req, res) => {
  const playlist = await Playlist.findOne({ _id: req.params.id, owner: req.user._id });
  if (!playlist) return res.status(404).json({ error: 'Not found' });
  playlist.videos.addToSet(req.body.videoId);
  await playlist.save();
  res.json({ playlist });
});

// Remove video from playlist
router.put('/:id/remove', protect, async (req, res) => {
  const playlist = await Playlist.findOne({ _id: req.params.id, owner: req.user._id });
  if (!playlist) return res.status(404).json({ error: 'Not found' });
  playlist.videos.pull(req.body.videoId);
  await playlist.save();
  res.json({ playlist });
});

// Delete playlist
router.delete('/:id', protect, async (req, res) => {
  await Playlist.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
  res.json({ message: 'Deleted' });
});

module.exports = router;
