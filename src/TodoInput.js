import React, { useState } from "react";

function TodoInput({ onAdd }) {
  const [task, setTask] = useState("");

  const handleAdd = () => {
    onAdd(task);
    setTask("");
  };

  return (
    <div className="todo-input">
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task"
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default TodoInput;
