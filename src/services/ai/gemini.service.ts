import { GoogleGenAI, Type, Schema } from "@google/genai";
import { IconSettings } from "../../types/icon";

const apiKey = import.meta.env.VITE_API_KEY;

// Initialize the Gemini AI client
// Note: In a real production app, you might want to proxy this through a backend
// to keep the API key secure, or use the user's key as requested in some flows.
// For this demo, we assume the env var is available.
const ai = new GoogleGenAI({ apiKey: apiKey || '' });

const iconSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: {
      type: Type.STRING,
      description: "A short descriptive name for the icon",
    },
    svgContent: {
      type: Type.STRING,
      description: "The complete, valid SVG XML code for the icon. Do not wrap in markdown code blocks.",
    },
  },
  required: ["name", "svgContent"],
};

export const generateIcons = async (settings: IconSettings, variationIndex: number = 0): Promise<Array<{ name: string; svgContent: string }>> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please set the API_KEY environment variable.");
  }

  const model = "gemini-3-flash-preview";
  
  const prompt = `
    You are an expert SVG icon designer. Generate ONE optimized, unique SVG icon for: "${settings.prompt}"
    Style: ${settings.style}
    Color: ${settings.color}
    Size: ${settings.size}x${settings.size}

    ${variationIndex > 0 ? `This is variation #${variationIndex + 1}. Ensure this design is conceptually and visually DISTINCT from other variations. Try a different composition, perspective, or creative interpretation while staying true to the prompt.` : ''}

    Requirements:
    - Output semantic, clean, and optimized SVG XML.
    - Use viewBox="0 0 24 24" (unless specific dimensions require otherwise).
    - Must include width="${settings.size}" and height="${settings.size}".
    - Ensure paths are closed and efficient.
    - NO markdown formatting.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: iconSchema,
        },
        // Slightly higher temperature for more variety between variations
        temperature: 0.5, 
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini.");
    }

    const data = JSON.parse(text);
    return data;

  } catch (error) {
    console.error("Error generating icons:", error);
    throw error;
  }
};