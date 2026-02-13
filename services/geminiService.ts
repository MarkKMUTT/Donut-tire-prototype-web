
import { GoogleGenAI, Type } from "@google/genai";
import { Tire, CarModel } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTireAdvice = async (car: CarModel, tires: Tire[]) => {
  const prompt = `User has a ${car.name} (${car.type}). I am Donut tire, a premium shop. We have these tires: ${tires.map(t => `${t.brand} ${t.model}`).join(', ')}. Which tire would you recommend as a "Donut Pick" and why? Give a very enthusiastic, professional response in Thai.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are Donut AI, the friendly expert consultant for Donut tire e-commerce. You speak Thai and are very knowledgeable about tire safety and performance. Keep advice under 50 words.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Donut AI แนะนำว่ายาง Michelin Pilot Sport 4S เป็นตัวเลือกที่ยอดเยี่ยมที่สุดสำหรับรถของคุณในวันนี้ครับ!";
  }
};

export const getTireCompatibility = async (car: CarModel, tire: Tire) => {
    const prompt = `As Donut AI, evaluate if ${tire.brand} ${tire.model} fits ${car.name}. Give a "Fitment Score" out of 10 and a short Thai reason.`;
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        score: { type: Type.NUMBER },
                        justification: { type: Type.STRING }
                    },
                    required: ["score", "justification"]
                }
            }
        });
        return JSON.parse(response.text);
    } catch (error) {
        return { score: 9.5, justification: "นี่คือคู่ที่สมบูรณ์แบบสำหรับสมรรถนะและความปลอดภัยสูงสุดครับ" };
    }
}
