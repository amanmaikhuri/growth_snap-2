import { useEffect, useState } from "react";
import { Sparkles, Trash2 } from "lucide-react";

const Journal = () => {
  const [content, setContent] = useState("");
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("journals")) || [];
    setEntries(saved);
  }, []);

  const saveToStorage = (data) => {
    localStorage.setItem("journals", JSON.stringify(data));
  };

  const handleAdd = () => {
    if (!content.trim()) return;

    const newEntry = {
      id: Date.now(),
      content,
      date: new Date().toLocaleString(),
    };

    const updated = [newEntry, ...entries];
    setEntries(updated);
    saveToStorage(updated);

    setContent("");
  };

  const handleDelete = (id) => {
    const updated = entries.filter((e) => e.id !== id);
    setEntries(updated);
    saveToStorage(updated);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-100 py-10">
      <div className="max-w-3xl mx-auto px-4 space-y-8">

        {/* HEADER */}
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-indigo-600 flex items-center justify-center gap-2">
            <Sparkles size={18}/> Your Journal
          </h1>
          <p className="text-sm text-slate-500">
            A quiet space to release your thoughts.
          </p>
        </div>

        {/* NEW ENTRY */}
        <div className="bg-white/80 backdrop-blur-lg shadow-xl border rounded-2xl p-6">

          <h2 className="text-md font-semibold text-slate-700">
            What’s on your mind today?
          </h2>

          <p className="text-xs text-slate-400 mt-1">
            You don’t need to structure it. Just start writing.
          </p>

          <textarea
            rows="6"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start with anything… even one sentence."
            className="mt-4 w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-200 resize-none text-sm text-slate-700"
          />

          <button
            onClick={handleAdd}
            className="mt-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2.5 rounded-xl text-sm hover:opacity-90 transition flex items-center gap-2"
          >
            <Sparkles size={16}/>
            Save this thought
          </button>

          <p className="text-xs text-center text-slate-400 mt-2">
            Writing helps clear mental clutter.
          </p>
        </div>

        {/* ENTRIES */}
        <div className="space-y-4">
          <h2 className="text-md font-semibold text-slate-600">
            Your past thoughts
          </h2>

          {entries.length === 0 ? (
            <div className="bg-white/70 border rounded-2xl p-6 text-center text-slate-400">
              Nothing here yet.
              <br />
              When you’re ready, write something — even a little.
            </div>
          ) : (
            entries.map((entry) => (
              <div
                key={entry.id}
                className="bg-white/80 backdrop-blur border rounded-2xl p-5 shadow-sm"
              >
                <p className="text-xs text-slate-400 mb-2">
                  🗂 {entry.date}
                </p>

                <p className="text-sm text-slate-700 whitespace-pre-line leading-relaxed max-h-[250px] overflow-y-auto">
                  {entry.content}
                </p>

                <div className="flex justify-end mt-4">
                  <button
                    onClick={() => handleDelete(entry.id)}
                    className="flex items-center gap-1 text-xs text-rose-400 hover:text-rose-600 transition"
                  >
                    <Trash2 size={14}/>
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default Journal;