
import React from 'react';

const XrayIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <path d="M7 7l10 10" />
    <path d="M17 7l-10 10" />
    <path d="M12 3v18" />
    <path d="M3 12h18" />
  </svg>
);

export const Header: React.FC = () => {
  return (
    <header className="w-full bg-white shadow-sm p-4 border-b border-slate-200">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-cyan-50 rounded-lg">
            <XrayIcon />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">CXR AI Analyzer</h1>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Radiology Assistant</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-amber-50 border border-amber-200 rounded-full">
          <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
          <span className="text-[10px] text-amber-700 font-bold">RESEARCH USE ONLY</span>
        </div>
      </div>
    </header>
  );
};
