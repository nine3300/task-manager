const Filters = ({ filter, setFilter }) => (
  <div className="flex gap-2 mb-4">
    {["all", "active", "completed"].map(f => (
      <button
        key={f}
        onClick={() => setFilter(f)}
        className={`px-3 py-1 rounded ${
          filter === f ? "bg-blue-600 text-white" : "bg-gray-200"
        }`}
      >
        {f}
      </button>
    ))}
  </div>
);

export default Filters;
