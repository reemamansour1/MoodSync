import mongoose from 'mongoose';

const moodSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    enum: ['jay', 'reema']
  },
  userName: {
    type: String,
    required: true
  },
  mood: {
    type: String,
    required: true
  },
  intensity: {
    type: Number,
    min: 1,
    max: 10,
    default: 5
  },
  note: {
    type: String,
    default: ''
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  synced: {
    type: Boolean,
    default: false
  }
});

// Add index for faster queries
moodSchema.index({ userId: 1, synced: 1, timestamp: -1 });

const Mood = mongoose.model('Mood', moodSchema);

export default Mood;
