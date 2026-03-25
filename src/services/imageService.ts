import { GoogleGenAI } from "@google/genai";

export async function generateProductImage() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const model = "gemini-2.5-flash-image";

  const prompt = "Ultra-realistic, high-end professional kitchen photography. A premium physical book mockup titled '70 RECEITAS ANTI-INCHAÇO' is the centerpiece, standing on a white marble kitchen island. The book cover is elegant, with minimalist typography and a high-fashion aesthetic. In the background, a clean, modern high-end kitchen with soft morning sunlight streaming through a window. Next to the book, a clear glass pitcher of detox water with sliced lemons and mint, a small wooden bowl of fresh ginger, and some vibrant green herbs. Soft bokeh background. 8k resolution, cinematic lighting, photorealistic, luxury lifestyle vibe.";

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            text: prompt,
          },
        ],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
        },
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Error generating image:", error);
    return null;
  }
  return null;
}
