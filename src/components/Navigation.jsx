import { NavLink } from "react-router-dom";
import { Sparkles, LayoutDashboard, Brain, CheckCircle } from "lucide-react";

const Navigation = () => {
  const base =
    "px-3 py-1.5 rounded-lg text-sm transition";

  const active =
    "bg-indigo-100 text-indigo-600 font-medium";

  return (
    <nav className="w-full bg-white/80 backdrop-blur-lg border-b border-slate-200 shadow-sm">
      <div className="max-w-[1080px] mx-auto flex flex-wrap gap-3 justify-between items-center px-4 py-2">

        {/* BRAND */}
        <h1 className="text-sm font-semibold text-indigo-600">
          GrowthSnap
        </h1>

        {/* PRIMARY */}
        <div className="flex flex-wrap gap-2">

          <NavLink to="/" className={({ isActive }) =>
            `${base} ${isActive ? active : "text-slate-600 hover:bg-slate-100"}`
          }>
            Home
          </NavLink>

          <NavLink to="/growth/new" className={({ isActive }) =>
            `${base} ${isActive ? active : "text-slate-600 hover:bg-slate-100"}`
          }>
            Reflect
          </NavLink>

          <NavLink to="/dashboard" className={({ isActive }) =>
            `${base} ${isActive ? active : "text-slate-600 hover:bg-slate-100"}`
          }>
            Dashboard
          </NavLink>

        </div>

        {/* SECONDARY */}
        <div className="flex flex-wrap gap-2 text-xs">

          <NavLink to="/todo" className="text-slate-500 hover:text-indigo-600">
            Tasks
          </NavLink>

          <NavLink to="/mood" className="text-slate-500 hover:text-indigo-600">
            Mood
          </NavLink>

          <NavLink to="/expense" className="text-slate-500 hover:text-indigo-600">
            Expense
          </NavLink>

          <NavLink to="/chat" className="text-slate-500 hover:text-indigo-600">
            AI
          </NavLink>

        </div>

      </div>
    </nav>
  );
};

export default Navigation;