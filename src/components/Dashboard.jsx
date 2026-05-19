import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import {
  CheckCircle,
  ClipboardList,
  TrendingUp,
  Sparkles,
} from "lucide-react";

const Dashboard = () => {
  const snaps = useSelector((state) => state.snap?.snaps || []);
  const pastes = useSelector((state) => state.paste?.pastes || []);
  const tasks = [];

  const totalSnaps = snaps.length;
  const totalPastes = pastes.length;
  const completedTasks = tasks.filter((t) => t.completed).length;

  const latestSnap = snaps[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-100">
      <div className="max-w-5xl mx-auto px-4 space-y-8">

        {/* HEADER */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent flex items-center justify-center gap-2">
            <Sparkles size={22}/> Your Space
          </h1>
          <p className="text-slate-500 text-sm">
            A quiet place to reflect, track, and grow.
          </p>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <div className="bg-white/80 backdrop-blur-lg shadow-lg rounded-2xl p-5 border">
            <p className="text-xs text-slate-400">Reflections</p>
            <h2 className="text-2xl font-bold text-indigo-600">
              {totalSnaps}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              moments captured
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-lg shadow-lg rounded-2xl p-5 border">
            <p className="text-xs text-slate-400">Saved Thoughts</p>
            <h2 className="text-2xl font-bold text-purple-600">
              {totalPastes}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              ideas stored
            </p>
          </div>

          <div className="bg-white/80 backdrop-blur-lg shadow-lg rounded-2xl p-5 border">
            <p className="text-xs text-slate-400">Tasks Completed</p>
            <h2 className="text-2xl font-bold text-emerald-600">
              {completedTasks}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              steps taken forward
            </p>
          </div>

        </div>

        {/* QUICK ACTIONS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          <NavLink
            to="/growth/new"
            className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-4 rounded-2xl hover:scale-[1.03] transition flex flex-col items-start gap-2"
          >
            <TrendingUp size={20}/>
            <p className="text-sm font-medium">Log a reflection</p>
          </NavLink>

          <NavLink
            to="/paste"
            className="bg-gradient-to-r from-emerald-500 to-green-500 text-white p-4 rounded-2xl hover:scale-[1.03] transition flex flex-col items-start gap-2"
          >
            <ClipboardList size={20}/>
            <p className="text-sm font-medium">Save a thought</p>
          </NavLink>

          <NavLink
            to="/todo"
            className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white p-4 rounded-2xl hover:scale-[1.03] transition flex flex-col items-start gap-2"
          >
            <CheckCircle size={20}/>
            <p className="text-sm font-medium">Track tasks</p>
          </NavLink>

          <NavLink
            to="/chat"
            className="bg-gradient-to-r from-orange-400 to-pink-500 text-white p-4 rounded-2xl hover:scale-[1.03] transition flex flex-col items-start gap-2"
          >
            💬
            <p className="text-sm font-medium">Talk to AI</p>
          </NavLink>

        </div>

        {/* LATEST REFLECTION */}
        <div className="bg-white/80 backdrop-blur-lg shadow-lg border rounded-2xl p-6">

          <h2 className="text-lg font-semibold text-indigo-700 mb-3">
            Your latest reflection
          </h2>

          {latestSnap ? (
            <div className="text-sm space-y-2 text-slate-700">
              <p><strong>Mood:</strong> {latestSnap.mood}</p>
              <p><strong>Win:</strong> {latestSnap.win}</p>
              <p><strong>Focus:</strong> {latestSnap.goal}</p>
            </div>
          ) : (
            <p className="text-slate-400 text-sm">
              Start by writing your first reflection — it helps bring clarity.
            </p>
          )}
        </div>

        {/* GUIDANCE */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border rounded-2xl p-5 text-sm text-slate-600">
          <p>
            You don’t have to do everything today.
            <br />
            Just take one small step — log a thought, track a task, or reflect.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;