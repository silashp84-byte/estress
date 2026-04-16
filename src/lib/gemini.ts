import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getStressTip() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Gere uma forma criativa, engraçada e inofensiva de 'estressar' ou deixar um homem levemente confuso. Deve ser algo leve, como 'mudar o lugar do controle remoto' ou 'perguntar o que ele quer comer e depois dizer que não quer nada disso'. Responda apenas com a frase curta em português.",
      config: {
        temperature: 0.8,
        topP: 0.95,
      },
    });

    return response.text || "Mude o canal bem na hora do gol.";
  } catch (error) {
    console.error("Erro ao gerar dica:", error);
    return "Mude o canal bem na hora do gol.";
  }
}
