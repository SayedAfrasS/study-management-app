import Note from '../models/Note.js';
import Subject from '../models/Subject.js';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// @desc    Get all notes/question papers
// @route   GET /api/notes
// @access  Private
export const getNotes = async (req, res) => {
  try {
    const { type, subject, semester } = req.query;
    const query = { user: req.user._id };

    if (type) query.type = type;
    if (subject) query.subject = subject;
    if (semester) query.semester = parseInt(semester);

    const notes = await Note.find(query)
      .populate('subject', 'name code')
      .sort({ createdAt: -1 });

    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single note
// @route   GET /api/notes/:id
// @access  Private
export const getNote = async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.user._id })
      .populate('subject', 'name code');

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Upload note/question paper
// @route   POST /api/notes
// @access  Private
export const createNote = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'Please upload a file' });
    }

    const { subject, title, type, semester } = req.body;

    // Verify subject belongs to user
    const subjectDoc = await Subject.findOne({ _id: subject, user: req.user._id });
    if (!subjectDoc) {
      // Clean up uploaded file if subject validation fails
      fs.unlinkSync(req.file.path);
      return res.status(404).json({ message: 'Subject not found' });
    }

    const fileType = path.extname(req.file.originalname).toLowerCase().replace('.', '');

    // Store relative path from backend root
    const relativePath = path.relative(
      path.join(__dirname, '..'),
      req.file.path
    ).replace(/\\/g, '/');

    const note = await Note.create({
      user: req.user._id,
      subject,
      title,
      type,
      semester: semester || subjectDoc.semester,
      fileType,
      fileUrl: relativePath, // Relative file path
      fileName: req.file.originalname,
      fileSize: req.file.size
    });

    const populatedNote = await Note.findById(note._id).populate('subject', 'name');
    res.status(201).json(populatedNote);
  } catch (error) {
    // Clean up uploaded file on error
    if (req.file && req.file.path) {
      try {
        fs.unlinkSync(req.file.path);
      } catch (unlinkError) {
        console.error('Error deleting file:', unlinkError);
      }
    }
    console.error('Upload error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete note
// @route   DELETE /api/notes/:id
// @access  Private
export const deleteNote = async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.user._id });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    // Delete physical file from disk
    if (note.fileUrl) {
      const filePath = path.join(
        __dirname,
        '..',
        note.fileUrl
      );
      
      try {
        if (fs.existsSync(filePath)) {
          fs.unlinkSync(filePath);
        }
      } catch (fileError) {
        console.error('Error deleting file from disk:', fileError);
      }
    }

    await note.deleteOne();
    res.json({ message: 'Note deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Download note file
// @route   GET /api/notes/:id/download
// @access  Private
export const downloadNote = async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.user._id });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    // Construct absolute file path
    const filePath = path.join(
      __dirname,
      '..',
      note.fileUrl
    );

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: 'File not found on server' });
    }

    // Set appropriate headers for download
    res.setHeader('Content-Disposition', `attachment; filename="${note.fileName}"`);
    res.setHeader('Content-Type', `application/${note.fileType}`);

    // Stream file to client
    const fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res);
  } catch (error) {
    console.error('Download error:', error);
    res.status(500).json({ message: error.message });
  }
};

// @desc    Preview note file (inline)
// @route   GET /api/notes/:id/preview
// @access  Private
export const previewNote = async (req, res) => {
  try {
    const note = await Note.findOne({ _id: req.params.id, user: req.user._id });

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    // Construct absolute file path
    const filePath = path.join(
      __dirname,
      '..',
      note.fileUrl
    );

    // Check if file exists
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: 'File not found on server' });
    }

    // Set appropriate headers for inline preview
    res.setHeader('Content-Disposition', `inline; filename="${note.fileName}"`);
    res.setHeader('Content-Type', `application/${note.fileType}`);
    res.setHeader('Access-Control-Allow-Origin', process.env.FRONTEND_URL || 'http://localhost:5173');

    // Stream file to client
    const fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res);
  } catch (error) {
    console.error('Preview error:', error);
    res.status(500).json({ message: error.message });
  }
};
