import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateCreativeText = async (prompt: string, context: string) => {
  if (!apiKey) return "API Key missing";
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Context: ${context}. User Prompt: ${prompt}. Keep it short, creative, and suitable for a marketing banner.`,
    });
    return response.text || "Could not generate text.";
  } catch (error) {
    console.error("Text generation error:", error);
    return "Error generating text.";
  }
};

export const generateImage = async (prompt: string) => {
  if (!apiKey) throw new Error("API Key missing");
  try {
    // Using gemini-3-pro-image-preview for high quality images as per guidelines for creative tools
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: prompt,
      config: {
        imageConfig: {
          aspectRatio: "16:9", // Banner style
          imageSize: "1K"
        }
      }
    });
    
    // Extract image
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image generation error:", error);
    return null;
  }
};

export const analyzeDesign = async (base64Image: string) => {
  if (!apiKey) return "API Key missing";
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          { inlineData: { mimeType: 'image/png', data: base64Image } },
          { text: "Analyze the design composition, color palette, and typography of this image. Give 3 bullet points." }
        ]
      }
    });
    return response.text;
  } catch (error) {
    console.error("Analysis error:", error);
    return "Could not analyze design.";
  }
};