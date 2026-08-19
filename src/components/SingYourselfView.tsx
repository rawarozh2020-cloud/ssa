import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Home, Mic, Sparkles, Volume2, RotateCcw } from 'lucide-react';
import { sounds } from '../utils/audio';

interface SingYourselfViewProps {
  onGoHome: () => void;
}

export const SingYourselfView: React.FC<SingYourselfViewProps> = ({ onGoHome }) => {
  const [seconds, setSeconds] = useState(30);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    } else if (seconds === 0) {
      setIsActive(false);
      sounds.playFanfare();
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  const handleToggle = () => {
    sounds.playClick();
    setIsActive((prev) => !prev);
  };

  const handleReset = () => {
    sounds.playClick();
    setSeconds(30);
    setIsActive(false);
  };

  return (
    <div className="relative w-full h-full min-h-[600px] flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#060c20] via-[#0b1f48] to-[#030612] select-none text-white p-4 sm:p-6">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(236,72,153,0.15)_0%,rgba(6,182,212,0.15)_60%,transparent_80%)] pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 max-w-xl mx-auto w-full text-center mt-2">
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-2 border-rose-500/60 rounded-2xl px-6 py-3 shadow-[0_0_30px_rgba(244,63,94,0.3)]">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-wide font-sans flex items-center justify-center gap-2">
            <Mic className="w-7 h-7 text-rose-400" />
            <span>خۆت گۆرانی بڵێ</span>
          </h1>
          <p className="text-xs sm:text-sm text-rose-200 mt-0.5">
            تیمی سزا دراو پێویستە بۆ ماوەی 30 چرکە پارچە گۆرانییەکی خۆش پێشکەش بکات
          </p>
        </div>
      </div>

      {/* Center Simulated Microphone & Frequency Visualizer */}
      <div className="relative z-10 flex flex-col items-center justify-center my-auto">
        <motion.div
          animate={isActive ? { scale: [1, 1.1, 1] } : { scale: 1 }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-b from-rose-500 via-purple-600 to-indigo-700 p-1 shadow-[0_0_50px_rgba(244,63,94,0.6)] flex items-center justify-center"
        >
          <div className="w-full h-full rounded-full bg-slate-950 flex flex-col items-center justify-center">
            <Mic className={`w-16 h-16 ${isActive ? 'text-rose-400 animate-bounce' : 'text-slate-500'}`} />
            <div className="text-2xl font-black text-white mt-1">{seconds}s</div>
          </div>
        </motion.div>

        {/* Animated Frequency Bars */}
        <div className="flex items-center gap-1.5 mt-8 h-16">
          {[...Array(18)].map((_, i) => (
            <motion.div
              key={i}
              className="w-1.5 sm:w-2 bg-gradient-to-t from-cyan-500 to-rose-400 rounded-full"
              animate={
                isActive
                  ? {
                      height: [`${Math.random() * 20 + 10}px`, `${Math.random() * 50 + 15}px`, `${Math.random() * 20 + 10}px`],
                    }
                  : { height: '10px' }
              }
              transition={{
                duration: 0.4 + Math.random() * 0.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 mt-6">
          <button
            onClick={handleToggle}
            className={`px-6 py-2.5 rounded-2xl font-black text-sm sm:text-base transition-all shadow-lg flex items-center gap-2 ${
              isActive
                ? 'bg-amber-600 hover:bg-amber-500 text-white'
                : 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 text-white'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>{isActive ? 'وەستاندنی کات' : 'دەستپێکردنی گۆرانی'}</span>
          </button>
          <button
            onClick={handleReset}
            className="p-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            title="سەرلەنوێ"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Bottom Home Button */}
      <div className="relative z-10 flex items-center justify-start max-w-xl mx-auto w-full pt-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            sounds.playClick();
            onGoHome();
          }}
          className="flex items-center gap-2 px-6 py-2 rounded-xl bg-gradient-to-r from-blue-700 to-cyan-700 hover:from-blue-600 hover:to-cyan-600 text-white font-black text-xs sm:text-sm border-2 border-cyan-300 shadow-lg cursor-pointer transition-all"
        >
          <Home className="w-4 h-4" />
          <span>home (خشتەی پرسیارەکان)</span>
        </motion.button>
      </div>
    </div>
  );
};
