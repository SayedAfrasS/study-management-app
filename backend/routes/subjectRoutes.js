import express from 'express';
import {
  getSubjects,
  getSubject,
  createSubject,
  updateSubject,
  deleteSubject,
  updateAttendance,
  markAttendance,
  calculateGPA
} from '../controllers/subjectController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getSubjects)
  .post(createSubject);

router.get('/gpa/calculate', calculateGPA);

router.route('/:id')
  .get(getSubject)
  .put(updateSubject)
  .delete(deleteSubject);

router.put('/:id/attendance', updateAttendance);
router.post('/:id/mark-attendance', markAttendance);

export default router;
