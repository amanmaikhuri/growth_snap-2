import { NavLink } from "react-router-dom";
import { Pencil, Archive } from "lucide-react";

const PasteHome = () => {
  const base =
    "flex items-center gap-1 px-4 py-2 rounded-xl text-sm transition";

  const active =
    "bg-indigo-100 text-indigo-600 font-medium";

  return (
    <div className="w-full pt-1">
      <nav className="px-4 py-2 flex gap-3 items-center max-w-[1080px] mx-auto bg-white/80 backdrop-blur-lg border rounded-xl shadow-sm">

        {/* CREATE */}
        <NavLink
          to="/paste"
          className={({ isActive }) =>
            `${base} ${isActive ? active : "text-slate-600 hover:bg-slate-100"}`
          }
        >
          <Pencil size={14} />
          Write something
        </NavLink>

        {/* ALL */}
        <NavLink
          to="/paste/all"
          className={({ isActive }) =>
            `${base} ${isActive ? active : "text-slate-600 hover:bg-slate-100"}`
          }
        >
          <Archive size={14} />
          Your saved notes
        </NavLink>

      </nav>
    </div>
  );
};

export default PasteHome;