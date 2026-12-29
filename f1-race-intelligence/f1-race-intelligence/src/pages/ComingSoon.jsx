import React from 'react';
import { Clock } from 'lucide-react';

const ComingSoon = ({ title, description }) => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Subtle Background Pattern (Grid Dots) */}
      <div 
        className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at center, #ffffff 1px, transparent 1px)',
          backgroundSize: '24px 24px'
        }}
      />
      
      <div className="max-w-2xl w-full flex flex-col items-center text-center z-10 glass-card p-10 rounded-xl border border-f1-border shadow-2xl bg-f1-dark/50 backdrop-blur-md">
        <div className="mb-6 inline-flex items-center justify-center p-4 bg-f1-darker rounded-full border border-f1-border shadow-inner">
          <Clock className="w-10 h-10 text-f1-red" />
        </div>
        
        <div className="inline-block mb-4 px-3 py-1 rounded-full bg-f1-darker border border-f1-border-light">
          <span className="text-xs font-semibold text-f1-text tracking-wider uppercase">
            Coming in V2
          </span>
        </div>
        
        <h1 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400 mb-6 tracking-tight">
          {title || "Feature In Development"}
        </h1>
        
        <div className="w-16 h-1 bg-f1-red mb-6 rounded-full"></div>
        
        <p className="text-lg md:text-xl text-f1-text-secondary max-w-lg leading-relaxed">
          {description || "We're currently building this page to bring you more in-depth race intelligence and telemetry analysis."}
        </p>
        
        <div className="mt-10 flex gap-4">
          <div className="h-1.5 w-1.5 rounded-full bg-f1-red animate-pulse"></div>
          <div className="h-1.5 w-1.5 rounded-full bg-f1-red animate-pulse" style={{ animationDelay: '200ms' }}></div>
          <div className="h-1.5 w-1.5 rounded-full bg-f1-red animate-pulse" style={{ animationDelay: '400ms' }}></div>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;
