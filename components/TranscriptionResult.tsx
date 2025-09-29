
import React, { useState, useEffect } from 'react';

interface TranscriptionResultProps {
  text: string;
}

const ClipboardIcon: React.FC<{ copied: boolean }> = ({ copied }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={`h-5 w-5 mr-2 transition-all duration-200 ${copied ? 'text-green-500' : 'text-slate-500'}`}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    {copied ? (
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    ) : (
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
    )}
  </svg>
);


const TranscriptionResult: React.FC<TranscriptionResultProps> = ({ text }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-semibold text-slate-800">Transcrição:</h2>
        <button
          onClick={handleCopy}
          className="flex items-center px-3 py-1.5 text-sm font-medium text-slate-700 bg-slate-100 rounded-md hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all"
        >
          <ClipboardIcon copied={copied} />
          {copied ? 'Copiado!' : 'Copiar'}
        </button>
      </div>
      <div className="w-full p-4 bg-slate-50 border border-slate-200 rounded-lg max-h-96 overflow-y-auto">
        <p className="text-slate-700 whitespace-pre-wrap font-mono text-sm leading-relaxed">
          {text}
        </p>
      </div>
    </div>
  );
};

export default TranscriptionResult;
