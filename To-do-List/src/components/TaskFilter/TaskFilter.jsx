import React from "react";
import "./TaskFilter.css";

function TaskFilter({ value, onChange }) {
  return (
    <div className="task-filter" >
      <label>Filtrar por prioridad:</label>
      <select
        className="task-filter-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{padding: 8}}
      >
        <option value="all">Todas</option>
        <option value="low">Baja</option>
        <option value="medium">Media</option>
        <option value="high">Alta</option>
      </select>
    </div>
  );
}

export default TaskFilter;