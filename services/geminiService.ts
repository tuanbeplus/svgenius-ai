import { GoogleGenAI, Type, Schema } from "@google/genai";
import { IconSettings } from "../types";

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

export const generateIcons = async (settings: IconSettings): Promise<Array<{ name: string; svgContent: string }>> => {
  if (!apiKey) {
    throw new Error("API Key is missing. Please set the API_KEY environment variable.");
  }

  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Generate the single best, high-quality SVG icon based on the following requirements:
    Description/Topic: "${settings.prompt}"
    Style: ${settings.style} (e.g., FontAwesome ${settings.style} style)
    Color: ${settings.color}
    Size attributes: width="${settings.size}" height="${settings.size}"
    Requirements:
    1. The output must be raw SVG XML string.
    2. Ensure the 'viewBox' is set correctly (usually 0 0 24 24 or similar).
    3. Respect the requested color in the 'fill' or 'stroke' attributes depending on the style.
    4. Provide the most visually appealing and professional interpretation of the prompt.
    5. Clean, semantic SVG code.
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
        // Lower temperature for more precise/best adherence
        temperature: 0.4, 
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