
import React, { useState, useEffect } from 'react';
import { DictationStatus } from '../types';

interface TranscriptionOutputProps {
  finalTranscript: string;
  interimTranscript: string;
  status: DictationStatus;
}

const ClipboardIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
        <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
    </svg>
);

const CheckIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);


export const TranscriptionOutput: React.FC<TranscriptionOutputProps> = ({ finalTranscript, interimTranscript, status }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(finalTranscript);
    setCopied(true);
  };

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  useEffect(() => {
      // If the transcript changes, the "copied" state should reset.
      setCopied(false);
  }, [finalTranscript]);

  const isEmpty = !finalTranscript && !interimTranscript;

  return (
    <div className="w-full bg-white rounded-lg shadow-lg border border-slate-200 p-1 relative">
      <div className="relative w-full h-96 overflow-y-auto p-4 text-lg leading-relaxed text-slate-800">
        {isEmpty && status !== DictationStatus.LISTENING && (
            <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-slate-400">Transcribed text will appear here...</p>
            </div>
        )}
        <p>
            {finalTranscript}
            <span className="text-slate-400">{interimTranscript}</span>
        </p>
      </div>
      <div className="absolute top-2 right-2">
        <button 
          onClick={handleCopy}
          disabled={!finalTranscript || copied}
          className={`
            p-2 rounded-md transition-colors 
            ${copied ? 'bg-green-100 text-green-600' : 'bg-slate-100 hover:bg-slate-200 text-slate-600'}
            disabled:opacity-50 disabled:cursor-not-allowed
          `}
          aria-label={copied ? "Copied" : "Copy to clipboard"}
        >
            {copied ? <CheckIcon className="w-5 h-5" /> : <ClipboardIcon className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
};
