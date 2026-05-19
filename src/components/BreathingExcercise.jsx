import { useState, useEffect, useRef } from "react";
import { Wind, Play, Pause, X } from "lucide-react";
import toast from "react-hot-toast";

/* ---------------- IndexedDB ---------------- */

const DB_NAME = "BreathingDB";
const STORE = "audio";

const openDB = () =>
  new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      req.result.createObjectStore(STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });

const saveAudio = async (file) => {
  const db = await openDB();
  const tx = db.transaction(STORE, "readwrite");
  tx.objectStore(STORE).put(file, "custom");
};

const getAudio = async () => {
  const db = await openDB();
  const tx = db.transaction(STORE, "readonly");
  return new Promise((res) => {
    const req = tx.objectStore(STORE).get("custom");
    req.onsuccess = () => res(req.result);
  });
};

/* ---------------- BREATHING ---------------- */

const techniques = [
  { name: "Box", pattern: [{ l: "Inhale", d: 4 }, { l: "Hold", d: 4 }, { l: "Exhale", d: 4 }, { l: "Hold", d: 4 }] },
  { name: "4-7-8", pattern: [{ l: "Inhale", d: 4 }, { l: "Hold", d: 7 }, { l: "Exhale", d: 8 }] },
  { name: "Calm Rhythm", pattern: [{ l: "Inhale", d: 5 }, { l: "Exhale", d: 5 }] },
  { name: "Deep Cycle", pattern: [{ l: "Inhale", d: 5 }, { l: "Hold", d: 3 }, { l: "Exhale", d: 7 }] },
];

const defaultSounds = [
  { name: "Rain", src: "/sounds/light_rain.mp3" },
  { name: "Ocean", src: "/sounds/ocean_waves.mp3" },
  { name: "Forest", src: "/sounds/forest.mp3" },
];

const BreathingExercise = () => {
  const [selected, setSelected] = useState(null);
  const [running, setRunning] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);

  const [sound, setSound] = useState(defaultSounds[0].src);
  const [customSound, setCustomSound] = useState(null);

  const audioRef = useRef(null);
  const intervalRef = useRef(null);

  /* 🔊 Load saved audio */
  useEffect(() => {
    getAudio().then((file) => {
      if (file) {
        const url = URL.createObjectURL(file);
        setCustomSound(url);
        setSound(url);
      }
    });
  }, []);

  /* 🔊 Sound control */
  useEffect(() => {
    if (!audioRef.current) return;

    audioRef.current.src = sound;

    if (running) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [running, sound]);

  const stopSound = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
  };

  /* 🔁 Breathing loop */
  useEffect(() => {
    if (!running || !selected) return;

    const pattern = selected.pattern;

    const runStep = (index) => {
      const step = pattern[index];
      setStepIndex(index);
      setTimeLeft(step.d);

      let remaining = step.d;

      intervalRef.current = setInterval(() => {
        remaining--;
        setTimeLeft(remaining);

        if (remaining <= 0) {
          clearInterval(intervalRef.current);
          runStep((index + 1) % pattern.length);
        }
      }, 1000);
    };

    runStep(0);

    return () => clearInterval(intervalRef.current);
  }, [running, selected]);

  /* 🎧 Upload custom audio */
  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      toast.error("Max 10MB allowed");
      return;
    }

    await saveAudio(file);

    const url = URL.createObjectURL(file);
    setCustomSound(url);
    setSound(url);

    toast.success("Custom sound saved");
  };

  /* 🚪 Exit */
  const exit = () => {
    setRunning(false);
    clearInterval(intervalRef.current);
    stopSound();
    setSelected(null);
    setStepIndex(0);
  };

  const currentLabel = selected?.pattern[stepIndex]?.l;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100">

      <div className="w-full max-w-[900px] px-6 text-center">

        {/* ENTRY */}
        {!selected && (
          <>
            <h1 className="text-3xl text-indigo-700 font-semibold">
              Guided Breathing
            </h1>

            <p className="text-sm text-slate-500 mt-2 mb-6">
              Choose a rhythm to calm your mind
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {techniques.map((t) => (
                <div
                  key={t.name}
                  onClick={() => setSelected(t)}
                  className="bg-white/70 backdrop-blur-lg border rounded-2xl p-5 cursor-pointer hover:scale-105 transition"
                >
                  <Wind className="mx-auto mb-2 text-indigo-600" />
                  <p className="text-sm">{t.name}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SESSION */}
        {selected && (
          <div className="space-y-6">

            {/* EXIT */}
            <div className="flex justify-end">
              <button onClick={exit}>
                <X />
              </button>
            </div>

            <h2 className="text-xl text-indigo-600">
              {selected.name}
            </h2>

            {/* ANIMATION */}
            <div className="flex justify-center items-center h-[250px]">
              <div
                className={`w-36 h-36 rounded-full bg-indigo-400 transition-all ${
                  running ? "scale-125" : "scale-75"
                }`}
                style={{ transitionDuration: `${timeLeft}s` }}
              />
            </div>

            {/* LABEL */}
            <div className="text-2xl text-indigo-700">
              {currentLabel}
            </div>

            {/* TIMER */}
            <div className="text-lg text-slate-500">
              {timeLeft}s
            </div>

            {/* SOUND SELECT */}
            <div className="flex justify-center gap-2 flex-wrap">
              {defaultSounds.map((s) => (
                <button
                  key={s.name}
                  onClick={() => setSound(s.src)}
                  className={`px-3 py-1 rounded-full text-xs ${
                    sound === s.src
                      ? "bg-indigo-200 text-indigo-700"
                      : "bg-white/60"
                  }`}
                >
                  {s.name}
                </button>
              ))}

              {customSound && (
                <button
                  onClick={() => setSound(customSound)}
                  className="px-3 py-1 rounded-full text-xs bg-green-200"
                >
                  Custom
                </button>
              )}
            </div>

            {/* UPLOAD */}
            <input
              type="file"
              accept="audio/*"
              onChange={handleUpload}
              className="text-xs"
            />

            {/* CONTROLS */}
            <div className="flex justify-center gap-4">
              {!running ? (
                <button
                  onClick={() => setRunning(true)}
                  className="bg-indigo-600 text-white px-5 py-2 rounded-full flex gap-2 items-center"
                >
                  <Play size={16}/> Start
                </button>
              ) : (
                <button
                  onClick={() => setRunning(false)}
                  className="bg-red-500 text-white px-5 py-2 rounded-full flex gap-2 items-center"
                >
                  <Pause size={16}/> Pause
                </button>
              )}

              <button
                onClick={stopSound}
                className="bg-gray-200 px-4 py-2 rounded-full text-sm"
              >
                Stop Sound
              </button>
            </div>

            <audio ref={audioRef} loop />

          </div>
        )}
      </div>
    </div>
  );
};

export default BreathingExercise;