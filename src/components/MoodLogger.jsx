import { useState, useEffect } from "react";
import {
  CheckCircle2Icon,
  Trash2,
  Pencil,
  Sparkles,
} from "lucide-react";
import { useForm } from "react-hook-form";

// 🔹 Smart AI Engine
function generateSmartSummary(text) {
  if (!text || text.trim().length < 15) {
    return ["Write a bit more so I can understand better"];
  }

  const sentences = text
    .split(/[.!?]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const lower = text.toLowerCase();

  const emotionMap = [
    { words: ["stress", "pressure", "overwhelmed"], label: "feeling stressed or pressured" },
    { words: ["happy", "good", "great", "joy"], label: "feeling positive and uplifted" },
    { words: ["sad", "low", "down"], label: "feeling emotionally low" },
    { words: ["tired", "exhaust", "drained"], label: "feeling mentally or physically drained" },
    { words: ["motivated", "focused", "determined"], label: "feeling motivated and focused" },
  ];

  let detectedEmotion = "in a reflective state";

  for (let group of emotionMap) {
    if (group.words.some((w) => lower.includes(w))) {
      detectedEmotion = group.label;
      break;
    }
  }

  const contextMap = [
    { words: ["work", "project", "job"], label: "work-related situation" },
    { words: ["family", "friend", "relationship"], label: "relationships" },
    { words: ["health", "exercise", "gym"], label: "health and well-being" },
    { words: ["study", "learn", "exam"], label: "learning and growth" },
  ];

  let detectedContext = "personal matters";

  for (let group of contextMap) {
    if (group.words.some((w) => lower.includes(w))) {
      detectedContext = group.label;
      break;
    }
  }

  const first = sentences[0] || "You shared your thoughts";
  const second = sentences[1] || "You reflected on your situation";

  const templates = [
    [
      `You seem to be ${detectedEmotion}`,
      `This revolves around ${detectedContext}`,
      first,
      "There is awareness here, which is a strong step toward clarity",
    ],
    [
      `Your entry suggests you're ${detectedEmotion}`,
      `Main area involved: ${detectedContext}`,
      second,
      "You're actively processing your situation, which is valuable",
    ],
    [
      `Emotionally, you appear ${detectedEmotion}`,
      `This connects to ${detectedContext}`,
      first,
      "This reflection shows a growing sense of self-awareness",
    ],
  ];

  return templates[Math.floor(Math.random() * templates.length)];
}

const MoodLogger = () => {
  const { register, handleSubmit, reset, setValue } = useForm();

  const [history, setHistory] = useState([]);
  const [latestSummary, setLatestSummary] = useState([]);
  const [activeSummaryId, setActiveSummaryId] = useState(null);
  const [loadingId, setLoadingId] = useState(null);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("moodHistory"));
      setHistory(Array.isArray(stored) ? stored : []);
    } catch {
      setHistory([]);
    }
  }, []);

  async function SubmitJournal(data) {
    let existing = [];
    try {
      existing = JSON.parse(localStorage.getItem("moodHistory"));
      if (!Array.isArray(existing)) existing = [];
    } catch (e) {
      console.error("Failed to parse history:", e);
      existing = [];
    }

    const newEntry = {
      id: Date.now(),
      mood: data.mood,
      journal: data.journal,
      summary: [],
      date: new Date().toLocaleString(),
    };

    const updated = [newEntry, ...existing];
    localStorage.setItem("moodHistory", JSON.stringify(updated));
    setHistory(updated);

    setLoadingId(newEntry.id);

    setTimeout(() => {
      const smartSummary = generateSmartSummary(data.journal);

      const updatedWithSummary = updated.map((log) =>
        log.id === newEntry.id
          ? { ...log, summary: smartSummary }
          : log
      );

      localStorage.setItem("moodHistory", JSON.stringify(updatedWithSummary));
      setHistory(updatedWithSummary);
      setLatestSummary(smartSummary);
      setLoadingId(null);
    }, 800);

    reset();
  }

  function handleDelete(id) {
    const updated = history.filter((item) => item.id !== id);
    localStorage.setItem("moodHistory", JSON.stringify(updated));
    setHistory(updated);
  }

  function handleEdit(log) {
    setValue("mood", log.mood);
    setValue("journal", log.journal);
    handleDelete(log.id);
  }

  function handleSummary(log) {
    setActiveSummaryId(activeSummaryId === log.id ? null : log.id);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-100 py-8">
      <div className="max-w-3xl mx-auto px-4 space-y-8">

        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-extrabold text-center bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            ✨ Mood Journal
          </h1>
          <p className="text-center text-slate-500 text-sm">
            Reflect. Understand. Improve.
          </p>
        </div>

        {/* FORM */}
        <div className="bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl p-6 border">
          <form onSubmit={handleSubmit(SubmitJournal)} className="flex flex-col gap-4">

            <select
              {...register("mood")}
              className="border p-2 rounded-lg focus:ring-2 focus:ring-indigo-300"
            >
              <option value="😃 happy">😃 happy</option>
              <option value="😢 sad">😢 sad</option>
              <option value="😫 stressed">😫 stressed</option>
              <option value="😎 confident">😎 confident</option>
            </select>

            <textarea
              {...register("journal")}
              placeholder="Write your thoughts..."
              className="border p-3 rounded-lg h-32 focus:ring-2 focus:ring-purple-300 resize-none"
            />

            <button className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-lg font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition">
              <Sparkles size={18} />
              Save Entry
            </button>
          </form>
        </div>

        {/* LATEST SUMMARY */}
        {latestSummary.length > 0 && (
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border rounded-2xl p-5">
            <h3 className="font-bold text-indigo-700 mb-3 flex items-center gap-2">
              <Sparkles size={18} /> AI Insight
            </h3>
            <ul>
              {latestSummary.map((point, i) => (
                <li key={i} className="flex gap-2 text-sm text-slate-700">
                  <CheckCircle2Icon size={16} className="text-emerald-500 mt-0.5" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* HISTORY */}
        <div className="space-y-4">
          {history.map((log) => (
            <div
              key={log.id}
              className="bg-white/90 shadow-lg border rounded-2xl p-5 hover:shadow-xl transition"
            >
              <div className="flex justify-between items-center">

                <span className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-3 py-1 text-sm rounded-full">
                  {log.mood}
                </span>

                <div className="flex gap-3 text-slate-500">
                  <Sparkles
                    className="cursor-pointer hover:text-indigo-600"
                    onClick={() => handleSummary(log)}
                  />
                  <Pencil
                    className="cursor-pointer hover:text-yellow-500"
                    onClick={() => handleEdit(log)}
                  />
                  <Trash2
                    className="cursor-pointer hover:text-red-500"
                    onClick={() => handleDelete(log.id)}
                  />
                </div>
              </div>

              <p className="mt-3 text-slate-700 text-sm leading-relaxed">
                {log.journal}
              </p>

              <p className="text-xs text-gray-400 mt-1">{log.date}</p>

              {activeSummaryId === log.id && (
                <div className="mt-3">
                  {loadingId === log.id ? (
                    <p className="text-sm text-indigo-500 animate-pulse">
                      ✨ Analyzing your thoughts...
                    </p>
                  ) : (
                    <ul className="bg-indigo-50 border rounded-lg p-3">
                      {log.summary.map((point, i) => (
                        <li key={i} className="flex gap-2 text-sm">
                          <CheckCircle2Icon size={14} className="text-emerald-500 mt-0.5" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default MoodLogger;