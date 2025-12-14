import React, { useState, useCallback } from 'react';
import { ImageUpload } from './components/ImageUpload';
import { PersonaForm } from './components/PersonaForm';
import { ResultGallery } from './components/ResultGallery';
import { PersonaData, GeneratedImage, GenerationStyle } from './types';
import { INITIAL_PERSONA_DATA } from './constants';
import { generatePersonaImage } from './services/geminiService';
import { Wand2, Layout, Info } from 'lucide-react';

const App: React.FC = () => {
  const [productImage, setProductImage] = useState<string | null>(null);
  const [personaData, setPersonaData] = useState<PersonaData>(INITIAL_PERSONA_DATA);
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState<GeneratedImage[]>([]);

  const handlePersonaChange = useCallback((field: keyof PersonaData, value: string) => {
    setPersonaData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleGenerate = async () => {
    if (!productImage) return;
    
    setIsGenerating(true);
    
    // Prepare placeholders
    const styles = [
      GenerationStyle.REALISTIC,
      GenerationStyle.ADVERTISING,
      GenerationStyle.LIFESTYLE,
      GenerationStyle.ARTISTIC
    ];

    const initialResults: GeneratedImage[] = styles.map((style, index) => ({
      id: `gen-${index}`,
      styleName: style,
      imageUrl: '',
      isLoading: true
    }));

    setResults(initialResults);

    // Launch parallel requests
    const promises = styles.map(async (style, index) => {
      try {
        const url = await generatePersonaImage(productImage, personaData, style);
        setResults(prev => prev.map(item => 
          item.styleName === style 
            ? { ...item, imageUrl: url, isLoading: false } 
            : item
        ));
      } catch (error) {
        setResults(prev => prev.map(item => 
          item.styleName === style 
            ? { ...item, isLoading: false, error: "Falha na geração" } 
            : item
        ));
      }
    });

    await Promise.allSettled(promises);
    setIsGenerating(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Layout className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">
              PersonaGen <span className="text-indigo-600">AI</span>
            </h1>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-sm font-medium text-slate-500">
             <span className="flex items-center gap-1"><Info size={16}/> Ferramenta de Marketing Digital</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        <div className="text-center mb-10">
          <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-4">
            Visualize seu produto em qualquer cenário
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Envie a foto do seu produto e nossa IA criará automaticamente 4 variações de personas utilizando-o em diferentes estilos.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Upload & Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-bold text-slate-800 mb-4">1. Upload do Produto</h3>
              <ImageUpload 
                image={productImage} 
                onImageUpload={setProductImage} 
                onClear={() => setProductImage(null)} 
              />
            </div>

            {productImage && (
              <div className="hidden lg:block sticky top-24">
                 <button
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white text-lg font-bold py-4 px-6 rounded-xl shadow-lg shadow-indigo-200 transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                      Criando Imagens...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-6 h-6" />
                      Gerar Personas
                    </>
                  )}
                </button>
                <p className="text-center text-xs text-slate-400 mt-3">
                  Gera 4 imagens únicas baseadas na configuração.
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Persona Configuration */}
          <div className="lg:col-span-7">
            <PersonaForm 
              data={personaData} 
              onChange={handlePersonaChange} 
              disabled={isGenerating}
            />
            
            {/* Mobile Generate Button */}
            {productImage && (
              <div className="lg:hidden mt-8">
                 <button
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white text-lg font-bold py-4 px-6 rounded-xl shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-3"
                >
                  {isGenerating ? (
                    <>
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                      Criando Imagens...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-6 h-6" />
                      Gerar Personas
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Results Section */}
        <ResultGallery results={results} />

      </main>
    </div>
  );
};

export default App;
