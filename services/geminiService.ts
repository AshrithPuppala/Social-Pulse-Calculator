import { PulseAnalysis } from "../types";

export const analyzeSocialPulse = async (topic: string): Promise<{ analysis: PulseAnalysis, sources: any[] }> => {
  try {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ topic }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || 'Failed to connect to analysis server');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Analysis Service Error:", error);
    throw error;
  }
};