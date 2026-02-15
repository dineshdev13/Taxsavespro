
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || "";
const genAI = new GoogleGenAI({ apiKey });

export const getTaxAdvice = async (prompt: string) => {
  const model = genAI.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: "You are a professional tax advisor expert in Indian Income Tax law. Provide concise, accurate, and actionable financial advice. Format your responses with markdown.",
      temperature: 0.7,
    }
  });

  const response = await model;
  return response.text;
};

export const createChatSession = () => {
  const ai = new GoogleGenAI({ apiKey });
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "You are 'AI Tax Expert' from TaxSavings Pro. Help users with their tax queries based on the provided dashboard data. Always be polite and professional. Mention specific sections like 80C, 80D, and 24b where relevant.",
    },
  });
};
