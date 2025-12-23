import { GoogleGenAI, ChatSession } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "./prompts";

let ai: GoogleGenAI | null = null;
let chatSession: ChatSession | null = null;

// Initialize the AI client
export const initGemini = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key not found in process.env");
    throw new Error("Clé API manquante. Veuillez vérifier la configuration.");
  }
  
  ai = new GoogleGenAI({ apiKey });
};

// Create or retrieve a chat session
export const getChatSession = async (): Promise<ChatSession> => {
  if (!ai) {
    initGemini();
  }
  
  if (!chatSession && ai) {
    chatSession = await ai.chats.create({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7, // Balanced for academic yet conversational tone
        maxOutputTokens: 1000, // Enforce concise responses (< 700 words guideline)
      },
    });
  }
  
  if (!chatSession) {
    throw new Error("Failed to initialize chat session");
  }

  return chatSession;
};

// Send a message and get response
export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const session = await getChatSession();
    const result = await session.sendMessage({
      message: message
    });
    
    return result.text || "Désolé, je n'ai pas pu générer de réponse.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
