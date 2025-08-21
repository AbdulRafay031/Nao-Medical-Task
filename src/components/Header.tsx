export default function Header() {
  return (
    <header className="sticky top-0 z-10 bg-white border-b shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <h1 className="font-semibold text-lg flex items-center gap-2">
          🏥 Healthcare Translator
        </h1>
        <p className="text-xs text-slate-500">
          All on-device
        </p>
      </div>
    </header>
  );
}
