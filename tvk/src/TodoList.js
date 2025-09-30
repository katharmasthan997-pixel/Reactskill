import { useState } from "react";
import "./TodoList.css";

export default function TodoList() {
  // Start with 3 default tasks
  const [tasks, setTasks] = useState([
    "Buy milk",
    "Study React",
    "Exercise",
  ]);

  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, newTask]);
    setNewTask("");
  };

  const deleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div className="todo-container">
      <h2>My Tasks</h2>

      {/* Input & button */}
      <div className="input-area">
        <input
          type="text"
          placeholder="Enter a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      {/* Task list */}
      {tasks.length === 0 ? (
        <p>No tasks for today 😊</p>
      ) : (
        <ul>
          {tasks.map((task, index) => (
            <li key={index}>
              <span>{task}</span>
              <button className="delete-btn" onClick={() => deleteTask(index)}>
                ❌
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
