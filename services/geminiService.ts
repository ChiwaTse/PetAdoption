
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getPetCareAdvice = async (petName: string, breed: string, age: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `我想领养一只叫做 ${petName} 的 ${breed}，它现在 ${age}。请针对这类宠物给出3条简短的专业养护建议。`,
      config: {
        systemInstruction: "你是一个专业的宠物养护专家。回答必须简洁，使用中文。",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        }
      },
    });
    
    return JSON.parse(response.text || "[]") as string[];
  } catch (error) {
    console.error("Gemini API Error:", error);
    return [
      "定期带它去兽医那里检查健康状况。",
      "提供均衡且适合年龄的饮食。",
      "每天安排足够的互动和运动时间。"
    ];
  }
};
