import { useState, useEffect, useRef } from "react";
import { Play, Pause, Wind, Brain, Heart, X } from "lucide-react";

const techniques = [
  { id: "breathing", title: "Breathing", icon: <Wind size={20} /> },
  { id: "focus", title: "Focus", icon: <Brain size={20} /> },
  { id: "relax", title: "Relax", icon: <Heart size={20} /> },
];

const sounds = [
  { name: "Rain", src: "/sounds/rain.mp3" },
  { name: "Ocean", src: "/sounds/ocean.mp3" },
  { name: "Forest", src: "/sounds/forest.mp3" },
];

const Meditation = () => {
  const [selected, setSelected] = useState(null);
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [sound, setSound] = useState(sounds[0].src);

  const audioRef = useRef(null);

  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => setSeconds((p) => p + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [running]);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.src = sound;
    running ? audioRef.current.play() : audioRef.current.pause();
  }, [running, sound]);

  const formatTime = () => {
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const exitSession = () => {
    setRunning(false);
    setSeconds(0);
    setSelected(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">

      {/* 🔥 BACKGROUND GLOW */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 via-purple-100 to-slate-100" />

      <div className="absolute w-[500px] h-[500px] bg-indigo-200 opacity-30 rounded-full blur-3xl top-[-100px] left-[-100px]" />
      <div className="absolute w-[400px] h-[400px] bg-purple-200 opacity-30 rounded-full blur-3xl bottom-[-100px] right-[-100px]" />

      {/* CONTENT */}
      <div className="relative z-10 w-full max-w-[700px] px-6 text-center">

        {/* ENTRY */}
        {!selected && (
          <>
            <h1 className="text-3xl md:text-4xl font-semibold text-indigo-700 tracking-tight">
              Pause. Breathe.
            </h1>

            <p className="text-sm text-slate-500 mt-2 mb-8">
              You don’t need to do anything. Just be here.
            </p>

            <div className="grid grid-cols-3 gap-4">
              {techniques.map((t) => (
                <div
                  key={t.id}
                  onClick={() => setSelected(t)}
                  className="bg-white/70 backdrop-blur-md border rounded-2xl p-6 cursor-pointer hover:scale-105 transition"
                >
                  <div className="flex justify-center mb-2 text-indigo-600">
                    {t.icon}
                  </div>
                  <p className="text-sm font-medium text-slate-700">
                    {t.title}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SESSION */}
        {selected && (
          <div className="space-y-8">

            {/* EXIT */}
            <div className="flex justify-end">
              <button onClick={exitSession}>
                <X className="text-slate-400 hover:text-red-500" />
              </button>
            </div>

            {/* TITLE */}
            <h2 className="text-xl font-medium text-indigo-600">
              {selected.title}
            </h2>

            {/* 🔥 HERO BREATHING */}
            <div className="flex justify-center items-center relative h-[250px]">

              <div
                className={`absolute w-40 h-40 rounded-full bg-indigo-300 opacity-60 blur-xl transition-all duration-[4000ms] ${
                  running ? "scale-125" : "scale-75"
                }`}
              />

              <div
                className={`w-28 h-28 rounded-full bg-indigo-400 transition-all duration-[4000ms] ${
                  running ? "scale-125" : "scale-75"
                }`}
              />

            </div>

            {/* TIMER */}
            <div className="text-4xl font-light text-indigo-700 tracking-widest">
              {formatTime()}
            </div>

            {/* SOUND SELECTOR */}
            <div className="flex justify-center gap-2 flex-wrap">
              {sounds.map((s) => (
                <button
                  key={s.name}
                  onClick={() => setSound(s.src)}
                  className={`px-3 py-1 text-xs rounded-full ${
                    sound === s.src
                      ? "bg-indigo-200 text-indigo-700"
                      : "bg-white/60"
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>

            {/* CONTROLS */}
            <div className="flex justify-center gap-4">

              {!running ? (
                <button
                  onClick={() => setRunning(true)}
                  className="bg-indigo-600 text-white px-5 py-2 rounded-full flex gap-2 items-center shadow-md"
                >
                  <Play size={16}/> Start
                </button>
              ) : (
                <button
                  onClick={() => setRunning(false)}
                  className="bg-red-500 text-white px-5 py-2 rounded-full flex gap-2 items-center shadow-md"
                >
                  <Pause size={16}/> Pause
                </button>
              )}

              <button
                onClick={() => {
                  setRunning(false);
                  setSeconds(0);
                }}
                className="px-5 py-2 rounded-full border"
              >
                Reset
              </button>

            </div>

            <audio ref={audioRef} loop />

          </div>
        )}
      </div>
    </div>
  );
};

export default Meditation;