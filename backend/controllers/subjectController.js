import Subject from '../models/Subject.js';
import { calculateRequiredGPA } from '../utils/helpers.js';

// @desc    Get all subjects for current user
// @route   GET /api/subjects
// @access  Private
export const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find({ user: req.user._id }).sort({ semester: -1, createdAt: -1 });
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single subject
// @route   GET /api/subjects/:id
// @access  Private
export const getSubject = async (req, res) => {
  try {
    const subject = await Subject.findOne({ _id: req.params.id, user: req.user._id });

    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    res.json(subject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new subject
// @route   POST /api/subjects
// @access  Private
export const createSubject = async (req, res) => {
  try {
    const subject = await Subject.create({
      ...req.body,
      user: req.user._id
    });

    res.status(201).json(subject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update subject
// @route   PUT /api/subjects/:id
// @access  Private
export const updateSubject = async (req, res) => {
  try {
    const subject = await Subject.findOne({ _id: req.params.id, user: req.user._id });

    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    Object.assign(subject, req.body);
    const updatedSubject = await subject.save();

    res.json(updatedSubject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete subject
// @route   DELETE /api/subjects/:id
// @access  Private
export const deleteSubject = async (req, res) => {
  try {
    const subject = await Subject.findOne({ _id: req.params.id, user: req.user._id });

    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    await subject.deleteOne();
    res.json({ message: 'Subject deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update attendance
// @route   PUT /api/subjects/:id/attendance
// @access  Private
export const updateAttendance = async (req, res) => {
  try {
    const subject = await Subject.findOne({ _id: req.params.id, user: req.user._id });

    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    const { totalClasses, attendedClasses } = req.body;

    if (totalClasses !== undefined) subject.totalClasses = totalClasses;
    if (attendedClasses !== undefined) subject.attendedClasses = attendedClasses;

    const updatedSubject = await subject.save();
    res.json(updatedSubject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Mark attendance (add one class)
// @route   POST /api/subjects/:id/mark-attendance
// @access  Private
export const markAttendance = async (req, res) => {
  try {
    const subject = await Subject.findOne({ _id: req.params.id, user: req.user._id });

    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    const { attended } = req.body; // true or false

    subject.totalClasses += 1;
    if (attended) {
      subject.attendedClasses += 1;
    }

    const updatedSubject = await subject.save();
    res.json(updatedSubject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get GPA calculation
// @route   GET /api/subjects/gpa/calculate
// @access  Private
export const calculateGPA = async (req, res) => {
  try {
    const subjects = await Subject.find({ 
      user: req.user._id, 
      isActive: true,
      semester: req.query.semester || { $exists: true }
    });

    const totalCredits = subjects.reduce((sum, sub) => sum + sub.credits, 0);
    
    const requiredGPA = calculateRequiredGPA(
      req.user.previousCGPA,
      req.user.totalCompletedCredits,
      totalCredits,
      req.user.targetCGPA
    );

    res.json({
      previousCGPA: req.user.previousCGPA,
      completedCredits: req.user.totalCompletedCredits,
      currentCredits: totalCredits,
      targetCGPA: req.user.targetCGPA,
      requiredGPA: Math.round(requiredGPA * 100) / 100,
      subjects: subjects.map(s => ({
        _id: s._id,
        name: s.name,
        credits: s.credits,
        creditPercentage: totalCredits > 0 ? ((s.credits / totalCredits) * 100).toFixed(1) : 0
      }))
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
