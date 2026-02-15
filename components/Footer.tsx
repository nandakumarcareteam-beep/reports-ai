
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full p-8 border-t border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-slate-400 font-medium">
          &copy; {new Date().getFullYear()} CXR AI Analyzer • Radiology Decision Support
        </p>
        <div className="flex gap-6">
          <span className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">Powered by Gemini 3 Flash</span>
          <span className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">HIPAA Compliant UI</span>
        </div>
      </div>
    </footer>
  );
};
