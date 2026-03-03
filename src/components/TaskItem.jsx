function TaskItem({ task, onDelete, onToggle }) {
  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        margin: "10px 0",
      }}
    >
      <span
        onClick={() => onToggle(task.id)}
        style={{
          cursor: "pointer",
          textDecoration: task.completed ? "line-through" : "none",
        }}
      >
        {task.title}
      </span>

      <button onClick={() => onDelete(task.id)}>Delete</button>
    </li>
  );
}

export default TaskItem;