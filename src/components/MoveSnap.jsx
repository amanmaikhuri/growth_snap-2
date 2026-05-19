import { useEffect, useRef, useState } from "react";
import { Droplets, Footprints } from "lucide-react";
import toast from "react-hot-toast";

// 🔥 IndexedDB
const DB = "MoveSnapDB";
const STORE = "audio";

const openDB = () =>
  new Promise((res, rej) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => res(req.result);
    req.onerror = () => rej(req.error);
  });

const saveAudio = async (file) => {
  const db = await openDB();
  const tx = db.transaction(STORE, "readwrite");
  tx.objectStore(STORE).put(file, "sound");
};

const getAudio = async () => {
  const db = await openDB();
  const tx = db.transaction(STORE, "readonly");
  return new Promise((res) => {
    const req = tx.objectStore(STORE).get("sound");
    req.onsuccess = () => res(req.result);
  });
};

const MoveSnap = () => {
  const [waterInterval, setWaterInterval] = useState("1"); // minutes
  const [walkInterval, setWalkInterval] = useState("1");

  const [enableWater, setEnableWater] = useState(true);
  const [enableWalk, setEnableWalk] = useState(true);

  const [running, setRunning] = useState(false);

  const [lastWater, setLastWater] = useState(Date.now());
  const [lastWalk, setLastWalk] = useState(Date.now());

  const [waterCountdown, setWaterCountdown] = useState(0);
  const [walkCountdown, setWalkCountdown] = useState(0);

  const [audioSrc, setAudioSrc] = useState(null);
  const audioRef = useRef(null);

  // 🔊 Load audio
  useEffect(() => {
    getAudio().then((file) => {
      if (file) setAudioSrc(URL.createObjectURL(file));
    });
  }, []);

  const playSound = () => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = 0;
    audioRef.current.play().catch(() => {});
  };

  const stopSound = () => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
  };

  // 🔁 Reminder engine (separate)
  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      const now = Date.now();

      const waterMs = Number(waterInterval) * 60 * 1000;
      const walkMs = Number(walkInterval) * 60 * 1000;

      if (enableWater && now - lastWater >= waterMs) {
        toast("💧 Drink water");
        playSound();
        setLastWater(now);
      }

      if (enableWalk && now - lastWalk >= walkMs) {
        toast("🚶 Walk time");
        playSound();
        setLastWalk(now);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [running, enableWater, enableWalk, lastWater, lastWalk]);

  // ⏳ Countdown
  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      const now = Date.now();

      const waterMs = Number(waterInterval) * 60 * 1000;
      const walkMs = Number(walkInterval) * 60 * 1000;

      if (enableWater) {
        setWaterCountdown(Math.max(0, waterMs - (now - lastWater)));
      }

      if (enableWalk) {
        setWalkCountdown(Math.max(0, walkMs - (now - lastWalk)));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [running, enableWater, enableWalk, lastWater, lastWalk]);

  const format = (ms) => {
    const sec = Math.floor(ms / 1000);
    return `${Math.floor(sec / 60)}:${(sec % 60)
      .toString()
      .padStart(2, "0")}`;
  };

  // 🎧 Upload
  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      toast.error("Max 10MB allowed");
      return;
    }

    await saveAudio(file);
    setAudioSrc(URL.createObjectURL(file));
    toast.success("Sound saved");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-purple-100">

      <div className="w-full max-w-[600px] p-6 space-y-6 text-center">

        <h1 className="text-2xl font-semibold text-indigo-700">
          MoveSnap Control
        </h1>

        <div className="bg-white p-5 rounded-xl space-y-4">

          {/* WATER */}
          <div className="flex justify-between items-center">
            <label className="flex gap-2 items-center">
              <input
                type="checkbox"
                checked={enableWater}
                onChange={() => setEnableWater(!enableWater)}
              />
              <Droplets size={18}/> Water
            </label>

            <input
              value={waterInterval}
              onChange={(e) => setWaterInterval(e.target.value)}
              className="w-16 border text-center"
            />
          </div>

          {/* WALK */}
          <div className="flex justify-between items-center">
            <label className="flex gap-2 items-center">
              <input
                type="checkbox"
                checked={enableWalk}
                onChange={() => setEnableWalk(!enableWalk)}
              />
              <Footprints size={18}/> Walk
            </label>

            <input
              value={walkInterval}
              onChange={(e) => setWalkInterval(e.target.value)}
              className="w-16 border text-center"
            />
          </div>

          {/* COUNTDOWN */}
          <div className="text-sm text-gray-600">
            {enableWater && `💧 ${format(waterCountdown)} `}
            {enableWalk && `| 🚶 ${format(walkCountdown)}`}
          </div>

          {/* CONTROLS */}
          <button
            onClick={() => setRunning(!running)}
            className="w-full bg-indigo-600 text-white py-2 rounded"
          >
            {running ? "Stop" : "Start"}
          </button>

          <button
            onClick={stopSound}
            className="bg-gray-200 px-3 py-1 rounded"
          >
            Stop Sound
          </button>

          <input type="file" accept="audio/*" onChange={handleUpload} />

        </div>

        <audio ref={audioRef} src={audioSrc} />
      </div>
    </div>
  );
};

export default MoveSnap;