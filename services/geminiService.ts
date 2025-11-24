import { GoogleGenAI } from "@google/genai";
import { PulseAnalysis } from "../types";

export const analyzeSocialPulse = async (topic: string): Promise<{ analysis: PulseAnalysis, sources: any[] }> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Analyze the current social sentiment and pulse regarding the topic: "${topic}".
    Use Google Search to find relevant, recent, and trending information.
    
    Identify two main opposing sides (Side A and Side B) and a neutral stance.
    Simulate realistic social media posts for each side.
    
    Return the result strictly as a valid JSON object matching the following structure:
    {
      "topic": "${topic}",
      "summary": "Brief summary of the discourse",
      "polarizationScore": number (0-100),
      "sideA": {
        "name": "Name of Side A",
        "description": "Description",
        "keyArguments": ["arg1", "arg2"],
        "percentage": number,
        "posts": [
           { "id": "1", "author": "user1", "content": "text", "likes": 12, "sentiment": "A", "platform": "Reddit" }
        ],
        "color": "indigo"
      },
      "sideB": {
        "name": "Name of Side B",
        "description": "Description",
        "keyArguments": ["arg1", "arg2"],
        "percentage": number,
        "posts": [],
        "color": "rose"
      },
      "neutralPercentage": number,
      "totalAnalyzedCount": number
    }
    
    Ensure percentages sum to 100.
    posts.platform must be one of: 'Reddit', 'Twitter', 'Generic'.
    sideA.color must be 'indigo'.
    sideB.color must be 'rose'.
    Do not output markdown code blocks, just the JSON string.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // responseMimeType and responseSchema are not allowed with googleSearch
      },
    });

    const text = response.text || "{}";
    // Remove markdown code blocks if present
    const cleanText = text.replace(/```json|```/g, '').trim();
    
    const analysis = JSON.parse(cleanText) as PulseAnalysis;
    
    // Ensure the topic matches the request
    analysis.topic = topic;

    // Extract grounding chunks for sources
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    return { analysis, sources };
  } catch (error) {
    console.error("Analysis Service Error:", error);
    throw new Error("Failed to analyze topic. Please try again.");
  }
};