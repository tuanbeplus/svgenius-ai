// import OpenAI from "openai";

// const client = new OpenAI({
//   apiKey: import.meta.env.VITE_OPENAI_API_KEY,
// });

// export async function generateSVG(prompt: string) {
//   const res = await client.responses.create({
//     model: "gpt-4.1-mini",
//     input: `
// You are an expert SVG icon designer.

// Generate ONE optimized SVG icon.
// Rules:
// - Output ONLY raw SVG XML
// - NO markdown
// - viewBox="0 0 24 24"
// - Clean, semantic, minimal paths
// - Use SVG animations if requested

// Icon description:
// ${prompt}
//     `,
//   });

//   return res.output_text;
// }
