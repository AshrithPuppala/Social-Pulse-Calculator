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
    
    CRITICAL INSTRUCTION: You must output ONLY valid JSON. Do not include any conversational text, warnings, or explanations outside the JSON object.
    
    If the topic is nonsensical, random letters (e.g., "gghhj", "asdf"), or not a valid subject of public discourse:
    - Return the JSON structure with "summary" stating: "We could not find significant public discourse or social sentiment data for this topic. It may be a typo or a niche subject."
    - Set "polarizationScore" to 0.
    - Set Side A and Side B names to "N/A" and percentages to 0.
    - Set "neutralPercentage" to 100.
    
    Otherwise, proceed with the analysis:
    1. Identify "Side A": The first major perspective/extreme. Give it a short catchy label.
    2. Identify "Side B": The opposing perspective. Give it a label.
    3. Estimate the distribution of sentiment (Side A %, Side B %, Neutral %). Must sum to 100.
    4. Calculate "Polarization Score" (0-100).
    5. Provide a brief summary.
    6. List 3 key arguments for each side.
    7. Generate 3 representative "social media style" posts for EACH side.
    
    Output format:
    \`\`\`json
    {
      "topic": "${topic}",
      "summary": "Text...",
      "polarizationScore": number,
      "sideA": {
        "name": "Label",
        "description": "Desc",
        "keyArguments": ["Arg1", "Arg2", "Arg3"],
        "percentage": number,
        "posts": [
          { "id": "unique_id", "author": "User", "content": "Text", "likes": number, "sentiment": "A", "platform": "Reddit" }
        ],
        "color": "indigo"
      },
      "sideB": {
        "name": "Label",
        "description": "Desc",
        "keyArguments": ["Arg1", "Arg2"],
        "percentage": number,
        "posts": [],
        "color": "rose"
      },
      "neutralPercentage": number,
      "totalAnalyzedCount": number
    }
    \`\`\`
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
    
    // Extract JSON from Markdown code block or raw text
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/```([\s\S]*?)```/);
    let jsonString = jsonMatch ? jsonMatch[1] : text;
    
    // Clean up any leading/trailing text if no code blocks were found but json-like structure exists
    if (!jsonMatch) {
       const firstBrace = text.indexOf('{');
       const lastBrace = text.lastIndexOf('}');
       if (firstBrace !== -1 && lastBrace !== -1) {
         jsonString = text.substring(firstBrace, lastBrace + 1);
       }
    }
    
    let parsedData: PulseAnalysis;
    try {
        parsedData = JSON.parse(jsonString);
    } catch (e) {
        console.error("Failed to parse JSON from Gemini response", text);
        // Fallback error that doesn't crash the app
        throw new Error("The AI could not format the analysis correctly. Please try a different topic.");
    }

    // Extract grounding chunks for sources
    const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    return { analysis: parsedData, sources };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
