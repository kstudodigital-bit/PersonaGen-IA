import React, { useCallback } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

interface ImageUploadProps {
  image: string | null;
  onImageUpload: (base64: string) => void;
  onClear: () => void;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ image, onImageUpload, onClear }) => {
  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.match('image.*')) {
        alert("Por favor, envie apenas imagens (JPG, PNG, WEBP).");
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        onImageUpload(result);
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  if (image) {
    return (
      <div className="relative w-full h-64 bg-slate-100 rounded-xl border-2 border-slate-200 overflow-hidden group shadow-sm">
        <img 
          src={image} 
          alt="Product Preview" 
          className="w-full h-full object-contain p-4" 
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button 
            onClick={onClear}
            className="bg-white text-red-600 px-4 py-2 rounded-lg font-medium shadow-lg hover:bg-red-50 transition-colors flex items-center gap-2"
          >
            <X size={20} />
            Remover Imagem
          </button>
        </div>
        <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded text-xs font-bold text-slate-600 shadow-sm">
          Produto Original
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <label 
        htmlFor="product-upload" 
        className="flex flex-col items-center justify-center w-full h-64 border-2 border-indigo-200 border-dashed rounded-xl cursor-pointer bg-indigo-50/30 hover:bg-indigo-50 transition-colors group"
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
          <div className="bg-white p-4 rounded-full shadow-sm mb-4 group-hover:scale-110 transition-transform duration-200">
            <Upload className="w-8 h-8 text-indigo-600" />
          </div>
          <p className="mb-2 text-lg font-semibold text-slate-700">Clique para enviar a foto do produto</p>
          <p className="text-sm text-slate-500">JPG, PNG ou WEBP (Max 5MB)</p>
        </div>
        <input 
          id="product-upload" 
          type="file" 
          className="hidden" 
          accept="image/png, image/jpeg, image/webp"
          onChange={handleFileChange}
        />
      </label>
    </div>
  );
};
