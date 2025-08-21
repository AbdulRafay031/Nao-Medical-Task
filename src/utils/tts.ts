export function speak(text: string, bcp47: string) {
  if (typeof window === "undefined") return;
  const synth = window.speechSynthesis;
  if (!synth) return alert("Speech Synthesis not supported in this browser.");
  const u = new SpeechSynthesisUtterance(text);
  u.lang = bcp47;
  synth.cancel(); 
  synth.speak(u);
}
