"use client";
import { LANGS } from "@/pages/utils/languages";

export default function LanguageSelector({
  label, value, onChange,
}: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-slate-600">{label}</span>
      <select
        className="px-3 py-2 border rounded-md bg-white"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {LANGS.map((l) => (
          <option key={l.ui} value={l.ui}>{l.ui}</option>
        ))}
      </select>
    </div>
  );
}
