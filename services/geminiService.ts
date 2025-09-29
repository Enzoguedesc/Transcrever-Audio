
import { GoogleGenAI } from "@google/genai";

export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const base64Data = result.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = (error) => reject(error);
  });
};

export const transcribeAudio = async (base64Audio: string, mimeType: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("A variável de ambiente API_KEY não está configurada.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  try {
    const audioPart = {
      inlineData: {
        mimeType: mimeType,
        data: base64Audio,
      },
    };

    const textPart = {
      text: "Transcreva este áudio detalhadamente em Português do Brasil. Se houver múltiplos interlocutores, tente identificá-los como 'Interlocutor A', 'Interlocutor B', etc. Mantenha a pontuação e a estrutura originais da fala.",
    };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [audioPart, textPart] },
    });
    
    return response.text;
  } catch (error) {
    console.error("Erro durante a transcrição:", error);
    if (error instanceof Error) {
        throw new Error(`Ocorreu um erro ao transcrever o áudio: ${error.message}`);
    }
    throw new Error("Ocorreu um erro desconhecido ao transcrever o áudio.");
  }
};
