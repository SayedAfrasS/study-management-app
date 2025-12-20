import mongoose from 'mongoose';

const subjectSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Subject name is required'],
    trim: true
  },
  semester: {
    type: Number,
    required: [true, 'Semester is required'],
    min: 1
  },
  credits: {
    type: Number,
    required: [true, 'Credits are required'],
    min: 0
  },
  days: [{
    type: String,
    enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
  }],
  // Attendance tracking
  totalClasses: {
    type: Number,
    default: 0,
    min: 0
  },
  attendedClasses: {
    type: Number,
    default: 0,
    min: 0
  },
  minimumAttendance: {
    type: Number,
    default: 75,
    min: 0,
    max: 100
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Virtual for attendance percentage
subjectSchema.virtual('attendancePercentage').get(function() {
  if (this.totalClasses === 0) return 0;
  return (this.attendedClasses / this.totalClasses) * 100;
});

// Virtual for safe bunk count
subjectSchema.virtual('safeBunkCount').get(function() {
  if (this.totalClasses === 0) return 0;
  const minRequired = (this.minimumAttendance / 100) * this.totalClasses;
  const safeToMiss = this.attendedClasses - minRequired;
  return Math.floor(Math.max(0, safeToMiss));
});

// Virtual for classes needed
subjectSchema.virtual('classesNeeded').get(function() {
  if (this.attendancePercentage >= this.minimumAttendance) return 0;
  const minRequired = this.minimumAttendance / 100;
  const needed = Math.ceil((minRequired * this.totalClasses - this.attendedClasses) / (1 - minRequired));
  return Math.max(0, needed);
});

// Include virtuals in JSON
subjectSchema.set('toJSON', { virtuals: true });
subjectSchema.set('toObject', { virtuals: true });

const Subject = mongoose.model('Subject', subjectSchema);

export default Subject;
