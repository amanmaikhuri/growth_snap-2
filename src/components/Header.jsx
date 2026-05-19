import { Menu, X, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import MenuBar from "./MenuBar";

const Header = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const redirectToHome = () => navigate("/");

  return (
    <header className="w-full relative">

      {/* NAVBAR */}
      <nav className="px-4 md:px-6 h-14 flex justify-between items-center bg-white/80 backdrop-blur-lg border-b border-slate-200 shadow-sm">

        {/* LEFT */}
        <div className="flex items-center gap-3">

          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="p-2 rounded-lg hover:bg-slate-100 transition"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5 text-slate-600" />
            ) : (
              <Menu className="w-5 h-5 text-slate-600" />
            )}
          </button>

          <div
            onClick={redirectToHome}
            className="flex items-center gap-1 cursor-pointer group"
          >
            <Sparkles size={16} className="text-indigo-500" />

            <h1 className="font-semibold text-slate-700 group-hover:text-indigo-600 transition">
              GrowthSnap
            </h1>
          </div>

        </div>

        {/* RIGHT (minimal reassurance instead of noise) */}
        <p className="text-xs text-slate-400 hidden md:block">
          one step at a time
        </p>

      </nav>

      {/* MENU */}
      {isMenuOpen && (
        <div className="absolute top-14 left-0 w-full bg-white/90 backdrop-blur-lg border-b border-slate-200 shadow-md z-50 animate-fadeIn">
          <MenuBar closeMenu={() => setIsMenuOpen(false)} />
        </div>
      )}
    </header>
  );
};

export default Header;