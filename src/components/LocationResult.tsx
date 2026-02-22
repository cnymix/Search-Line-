import React from 'react';
import Markdown from 'react-markdown';
import { MapPin, Info, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

interface LocationResultProps {
  result: string | null;
  isLoading: boolean;
}

export const LocationResult: React.FC<LocationResultProps> = ({ result, isLoading }) => {
  if (isLoading) {
    return (
      <div className="w-full max-w-xl mx-auto mt-8 p-8 flex flex-col items-center justify-center gap-4 bg-white rounded-2xl border border-zinc-100 shadow-sm">
        <Loader2 className="animate-spin text-emerald-600" size={40} />
        <p className="text-zinc-600 font-medium animate-pulse">Analisando a imagem...</p>
      </div>
    );
  }

  if (!result) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-xl mx-auto mt-8 bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden"
    >
      <div className="p-4 border-b border-zinc-50 bg-zinc-50/50 flex items-center gap-2">
        <MapPin size={18} className="text-emerald-600" />
        <h2 className="font-semibold text-zinc-900">Resultado da Análise</h2>
      </div>
      <div className="p-6">
        <div className="prose prose-zinc max-w-none prose-headings:text-zinc-900 prose-p:text-zinc-600 prose-strong:text-zinc-900">
          <Markdown>{result}</Markdown>
        </div>
      </div>
      <div className="p-4 bg-emerald-50/50 border-t border-emerald-100 flex items-start gap-3">
        <Info size={18} className="text-emerald-600 mt-0.5 shrink-0" />
        <p className="text-xs text-emerald-800 leading-relaxed">
          Esta análise é baseada em inteligência artificial e pode não ser 100% precisa. 
          Sempre verifique as informações se forem críticas.
        </p>
      </div>
    </motion.div>
  );
};
