import { NavLink } from "react-router-dom";
import { Sparkles, BookOpen } from "lucide-react";

const Navbar = () => {
  const base =
    "flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm transition";

  const active =
    "bg-indigo-100 text-indigo-600 font-medium";

  return (
    <div className="w-full">
      <nav className="flex gap-3 px-4 py-2 max-w-[1080px] mx-auto bg-white/80 backdrop-blur-lg border rounded-xl shadow-sm">

        {/* Reflect */}
        <NavLink
          to={"/growth/new"}
          className={({ isActive }) =>
            `${base} ${isActive ? active : "text-slate-600 hover:bg-slate-100"}`
          }
        >
          <Sparkles size={14} />
          Reflect
        </NavLink>

        {/* Journey */}
        <NavLink
          to={"/growth"}
          className={({ isActive }) =>
            `${base} ${isActive ? active : "text-slate-600 hover:bg-slate-100"}`
          }
        >
          <BookOpen size={14} />
          Your Journey
        </NavLink>

      </nav>
    </div>
  );
};

export default Navbar;