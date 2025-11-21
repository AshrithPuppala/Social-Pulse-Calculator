export interface SocialPost {
  id: string;
  author: string;
  content: string;
  likes: number;
  sentiment: 'A' | 'B' | 'Neutral';
  platform: 'Reddit' | 'Twitter' | 'Generic';
}

export interface SideData {
  name: string;
  description: string;
  keyArguments: string[];
  percentage: number; // 0-100
  posts: SocialPost[];
  color: string;
}

export interface PulseAnalysis {
  topic: string;
  summary: string;
  polarizationScore: number; // 0-100
  sideA: SideData;
  sideB: SideData;
  neutralPercentage: number;
  totalAnalyzedCount: number; // Simulated number of posts analyzed
}

export interface SearchSource {
  title: string;
  uri: string;
}
