import React, { useState } from 'react';
import { Bot, Sparkles, Loader2 } from 'lucide-react';
import { generateDesignAdvice } from '../services/geminiService';

const AIAssistant = () => {
  const [room, setRoom] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [style, setStyle] = useState('Moderno');
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!room || !dimensions) return;

    setLoading(true);
    setAdvice(null);
    const result = await generateDesignAdvice(room, dimensions, style);
    setAdvice(result);
    setLoading(false);
  };

  return (
    <section id="asistente-ia" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-full mb-4">
            <Bot className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Asistente de Diseño IA</h2>
          <p className="text-slate-600">
            ¿Indeciso con los materiales o colores? Nuestra IA te sugiere la mejor combinación para tu espacio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Mueble a cotizar</label>
                <input
                  type="text"
                  required
                  value={room}
                  onChange={(e) => setRoom(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder-slate-400"
                  placeholder="Ej: Cocina americana"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Dimensiones aprox.</label>
                <input
                  type="text"
                  required
                  value={dimensions}
                  onChange={(e) => setDimensions(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder-slate-400"
                  placeholder="Ej: 3m x 2m"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Estilo Preferido</label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                >
                  <option value="Moderno">Moderno (Minimalista)</option>
                  <option value="Rústico">Rústico (Madera natural)</option>
                  <option value="Industrial">Industrial (Gris/Cemento)</option>
                  <option value="Clásico">Clásico (Tonos cálidos)</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center transition-all duration-300 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin mr-2" />
                    Consultando...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 mr-2" />
                    Generar Sugerencia
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Response Area */}
          <div className="relative bg-white p-8 rounded-2xl border border-slate-200 shadow-lg flex flex-col">
             <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center border-b border-slate-100 pb-4">
               <Bot className="w-5 h-5 mr-2 text-blue-600" /> 
               Recomendación
             </h3>
             
             <div className="flex-1 overflow-y-auto min-h-[200px] text-slate-600">
               {advice ? (
                 <div className="prose prose-slate prose-sm max-w-none">
                   <p className="whitespace-pre-line leading-relaxed">{advice}</p>
                 </div>
               ) : (
                 <div className="h-full flex flex-col items-center justify-center text-slate-400">
                   <Sparkles className="w-12 h-12 mb-3 opacity-20" />
                   <p className="text-sm text-center">Completa el formulario para recibir una idea profesional.</p>
                 </div>
               )}
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAssistant;