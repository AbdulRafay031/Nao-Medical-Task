"use client";

export default function SpeakButton({
  disabled, onClick,
}: { disabled?: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="px-4 py-2 rounded-lg border bg-white hover:bg-slate-50 disabled:opacity-50"
    >
      🔊 Speak Translation
    </button>
  );
}
