import { GoogleGenAI, Type } from "@google/genai";
import { WeChatArticle, GenerationConfig } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateWeChatArticle = async (
  topic: string,
  config: GenerationConfig
): Promise<WeChatArticle> => {
  
  const prompt = `
    You are an expert editor for a WeChat Official Account (微信公众号). 
    Your task is to take the user's input topic or raw text and convert it into a highly engaging, well-structured WeChat article.
    
    Tone: ${config.tone}
    Include Emojis: ${config.includeEmojis}
    
    Requirements for WeChat Style:
    1. Title should be click-worthy (bait but honest).
    2. Structure should be easy to read on mobile (short paragraphs).
    3. Use "heading" for major sections.
    4. Use "subheading" for subsection titles.
    5. Use "blockquote" for key insights or golden sentences (金句).
    6. Ensure the content flows logically.
    
    Return the response in strictly valid JSON matching the schema.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `Input Topic/Text: ${topic}`,
    config: {
      systemInstruction: prompt,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Main article title" },
          author: { type: Type.STRING, description: "Name of the author or account" },
          digest: { type: Type.STRING, description: "Short summary (max 54 chars)" },
          content: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                type: { 
                  type: Type.STRING, 
                  enum: ["heading", "subheading", "paragraph", "blockquote", "list", "image_placeholder"] 
                },
                content: { type: Type.STRING, description: "The text content. For image_placeholder, describe the image." },
                items: { 
                  type: Type.ARRAY, 
                  items: { type: Type.STRING },
                  description: "Only populate if type is list"
                }
              },
              required: ["type", "content"]
            }
          }
        },
        required: ["title", "author", "digest", "content"]
      }
    }
  });

  if (!response.text) {
    throw new Error("No response from Gemini");
  }

  return JSON.parse(response.text) as WeChatArticle;
};