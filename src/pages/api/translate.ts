import type { NextApiRequest, NextApiResponse } from "next";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY as string);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).end();

  try {
    const { text, sourceUi, targetUi } = req.body as {
      text: string;
      sourceUi: string;
      targetUi: string;
    };

    if (!text || !sourceUi || !targetUi) {
      return res.status(400).json({ error: "Missing input values" });
    }

    const prompt = `Translate from ${sourceUi} to ${targetUi}:\n\n${text}`;

    let result;
    try {
      result = await model.generateContent(prompt);
    } catch (error: unknown) {
      if (error instanceof Error && error.message.includes("429")) {
        console.warn("Rate limit hit. Retrying after delay...");
        await new Promise((r) => setTimeout(r, 22000));
        result = await model.generateContent(prompt);
      } else {
        throw error;
      }
    }

    const translation = result.response.text();
    return res.status(200).json({ translation });
  } catch (error) {
    console.error("Gemini error:", error);
    return res.status(500).json({ error: "Translation failed" });
  }
}
