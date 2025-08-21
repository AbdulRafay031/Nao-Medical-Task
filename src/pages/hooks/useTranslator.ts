// src/hooks/useTranslator.ts
import { useState, useCallback } from "react";

export function useTranslator(inputLang: string, outputLang: string) {
  const [ready, setReady] = useState(true); // always ready since backend handles Gemini
  const [error, setError] = useState<string | null>(null);

  const translate = useCallback(
    async (text: string): Promise<string> => {
      try {
        const res = await fetch("/api/translate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text,
            sourceUi: inputLang,
            targetUi: outputLang,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Translation failed");
        }

        return data.translation;
      } catch (err: any) {
        console.error("Translation error:", err);
        setError(err.message || "Translation failed");
        return "";
      }
    },
    [inputLang, outputLang]
  );

  return { ready, error, translate };
}
