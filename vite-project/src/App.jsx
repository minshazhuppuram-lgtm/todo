import React, { useState } from 'react';
import './App.css';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  // Add a new todo
  const addTodo = () => {
    const trimmed = newTodo.trim();
    if (trimmed === '') return;

    const todo = {
      id: Date.now(),
      text: trimmed,
      completed: false,
    };

    setTodos([...todos, todo]);
    setNewTodo('');
  };

  // Toggle complete
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete a todo
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Clear completed todos
  const clearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  // Count active todos
  const activeCount = todos.filter((todo) => !todo.completed).length;

  return (
    <div className="todo-container">
      <h1>Todo List</h1>

      <div className="input-section">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          placeholder="Add a new task"
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleComplete(todo.id)}
            />
            <span className={todo.completed ? 'completed' : ''}>{todo.text}</span>
            <button className="delete-button" onClick={() => deleteTodo(todo.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <div className="footer">
        <span>{activeCount} task{activeCount !== 1 && 's'} left</span>
        <button className="clear-button" onClick={clearCompleted}>
          Clear Completed
        </button>
      </div>
    </div>
  );
}

export default TodoList;
