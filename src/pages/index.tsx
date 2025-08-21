"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import LanguageSelector from "@/components/LanguageSelector";
import TranscriptBox from "@/components/TranscriptBox";
import RecorderButton from "@/components/RecorderButton";
import SpeakButton from "@/components/SpeakButton";
import { useSpeechRecognition } from "./hooks/useSpeechRecognition";
import { useTranslator } from "./hooks/useTranslator";
import { getByUi } from "./utils/languages";
import { speak } from "./utils/tts";

export default function Page() {
  const [inputLang, setInputLang] = useState("Spanish");
  const [outputLang, setOutputLang] = useState("English");

  const { supported, listening, start, stop, finalText, interimText, setFinalText } =
    useSpeechRecognition(getByUi(inputLang).bcp47);

  const { ready, error, translate } = useTranslator(inputLang, outputLang);

  const [translated, setTranslated] = useState("");
  const [isTranslating, setIsTranslating] = useState(false);

  const combinedText = useMemo(
    () => (finalText + (interimText ? " " + interimText : "")).trim(),
    [finalText, interimText]
  );

  // debounce translation
  const debRef = useRef<NodeJS.Timeout | null>(null);
  useEffect(() => {
    if (!ready) return;
    if (!combinedText) {
      setTranslated("");
      return;
    }
    if (debRef.current) clearTimeout(debRef.current);
    debRef.current = setTimeout(async () => {
      setIsTranslating(true);
      const out = await translate(combinedText);
      setTranslated(out);
      setIsTranslating(false);
    }, 400);
  }, [combinedText, ready, translate]);

  // reset when language changes
  useEffect(() => {
    setFinalText("");
    setTranslated("");
  }, [inputLang, outputLang, setFinalText]);

  const handleSpeak = () => speak(translated, getByUi(outputLang).bcp47);

  return (
    <div className="flex flex-col gap-6">
      {/* Language selectors */}
      <section className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <LanguageSelector label="Input" value={inputLang} onChange={setInputLang} />
        <LanguageSelector label="Output" value={outputLang} onChange={setOutputLang} />
      </section>

      {/* Controls */}
      <section className="flex items-center gap-3 flex-wrap">
        <RecorderButton
          supported={supported}
          listening={listening}
          onStart={start}
          onStop={stop}
        />
        <SpeakButton disabled={!translated} onClick={handleSpeak} />
        <div className="text-xs text-slate-500">
          {ready ? "✅ Ready" : "⏳ Loading…"}{" "}
          {isTranslating && <span className="ml-1 animate-pulse">• Translating…</span>}
          {error && <span className="text-red-600 ml-2">{error}</span>}
        </div>
      </section>

      {/* Transcripts */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100 p-[1px] shadow-sm">
          <TranscriptBox
            title={`🎤 Original (${inputLang})`}
            text={combinedText}
            loading={!supported}
          />
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-blue-100 p-[1px] shadow-sm">
          <TranscriptBox
            title={`🌐 Translated (${outputLang})`}
            text={translated}
            loading={!ready}
          />
        </div>
      </section>
    </div>
  );
}
