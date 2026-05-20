import { NavLink } from "react-router-dom";
import {
  Sparkles,
  TrendingUp,
  CheckCircle,
  Brain,
  Wind,
  Activity,
  BookOpen,
} from "lucide-react";

const MenuBar = ({ closeMenu }) => {
  const base =
    "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm transition-all duration-200";

  const active =
    "bg-indigo-100 text-indigo-600 font-medium shadow-sm";

  const idle =
    "text-slate-600 hover:bg-indigo-50 hover:translate-x-1";

  return (
    <div
      className="
        w-full 
        md:w-[300px] 
        
        /* 🔥 FIX: prevent content cut */
        h-[calc(100vh-70px)] 
        overflow-y-auto 
        
        /* UI */
        bg-white/80 
        backdrop-blur-xl 
        border-r 
        border-slate-200 
        
        p-5 
        space-y-6
        
        /* smooth feel */
        scroll-smooth
      "
    >
      {/* HEADER */}
      <div className="md:hidden">
        <h2 className="text-lg font-semibold text-slate-700">
          Your space
        </h2>
        <p className="text-xs text-slate-400">
          Take a moment for yourself
        </p>
      </div>

      {/* 🌿 CORE */}
      <div className="space-y-2">
        <p className="text-xs text-slate-400 tracking-wide">
          Start here
        </p>

        <NavLink
          to="/growth/new"
          onClick={closeMenu}
          className={({ isActive }) =>
            `${base} ${isActive ? active : idle}`
          }
        >
          <Sparkles size={16} />
          Reflect your day
        </NavLink>

        <NavLink
          to="/dashboard"
          onClick={closeMenu}
          className={({ isActive }) =>
            `${base} ${isActive ? active : idle}`
          }
        >
          <TrendingUp size={16} />
          See your progress
        </NavLink>
      </div>

      {/* 🧠 MENTAL SYSTEM */}
      <div className="space-y-2">
        <p className="text-xs text-slate-400 tracking-wide">
          Calm your mind
        </p>

        <NavLink
          to="/mind/mindfulness"
          onClick={closeMenu}
          className={({ isActive }) =>
            `${base} ${isActive ? active : idle}`
          }
        >
          <Brain size={16} />
          Be present
        </NavLink>

        <NavLink
          to="/mind/breathing"
          onClick={closeMenu}
          className={({ isActive }) =>
            `${base} ${isActive ? active : idle}`
          }
        >
          <Wind size={16} />
          Breathe slowly
        </NavLink>

        <NavLink
          to="/mind/move"
          onClick={closeMenu}
          className={({ isActive }) =>
            `${base} ${isActive ? active : idle}`
          }
        >
          <Activity size={16} />
          Move your body
        </NavLink>

        <NavLink
          to="/mind/meditation"
          onClick={closeMenu}
          className={({ isActive }) =>
            `${base} ${isActive ? active : idle}`
          }
        >
          🧘 Meditation
        </NavLink>

        <NavLink
          to="/mind/journal"
          onClick={closeMenu}
          className={({ isActive }) =>
            `${base} ${isActive ? active : idle}`
          }
        >
          <BookOpen size={16} />
          Write freely
        </NavLink>
      </div>

      {/* 💬 SUPPORT */}
      <div className="space-y-2">
        <p className="text-xs text-slate-400 tracking-wide">
          Talk it out
        </p>

        <NavLink
          to="/chat"
          onClick={closeMenu}
          className={({ isActive }) =>
            `${base} ${isActive ? active : idle}`
          }
        >
          💬 Talk to AI
        </NavLink>

        <NavLink
          to="/mood"
          onClick={closeMenu}
          className={({ isActive }) =>
            `${base} ${isActive ? active : idle}`
          }
        >
          🧠 Mood check-in
        </NavLink>
      </div>

      {/* ⚙️ PRODUCTIVITY */}
      <div className="space-y-2">
        <p className="text-xs text-slate-400 tracking-wide">
          Stay organised
        </p>

        <NavLink
          to="/todo"
          onClick={closeMenu}
          className={({ isActive }) =>
            `${base} ${isActive ? active : idle}`
          }
        >
          <CheckCircle size={16} />
          Manage tasks
        </NavLink>

        <NavLink
          to="/expense"
          onClick={closeMenu}
          className={({ isActive }) =>
            `${base} ${isActive ? active : idle}`
          }
        >
          💰 Track expenses
        </NavLink>
      </div>

      {/* 🧩 TOOLS */}
      <div className="space-y-2">
        <p className="text-xs text-slate-400 tracking-wide">
          Extra tools
        </p>

        <NavLink
          to="/paste"
          onClick={closeMenu}
          className={({ isActive }) =>
            `${base} ${isActive ? active : idle}`
          }
        >
          📋 Save notes
        </NavLink>

        <NavLink
          to="/ai"
          onClick={closeMenu}
          className={({ isActive }) =>
            `${base} ${isActive ? active : idle}`
          }
        >
          ✨ Summarise text
        </NavLink>

        <NavLink
          to="/contact"
          onClick={closeMenu}
          className={({ isActive }) =>
            `${base} ${isActive ? active : idle}`
          }
        >
          🤝 Contact
        </NavLink>
      </div>
    </div>
  );
};

export default MenuBar;