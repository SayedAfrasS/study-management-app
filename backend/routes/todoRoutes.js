import express from 'express';
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
  reorderTodos
} from '../controllers/todoController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getTodos)
  .post(createTodo);

router.put('/reorder', reorderTodos);

router.route('/:id')
  .put(updateTodo)
  .delete(deleteTodo);

export default router;
