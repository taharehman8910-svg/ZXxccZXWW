
import { GoogleGenAI } from "@google/genai";
import { AdInputs } from "../types";

export const generateAdCopy = async (
  inputs: AdInputs,
  onChunk: (chunk: string) => void
): Promise<void> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const prompt = `
    You are a professional AI marketing copywriter. 
    Create a persuasive and high-converting advertisement copy for the following:
    - Product/Service Name: ${inputs.productName}
    - Target Audience: ${inputs.targetAudience}
    - Platform: ${inputs.platform}
    - Tone: ${inputs.tone}

    Requirements:
    1. Include a strong, clear Call-to-Action (CTA).
    2. Optimize the formatting for the specific platform (${inputs.platform}).
    3. If Instagram or Facebook, include relevant emojis and hashtags.
    4. Keep it concise, engaging, and marketing-focused.
    5. Do not include meta-commentary, just the final ad copy.
  `;

  try {
    const responseStream = await ai.models.generateContentStream({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.8,
        topP: 0.95,
        topK: 40,
      }
    });

    for await (const chunk of responseStream) {
      const text = chunk.text;
      if (text) {
        onChunk(text);
      }
    }
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to generate ad copy. Please try again.");
  }
};
