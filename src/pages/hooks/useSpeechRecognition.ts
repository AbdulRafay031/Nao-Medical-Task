"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// type SR = typeof window extends any ? (window & { webkitSpeechRecognition?: any })["webkitSpeechRecognition"] : any;

export function useSpeechRecognition(langBcp47: string) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [finalText, setFinalText] = useState("");      // committed transcript
  const [interimText, setInterimText] = useState("");  // live partial

  const recRef = useRef<any>(null);

  useEffect(() => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    setSupported(!!SR);
    if (!SR) return;

    const rec = new SR();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = langBcp47;
    rec.onresult = (e: any) => {
      let interim = "";
      let final = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const tr = e.results[i][0].transcript;
        if (e.results[i].isFinal) final += tr + " ";
        else interim += tr;
      }
      if (final) setFinalText(prev => (prev + final).trim());
      setInterimText(interim);
    };
    rec.onend = () => setListening(false);
    recRef.current = rec;

    return () => rec.stop();
  }, [langBcp47]);

  const start = useCallback(() => {
    if (!recRef.current) return;
    setFinalText("");
    setInterimText("");
    recRef.current.lang = langBcp47;
    recRef.current.start();
    setListening(true);
  }, [langBcp47]);

  const stop = useCallback(() => {
    if (!recRef.current) return;
    recRef.current.stop();
    setListening(false);
  }, []);

  return { supported, listening, start, stop, finalText, interimText, setFinalText };
}
