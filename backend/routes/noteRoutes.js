import express from 'express';
import {
  getNotes,
  getNote,
  createNote,
  deleteNote,
  downloadNote,
  previewNote
} from '../controllers/noteController.js';
import { protect } from '../middleware/auth.js';
import upload from '../utils/fileUpload.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getNotes)
  .post(upload.single('file'), createNote);

router.route('/:id')
  .get(getNote)
  .delete(deleteNote);

router.get('/:id/download', downloadNote);
router.get('/:id/preview', previewNote);

export default router;
