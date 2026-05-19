import { useState } from "react";
import Navbar from "./Navbar";
import { CheckCircle, Trash2, Sparkles } from "lucide-react";

const ToDoList = () => {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  // ➕ Add Task
  const handleAdd = () => {
    if (!task.trim()) return;

    const newTask = {
      id: Date.now(),
      text: task.trim(),
      completed: false,

      // 🔥 FIXED DATE
      createdAt: Date.now(),
    };

    setTasks([newTask, ...tasks]);
    setTask("");
  };

  // ✅ Toggle
  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // 🗑 Delete
  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // 🔍 Filter
  const filteredTasks = tasks.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "pending") return !t.completed;
    return true;
  });

  // 🧠 Safe date
  const formatDate = (date) => {
    const d = new Date(date);
    return isNaN(d) ? "" : d.toLocaleDateString();
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-100 py-4">

      <div className="max-w-[800px] mx-auto">
        <Navbar />

        {/* HEADER */}
        <div className="px-4 py-4 text-center space-y-1">
          <h2 className="text-lg font-semibold text-indigo-600 flex items-center justify-center gap-2">
            <Sparkles size={16}/> Small steps today
          </h2>

          <p className="text-xs text-slate-400">
            Progress: {completedCount}/{tasks.length}
          </p>
        </div>

        {/* FILTER */}
        <div className="flex justify-center gap-2 text-sm mb-4">
          {["all", "pending", "completed"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 rounded-xl transition ${
                filter === f
                  ? "bg-indigo-100 text-indigo-600"
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* INPUT */}
        <div className="px-4 flex gap-2">
          <input
            type="text"
            placeholder="Add something small..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="flex-1 px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-200"
          />

          <button
            onClick={handleAdd}
            className="bg-indigo-600 text-white px-4 py-2 rounded-xl hover:opacity-90"
          >
            Add
          </button>
        </div>

        {/* TASKS */}
        <div className="px-4 py-5 space-y-3">

          {filteredTasks.length > 0 ? (
            filteredTasks.map((t) => (
              <div
                key={t.id}
                className="bg-white/80 border rounded-xl p-4 flex justify-between items-center"
              >
                <div>
                  <p
                    className={`text-sm ${
                      t.completed ? "line-through text-slate-400" : "text-slate-700"
                    }`}
                  >
                    {t.text}
                  </p>

                  <p className="text-xs text-slate-400">
                    {formatDate(t.createdAt)}
                  </p>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => toggleComplete(t.id)}>
                    <CheckCircle
                      className={`${
                        t.completed
                          ? "text-emerald-500"
                          : "text-slate-400"
                      }`}
                    />
                  </button>

                  <button onClick={() => handleDelete(t.id)}>
                    <Trash2 className="text-rose-400 hover:text-rose-600" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-slate-400 mt-10">
              Nothing here yet.
              <br />
              Start with something small.
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ToDoList;