/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MapPin, Compass, Github } from 'lucide-react';
import { FileUploader } from './components/FileUploader';
import { LocationResult } from './components/LocationResult';
import { identifyLocation } from './services/gemini';
import { motion } from 'motion/react';

export default function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = async (file: File) => {
    setSelectedFile(file);
    setResult(null);
    setError(null);
    setIsLoading(true);

    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const base64 = e.target?.result as string;
        try {
          const analysis = await identifyLocation(base64, file.type);
          setResult(analysis);
        } catch (err) {
          console.error(err);
          setError('Ocorreu um erro ao processar a imagem. Verifique sua conexão ou tente novamente mais tarde.');
        } finally {
          setIsLoading(false);
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error(err);
      setError('Erro ao ler o arquivo.');
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setSelectedFile(null);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-zinc-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
              <Compass size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight">Search Line</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-500">
            <a href="#" className="hover:text-zinc-900 transition-colors">Como funciona</a>
            <a href="#" className="hover:text-zinc-900 transition-colors">Privacidade</a>
            <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900 text-white rounded-full hover:bg-zinc-800 transition-colors">
              <Github size={16} />
              <span>GitHub</span>
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12 md:py-20">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 leading-[1.1]">
              Descubra onde suas <span className="text-emerald-600">fotos</span> foram tiradas
            </h1>
            <p className="text-lg text-zinc-500 mb-8 max-w-xl mx-auto">
              Faça o upload de qualquer imagem e nossa IA identificará o local, 
              fornecerá coordenadas e curiosidades sobre o destino.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <FileUploader 
            onFileSelect={handleFileSelect} 
            selectedFile={selectedFile}
            onClear={handleClear}
          />
        </motion.div>

        {error && (
          <div className="max-w-xl mx-auto mt-6 p-4 bg-red-50 border border-red-100 rounded-xl text-red-700 text-sm flex items-center gap-3">
            <div className="shrink-0 w-2 h-2 rounded-full bg-red-500" />
            {error}
          </div>
        )}

        <LocationResult result={result} isLoading={isLoading} />

        {/* Features Section */}
        {!selectedFile && !isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24">
            {[
              {
                icon: <MapPin className="text-emerald-600" />,
                title: "Identificação Precisa",
                desc: "Reconhece pontos turísticos, arquitetura e paisagens naturais ao redor do mundo."
              },
              {
                icon: <Compass className="text-emerald-600" />,
                title: "Dados Geográficos",
                desc: "Obtenha coordenadas aproximadas e informações detalhadas sobre a região."
              },
              {
                icon: <Github className="text-emerald-600" />,
                title: "Código Aberto",
                desc: "Construído com as tecnologias mais modernas e focado em privacidade."
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="p-6 bg-white rounded-2xl border border-zinc-100 shadow-sm"
              >
                <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      <footer className="mt-20 py-12 border-t border-zinc-100 text-center">
        <p className="text-zinc-400 text-sm">
          &copy; {new Date().getFullYear()} Search Line. Alimentado por Gemini 3 Flash.
        </p>
      </footer>
    </div>
  );
}
