import mongoose from 'mongoose';

const syncSchema = new mongoose.Schema({
  jay: {
    mood: String,
    intensity: Number,
    note: String,
    timestamp: Date
  },
  reema: {
    mood: String,
    intensity: Number,
    note: String,
    timestamp: Date
  },
  comment: {
    type: String,
    required: true
  },
  syncedAt: {
    type: Date,
    default: Date.now
  }
});

// Add index for faster queries on sync history
syncSchema.index({ syncedAt: -1 });

const Sync = mongoose.model('Sync', syncSchema);

export default Sync;