import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

let ai: GoogleGenAI | null = null;

if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
}

export const generateChatResponse = async (
  userMessage: string, 
  history: string[]
): Promise<{ speaker: 'Aimane' | 'Anir', text: string }> => {
  if (!ai) {
    return { 
      speaker: 'Aimane', 
      text: "I can't hear you! (API Key missing)" 
    };
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      You are roleplaying in a Minecraft clone game called "AylanCraft".
      The player is named "Aylan".
      There are two other "players" (NPCs) in the server:
      1. "Aimane": Adventurous, energetic, likes to explore, uses exclamation marks.
      2. "Anir": Technical, calm, likes building structures, helpful.

      The user just said: "${userMessage}".

      Recent chat history:
      ${history.slice(-3).join('\n')}

      Choose ONE character (Aimane or Anir) to respond.
      Return ONLY a JSON object with the format: { "speaker": "Name", "text": "Short message" }.
      Keep the message under 20 words. Be fun and immersive.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) return { speaker: 'Aimane', text: '...' };
    
    const json = JSON.parse(text);
    return {
      speaker: json.speaker || 'Aimane',
      text: json.text || 'Let\'s build!'
    };

  } catch (error) {
    console.error("Gemini Error:", error);
    return { speaker: 'Anir', text: 'I think the server is lagging...' };
  }
};