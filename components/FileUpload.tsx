
import React, { useCallback } from 'react';
import { MAX_FILE_SIZE_MB } from '../constants';

interface FileUploadProps {
  onFileSelect: (file: File | null) => void;
  file: File | null;
}

const UploadIcon: React.FC = () => (
  <svg className="w-12 h-12 mx-auto text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path>
  </svg>
);

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, file }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    } else {
      onFileSelect(null);
    }
  };

  const handleDragOver = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    }
  }, [onFileSelect]);


  return (
    <div>
      <label
        htmlFor="file-upload"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className="relative block w-full rounded-lg border-2 border-dashed border-slate-300 p-8 sm:p-12 text-center hover:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 cursor-pointer transition-colors duration-200"
      >
        {!file ? (
          <>
            <UploadIcon />
            <span className="mt-2 block text-sm font-semibold text-slate-900">
              Arraste e solte um arquivo de áudio aqui
            </span>
            <span className="block text-xs text-slate-500">ou clique para selecionar</span>
            <span className="mt-4 block text-xs text-slate-500">
              Qualquer formato de áudio, máx. {MAX_FILE_SIZE_MB}MB
            </span>
          </>
        ) : (
          <div className="text-center font-medium text-slate-700">
            <p className="text-indigo-600 break-all">{file.name}</p>
            <p className="text-sm text-slate-500 mt-1">
              {(file.size / 1024 / 1024).toFixed(2)} MB
            </p>
            <button
              onClick={(e) => {
                e.preventDefault();
                onFileSelect(null);
                const fileInput = document.getElementById('file-upload') as HTMLInputElement;
                if(fileInput) fileInput.value = '';
              }}
              className="mt-4 inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              Remover
            </button>
          </div>
        )}
        <input
          id="file-upload"
          name="file-upload"
          type="file"
          accept="audio/*"
          className="sr-only"
          onChange={handleFileChange}
        />
      </label>
    </div>
  );
};

export default FileUpload;
