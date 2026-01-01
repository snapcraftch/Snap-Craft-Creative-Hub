
import { GoogleGenAI, Type } from "@google/genai";
import { Category, GeminiAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeCategory = async (category: Category): Promise<GeminiAnalysis> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze the creative direction and styling for a premium fashion portfolio category: "${category}". Provide a creative description of the aesthetic, 3 specific styling tips for a photoshoot, and a one-word "vibe".`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          aesthetic: { type: Type.STRING },
          stylingTips: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          vibe: { type: Type.STRING }
        },
        required: ["aesthetic", "stylingTips", "vibe"]
      }
    }
  });

  try {
    return JSON.parse(response.text.trim()) as GeminiAnalysis;
  } catch (e) {
    return {
      aesthetic: "An elegant blend of contemporary fashion and timeless artistry.",
      stylingTips: ["Focus on natural lighting", "Emphasize textures", "Capture candid movements"],
      vibe: "Sophisticated"
    };
  }
};
