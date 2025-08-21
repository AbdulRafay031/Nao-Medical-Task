import { useState, useCallback } from "react";

export function useTranslator(inputLang: string, outputLang: string) {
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

        const data: { translation?: string; error?: string } = await res.json();
        if (!res.ok) {
          throw new Error(data.error || "Translation failed");
        }

        return data.translation ?? "";
      } catch (err) {
        const message = err instanceof Error ? err.message : "Translation failed";
        console.error("Translation error:", err);
        setError(message);
        return "";
      }
    },
    [inputLang, outputLang]
  );

  return { ready: true, error, translate };
}
