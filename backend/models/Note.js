import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  subject: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Subject',
    required: true
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true
  },
  type: {
    type: String,
    enum: ['note', 'question-paper'],
    required: true
  },
  fileType: {
    type: String,
    enum: ['pdf', 'docx'],
    required: true
  },
  fileUrl: {
    type: String,
    required: true
  },
  fileName: {
    type: String,
    required: true
  },
  fileSize: {
    type: Number,
    required: true
  },
  semester: {
    type: Number,
    required: true
  },
  cloudinaryId: {
    type: String // For Cloudinary storage
  }
}, {
  timestamps: true
});

// Index for faster queries
noteSchema.index({ user: 1, subject: 1, type: 1 });

const Note = mongoose.model('Note', noteSchema);

export default Note;
