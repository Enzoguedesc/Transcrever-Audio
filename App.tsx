
import React, { useState, useCallback } from 'react';
import { AppStatus } from './types';
import { MAX_FILE_SIZE_BYTES, MAX_FILE_SIZE_MB } from './constants';
import { fileToBase64, transcribeAudio } from './services/geminiService';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import TranscriptionResult from './components/TranscriptionResult';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';

const App: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [transcription, setTranscription] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = useCallback((selectedFile: File | null) => {
    if (selectedFile) {
      if (selectedFile.size > MAX_FILE_SIZE_BYTES) {
        setError(`O arquivo é muito grande. O tamanho máximo é de ${MAX_FILE_SIZE_MB}MB.`);
        setFile(null);
        setStatus(AppStatus.IDLE);
      } else {
        setFile(selectedFile);
        setError(null);
        setStatus(AppStatus.IDLE);
        setTranscription('');
      }
    } else {
      setFile(null);
      setStatus(AppStatus.IDLE);
    }
  }, []);
  
  const handleTranscribe = async () => {
    if (!file) {
      setError('Por favor, selecione um arquivo de áudio primeiro.');
      return;
    }

    setStatus(AppStatus.LOADING);
    setError(null);
    setTranscription('');

    try {
      const base64Audio = await fileToBase64(file);
      const result = await transcribeAudio(base64Audio, file.type);
      setTranscription(result);
      setStatus(AppStatus.SUCCESS);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Um erro inesperado ocorreu.';
      setError(errorMessage);
      setStatus(AppStatus.ERROR);
    }
  };

  const isButtonDisabled = status === AppStatus.LOADING || !file;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-slate-200 font-sans text-slate-800 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-3xl mx-auto">
        <Header />
        <main className="bg-white/80 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-lg border border-gray-200 mt-6">
          <div className="space-y-6">
            <FileUpload onFileSelect={handleFileSelect} file={file} />
            
            {error && status !== AppStatus.LOADING && <ErrorMessage message={error} />}

            <div className="text-center">
              <button
                onClick={handleTranscribe}
                disabled={isButtonDisabled}
                className={`w-full sm:w-auto px-8 py-3 text-lg font-semibold text-white rounded-lg shadow-md transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-offset-2
                  ${isButtonDisabled
                    ? 'bg-indigo-300 cursor-not-allowed'
                    : 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500'
                  }`}
              >
                {status === AppStatus.LOADING ? 'Transcrevendo...' : 'Transcrever Áudio'}
              </button>
            </div>

            {status === AppStatus.LOADING && <Loader />}
            
            {status === AppStatus.SUCCESS && transcription && (
              <TranscriptionResult text={transcription} />
            )}
          </div>
        </main>
        <footer className="text-center mt-8 text-slate-500 text-sm">
          <p>Powered by Gemini API</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
