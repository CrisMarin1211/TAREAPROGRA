import React from "react";
import "./TaskList.css";

function TaskList({ tasks, onDelete }) {
  if (!tasks || tasks.length === 0) {
    return <p className="task-list-empty">No hay tareas</p>;
  }

  return (
    <ul className="task-list" >
      {tasks.map((task) => (
        <li
          key={task.id}
          className={`task-item ${task.priority}`}
        >
          <div>
            <strong>{task.title}</strong>{" "}
            <span style={{opacity: 0.7}}>({task.priority})</span>
          </div>
          <button className="btn-list"   onClick={() => onDelete(task.id)}>Eliminar</button>
        </li>
      ))}
    </ul>
  );
}

export default TaskList;