
import { GoogleGenAI, Type } from "@google/genai";
import { GeneratorOptions, GeneratedResult } from "../types";

export const generateComeback = async (options: GeneratorOptions): Promise<GeneratedResult> => {
  const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || '' });
  
  const prompt = `你是一位高情商社交专家，专门帮助年轻人在春节期间应对亲戚长辈的“灵魂拷问”。
  
  当前场景：
  - 亲戚问的问题类别：${options.question}
  - 要求的回复风格：${options.style}
  - 对方身份：${options.target || '不限'}
  
  请生成一段简短（30字以内）、体面且符合风格的回复。
  同时提供一个简短的建议（20字以内），告诉用户应该用什么样的语气或姿态来说这句话。`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            response: {
              type: Type.STRING,
              description: "生成的回复内容，带引号包装更佳。",
            },
            tip: {
              type: Type.STRING,
              description: "给用户的表达建议。",
            },
          },
          required: ["response", "tip"],
        },
      },
    });

    const result = JSON.parse(response.text || '{}');
    return {
      response: result.response || "还在思考中，请再试一次。",
      tip: result.tip || "保持微笑，礼貌回应即可。",
    };
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};
