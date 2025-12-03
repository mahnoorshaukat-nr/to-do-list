import React from "react";

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className="todo-item">
      <span
        onClick={() => onToggle(todo.id)}
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          color: todo.completed ? "gray" : "black",
          cursor: "pointer",
        }}
      >
        {todo.text}
      </span>

      <button
        onClick={() => onDelete(todo.id)}
        className="delete-btn"
      >
        Delete
      </button>
    </div>
  );
}

export default TodoItem;
