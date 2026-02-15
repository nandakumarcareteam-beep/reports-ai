
export enum AnalysisStatus {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  ANALYZING = 'ANALYZING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR',
}

export interface AnalysisResult {
  report: string;
  timestamp: string;
}

// DictationStatus represents the states of the medical dictation service.
export enum DictationStatus {
  IDLE = 'IDLE',
  CONNECTING = 'CONNECTING',
  LISTENING = 'LISTENING',
  STOPPING = 'STOPPING',
  ERROR = 'ERROR',
}
