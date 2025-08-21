"use client";

export default function RecorderButton({
  listening, supported, onStart, onStop,
}: { listening: boolean; supported: boolean; onStart: () => void; onStop: () => void }) {
  if (!supported) {
    return <div className="text-sm text-red-600">Speech recognition not supported in this browser.</div>;
  }
  return (
    <button
      onClick={listening ? onStop : onStart}
      className={`px-5 py-3 rounded-xl text-white ${listening ? "bg-red-600" : "bg-blue-600"} shadow`}
      aria-pressed={listening}
    >
      {listening ? "Stop" : "Start"} Listening 🎙️
    </button>
  );
}
