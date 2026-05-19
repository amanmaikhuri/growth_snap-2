import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { Send, Plus, Loader2, Sparkles } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const MessageBubble = ({ msg }) => (
  <div
    className={`p-3 rounded-2xl max-w-[75%] whitespace-pre-wrap text-sm ${
      msg.role === "user"
        ? "bg-indigo-100 self-end"
        : "bg-white border self-start"
    }`}
  >
    <p className="text-slate-700">{msg.content}</p>
  </div>
);

const Shreeya = () => {
  const [input, setInput] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔥 better default role
  const [aiRole, setAIRole] = useState(
    "You are a calm, supportive companion who helps users reflect, think clearly, and feel less overwhelmed."
  );

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = { role: "user", content: input };

    // 🔥 FIX: compute updated history BEFORE API
    const updatedHistory = [...chatHistory, userMessage];

    setChatHistory(updatedHistory);
    setInput("");
    setLoading(true);

    try {
      const response = await axios.post(`${API_URL}/api/chat`, {
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: aiRole },
          ...updatedHistory,
        ],
      });

      const aiMessage = response?.data?.message;

      if (aiMessage?.content) {
        setChatHistory((prev) => [...prev, aiMessage]);
      } else {
        throw new Error("Invalid AI response");
      }
    } catch (err) {
      console.error(err);
      setChatHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Something didn’t go right. Try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleNewChat = () => {
    setChatHistory([]);
    setInput("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-100 flex flex-col">

      {/* HEADER */}
      <div className="max-w-[900px] mx-auto w-full px-4 py-3 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-indigo-600 flex items-center gap-2">
          <Sparkles size={16}/> Shreeya
        </h2>

        <button
          onClick={handleNewChat}
          className="text-sm text-slate-500 hover:text-indigo-600 flex items-center gap-1"
        >
          <Plus size={16}/> New
        </button>
      </div>

      {/* CHAT */}
      <div className="flex-1 max-w-[900px] mx-auto w-full px-4 pb-4 flex flex-col">

        <div className="flex-1 overflow-auto space-y-4 bg-white/80 backdrop-blur rounded-2xl p-4">

          {/* EMPTY STATE */}
          {chatHistory.length === 0 && (
            <div className="text-center text-slate-400 mt-20">
              You can talk about anything.
              <br />
              I’m here to listen.
            </div>
          )}

          {chatHistory.map((msg, i) => (
            <MessageBubble key={i} msg={msg} />
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <Loader2 className="animate-spin" size={16} />
              Thinking...
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* INPUT */}
        <div className="relative mt-4">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Say anything that's on your mind..."
            className="w-full p-3 pr-12 rounded-xl border border-slate-200 resize-none focus:ring-2 focus:ring-indigo-200"
            rows={1}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />

          <button
            onClick={handleSend}
            disabled={loading}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-indigo-600 hover:text-indigo-800 disabled:opacity-50"
          >
            <Send size={18} />
          </button>
        </div>

      </div>
    </div>
  );
};

export default Shreeya;