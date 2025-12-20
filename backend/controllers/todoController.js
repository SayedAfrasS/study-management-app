import Todo from '../models/Todo.js';

// @desc    Get all todos
// @route   GET /api/todos
// @access  Private
export const getTodos = async (req, res) => {
  try {
    const todos = await Todo.find({ user: req.user._id }).sort({ order: 1 });
    res.json(todos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create todo
// @route   POST /api/todos
// @access  Private
export const createTodo = async (req, res) => {
  try {
    const { title } = req.body;

    // Get the highest order number
    const lastTodo = await Todo.findOne({ user: req.user._id }).sort({ order: -1 });
    const order = lastTodo ? lastTodo.order + 1 : 0;

    const todo = await Todo.create({
      user: req.user._id,
      title,
      order
    });

    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update todo
// @route   PUT /api/todos/:id
// @access  Private
export const updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findOne({ _id: req.params.id, user: req.user._id });

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    const { title, completed } = req.body;

    if (title !== undefined) todo.title = title;
    if (completed !== undefined) todo.completed = completed;

    const updatedTodo = await todo.save();
    res.json(updatedTodo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete todo
// @route   DELETE /api/todos/:id
// @access  Private
export const deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findOne({ _id: req.params.id, user: req.user._id });

    if (!todo) {
      return res.status(404).json({ message: 'Todo not found' });
    }

    await todo.deleteOne();
    res.json({ message: 'Todo deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Reorder todos
// @route   PUT /api/todos/reorder
// @access  Private
export const reorderTodos = async (req, res) => {
  try {
    const { todos } = req.body; // Array of { id, order }

    if (!Array.isArray(todos)) {
      return res.status(400).json({ message: 'Invalid data format' });
    }

    // Update all todos in parallel
    const updates = todos.map(({ id, order }) =>
      Todo.updateOne(
        { _id: id, user: req.user._id },
        { order }
      )
    );

    await Promise.all(updates);

    const updatedTodos = await Todo.find({ user: req.user._id }).sort({ order: 1 });
    res.json(updatedTodos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
