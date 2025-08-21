export default function TranscriptBox({
  title, text, loading = false,
}: { title: string; text: string; loading?: boolean }) {
  return (
    <div className="flex-1 border rounded-xl p-4 bg-white shadow-sm">
      <div className="text-xs uppercase tracking-wide text-slate-500 mb-2">{title}</div>
      <div className="whitespace-pre-wrap min-h-[120px]">
        {text || (loading ? "Loading…" : "—")}
      </div>
    </div>
  );
}
