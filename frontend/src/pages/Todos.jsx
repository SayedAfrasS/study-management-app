import { useState, useEffect } from 'react';
import { getTodos, createTodo, updateTodo, deleteTodo, reorderTodos } from '../services/todoService';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';

const SortableTodo = ({ todo, onToggle, onDelete }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-lg mb-2 ${
        todo.completed ? 'opacity-60' : ''
      }`}
    >
      <button
        {...attributes}
        {...listeners}
        className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-black"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
        </svg>
      </button>

      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo._id, !todo.completed)}
        className="w-5 h-5 rounded border-gray-300 text-black focus:ring-black cursor-pointer"
      />

      <span className={`flex-1 ${todo.completed ? 'line-through text-gray-500' : 'text-black'}`}>
        {todo.title}
      </span>

      <button
        onClick={() => onDelete(todo._id)}
        className="text-gray-400 hover:text-black transition-colors"
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

const Todos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTodo, setNewTodo] = useState('');

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (error) {
      console.error('Error fetching todos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;

    try {
      await createTodo(newTodo);
      setNewTodo('');
      fetchTodos();
    } catch (error) {
      console.error('Error creating todo:', error);
    }
  };

  const handleToggle = async (id, completed) => {
    try {
      await updateTodo(id, { completed });
      fetchTodos();
    } catch (error) {
      console.error('Error updating todo:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id);
      fetchTodos();
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = todos.findIndex(t => t._id === active.id);
      const newIndex = todos.findIndex(t => t._id === over.id);
      
      const newTodos = arrayMove(todos, oldIndex, newIndex);
      setTodos(newTodos);

      // Update order on server
      const updates = newTodos.map((todo, index) => ({
        id: todo._id,
        order: index
      }));

      try {
        await reorderTodos(updates);
      } catch (error) {
        console.error('Error reordering todos:', error);
        fetchTodos(); // Revert on error
      }
    }
  };

  const pendingTodos = todos.filter(t => !t.completed);
  const completedTodos = todos.filter(t => t.completed);

  if (loading) {
    return (
      <div className="page-container">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1 className="page-title">Todo List</h1>

      <div className="max-w-2xl mx-auto">
        {/* Add Todo Form */}
        <Card className="mb-6">
          <form onSubmit={handleAdd} className="flex gap-2">
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              placeholder="What needs to be done?"
              className="input flex-1"
            />
            <Button type="submit">Add</Button>
          </form>
        </Card>

        {/* Pending Todos */}
        {pendingTodos.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-black mb-3">
              Pending ({pendingTodos.length})
            </h2>
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={pendingTodos.map(t => t._id)}
                strategy={verticalListSortingStrategy}
              >
                {pendingTodos.map((todo) => (
                  <SortableTodo
                    key={todo._id}
                    todo={todo}
                    onToggle={handleToggle}
                    onDelete={handleDelete}
                  />
                ))}
              </SortableContext>
            </DndContext>
          </div>
        )}

        {/* Completed Todos */}
        {completedTodos.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-gray-600 mb-3">
              Completed ({completedTodos.length})
            </h2>
            {completedTodos.map((todo) => (
              <div
                key={todo._id}
                className="flex items-center gap-3 p-3 bg-gray-50 border border-gray-200 rounded-lg mb-2"
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => handleToggle(todo._id, false)}
                  className="w-5 h-5 rounded border-gray-300 text-black focus:ring-black cursor-pointer"
                />
                <span className="flex-1 line-through text-gray-500">{todo.title}</span>
                <button
                  onClick={() => handleDelete(todo._id)}
                  className="text-gray-400 hover:text-black transition-colors"
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        )}

        {todos.length === 0 && (
          <Card>
            <p className="text-center text-gray-600">No todos yet. Add your first task above!</p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Todos;
