import { useState, useEffect } from "react";
import { Eye, Brain, Heart, Sparkles, Trash2 } from "lucide-react";
import toast from "react-hot-toast";

const exercises = [
  {
    id: "observe",
    title: "Observe",
    icon: <Eye size={20} />,
    prompt: "Look around you. Name 3 things you can see.",
  },
  {
    id: "thoughts",
    title: "Thoughts",
    icon: <Brain size={20} />,
    prompt: "What’s on your mind right now? Don’t judge it.",
  },
  {
    id: "feelings",
    title: "Feelings",
    icon: <Heart size={20} />,
    prompt: "What are you feeling right now? Where do you feel it?",
  },
  {
    id: "gratitude",
    title: "Gratitude",
    icon: <Sparkles size={20} />,
    prompt: "Think of one small thing you're grateful for today.",
  },
];

const Mindfulness = () => {
  const [selected, setSelected] = useState(null);
  const [reflection, setReflection] = useState("");
  const [entries, setEntries] = useState([]);

  // 🔄 Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("mindfulness")) || [];
    setEntries(saved);
  }, []);

  // 💾 Save to localStorage
  const saveEntry = () => {
    if (!reflection.trim()) return;

    const newEntry = {
      id: Date.now(),
      text: reflection,
      type: selected.title,
      date: new Date().toLocaleDateString(),
    };

    const updated = [newEntry, ...entries];
    setEntries(updated);
    localStorage.setItem("mindfulness", JSON.stringify(updated));

    toast.success("Saved your reflection");

    setReflection("");
    setSelected(null);
  };

  // 🗑 Delete
  const deleteEntry = (id) => {
    const updated = entries.filter((e) => e.id !== id);
    setEntries(updated);
    localStorage.setItem("mindfulness", JSON.stringify(updated));
    toast("Deleted");
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">

      {/* 🌿 BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-teal-50 to-indigo-50" />

      <div className="relative z-10 w-full max-w-[700px] px-6 text-center space-y-8">

        {/* ENTRY */}
        {!selected && (
          <>
            <h1 className="text-3xl font-semibold text-teal-700">
              Come back to this moment
            </h1>

            <p className="text-sm text-slate-500">
              Just notice what’s here.
            </p>

            {/* Exercises */}
            <div className="grid grid-cols-2 gap-4 mt-6">
              {exercises.map((ex) => (
                <div
                  key={ex.id}
                  onClick={() => setSelected(ex)}
                  className="bg-white/70 border rounded-2xl p-6 cursor-pointer hover:scale-105"
                >
                  <div className="flex justify-center mb-2 text-teal-600">
                    {ex.icon}
                  </div>
                  <p className="text-sm">{ex.title}</p>
                </div>
              ))}
            </div>

            {/* HISTORY */}
            {entries.length > 0 && (
              <div className="mt-8 text-left space-y-3">

                <h3 className="text-sm text-slate-500 text-center">
                  Your reflections
                </h3>

                {entries.slice(0, 4).map((e) => (
                  <div
                    key={e.id}
                    className="bg-white/80 border rounded-xl p-3 flex justify-between items-start"
                  >
                    <div>
                      <p className="text-xs text-slate-400">
                        {e.type} • {e.date}
                      </p>
                      <p className="text-sm text-slate-700">
                        {e.text}
                      </p>
                    </div>

                    <button onClick={() => deleteEntry(e.id)}>
                      <Trash2 size={16} className="text-red-400" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* SESSION */}
        {selected && (
          <div className="space-y-6">

            <h2 className="text-xl text-teal-700">
              {selected.prompt}
            </h2>

            <textarea
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder="Write whatever comes up..."
              className="w-full min-h-[150px] p-4 rounded-2xl border bg-white/80 focus:ring-2 focus:ring-teal-200"
            />

            <div className="flex justify-center gap-4">

              <button
                onClick={() => {
                  setSelected(null);
                  setReflection("");
                }}
                className="px-5 py-2 border rounded-full"
              >
                Exit
              </button>

              <button
                onClick={saveEntry}
                className="px-5 py-2 bg-teal-600 text-white rounded-full"
              >
                Save
              </button>

            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Mindfulness;