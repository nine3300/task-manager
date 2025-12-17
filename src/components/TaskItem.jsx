const priorityColors = {
  high: "border-red-500",
  medium: "border-yellow-500",
  low: "border-green-500"
};

const TaskItem = ({ task, setTasks }) => {
  const toggleComplete = () => {
    setTasks(prev =>
      prev.map(t =>
        t.id === task.id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = () => {
    setTasks(prev => prev.filter(t => t.id !== task.id));
  };

  return (
    <div
      className={`flex justify-between items-center p-3 border-l-4 rounded shadow-sm transition hover:shadow-md ${priorityColors[task.priority]}`}
    >
      <div>
        <p className={task.completed ? "line-through text-gray-400" : ""}>
          {task.title}
        </p>
        <span className="text-sm text-gray-500">{task.category}</span>
      </div>

      <div className="flex gap-2">
        <input type="checkbox" checked={task.completed} onChange={toggleComplete} />
        <button onClick={deleteTask} className="text-red-600">✕</button>
      </div>
    </div>
  );
};

export default TaskItem;
