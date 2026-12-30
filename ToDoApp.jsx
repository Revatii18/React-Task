import { useState } from "react";
import "./TodoApp.css";

const TodoApp = () => {
  const [tasks, setTasks] = useState([]);
  const [taskName, setTaskName] = useState("");
  const [filter, setFilter] = useState("all");

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const addTask = () => {
    if (taskName.trim() === "") return;
    const newTask = {
      id: Date.now(),
      name: taskName.trim(),
      completed: false,
    };
    setTasks([...tasks, newTask]);
    setTaskName("");
  };

  const toggleTask = (id) => {
    const updated = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updated);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
    if (editId === id) {
      setEditId(null);
      setEditText("");
    }
  };

  const startEdit = (task) => {
    setEditId(task.id);
    setEditText(task.name);
  };

  const saveEdit = (id) => {
    if (editText.trim() === "") return;
    const updated = tasks.map((task) =>
      task.id === id ? { ...task, name: editText.trim() } : task
    );
    setTasks(updated);
    setEditId(null);
    setEditText("");
  };

  const visibleTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.length - completedCount;

  return (
    <div className="todo-container">
      <h1>To-Do List</h1>

      <div className="todo-stats">
        <span>Total: {tasks.length}</span>
        <span>Pending: {pendingCount}</span>
        <span>Completed: {completedCount}</span>
      </div>

      <div className="todo-form">
        <input
          type="text"
          placeholder="Enter a task"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="todo-filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      <div className="todo-list">
        {visibleTasks.map((task) => (
          <div className="todo-item" key={task.id}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />

            {editId === task.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => saveEdit(task.id)}>Save</button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <span className={task.completed ? "done-text" : ""}>
                  {task.name}
                </span>
                <button onClick={() => startEdit(task)}>Edit</button>
              </>
            )}

            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TodoApp;