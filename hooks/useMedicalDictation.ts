
import { useState, useRef, useCallback, useEffect } from 'react';
import { DictationStatus } from '../types';
import { expandAbbreviations } from '../utils/abbreviations';
import { startGeminiSession, createMicrophoneStreamer } from '../services/geminiService';
import { LiveSession, LiveServerMessage } from '@google/genai';

export const useMedicalDictation = () => {
  const [status, setStatus] = useState<DictationStatus>(DictationStatus.IDLE);
  const [finalTranscript, setFinalTranscript] = useState<string>('');
  const [interimTranscript, setInterimTranscript] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const sessionRef = useRef<LiveSession | null>(null);
  const microphoneStreamerRef = useRef<{ start: () => Promise<void>; stop: () => void; } | null>(null);
  const currentTurnTranscriptRef = useRef<string>('');

  const handleStop = useCallback(() => {
    if (microphoneStreamerRef.current) {
        microphoneStreamerRef.current.stop();
        microphoneStreamerRef.current = null;
    }
    if (sessionRef.current) {
        sessionRef.current.close();
        sessionRef.current = null;
    }
    setStatus(DictationStatus.IDLE);
    setInterimTranscript('');
  }, []);

  useEffect(() => {
    return () => {
      // Cleanup on unmount
      if (status !== DictationStatus.IDLE) {
        handleStop();
      }
    };
  }, [status, handleStop]);

  const startDictation = useCallback(async () => {
    if (status !== DictationStatus.IDLE) return;

    setStatus(DictationStatus.CONNECTING);
    setError(null);
    currentTurnTranscriptRef.current = '';

    try {
        const sessionPromise = startGeminiSession({
            onOpen: () => {
                setStatus(DictationStatus.LISTENING);
            },
            onMessage: (message: LiveServerMessage) => {
                if (message.serverContent?.inputTranscription) {
                    const text = message.serverContent.inputTranscription.text;
                    currentTurnTranscriptRef.current += text;
                    setInterimTranscript(currentTurnTranscriptRef.current);
                }

                if (message.serverContent?.turnComplete) {
                    const expandedText = expandAbbreviations(currentTurnTranscriptRef.current);
                    setFinalTranscript(prev => (prev ? prev + ' ' : '') + expandedText);
                    currentTurnTranscriptRef.current = '';
                    setInterimTranscript('');
                }
            },
            onError: (e) => {
                console.error('Session Error:', e);
                setError('A session error occurred. Please try again.');
                setStatus(DictationStatus.ERROR);
                handleStop();
            },
            onClose: () => {
                // If there's any remaining text in the turn, process it.
                if (currentTurnTranscriptRef.current.trim()) {
                    const expandedText = expandAbbreviations(currentTurnTranscriptRef.current);
                    setFinalTranscript(prev => (prev ? prev + ' ' : '') + expandedText);
                }
                setStatus(DictationStatus.IDLE);
                setInterimTranscript('');
            },
        });
        
        sessionPromise.then(session => {
            sessionRef.current = session;
            microphoneStreamerRef.current = createMicrophoneStreamer(sessionPromise, () => {});
            return microphoneStreamerRef.current.start();
        }).catch(err => {
            console.error('Failed to start session or microphone:', err);
            let errorMessage = 'Failed to start dictation. Please check your microphone permissions.';
            if (err instanceof DOMException && err.name === 'NotAllowedError') {
                errorMessage = 'Microphone access was denied. Please allow microphone access in your browser settings.';
            }
            setError(errorMessage);
            setStatus(DictationStatus.ERROR);
            handleStop();
        });

    } catch (err) {
        console.error('Dictation initialization failed:', err);
        setError('Could not initialize dictation service.');
        setStatus(DictationStatus.ERROR);
    }
  }, [status, handleStop]);

  const stopDictation = useCallback(() => {
    if (status === DictationStatus.LISTENING || status === DictationStatus.CONNECTING) {
        setStatus(DictationStatus.STOPPING);
        handleStop();
    }
  }, [status, handleStop]);

  return { status, finalTranscript, interimTranscript, error, startDictation, stopDictation };
};
