import React, { useState } from "react";
import TodoInput from "./TodoInput";
import TodoItem from "./TodoItem";
import "./App.css";
import logo from "./logo.svg"; // optional logo image

function App() {
  const [todos, setTodos] = useState([]);

  // Add new task
  const addTodo = (task) => {
    if (task.trim() === "") return;
    const newTodo = {
      id: Date.now(),
      text: task,
      completed: false,
    };
    setTodos([newTodo, ...todos]);
  };

  // Toggle completion
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Delete a task
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="app-container">
      <h1>📝 My To-Do List</h1>
      {/* optional image asset */}
      <img src={logo} alt="logo" className="app-logo" />

      <TodoInput onAdd={addTodo} />

      <div className="todo-list">
        {todos.length > 0 ? (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleComplete}
              onDelete={deleteTodo}
            />
          ))
        ) : (
          <p className="no-task">No tasks yet! Add one above 👆</p>
        )}
      </div>
    </div>
  );
}

export default App;
