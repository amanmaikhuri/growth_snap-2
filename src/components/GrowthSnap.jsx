import { useEffect } from "react";
import { useForm } from "react-hook-form";
import Navbar from "./Navbar";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToSnaps, updateToSnaps } from "../redux/GrowthSlice";
import { Sparkles } from "lucide-react";

const GrowthSnap = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [searchParams, setSearchParams] = useSearchParams();
  const snapId = searchParams.get("snapId");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const allSnaps = useSelector((state) => state.snap.snaps);

  useEffect(() => {
    if (snapId) {
      const existingSnap = allSnaps.find((snap) => snap._id === snapId);
      if (existingSnap) {
        reset(existingSnap);
      }
    }
  }, [snapId, allSnaps, reset]);

  const handleSave = (data) => {
    const snap = {
      ...data,
      createdAt: new Date().toISOString(),
      _id: snapId || Date.now().toString(),
    };

    if (snapId) {
      dispatch(updateToSnaps(snap));
    } else {
      dispatch(addToSnaps(snap));
    }

    reset();
    setSearchParams({});

    // 🌿 slight pause gives emotional closure
    setTimeout(() => navigate("/growth"), 400);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-100 py-6">
      <div className="max-w-[1080px] mx-auto">
        <Navbar />
      </div>

      <div className="max-w-[520px] mx-auto px-4 mt-6">

        {/* HEADER */}
        <div className="text-center mb-6 space-y-2">
          <h2 className="text-2xl font-bold text-indigo-600 flex items-center justify-center gap-2">
            <Sparkles size={20}/> Reflect your day
          </h2>
          <p className="text-sm text-slate-500">
            No pressure. Just be honest with yourself.
          </p>
        </div>

        {/* FORM CARD */}
        <form
          onSubmit={handleSubmit(handleSave)}
          className="bg-white/80 backdrop-blur-lg shadow-xl border rounded-2xl p-5 flex flex-col gap-4"
        >

          {/* WIN */}
          <div>
            <label className="text-sm text-slate-600">
              What went well today?
            </label>
            <input
              type="text"
              placeholder="Even small things count..."
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-200"
              {...register("win", { required: "This helps build awareness" })}
            />
            {errors.win && (
              <p className="text-rose-500 text-xs mt-1">
                {errors.win.message}
              </p>
            )}
          </div>

          {/* CHALLENGE */}
          <div>
            <label className="text-sm text-slate-600">
              What felt difficult?
            </label>
            <input
              type="text"
              placeholder="No judgment here..."
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-200"
              {...register("challenge", { required: "This helps you improve" })}
            />
            {errors.challenge && (
              <p className="text-rose-500 text-xs mt-1">
                {errors.challenge.message}
              </p>
            )}
          </div>

          {/* GOAL */}
          <div>
            <label className="text-sm text-slate-600">
              One small step for tomorrow
            </label>
            <input
              type="text"
              placeholder="Keep it simple..."
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-200"
              {...register("goal", { required: "A direction helps" })}
            />
            {errors.goal && (
              <p className="text-rose-500 text-xs mt-1">
                {errors.goal.message}
              </p>
            )}
          </div>

          {/* MOOD */}
          <div>
            <label className="text-sm text-slate-600">
              How are you feeling right now?
            </label>
            <select
              className="w-full mt-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-200"
              {...register("mood", { required: "Select a mood" })}
            >
              <option value="">Choose gently</option>
              <option>😃 Happy</option>
              <option>🤩 Excited</option>
              <option>😎 Confident</option>
              <option>😌 Calm</option>
              <option>😫 Stressed</option>
              <option>😢 Sad</option>
              <option>😔 Low</option>
            </select>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2.5 rounded-xl font-semibold hover:opacity-90 transition flex items-center justify-center gap-2"
          >
            <Sparkles size={16}/>
            {snapId ? "Update reflection" : "Save this moment"}
          </button>

          {/* subtle reassurance */}
          <p className="text-xs text-center text-slate-400">
            You’re doing better than you think.
          </p>

        </form>
      </div>
    </div>
  );
};

export default GrowthSnap;