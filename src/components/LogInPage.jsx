import { useState } from "react";
import image from "../assets/girlinnature.jpeg";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Sparkles } from "lucide-react";

const LogInPage = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const watchedUsername = watch("username");

  const [name, setName] = useState("");

  function submitData(data) {
    setName(data.username);
    navigate("/home");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-100 flex items-center justify-center px-4">

      <div className="max-w-4xl w-full grid md:grid-cols-2 bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden">

        {/* LEFT - VISUAL */}
        <div className="relative hidden md:block">
          <img
            src={image}
            alt="calm nature"
            className="h-full w-full object-cover opacity-80"
          />

          <div className="absolute inset-0 flex flex-col justify-center px-6 text-white bg-black/20">
            <h2 className="text-2xl font-semibold">
              Welcome back
            </h2>

            <p className="text-sm mt-2">
              Take a moment. Then continue your journey.
            </p>

            {watchedUsername && (
              <p className="mt-3 text-purple-200 font-medium">
                {watchedUsername}
              </p>
            )}
          </div>
        </div>

        {/* RIGHT - FORM */}
        <div className="p-6 flex flex-col justify-center space-y-5">

          <div className="text-center space-y-1">
            <h2 className="text-xl font-semibold text-indigo-600 flex items-center justify-center gap-2">
              <Sparkles size={18}/> Sign in
            </h2>
            <p className="text-xs text-slate-500">
              Continue where you left off
            </p>
          </div>

          <form
            onSubmit={handleSubmit(submitData)}
            className="flex flex-col gap-4"
          >

            {/* USERNAME */}
            <div>
              <input
                type="text"
                placeholder="Your name"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-200 text-sm"
                {...register("username", {
                  required: "Enter your name",
                  minLength: 3,
                })}
              />
              {errors.username && (
                <p className="text-rose-500 text-xs mt-1">
                  {errors.username.message}
                </p>
              )}
            </div>

            {/* PASSWORD */}
            <div>
              <input
                type="password"
                placeholder="Password"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-200 text-sm"
                {...register("password", {
                  required: "Enter password",
                  minLength: 6,
                })}
              />
              {errors.password && (
                <p className="text-rose-500 text-xs mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* CTA */}
            <button
              type="submit"
              className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2.5 rounded-lg font-medium hover:opacity-90 transition"
            >
              Continue gently
            </button>

          </form>

          <p className="text-xs text-center text-slate-400">
            You’re doing better than you think.
          </p>

        </div>
      </div>
    </div>
  );
};

export default LogInPage;