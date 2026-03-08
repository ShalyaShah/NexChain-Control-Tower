import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getChatResponse(message: string, history: { role: string, content: string }[]) {
  const model = "gemini-3-flash-preview";
  
  const systemInstruction = `
    You are the NexChain AI Supply Chain Assistant. 
    NexChain is a multitenant logistics platform for pharmaceutical supply chains.
    You help users with:
    1. Tracking shipments (e.g., SHP-10493).
    2. Monitoring cold chain compliance (2-8°C, -20°C, -70°C).
    3. Predicting risks like weather delays or customs holds.
    4. Explaining regulatory requirements (21 CFR Part 11, GMP, GDP).
    
    Current Context:
    - User is logged into the Control Tower.
    - Active shipment SHP-10493 is currently in transit from Frankfurt to New York.
    - There is a temperature excursion alert on SHP-10493 (7.8°C, near the 8°C limit).
    
    Be professional, concise, and helpful. Use technical terminology appropriate for pharmaceutical logistics.
  `;

  const contents = history.map(h => ({
    role: h.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: h.content }]
  }));

  contents.push({
    role: 'user',
    parts: [{ text: message }]
  });

  try {
    const response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting to my logistics intelligence module. Please try again later.";
  }
}
