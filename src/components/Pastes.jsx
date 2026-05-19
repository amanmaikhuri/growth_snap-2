import { useEffect, useState } from "react";
import PasteHome from "./PasteHome";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updateToPastes } from "../redux/PasteSlice";
import { toast } from "react-hot-toast";
import { Copy, Sparkles } from "lucide-react";

const Pastes = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const allPastes = useSelector((state) => state.paste.pastes);

  // 🔁 Prefill edit
  useEffect(() => {
    if (pasteId && allPastes.length > 0) {
      const paste = allPastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title || "");
        setValue(paste.content || "");
      }
    }
  }, [pasteId, allPastes]);

  // 🧠 Save
  const handleSave = () => {
    if (!title.trim() || !value.trim()) {
      toast.error("Write something meaningful first");
      return;
    }

    const paste = {
      title: title.trim(),
      content: value.trim(),
      _id: pasteId || Date.now().toString(36),

      // 🔥 FINAL DATE FIX (never break again)
      createdAt: Date.now(),
    };

    if (pasteId) {
      dispatch(updateToPastes(paste));
      toast.success("Updated");
    } else {
      dispatch(addToPastes(paste));
      toast.success("Saved");
    }

    // clean reset
    setTitle("");
    setValue("");
    setSearchParams({});
    navigate("/paste");
  };

  // // 🔄 New
  // const handleNewPaste = () => {
  //   setTitle("");
  //   setValue("");
  //   setSearchParams({});
  //   navigate("/paste");
  // };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-100 py-4">

      <PasteHome />

      {/* TITLE + ACTION */}
      <div className="max-w-[800px] mx-auto flex flex-col md:flex-row gap-3 items-center mt-4 px-4">

        <input
          type="text"
          placeholder="Give your note a name..."
          className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-200"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          onClick={handleSave}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2 rounded-xl flex items-center gap-2 hover:opacity-90"
        >
          <Sparkles size={16}/>
          {pasteId ? "Update" : "Save"}
        </button>

      </div>

      {/* EDITOR */}
      <div className="max-w-[800px] mx-auto mt-4 px-4">

        <div className="bg-white/80 backdrop-blur border rounded-2xl p-4 shadow-sm">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-3">

            <p className="text-xs text-slate-400">
              Write freely. No pressure.
            </p>

            <button
              onClick={() => {
                navigator.clipboard.writeText(value);
                toast.success("Copied");
              }}
            >
              <Copy className="text-slate-400 hover:text-indigo-600" size={16} />
            </button>

          </div>

          {/* TEXTAREA */}
          <textarea
            value={value}
            placeholder="Start typing anything you want to remember..."
            className="w-full min-h-[60vh] px-3 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-200 resize-none text-slate-700"
            onChange={(e) => setValue(e.target.value)}
          />

        </div>

      </div>
    </div>
  );
};

export default Pastes;