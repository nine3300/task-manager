import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Filters from "./components/Filters";
import StatsDashboard from "./components/StatsDashboard";

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow">
        <h1 className="text-3xl font-bold mb-4">Task Manager</h1>

        <TaskForm setTasks={setTasks} />
        <Filters filter={filter} setFilter={setFilter} />
        <StatsDashboard tasks={tasks} />
        <TaskList tasks={tasks} setTasks={setTasks} filter={filter} />
      </div>
    </div>
  );
}

export default App;
