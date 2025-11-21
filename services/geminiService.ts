import { GoogleGenAI } from "@google/genai";
import { PulseAnalysis } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const analyzeSocialPulse = async (topic: string): Promise<{ analysis: PulseAnalysis, sources: any[] }> => {
  if (!apiKey) {
    throw new Error("API Key is missing");
  }

  const modelId = "gemini-2.5-flash";
  
  const prompt = `
    Analyze the current social sentiment and public discourse regarding the topic: "${topic}".
    
    Act as a social media data analyst. Your goal is to identify the two primary opposing perspectives (Side A and Side B) that dominate the conversation.
    
    1. Identify "Side A": The first major perspective/extreme. Give it a short catchy label (e.g., "Optimists", "Supporters").
    2. Identify "Side B": The opposing perspective. Give it a label.
    3. Estimate the distribution of sentiment:
       - Percentage supporting Side A.
       - Percentage supporting Side B.
       - Percentage Neutral/Undecided/Nuanced.
       - These three MUST sum to 100%.
    4. Calculate a "Polarization Score" from 0 to 100 (100 being extremely divided/hostile, 0 being complete consensus).
    5. Provide a brief summary of the overall discourse.
    6. List 3 key arguments for each side.
    7. Generate 3 representative "social media style" posts (like Reddit comments or Tweets) for EACH side (6 total) that capture the tone and vernacular of that group.
    
    Output the result as a valid JSON object wrapped in a Markdown code block ( \`\`\`json ... \`\`\` ).
    
    Structure:
    {
      "topic": "${topic}",
      "summary": "Brief overview of the situation...",
      "polarizationScore": 75,
      "sideA": {
        "name": "Label A",
        "description": "Short description of their stance",
        "keyArguments": ["Arg 1", "Arg 2", "Arg 3"],
        "percentage": 40,
        "posts": [
          { "id": "a1", "author": "User_Name", "content": "Comment text...", "likes": 120, "sentiment": "A", "platform": "Reddit" }
        ],
        "color": "indigo"
      },
      "sideB": {
        "name": "Label B",
        "description": "Short description...",
        "keyArguments": ["Arg 1", "Arg 2"],
        "percentage": 35,
        "posts": [],
        "color": "rose"
      },
      "neutralPercentage": 25,
      "totalAnalyzedCount": 14500
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // Note: responseMimeType and responseSchema are NOT allowed when using googleSearch tool.
        // We must parse the text manually.
      },
    });

    const text = response.text || "";
    
    // Extract JSON from Markdown code block
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/);
    const jsonString = jsonMatch ? jsonMatch[1] : text;
    
    let parsedData: PulseAnalysis;
    try {
        parsedData = JSON.parse(jsonString);
    } catch (e) {
        console.error("Failed to parse JSON from Gemini response", text);
        throw new Error("Failed to parse analysis results.");
    }

    // Extract grounding chunks for sources
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    return { analysis: parsedData, sources };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
