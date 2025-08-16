function TaskPriority({ priority }) {
  const label =
    priority === "Alta"
      ? "Alta"
      : priority === "Media"
      ? "Media"
      : priority === "Baja"
      ? "Baja"
      : "";

  return <span className={`task-priority priority-${priority}`}>{label}</span>;
}

export default TaskPriority;
