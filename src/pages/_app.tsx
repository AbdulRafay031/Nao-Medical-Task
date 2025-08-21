// pages/_app.tsx
import "../styles/globals.css";
import type { AppProps } from "next/app";
import Header from "../components/Header";

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* ✅ header on every page */}
      <Header />

      <main className="flex-1 max-w-5xl mx-auto px-4 py-6">
        <Component {...pageProps} />
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-6 text-xs text-slate-500">
        This prototype runs entirely in your browser.
      </footer>
    </div>
  );
}
