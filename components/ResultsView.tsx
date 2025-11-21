import React from 'react';
import { PulseAnalysis } from '../types';
import { DistributionBar } from './DistributionBar';
import { PostCard } from './PostCard';
import { Activity, Flame, Info, ExternalLink } from 'lucide-react';

interface ResultsViewProps {
  data: PulseAnalysis;
  sources: any[];
  onReset: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ data, sources, onReset }) => {
  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 animate-fade-in">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <button 
            onClick={onReset}
            className="text-sm text-slate-400 hover:text-white transition-colors mb-2 flex items-center"
          >
            ← Back to Search
          </button>
          <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-rose-400">
              {data.topic}
            </span>
          </h1>
        </div>
        
        <div className="flex items-center gap-4 bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
          <div className="flex flex-col items-end">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-bold">Polarization Index</span>
            <span className={`text-2xl font-bold ${
              data.polarizationScore > 70 ? 'text-rose-500' : 
              data.polarizationScore > 40 ? 'text-orange-400' : 'text-emerald-400'
            }`}>
              {data.polarizationScore}/100
            </span>
          </div>
          <div className={`p-3 rounded-full ${
              data.polarizationScore > 70 ? 'bg-rose-500/20 text-rose-500' : 
              data.polarizationScore > 40 ? 'bg-orange-500/20 text-orange-500' : 'bg-emerald-500/20 text-emerald-500'
          }`}>
            <Flame size={24} />
          </div>
        </div>
      </div>

      <p className="text-slate-300 mb-8 bg-slate-800/30 p-4 rounded-lg border-l-4 border-slate-500">
        <Info className="inline w-4 h-4 mr-2 -mt-1 text-slate-400" />
        {data.summary}
      </p>

      {/* Visualization */}
      <div className="bg-slate-900/50 rounded-2xl p-6 mb-8 border border-slate-800">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-slate-400" />
          Sentiment Distribution
        </h3>
        <DistributionBar data={data} />
      </div>

      {/* The Two Sides Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Side A */}
        <div className="bg-slate-900/30 rounded-2xl p-6 border border-indigo-900/30 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-indigo-600"></div>
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-indigo-400">{data.sideA.name}</h2>
              <p className="text-indigo-200/60 text-sm">{data.sideA.description}</p>
            </div>
            <span className="text-3xl font-bold text-indigo-500/20">{data.sideA.percentage}%</span>
          </div>

          <div className="mb-6">
            <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3">Key Arguments</h4>
            <ul className="space-y-2">
              {data.sideA.keyArguments.map((arg, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-300 text-sm">
                  <span className="text-indigo-500 mt-1">•</span>
                  {arg}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3">Top Discussion</h4>
            {data.sideA.posts.map((post) => (
              <PostCard key={post.id} post={post} sideColor="indigo" />
            ))}
          </div>
        </div>

        {/* Side B */}
        <div className="bg-slate-900/30 rounded-2xl p-6 border border-rose-900/30 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-rose-600"></div>
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-rose-400">{data.sideB.name}</h2>
              <p className="text-rose-200/60 text-sm">{data.sideB.description}</p>
            </div>
            <span className="text-3xl font-bold text-rose-500/20">{data.sideB.percentage}%</span>
          </div>

          <div className="mb-6">
            <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-3">Key Arguments</h4>
            <ul className="space-y-2">
              {data.sideB.keyArguments.map((arg, idx) => (
                <li key={idx} className="flex items-start gap-2 text-slate-300 text-sm">
                  <span className="text-rose-500 mt-1">•</span>
                  {arg}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-3">Top Discussion</h4>
            {data.sideB.posts.map((post) => (
              <PostCard key={post.id} post={post} sideColor="rose" />
            ))}
          </div>
        </div>

      </div>
      
      {/* Sources Section */}
      {sources.length > 0 && (
        <div className="mt-12 pt-8 border-t border-slate-800">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">
            Search Grounding Sources
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             {sources.flatMap((chunk) => 
                chunk.web?.uri ? [{ title: chunk.web.title, uri: chunk.web.uri }] : []
             ).slice(0, 6).map((source, idx) => (
                <a 
                  key={idx} 
                  href={source.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300 transition-colors truncate"
                >
                  <ExternalLink size={14} />
                  <span className="truncate">{source.title}</span>
                </a>
             ))}
          </div>
        </div>
      )}

    </div>
  );
};
