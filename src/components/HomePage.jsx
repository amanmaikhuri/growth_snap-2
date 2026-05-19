import image from "../assets/aroma.jpeg";
import { useNavigate } from "react-router-dom";
import {
  CopyCheck,
  Sun,
  Sparkles,
  MessageCircle,
  LayoutDashboard,
  Wind,
  Activity,
} from "lucide-react";
import { FaBookOpen } from "react-icons/fa";
import { GiPayMoney } from "react-icons/gi";

// 🌿 Card
const FeatureCard = ({ icon, title, desc, onClick }) => (
  <div
    onClick={onClick}
    className="
      w-full sm:w-[48%] md:w-[30%] 
      bg-white/70 backdrop-blur-xl 
      border border-slate-200 
      rounded-2xl p-5 
      flex flex-col gap-2 
      cursor-pointer 
      transition-all duration-300
      hover:shadow-xl hover:scale-[1.03]
    "
  >
    <div className="text-indigo-600">{icon}</div>

    <h2 className="text-sm font-semibold text-slate-800">
      {title}
    </h2>

    <p className="text-xs text-slate-500 leading-relaxed">
      {desc}
    </p>
  </div>
);

const HomePage = () => {
  const navigate = useNavigate();

  const primary = [
    {
      title: "Reflect Journal",
      desc: "Clear your thoughts gently.",
      icon: <FaBookOpen size={22} />,
      action: () => navigate("/mind/journal"),
    },
    {
      title: "Log Your Day",
      desc: "Capture wins and direction.",
      icon: <Sun size={22} />,
      action: () => navigate("/growth/new"),
    },
    {
      title: "Talk to AI",
      desc: "Get clarity instantly.",
      icon: <MessageCircle size={22} />,
      action: () => navigate("/chat"),
    },
  ];

  const mental = [
    {
      title: "Breathe",
      desc: "Slow your mind instantly.",
      icon: <Wind size={22} />,
      action: () => navigate("/mind/breathing"),
    },
    {
      title: "Move",
      desc: "Break the sedentary loop.",
      icon: <Activity size={22} />,
      action: () => navigate("/mind/move"),
    },
  ];

  const secondary = [
    {
      title: "Dashboard",
      desc: "Track your growth patterns.",
      icon: <LayoutDashboard size={22} />,
      action: () => navigate("/dashboard"),
    },
    {
      title: "Expense Tracker",
      desc: "Stay financially aware.",
      icon: <GiPayMoney size={22} />,
      action: () => navigate("/expense"),
    },
    {
      title: "Paste Vault",
      desc: "Secure your notes.",
      icon: <CopyCheck size={22} />,
      action: () => navigate("/paste"),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-100">

      <div className="max-w-5xl mx-auto px-4 py-6 space-y-12">

        {/* HERO */}
        <div className="relative rounded-3xl overflow-hidden shadow-xl">

          <img
            src={image}
            alt="calm"
            className="w-full h-[220px] md:h-[320px] object-cover opacity-70"
          />

          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">

            <h2 className="text-xl md:text-3xl font-semibold text-slate-800 tracking-tight">
              Pause. Reset. Continue.
            </h2>

            <p className="text-sm text-slate-600 mt-2 max-w-md">
              You don’t need to do everything. Just one step is enough.
            </p>

            <button
              onClick={() => navigate("/growth")}
              className="
                mt-5 
                bg-gradient-to-r from-indigo-600 to-purple-600 
                text-white 
                px-6 py-2.5 
                rounded-xl 
                text-sm 
                flex items-center gap-2 
                hover:opacity-90 
                transition
                shadow-md
              "
            >
              <Sparkles size={16} />
              Start gently
            </button>
          </div>
        </div>

        {/* PRIMARY */}
        <section className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-500">
            Start here
          </h3>

          <div className="flex flex-wrap gap-4">
            {primary.map((item, i) => (
              <FeatureCard key={i} {...item} onClick={item.action} />
            ))}
          </div>
        </section>

        {/* MENTAL BOOST */}
        <section className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-500">
            Quick reset
          </h3>

          <div className="flex flex-wrap gap-4">
            {mental.map((item, i) => (
              <FeatureCard key={i} {...item} onClick={item.action} />
            ))}
          </div>
        </section>

        {/* SECONDARY */}
        <section className="space-y-4">
          <h3 className="text-sm font-semibold text-slate-500">
            Explore more
          </h3>

          <div className="flex flex-wrap gap-4">
            {secondary.map((item, i) => (
              <FeatureCard key={i} {...item} onClick={item.action} />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default HomePage;