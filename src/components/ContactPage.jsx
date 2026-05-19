import { useState } from "react";
import { Loader2, Send, CheckCircle2, Mail } from "lucide-react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setStatus({
        loading: false,
        success: false,
        error: "Just a few details are missing",
      });
      return;
    }

    try {
      setStatus({ loading: true, success: false, error: "" });

      await new Promise((res) => setTimeout(res, 1000));

      setStatus({ loading: false, success: true, error: "" });

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch {
      setStatus({
        loading: false,
        success: false,
        error: "Something didn’t go through. Try again gently.",
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-100 py-12">
      <div className="max-w-xl mx-auto px-4 space-y-8">

        {/* HEADER */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent flex items-center justify-center gap-2">
            <Mail size={22}/> Let’s connect
          </h2>

          <p className="text-slate-500 text-sm">
            Share what’s on your mind — I’ll get back to you.
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl p-6 border border-slate-200 flex flex-col gap-4"
        >

          <input
            type="text"
            name="name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            className="border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 p-3 rounded-xl transition text-sm"
          />

          <input
            type="email"
            name="email"
            placeholder="Your email"
            value={formData.email}
            onChange={handleChange}
            className="border border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 p-3 rounded-xl transition text-sm"
          />

          <textarea
            name="message"
            rows="4"
            placeholder="Write freely… no pressure"
            value={formData.message}
            onChange={handleChange}
            className="border border-slate-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 p-3 rounded-xl transition text-sm resize-none"
          />

          <button
            type="submit"
            disabled={status.loading}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition"
          >
            {status.loading ? (
              <>
                <Loader2 className="animate-spin" size={16} />
                Sending your message…
              </>
            ) : (
              <>
                <Send size={16}/>
                Send gently
              </>
            )}
          </button>

          {/* reassurance */}
          <p className="text-xs text-slate-400 text-center mt-1">
            I usually respond within 24–48 hours.
          </p>

        </form>

        {/* SUCCESS */}
        {status.success && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-2 text-emerald-700 text-sm justify-center">
            <CheckCircle2 size={18}/>
            Your message has been received. I’ll get back to you soon.
          </div>
        )}

        {/* ERROR */}
        {status.error && (
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-rose-600 text-sm text-center">
            {status.error}
          </div>
        )}

      </div>
    </div>
  );
};

export default ContactPage;