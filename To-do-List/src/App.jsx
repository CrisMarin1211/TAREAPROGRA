import React, { useState, useEffect } from "react";
import "./App.css";
import TaskForm from "./components/TaskForm/TaskForm.jsx";
import TaskList from "./components/TaskList/TaskList.jsx";
import TaskFilter from "./components/TaskFilter/TaskFilter.jsx";
import "./components/TaskPriority/TaskPriority.jsx";

function App() {
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");

    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (title, priority) => {
    const newTask = {
      id: Date.now(),
      title: title.trim(),
      priority,
    };
    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const filteredTasks =
    filter === "all"
      ? tasks
      : tasks.filter((task) => task.priority === filter);

  return (
    <div className="app">
      <h1>To Do App</h1>
      <TaskForm onAddTask={addTask} />
      <TaskFilter value={filter} onChange={setFilter} />
      <TaskList tasks={filteredTasks} onDelete={deleteTask} />
    </div>
  );
}

export default App;
