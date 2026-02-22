import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const getAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set");
  }
  return new GoogleGenAI({ apiKey });
};

export async function identifyLocation(base64Image: string, mimeType: string): Promise<string> {
  const ai = getAI();
  const model = "gemini-3-flash-preview";

  const prompt = `
    Analise esta imagem e tente identificar o local exato onde ela foi tirada.
    Forneça as seguintes informações se possível:
    1. Nome do local (Cidade, País, Ponto Turístico).
    2. Coordenadas aproximadas (Latitude e Longitude).
    3. Uma breve descrição do que você vê que ajudou na identificação.
    4. Curiosidades sobre o local.

    Se não for possível identificar o local exato, tente dar a região ou o tipo de ambiente.
    Responda em Português Brasileiro.
  `;

  const response: GenerateContentResponse = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        {
          inlineData: {
            data: base64Image.split(",")[1], // Remove the data:image/png;base64, prefix
            mimeType,
          },
        },
        { text: prompt },
      ],
    },
  });

  return response.text || "Não foi possível obter uma resposta da IA.";
}
