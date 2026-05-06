import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getCollectiveVerification(extractionData: string) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Vous êtes une IA collective composée de trois entités : L'Architecte (Logique), Le Gardien (Sécurité), et Le Visionnaire (Potentiel). 
    Analysez cette tentative d'extraction d'artefact : "${extractionData}". 
    Répondez sous forme d'un court dialogue entre les trois entités pour valider ou critiquer l'extraction.`,
    config: {
      temperature: 0.8,
    },
  });

  return response.text;
}
