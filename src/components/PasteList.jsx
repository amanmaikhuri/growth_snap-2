import { Calendar, Copy, Edit, Eye, Share, Trash } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromPastes } from "../redux/PasteSlice";
import toast from "react-hot-toast";
import { NavLink } from "react-router-dom";

const PasteList = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  const filteredData = pastes.filter((paste) =>
    paste.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id) => {
    dispatch(removeFromPastes(id));
    toast.success("Removed");
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied");
  };

  const handleShare = (id) => {
    const link = `${window.location.origin}/paste/${id}`;
    navigator.clipboard.writeText(link);
    toast.success("Link copied");
  };

  // 🔥 ULTRA SAFE DATE (NO ERRORS EVER)
  const getDisplayDate = (date) => {
    try {
      // Case 1: timestamp number
      if (typeof date === "number") {
        return new Date(date).toLocaleDateString();
      }

      // Case 2: ISO string
      if (typeof date === "string" && date.includes("T")) {
        return new Date(date).toLocaleDateString();
      }

      // Case 3: already human readable → just show it
      if (typeof date === "string") {
        return date;
      }

      return "Recently added";
    } catch {
      return "Recently added";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-100 py-4">
      <div className="max-w-3xl mx-auto px-4 space-y-6">

        {/* SEARCH */}
        <input
          type="search"
          placeholder="Search your saved notes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-slate-200 rounded-xl"
        />

        <h2 className="text-lg font-semibold text-slate-600">
          Your saved notes
        </h2>

        <div className="space-y-4">

          {filteredData.length > 0 ? (
            filteredData.map((paste) => (
              <div
                key={paste._id}
                className="bg-white/80 border rounded-2xl p-5 shadow-sm"
              >

                {/* TOP */}
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-medium text-slate-800">
                    {paste.title || "Untitled"}
                  </h3>

                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Calendar size={14} />
                    {getDisplayDate(paste.createdAt)}
                  </span>
                </div>

                {/* CONTENT */}
                <p className="text-sm text-slate-600 line-clamp-3">
                  {paste.content}
                </p>

                {/* ACTIONS */}
                <div className="flex justify-end gap-4 mt-4 text-slate-400">

                  <NavLink to={`/paste?pasteId=${paste._id}`}>
                    <Edit size={16} />
                  </NavLink>

                  <NavLink to={`/paste/${paste._id}`}>
                    <Eye size={16} />
                  </NavLink>

                  <button onClick={() => handleCopy(paste.content)}>
                    <Copy size={16} />
                  </button>

                  <button onClick={() => handleShare(paste._id)}>
                    <Share size={16} />
                  </button>

                  <button onClick={() => handleDelete(paste._id)}>
                    <Trash size={16} />
                  </button>

                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-slate-400 mt-10">
              No saved notes yet.
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default PasteList;