/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Timer, Zap, History, RefreshCw, AlertTriangle, Info } from 'lucide-react';
import { getStressTip } from './lib/gemini';

export default function App() {
  const [currentTip, setCurrentTip] = useState<string>('Carregando primeira dose de estresse...');
  const [history, setHistory] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState<number>(300); // 5 minutes in seconds
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const fetchNewTip = useCallback(async () => {
    setIsLoading(true);
    const tip = await getStressTip();
    
    setCurrentTip((prev) => {
      if (prev && prev !== 'Carregando primeira dose de estresse...') {
        setHistory((h) => [prev, ...h].slice(0, 10));
      }
      return tip;
    });
    
    setTimeLeft(300);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    fetchNewTip();
  }, [fetchNewTip]);

  useEffect(() => {
    if (timeLeft <= 0) {
      fetchNewTip();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, fetchNewTip]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 font-sans selection:bg-orange-500/30">
      {/* Background Decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-orange-500/10 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative max-w-2xl mx-auto px-6 py-12 md:py-24 flex flex-col items-center">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Zap size={14} />
            Manual de Sobrevivência (Dela)
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter mb-4 bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            STRESS-O-MATIC
          </h1>
          <p className="text-slate-400 text-lg max-w-md mx-auto">
            Pequenas doses de caos controlado para manter o relacionamento... interessante.
          </p>
        </motion.div>

        {/* Main Card */}
        <motion.div 
          layout
          className="w-full bg-slate-900/50 border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
            <motion.div 
              className="h-full bg-orange-500"
              initial={{ width: "100%" }}
              animate={{ width: `${(timeLeft / 300) * 100}%` }}
              transition={{ duration: 1, ease: "linear" }}
            />
          </div>

          <div className="flex justify-between items-start mb-8">
            <div className="flex items-center gap-2 text-slate-400 font-mono text-sm">
              <Timer size={16} className="text-orange-500" />
              Próxima dose em: <span className="text-white font-bold">{formatTime(timeLeft)}</span>
            </div>
            <button 
              onClick={fetchNewTip}
              disabled={isLoading}
              className="p-2 rounded-full hover:bg-white/5 text-slate-400 transition-colors disabled:opacity-50"
              title="Gerar agora"
            >
              <RefreshCw size={20} className={isLoading ? "animate-spin" : ""} />
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentTip}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.05, y: -10 }}
              className="min-h-[120px] flex flex-col items-center justify-center text-center"
            >
              <p className="text-2xl md:text-3xl font-medium leading-tight text-white italic mb-8">
                "{currentTip}"
              </p>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={fetchNewTip}
                disabled={isLoading}
                className="group relative px-8 py-3 bg-orange-500 hover:bg-orange-400 text-white font-bold rounded-2xl transition-all shadow-lg shadow-orange-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isLoading ? (
                  <RefreshCw size={20} className="animate-spin" />
                ) : (
                  <>
                    <span>Próxima Travessura</span>
                    <Zap size={18} className="group-hover:animate-pulse" />
                  </>
                )}
              </motion.button>
            </motion.div>
          </AnimatePresence>

          <div className="mt-12 pt-8 border-t border-white/5 flex items-center gap-3 text-slate-500 text-sm italic">
            <Info size={16} className="shrink-0" />
            <p>Use com moderação. Não nos responsabilizamos por sofás desconfortáveis.</p>
          </div>
        </motion.div>

        {/* History */}
        {history.length > 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full mt-16"
          >
            <div className="flex items-center gap-2 mb-6 text-slate-400 font-bold uppercase tracking-widest text-xs">
              <History size={14} />
              Arquivo de Travessuras
            </div>
            <div className="space-y-3">
              {history.map((tip, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-4 rounded-2xl bg-white/5 border border-white/5 text-slate-400 text-sm hover:bg-white/[0.07] transition-colors"
                >
                  {tip}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Warning Footer */}
        <div className="mt-24 text-center opacity-30 hover:opacity-100 transition-opacity duration-500">
          <div className="flex items-center justify-center gap-2 text-orange-500 mb-2">
            <AlertTriangle size={16} />
            <span className="text-xs font-bold uppercase tracking-tighter">Aviso de Segurança</span>
          </div>
          <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em]">
            Este aplicativo é puramente satírico. Ame seu parceiro.
          </p>
        </div>
      </main>
    </div>
  );
}
