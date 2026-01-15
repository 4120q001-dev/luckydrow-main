
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateGroupNames = async (count: number): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate ${count} creative, professional, and fun corporate team names. Themes could be space, animals, mountains, or tech. Return as a plain JSON array of strings.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    const names = JSON.parse(response.text);
    return Array.isArray(names) ? names : Array(count).fill(0).map((_, i) => `Team ${i + 1}`);
  } catch (error) {
    console.error("Error generating group names:", error);
    return Array(count).fill(0).map((_, i) => `Team ${i + 1}`);
  }
};
