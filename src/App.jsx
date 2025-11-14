import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  // Function to add a new task
  const handleAddTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  // Function to delete a task
  const handleDeleteTask = (index) => {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            📝 TodoList App
          </a>
        </div>
      </nav>

      {/* Main Container */}
      <div className="container mt-5">
        <h2 className="text-center mb-4">My Tasks</h2>

        {/* Input and Button */}
        <div className="d-flex justify-content-center mb-4">
          <input
            type="text"
            className="form-control w-50 me-2"
            placeholder="Enter a new task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button className="btn btn-success" onClick={handleAddTask}>
            Add Task
          </button>
        </div>

        {/* Task List */}
        <ul className="list-group w-50 mx-auto">
          {tasks.length > 0 ? (
            tasks.map((item, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                {item}
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDeleteTask(index)}
                >
                  Delete
                </button>
              </li>
            ))
          ) : (
            <p className="text-center mt-3 text-muted">
              No tasks yet. Add one above!
            </p>
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;

