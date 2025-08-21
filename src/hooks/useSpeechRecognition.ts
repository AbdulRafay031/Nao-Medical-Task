"use client";

import { useCallback, useEffect, useRef, useState } from "react";


interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onend: (() => void) | null;
}

interface SpeechRecognitionEvent extends Event {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}


declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition;
    webkitSpeechRecognition: new () => SpeechRecognition;
  }
}

export function useSpeechRecognition(langBcp47: string) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [finalText, setFinalText] = useState("");
  const [interimText, setInterimText] = useState("");

  const recRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    setSupported(!!SR);
    if (!SR) return;

    const rec = new SR();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = langBcp47;

    rec.onresult = (e: SpeechRecognitionEvent) => {
      let interim = "";
      let final = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const tr = e.results[i][0].transcript;
        if (e.results[i].isFinal) final += tr + " ";
        else interim += tr;
      }
      if (final) setFinalText((prev) => (prev + final).trim());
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
