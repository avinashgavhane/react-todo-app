import { useState } from 'react';

/**
 * Functional component for adding a new To-Do item.
 * @param {{ onAddTodo: (text: string) => void }} props
 */
export default function TodoForm({ onAddTodo }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    onAddTodo(trimmed);
    setInputValue('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="Add a new task..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        aria-label="New task"
      />
      <button type="submit" className="add-btn">
        Add
      </button>
    </form>
  );
}
