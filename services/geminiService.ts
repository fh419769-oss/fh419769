
import { GoogleGenAI } from "@google/genai";
import type { GenerateContentResponse } from "@google/genai";

const getApiKey = () => {
  const key = process.env.API_KEY;
  if (!key) {
    // In a real app, you might want to handle this more gracefully.
    // For this environment, we assume it's set.
    console.warn("API_KEY environment variable not set.");
  }
  return key;
};

export const suggestCelebrations = async (): Promise<string[]> => {
  const apiKey = getApiKey();
  if (!apiKey) {
    return ["Boda", "Bautizo", "XV Años", "Misa de Aniversario", "Presentación"];
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const prompt = "Genera una lista de 5 nombres de celebraciones religiosas católicas comunes en español, como 'Boda' o 'Bautizo'. Responde solo con los nombres en un array JSON, por ejemplo: [\"Celebración 1\", \"Celebración 2\"].";
    
    const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });

    const text = response.text.trim();
    const jsonString = text.replace(/```json|```/g, '').trim();
    const suggestions = JSON.parse(jsonString);
    return Array.isArray(suggestions) ? suggestions : [];
  } catch (error) {
    console.error("Error fetching suggestions from Gemini API:", error);
    // Return default suggestions on error
    return ["Boda", "Bautizo", "XV Años", "Misa de Aniversario", "Presentación"];
  }
};
