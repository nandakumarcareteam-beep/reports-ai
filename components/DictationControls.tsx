
import React from 'react';
import { DictationStatus } from '../types';

interface DictationControlsProps {
  status: DictationStatus;
  onStart: () => void;
  onStop: () => void;
}

const MicrophoneIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85l-.82 4.35C15.96 16.95 15.08 18 14 18H10c-1.08 0-1.96-1.05-2.11-2.8l-.82-4.35c-.08-.49-.49-.85-.98-.85-.55 0-1 .45-1 1s.45 1 1 1c.14 0 .27.03.39.08l.82 4.35C9.72 18.16 10.74 20 12 20s2.28-1.84 2.78-3.58l.82-4.35c.12-.05.25-.08.39-.08.55 0 1-.45 1-1s-.45-1-1-1z"></path>
    </svg>
);


const StopIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M6 6h12v12H6z"></path>
    </svg>
);

export const DictationControls: React.FC<DictationControlsProps> = ({ status, onStart, onStop }) => {
  const isListening = status === DictationStatus.LISTENING;
  const isIdle = status === DictationStatus.IDLE || status === DictationStatus.ERROR;
  const isConnecting = status === DictationStatus.CONNECTING || status === DictationStatus.STOPPING;

  const getStatusInfo = () => {
    switch (status) {
      case DictationStatus.IDLE:
        return { text: 'Ready to transcribe', color: 'bg-slate-400' };
      case DictationStatus.CONNECTING:
        return { text: 'Connecting...', color: 'bg-yellow-500 animate-pulse' };
      case DictationStatus.LISTENING:
        return { text: 'Listening...', color: 'bg-green-500 animate-pulse' };
       case DictationStatus.STOPPING:
        return { text: 'Stopping...', color: 'bg-yellow-500' };
      case DictationStatus.ERROR:
        return { text: 'Idle - Error occurred', color: 'bg-red-500' };
      default:
        return { text: 'Idle', color: 'bg-slate-400' };
    }
  };

  const { text, color } = getStatusInfo();

  return (
    <div className="flex flex-col items-center gap-4 w-full">
        <div className="flex items-center gap-3">
            <div className={`w-4 h-4 rounded-full transition-colors ${color}`}></div>
            <span className="text-slate-600 font-medium">{text}</span>
        </div>
        
        {isIdle ? (
            <button 
              onClick={onStart}
              className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all transform hover:scale-105 flex items-center gap-2"
            >
              <MicrophoneIcon className="w-6 h-6" />
              Start Dictation
            </button>
        ) : (
            <button 
              onClick={onStop}
              disabled={isConnecting}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-full shadow-lg transition-all transform hover:scale-105 flex items-center gap-2 disabled:bg-slate-400 disabled:cursor-not-allowed"
            >
              <StopIcon className="w-6 h-6" />
              Stop Dictation
            </button>
        )}
    </div>
  );
};
