import { useForm } from "react-hook-form";
import { useState } from "react";
import { Loader2, Copy, Sparkles } from "lucide-react";
import { toast } from "react-hot-toast";

// 🔹 Stopwords
const stopWords = new Set([
  "the","is","in","at","of","a","and","to","it","that","this","on","for","with",
  "as","was","but","be","are","have","had","you","i","he","she","they","we"
]);

function smartSummarise(text) {
  const cleanText = text.replace(/\n/g, " ");

  const sentences = cleanText
    .split(/[.!?]/)
    .map(s => s.trim())
    .filter(s => s.length > 20);

  if (sentences.length === 0) {
    return {
      paragraph: "Try adding a bit more detail so I can understand you better.",
      bullets: []
    };
  }

  const wordFreq = {};

  cleanText
    .toLowerCase()
    .split(/\W+/)
    .filter(word => word && !stopWords.has(word))
    .forEach(word => {
      wordFreq[word] = (wordFreq[word] || 0) + 1;
    });

  const scored = sentences.map(sentence => {
    const words = sentence.toLowerCase().split(/\W+/);
    let score = 0;

    words.forEach(word => {
      if (wordFreq[word]) score += wordFreq[word];
    });

    return { sentence, score };
  });

  const top = scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(s => s.sentence);

  return {
    paragraph: top.join(". ") + ".",
    bullets: top
  };
}

const AiSummariser = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data) => {
    if (!data.text.trim()) return;

    setLoading(true);
    setSummary(null);

    try {
      await new Promise(res => setTimeout(res, 600));
      const result = smartSummarise(data.text);
      setSummary(result);
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-100 py-10">
      <div className="max-w-2xl mx-auto px-4 space-y-8">

        {/* HEADER */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent flex items-center justify-center gap-2">
            <Sparkles size={22}/> Calm Summariser
          </h2>
          <p className="text-slate-500 text-sm">
            Drop your thoughts. Get clarity in return.
          </p>
        </div>

        {/* INPUT */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl p-6 border border-slate-200 flex flex-col gap-4"
        >
          <textarea
            rows={6}
            placeholder="What's on your mind today..."
            className="w-full border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 p-4 rounded-xl resize-none transition text-sm text-slate-700"
            {...register("text", {
              required: "Write something first",
              minLength: {
                value: 20,
                message: "Just a little more detail will help",
              },
            })}
          />

          {errors.text && (
            <p className="text-rose-500 text-xs">
              {errors.text.message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={16} />
                Understanding your thoughts...
              </>
            ) : (
              <>
                <Sparkles size={16}/>
                Find clarity
              </>
            )}
          </button>
        </form>

        {/* OUTPUT */}
        {summary && (
          <div className="bg-white/80 backdrop-blur-lg shadow-lg border border-slate-200 rounded-2xl p-6 relative transition">

            {/* Copy */}
            <button
              onClick={() => {
                navigator.clipboard.writeText(summary.paragraph);
                toast.success("Copied to clipboard");
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-indigo-600 transition"
            >
              <Copy size={16}/>
            </button>

            <h3 className="text-lg font-semibold text-indigo-700 mb-3 flex items-center gap-2">
              <Sparkles size={18}/> Your clarity
            </h3>

            {/* Paragraph */}
            <p className="text-slate-700 text-sm leading-relaxed mb-4">
              {summary.paragraph}
            </p>

            {/* Bullets */}
            <ul className="space-y-2">
              {summary.bullets.map((point, i) => (
                <li key={i} className="text-sm text-slate-600 flex gap-2">
                  <span className="text-emerald-500 mt-1">•</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default AiSummariser;