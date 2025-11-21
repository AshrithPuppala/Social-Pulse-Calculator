import React from 'react';
import { PulseAnalysis } from '../types';
import { motion } from 'framer-motion';

interface DistributionBarProps {
  data: PulseAnalysis;
}

export const DistributionBar: React.FC<DistributionBarProps> = ({ data }) => {
  const { sideA, sideB, neutralPercentage } = data;

  return (
    <div className="w-full py-6">
      <div className="flex justify-between mb-2 text-sm font-semibold tracking-wide uppercase">
        <span className="text-indigo-400">{sideA.name} {sideA.percentage}%</span>
        <span className="text-slate-400">Neutral {neutralPercentage}%</span>
        <span className="text-rose-400">{sideB.name} {sideB.percentage}%</span>
      </div>
      
      <div className="relative h-8 w-full rounded-full overflow-hidden bg-slate-800 flex shadow-inner">
        {/* Side A Bar */}
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${sideA.percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full bg-indigo-600 relative group"
        >
             <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.div>

        {/* Neutral Bar */}
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${neutralPercentage}%` }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="h-full bg-slate-600 relative group"
        >
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.div>

        {/* Side B Bar */}
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${sideB.percentage}%` }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.4 }}
          className="h-full bg-rose-600 relative group"
        >
            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        </motion.div>

        {/* Center Marker for reference */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-900/50 transform -translate-x-1/2 z-10"></div>
      </div>
      
      <div className="mt-2 text-center text-xs text-slate-500">
        Based on simulated analysis of ~{data.totalAnalyzedCount.toLocaleString()} interactions
      </div>
    </div>
  );
};
