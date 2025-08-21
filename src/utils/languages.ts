// UI language list + NLLB codes (subset; add more as needed)
export type Lang = { ui: string; bcp47: string; nllb: string };

export const LANGS: Lang[] = [
  { ui: "English", bcp47: "en-US", nllb: "eng_Latn" },
  { ui: "Spanish", bcp47: "es-ES", nllb: "spa_Latn" },
  { ui: "Urdu",    bcp47: "ur-PK", nllb: "urd_Arab" },
  { ui: "Arabic",  bcp47: "ar-SA", nllb: "arb_Arab" },
  { ui: "French",  bcp47: "fr-FR", nllb: "fra_Latn" },
  { ui: "German",  bcp47: "de-DE", nllb: "deu_Latn" },
  { ui: "Chinese", bcp47: "zh-CN", nllb: "zho_Hans" },
  { ui: "Hindi",   bcp47: "hi-IN", nllb: "hin_Deva" },
];

export const getByUi = (name: string) => LANGS.find(l => l.ui === name)!;
