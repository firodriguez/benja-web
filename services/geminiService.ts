import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
// Initialize the client only if the key is available to avoid immediate crash, handle check later
const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const generateDesignAdvice = async (
  roomType: string,
  dimensions: string,
  stylePreference: string
): Promise<string> => {
  if (!ai) {
    throw new Error("API Key no configurada.");
  }

  try {
    const prompt = `
      Actúa como un diseñador de interiores experto especializado en muebles de melamina.
      El cliente quiere un mueble para: ${roomType}.
      Dimensiones aproximadas: ${dimensions}.
      Estilo preferido: ${stylePreference}.
      
      Por favor, proporciona una sugerencia breve y creativa (máximo 150 palabras) sobre:
      1. Qué tipo de melamina usar (textura/color).
      2. Una idea funcional para maximizar el espacio.
      3. Una sugerencia de combinación de colores moderna.
      
      Mantén un tono profesional pero accesible.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "No se pudo generar una sugerencia en este momento.";
  } catch (error) {
    console.error("Error generating design advice:", error);
    return "Lo siento, hubo un error al conectar con el asistente de diseño. Por favor intenta más tarde.";
  }
};