import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateWellnessTip = async (userConcern: string): Promise<string> => {
  if (!ai) {
    return "L'assistant bien-être est actuellement indisponible. Veuillez réessayer plus tard.";
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      Tu es un assistant virtuel pour un cabinet de réflexologie nommé "Bien-Être & Santé Réflexologie".
      L'utilisateur a une question ou une préoccupation : "${userConcern}".
      Réponds brièvement (max 3 phrases) avec un ton apaisant, bienveillant et professionnel.
      Suggère comment la réflexologie ou la relaxation peut aider.
      Important : Ne donne PAS d'avis médical. Termine par une phrase invitant à prendre rendez-vous pour une séance personnalisée.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "Je n'ai pas pu générer de réponse pour le moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Une erreur est survenue. N'hésitez pas à nous contacter directement pour en discuter.";
  }
};
