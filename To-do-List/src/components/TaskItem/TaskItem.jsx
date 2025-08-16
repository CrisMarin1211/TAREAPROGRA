import TaskPriority from "../TaskPriority/TaskPriority";
import "./TaskItem.css";

function TaskItem({ task, onDelete }) {
  return (
    <li className="task-list-item">
      <div className="task-item-left">
        <TaskPriority priority={task.priority} />
        <div className="task-item-texts">
          <span className="task-item-title">{task.title}</span>
          <span className="task-item-date">
            {new Date(task.createdAt).toLocaleString()}
          </span>
        </div>
      </div>
      <button className="task-item-btn" onClick={() => onDelete(task.id)}>
        Eliminar
      </button>
    </li>
  );
}

export default TaskItem;
