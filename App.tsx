
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header.tsx';
import { Footer } from './components/Footer.tsx';
import { ImageUploader } from './components/ImageUploader.tsx';
import { AnalysisView } from './components/AnalysisView.tsx';
import { AnalysisStatus, AnalysisResult } from './types.ts';
import { analyzeXray } from './services/visionService.ts';

const App: React.FC = () => {
  const [status, setStatus] = useState<AnalysisStatus>(AnalysisStatus.IDLE);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [clinicalContext, setClinicalContext] = useState<string>('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = (base64: string, file: File) => {
    setSelectedImage(base64);
    setSelectedFile(file);
    setResult(null);
    setError(null);
  };

  const startAnalysis = async () => {
    if (!selectedImage || !selectedFile) return;
    
    setError(null);
    setStatus(AnalysisStatus.ANALYZING);

    try {
      const reportText = await analyzeXray(selectedImage, selectedFile.type, clinicalContext);
      setResult({
        report: reportText,
        timestamp: new Date().toLocaleTimeString(),
      });
      setStatus(AnalysisStatus.COMPLETED);
    } catch (err) {
      console.error('Analysis failed:', err);
      setError('Analysis failed. Please ensure the image is a valid X-ray and your API key is configured correctly.');
      setStatus(AnalysisStatus.ERROR);
    }
  };

  const handleReset = () => {
    setSelectedImage(null);
    setSelectedFile(null);
    setClinicalContext('');
    setResult(null);
    setError(null);
    setStatus(AnalysisStatus.IDLE);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow flex flex-col items-center p-4 md:p-8">
        <div className="w-full max-w-6xl mx-auto">
          
          <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <h2 className="text-3xl font-black text-slate-900 leading-tight">Diagnostic X-ray Analyzer</h2>
              <p className="text-slate-500 font-medium">Artificial Intelligence for Clinical Decision Support.</p>
            </div>
            {selectedImage && (
              <button 
                onClick={handleReset}
                className="text-sm font-bold text-cyan-600 hover:text-cyan-700 bg-cyan-50 px-4 py-2 rounded-lg transition-colors border border-cyan-100"
              >
                Upload New Image
              </button>
            )}
          </div>

          {!result && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-top-4 duration-700">
              <div className="lg:col-span-2">
                <ImageUploader 
                  onImageSelected={handleImageSelected} 
                  isAnalyzing={status === AnalysisStatus.ANALYZING} 
                />
                {selectedImage && status !== AnalysisStatus.ANALYZING && (
                  <div className="mt-4 p-4 bg-black rounded-lg border-2 border-slate-800 flex justify-center h-64 overflow-hidden shadow-inner">
                    <img src={selectedImage} alt="Preview" className="max-h-full object-contain" />
                  </div>
                )}
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-cyan-500" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  Clinical Context
                </h3>
                <textarea
                  className="w-full h-32 p-3 text-sm border border-slate-200 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all outline-none resize-none mb-4"
                  placeholder="E.g., 45yo male with persistent dry cough and chest pain for 3 days..."
                  value={clinicalContext}
                  onChange={(e) => setClinicalContext(e.target.value)}
                  disabled={status === AnalysisStatus.ANALYZING}
                />
                <button
                  onClick={startAnalysis}
                  disabled={!selectedImage || status === AnalysisStatus.ANALYZING}
                  className="w-full py-3 bg-cyan-600 hover:bg-cyan-700 disabled:bg-slate-300 text-white font-bold rounded-lg shadow-md transition-all flex items-center justify-center gap-2"
                >
                  {status === AnalysisStatus.ANALYZING ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                      Run Analysis
                    </>
                  )}
                </button>
                {error && <p className="mt-4 text-xs text-red-600 font-bold">{error}</p>}
              </div>
            </div>
          )}

          {result && (
            <AnalysisView 
              image={selectedImage} 
              status={status} 
              result={result} 
            />
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
