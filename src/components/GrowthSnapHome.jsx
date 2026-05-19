import {
  PlusCircleIcon,
  Copy,
  Edit,
  Share,
  Trash,
  Sparkles,
} from "lucide-react";
import Navbar from "./Navbar";
import { NavLink } from "react-router-dom";
import { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromSnaps } from "../redux/GrowthSlice";
import toast from "react-hot-toast";

const GrowthSnapHome = () => {
  const snaps = useSelector((state) => state.snap?.snaps || []);
  const [searchTerm, setSearchTerm] = useState("");
  const dispatch = useDispatch();

  const filteredData = useMemo(() => {
    if (!searchTerm) return snaps;

    const term = searchTerm.toLowerCase();
    return snaps.filter((snap) =>
      [snap.goal, snap.mood, snap.challenge, snap.win]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [snaps, searchTerm]);

  const handleDelete = (snapId) => {
    dispatch(removeFromSnaps(snapId));
    toast.success("Entry removed");
  };

  const handleCopy = (snap) => {
    const text = `Win: ${snap.win}\nChallenge: ${snap.challenge}\nGoal: ${snap.goal}`;
    navigator.clipboard.writeText(text);
    toast.success("Copied gently");
  };

  const handleShare = (snapId) => {
    const link = `${window.location.origin}/growth?snapId=${snapId}`;
    navigator.clipboard.writeText(link);
    toast.success("Link ready to share");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-100 py-6">
      <div className="max-w-[900px] mx-auto px-4">
        <Navbar />

        {/* HEADER */}
        <div className="mt-6 mb-6 space-y-2 text-center">
          <h2 className="text-2xl font-bold text-indigo-600 flex items-center justify-center gap-2">
            <Sparkles size={20}/> Your journey
          </h2>
          <p className="text-sm text-slate-500">
            Every small step matters. Keep going.
          </p>
        </div>

        {/* SEARCH */}
        <div className="mb-6">
          <input
            type="search"
            placeholder="Search your reflections..."
            className="w-full border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-200"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* LIST */}
        <div className="space-y-4 pb-20">

          {filteredData.length > 0 ? (
            filteredData.map((snap) => (
              <div
                key={snap._id}
                className="bg-white/80 backdrop-blur-lg border rounded-2xl p-5 shadow-sm hover:shadow-md transition"
              >

                {/* TOP */}
                <div className="flex justify-between items-center mb-3">
                  <span className="text-sm px-3 py-1 rounded-full bg-indigo-100 text-indigo-600">
                    {snap.mood}
                  </span>

                  <span className="text-xs text-slate-400">
                    {new Date(snap.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {/* CONTENT */}
                <div className="text-sm space-y-2 text-slate-700 leading-relaxed">
                  <p>🌿 <strong>What went well:</strong> {snap.win}</p>
                  <p>🪨 <strong>What felt hard:</strong> {snap.challenge}</p>
                  <p>🌱 <strong>Next step:</strong> {snap.goal}</p>
                </div>

                {/* ACTIONS */}
                <div className="mt-4 flex justify-end gap-4 text-slate-400">

                  <NavLink to={`/growth?snapId=${snap._id}`}>
                    <Edit size={17} className="hover:text-indigo-600 transition" />
                  </NavLink>

                  <button onClick={() => handleDelete(snap._id)}>
                    <Trash size={17} className="hover:text-rose-500 transition" />
                  </button>

                  <button onClick={() => handleCopy(snap)}>
                    <Copy size={17} className="hover:text-emerald-500 transition" />
                  </button>

                  <button onClick={() => handleShare(snap._id)}>
                    <Share size={17} className="hover:text-yellow-500 transition" />
                  </button>

                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-slate-400 mt-16 space-y-2">
              <p>No reflections yet</p>
              <p className="text-sm">
                Start capturing your thoughts — clarity follows.
              </p>
            </div>
          )}
        </div>

        {/* FLOAT BUTTON */}
        <NavLink
          to="/growth/new"
          className="fixed bottom-6 right-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-3 rounded-full shadow-lg hover:scale-105 transition"
        >
          <PlusCircleIcon size={26} />
        </NavLink>
      </div>
    </div>
  );
};

export default GrowthSnapHome;