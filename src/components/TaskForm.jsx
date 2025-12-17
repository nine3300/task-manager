import { useState } from "react";

const TaskForm = ({ setTasks }) => {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("medium");
  const [category, setCategory] = useState("work");

  const addTask = () => {
    if (!title.trim()) return;

    setTasks(prev => [
      ...prev,
      {
        id: Date.now(),
        title,
        completed: false,
        priority,
        category
      }
    ]);

    setTitle("");
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        className="border p-2 flex-1 rounded"
        placeholder="New task..."
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <select onChange={e => setPriority(e.target.value)} className="border p-2">
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>

      <select onChange={e => setCategory(e.target.value)} className="border p-2">
        <option value="work">Work</option>
        <option value="personal">Personal</option>
        <option value="learning">Learning</option>
      </select>

      <button onClick={addTask} className="bg-blue-600 text-white px-4 rounded">
        Add
      </button>
    </div>
  );
};

export default TaskForm;
