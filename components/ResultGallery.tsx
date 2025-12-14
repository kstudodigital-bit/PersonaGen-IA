import React from 'react';
import { GeneratedImage } from '../types';
import { Download, Loader2, AlertCircle } from 'lucide-react';

interface ResultGalleryProps {
  results: GeneratedImage[];
}

export const ResultGallery: React.FC<ResultGalleryProps> = ({ results }) => {
  if (results.length === 0) return null;

  return (
    <div className="mt-12 animate-fade-in">
      <h2 className="text-2xl font-bold text-slate-800 mb-6 border-l-4 border-indigo-600 pl-4">
        Resultados Gerados
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {results.map((result) => (
          <div key={result.id} className="bg-white rounded-xl shadow-md border border-slate-200 overflow-hidden flex flex-col h-full">
            
            <div className="p-3 bg-slate-50 border-b border-slate-100">
              <span className="text-sm font-bold text-indigo-900 uppercase tracking-wide">
                {result.styleName}
              </span>
            </div>

            <div className="relative aspect-square bg-slate-100 flex items-center justify-center">
              {result.isLoading ? (
                <div className="flex flex-col items-center gap-3 text-indigo-600">
                  <Loader2 size={32} className="animate-spin" />
                  <span className="text-sm font-medium">Gerando...</span>
                </div>
              ) : result.error ? (
                <div className="flex flex-col items-center gap-2 text-red-500 p-4 text-center">
                  <AlertCircle size={32} />
                  <span className="text-sm">{result.error}</span>
                </div>
              ) : (
                <img 
                  src={result.imageUrl} 
                  alt={`Generated ${result.styleName}`} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              )}
            </div>

            <div className="p-4 mt-auto">
              <button
                disabled={result.isLoading || !!result.error}
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = result.imageUrl;
                  link.download = `persona-${result.styleName.toLowerCase().replace(/\s/g, '-')}.png`;
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-2.5 rounded-lg hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm"
              >
                <Download size={16} />
                Baixar Alta Qualidade
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
