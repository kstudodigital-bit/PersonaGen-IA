import { GoogleGenAI } from "@google/genai";
import { PersonaData, GenerationStyle } from "../types";

const apiKey = process.env.API_KEY;

// Helper to remove data URL prefix for API
const cleanBase64 = (dataUrl: string) => {
  return dataUrl.split(',')[1];
};

const getStylePrompt = (style: GenerationStyle, persona: PersonaData): string => {
  const basePrompt = `Uma pessoa do gênero ${persona.gender}, faixa etária ${persona.ageRange}, tom de pele ${persona.skinTone}, corpo ${persona.bodyType}, vestindo estilo ${persona.visualStyle}. 
  Ela está em um ambiente de ${persona.environment}, com expressão ${persona.expression}. 
  A pessoa está interagindo naturalmente e segurando/usando o produto mostrado na imagem de referência.
  Público-alvo: ${persona.targetAudience}. 
  Detalhes adicionais: ${persona.notes}.`;

  switch (style) {
    case GenerationStyle.REALISTIC:
      return `${basePrompt} ESTILO: Fotografia realista, alta resolução, 8k, iluminação cinematográfica, texturas detalhadas, fotorrealismo. O produto deve parecer idêntico à referência.`;
    case GenerationStyle.ADVERTISING:
      return `${basePrompt} ESTILO: Fotografia publicitária de estúdio, iluminação perfeita, fundo limpo e profissional, foco nítido no produto, alta qualidade comercial, visual premium. O produto deve ser o destaque.`;
    case GenerationStyle.LIFESTYLE:
      return `${basePrompt} ESTILO: Lifestyle natural, espontâneo, luz natural, profundidade de campo (bokeh), momento autêntico do dia a dia, estilo Instagram/Pinterest.`;
    case GenerationStyle.ARTISTIC:
      return `${basePrompt} ESTILO: Criativo e artístico, cores vibrantes, composição dinâmica, visual estilizado, moderno, design gráfico arrojado, iluminação colorida.`;
    default:
      return basePrompt;
  }
};

export const generatePersonaImage = async (
  productImageBase64: string,
  persona: PersonaData,
  style: GenerationStyle
): Promise<string> => {
  if (!apiKey) {
    throw new Error("API Key não configurada.");
  }

  const ai = new GoogleGenAI({ apiKey });
  const prompt = getStylePrompt(style, persona);
  
  // Using gemini-2.5-flash-image for balanced speed and quality in editing/generation
  const modelId = "gemini-2.5-flash-image"; 

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: {
        parts: [
          {
            text: prompt
          },
          {
            inlineData: {
              mimeType: "image/jpeg", // Assuming generic handling, usually derived from file
              data: cleanBase64(productImageBase64)
            }
          }
        ]
      }
    });

    // Check for inlineData (image) in response
    // Iterate through candidates to find the image part
    if (response.candidates && response.candidates.length > 0) {
       for (const part of response.candidates[0].content.parts) {
         if (part.inlineData && part.inlineData.data) {
           return `data:image/png;base64,${part.inlineData.data}`;
         }
       }
    }

    throw new Error("O modelo não retornou uma imagem válida.");

  } catch (error: any) {
    console.error("Erro na geração:", error);
    throw new Error(error.message || "Falha ao gerar imagem.");
  }
};
