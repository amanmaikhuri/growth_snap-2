import PasteHome from "./PasteHome";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { Copy, Calendar } from "lucide-react";
import toast from "react-hot-toast";

const PastesView = () => {
  const { id } = useParams();
  const allPastes = useSelector((state) => state.paste.pastes);

  // 🔥 safer find
  const paste = allPastes.find((p) => p._id === id);

  // 🔥 fallback UI (no crash)
  if (!paste) {
    return (
      <div className="text-center mt-20 text-slate-400">
        Paste not found.
      </div>
    );
  }

  const formatDate = (date) => {
    if (!date) return "Recently added";
    const d = new Date(date);
    return isNaN(d) ? "Recently added" : d.toLocaleDateString();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-100 py-4">

      <PasteHome />

      <div className="max-w-[800px] mx-auto px-4 mt-4 space-y-4">

        {/* TITLE */}
        <div className="bg-white/80 border rounded-xl p-3 shadow-sm">
          <h1 className="text-lg font-semibold text-slate-800">
            {paste.title || "Untitled"}
          </h1>

          <div className="text-xs text-slate-400 flex items-center gap-1 mt-1">
            <Calendar size={14} />
            {formatDate(paste.createdAt)}
          </div>
        </div>

        {/* CONTENT */}
        <div className="bg-white/80 border rounded-2xl p-5 shadow-sm relative">

          {/* COPY BUTTON */}
          <button
            onClick={() => {
              navigator.clipboard.writeText(paste.content);
              toast.success("Copied");
            }}
            className="absolute top-3 right-3 text-slate-400 hover:text-indigo-600"
          >
            <Copy size={16} />
          </button>

          <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">
            {paste.content}
          </p>

        </div>

      </div>
    </div>
  );
};

export default PastesView;