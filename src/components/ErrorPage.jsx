import { useNavigate } from "react-router-dom";
import { ArrowLeft, Home, Sparkles } from "lucide-react";

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-100 px-4">

      <div className="max-w-md w-full text-center space-y-6">

        {/* Soft Icon */}
        <div className="flex justify-center">
          <div className="bg-white/80 backdrop-blur-lg shadow-md p-4 rounded-full">
            <Sparkles className="text-indigo-500" size={28} />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-bold text-slate-800">
          You seem a little lost
        </h1>

        {/* Subtext */}
        <p className="text-slate-500 text-sm leading-relaxed">
          The page you’re looking for isn’t here anymore.
          <br />
          But that’s okay — let’s guide you back.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">

          <button
            onClick={() => navigate("/")}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition"
          >
            <Home size={16} />
            Take me home
          </button>

          <button
            onClick={() => navigate(-1)}
            className="border border-slate-200 px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-100 transition"
          >
            <ArrowLeft size={16} />
            Go back
          </button>

        </div>

        {/* Gentle reassurance */}
        <p className="text-xs text-slate-400">
          You didn’t do anything wrong.
        </p>

      </div>
    </div>
  );
};

export default ErrorPage;