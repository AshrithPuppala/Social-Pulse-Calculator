import React, { useState } from 'react';
import { Search, Zap, Loader2 } from 'lucide-react';
import { analyzeSocialPulse } from './services/geminiService';
import { ResultsView } from './components/ResultsView';
import { PulseAnalysis } from './types';

const App: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<PulseAnalysis | null>(null);
  const [sources, setSources] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setIsLoading(true);
    setError(null);
    setData(null);
    setSources([]);

    try {
      const { analysis, sources: rawSources } = await analyzeSocialPulse(topic);
      setData(analysis);
      setSources(rawSources);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze topic. Please try again or ensure your API key is valid.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setData(null);
    setTopic('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">
      
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-rose-900/20 rounded-full blur-[120px]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        
        {!data ? (
          <div className="min-h-screen flex flex-col items-center justify-center px-4">
            <div className="mb-8 text-center">
              <div className="inline-flex items-center justify-center p-3 bg-indigo-500/10 rounded-xl mb-6 ring-1 ring-indigo-500/30">
                <Zap className="w-8 h-8 text-indigo-400" />
              </div>
              <h1 className="text-5xl font-bold mb-4 text-white tracking-tight">
                Social Pulse
              </h1>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                Enter a topic to decode the public sentiment. We visualize the divide, calculate the consensus, and show you what both sides are really saying.
              </p>
            </div>

            <form onSubmit={handleAnalyze} className="w-full max-w-xl relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-rose-500 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., Remote Work, Artificial Intelligence, Pineapple on Pizza..."
                  className="w-full bg-slate-900 border border-slate-800 text-white text-lg px-6 py-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 placeholder:text-slate-600 shadow-2xl"
                  disabled={isLoading}
                />
                <button 
                  type="submit"
                  disabled={isLoading || !topic.trim()}
                  className="absolute right-2 p-2 bg-slate-800 hover:bg-indigo-600 text-slate-400 hover:text-white rounded-lg transition-all disabled:opacity-50 disabled:hover:bg-slate-800"
                >
                  {isLoading ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <Search className="w-6 h-6" />
                  )}
                </button>
              </div>
            </form>

            {error && (
              <div className="mt-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm animate-fade-in">
                {error}
              </div>
            )}
            
            <div className="mt-12 flex gap-4 text-sm text-slate-600">
              <span className="px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800">AI Powered</span>
              <span className="px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800">Real-time Search</span>
              <span className="px-3 py-1 rounded-full bg-slate-900/50 border border-slate-800">Sentiment Analysis</span>
            </div>
          </div>
        ) : (
          <ResultsView 
            data={data} 
            sources={sources}
            onReset={handleReset} 
          />
        )}
      </div>
    </div>
  );
};

export default App;
