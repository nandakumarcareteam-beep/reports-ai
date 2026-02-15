
import React from 'react';
import { AnalysisResult, AnalysisStatus } from '../types';

interface AnalysisViewProps {
  image: string | null;
  status: AnalysisStatus;
  result: AnalysisResult | null;
}

export const AnalysisView: React.FC<AnalysisViewProps> = ({ image, status, result }) => {
  if (!image) return null;

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* X-ray Viewport */}
      <div className="lg:col-span-5 bg-black rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-800 flex flex-col h-[600px]">
        <div className="bg-slate-900 p-2 text-[10px] font-mono text-slate-400 flex justify-between items-center border-b border-slate-800">
          <span>DICOM VIEWPORT</span>
          <span className="flex gap-2">
            <span>INV: 2314</span>
            <span>WL: 400 WW: 1500</span>
          </span>
        </div>
        <div className="flex-grow flex items-center justify-center p-4">
          <img src={image} alt="Diagnostic X-ray" className="max-w-full max-h-full object-contain filter contrast-125 grayscale" />
        </div>
        <div className="bg-slate-900/50 p-2 flex gap-1 justify-center">
            <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse delay-75"></div>
            <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse delay-150"></div>
        </div>
      </div>

      {/* Structured Report Section */}
      <div className="lg:col-span-7 bg-white rounded-2xl shadow-xl border border-slate-200 flex flex-col h-[600px] overflow-hidden">
        <div className="p-5 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <h2 className="font-bold text-slate-800 flex items-center gap-3">
            <div className="p-1.5 bg-cyan-600 rounded text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </div>
            AI Diagnostic Interpretation
          </h2>
          {result && (
            <div className="flex flex-col items-end">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Report ID: {Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                <span className="text-[10px] text-cyan-600 font-mono font-bold">{result.timestamp}</span>
            </div>
          )}
        </div>

        <div className="p-8 flex-grow overflow-y-auto custom-scrollbar">
          {status === AnalysisStatus.ANALYZING ? (
            <div className="flex flex-col items-center justify-center h-full py-12 space-y-6">
              <div className="relative w-20 h-20">
                <div className="absolute inset-0 border-4 border-cyan-100 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-cyan-600 border-t-transparent rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-600 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
              </div>
              <div className="text-center max-w-xs">
                <p className="text-slate-800 font-bold text-lg">AI Neuro-Radiology Scan</p>
                <p className="text-slate-500 text-sm leading-relaxed">Systematically evaluating pulmonary fields, cardiac contours, and skeletal integrity...</p>
              </div>
            </div>
          ) : result ? (
            <div className="prose prose-slate max-w-none">
               <div className="whitespace-pre-wrap font-sans text-slate-700 leading-loose text-base">
                 {result.report}
               </div>
            </div>
          ) : (
             <div className="flex flex-col items-center justify-center h-full text-slate-400">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-4 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
               </svg>
               <p className="italic font-medium">Ready for image processing</p>
             </div>
          )}
        </div>
        
        {result && (
            <div className="p-4 bg-amber-50 border-t border-amber-100">
                <div className="flex gap-3 items-start max-w-2xl mx-auto">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <p className="text-[10px] text-amber-800 font-bold uppercase leading-normal">
                        Clinical Advisory: This interpretation is for educational and supplemental use only. 
                        Critical findings should be correlated with a professional radiologist's formal reading immediately.
                    </p>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};
