import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Mic, Smile, Music2, Sparkles, RefreshCw, X } from 'lucide-react';
import { JOKES_LIST } from '../data/penaltiesData';
import { sounds } from '../utils/audio';

interface PenaltyViewProps {
  onGoHome: () => void;
  onGoToSongs: () => void;
  onGoToSingYourself: () => void;
}

export const PenaltyView: React.FC<PenaltyViewProps> = ({
  onGoHome,
  onGoToSongs,
  onGoToSingYourself,
}) => {
  const [selectedJokeIndex, setSelectedJokeIndex] = useState<number | null>(null);

  const handleOpenJokes = () => {
    sounds.playClick();
    setSelectedJokeIndex(0);
  };

  const handleNextJoke = () => {
    sounds.playClick();
    setSelectedJokeIndex((prev) => (prev !== null ? (prev + 1) % JOKES_LIST.length : 0));
  };

  return (
    <div className="relative w-full h-full min-h-[600px] flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#030919] via-[#091f46] to-[#020712] select-none text-white p-4 sm:p-6">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(220,38,38,0.15)_0%,rgba(14,116,144,0.15)_50%,transparent_80%)] pointer-events-none" />

      {/* Top Banner (Slide 36 replica) */}
      <div className="relative z-10 max-w-2xl mx-auto w-full text-center mt-4">
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-2 border-slate-400/60 rounded-2xl px-6 py-4 shadow-[0_0_30px_rgba(0,0,0,0.8)]">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-wide font-sans">
            یەک لەم سزایانە هەڵبژێرە
          </h1>
          <p className="text-xs sm:text-sm text-amber-300/90 mt-1 font-medium">
            سزای تیمی وەڵام نەدراوە یان دۆڕاو بە شێوەیەکی فێرکاری و خۆش
          </p>
        </div>
      </div>

      {/* Center 3 Penalty Cards (Slide 36 replica) */}
      <div className="relative z-10 flex flex-col gap-4 max-w-xl mx-auto w-full my-auto">
        {/* Option 1: کاریۆکی (Karaoke) */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            sounds.playClick();
            onGoToSongs();
          }}
          className="relative group bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 hover:from-blue-800 hover:to-indigo-800 border-2 border-cyan-400 rounded-2xl p-5 sm:p-6 text-center shadow-[0_0_20px_rgba(6,182,212,0.35)] cursor-pointer transition-all flex items-center justify-between"
        >
          <Music2 className="w-8 h-8 text-cyan-300 group-hover:scale-110 transition-transform" />
          <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-wide">
            کاریۆکی
          </span>
          <Sparkles className="w-6 h-6 text-amber-300" />
        </motion.button>

        {/* Option 2: نوکتە (Joke) */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleOpenJokes}
          className="relative group bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 hover:from-blue-800 hover:to-indigo-800 border-2 border-cyan-400 rounded-2xl p-5 sm:p-6 text-center shadow-[0_0_20px_rgba(6,182,212,0.35)] cursor-pointer transition-all flex items-center justify-between"
        >
          <Smile className="w-8 h-8 text-amber-400 group-hover:scale-110 transition-transform" />
          <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-wide">
            نوکتە
          </span>
          <Sparkles className="w-6 h-6 text-amber-300" />
        </motion.button>

        {/* Option 3: خۆت گۆرانی بڵێ (Sing yourself) */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            sounds.playClick();
            onGoToSingYourself();
          }}
          className="relative group bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 hover:from-blue-800 hover:to-indigo-800 border-2 border-cyan-400 rounded-2xl p-5 sm:p-6 text-center shadow-[0_0_20px_rgba(6,182,212,0.35)] cursor-pointer transition-all flex items-center justify-between"
        >
          <Mic className="w-8 h-8 text-rose-400 group-hover:scale-110 transition-transform" />
          <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-wide">
            خۆت گۆرانی بڵێ
          </span>
          <Sparkles className="w-6 h-6 text-amber-300" />
        </motion.button>
      </div>

      {/* Bottom Home Arrow Button (Slide 36 bottom-left replica) */}
      <div className="relative z-10 flex items-center justify-start max-w-xl mx-auto w-full pt-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            sounds.playClick();
            onGoHome();
          }}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-700 to-cyan-700 hover:from-blue-600 hover:to-cyan-600 text-white font-black text-sm sm:text-base border-2 border-cyan-300 shadow-lg cursor-pointer transition-all"
        >
          <Home className="w-4 h-4" />
          <span>home (خشتەی پرسیارەکان)</span>
        </motion.button>
      </div>

      {/* Interactive Joke Modal */}
      <AnimatePresence>
        {selectedJokeIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className="bg-slate-900 border-2 border-amber-400 rounded-3xl max-w-lg w-full p-6 text-white shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedJokeIndex(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 text-amber-400 mb-4">
                <Smile className="w-8 h-8" />
                <h3 className="text-xl font-black">
                  {JOKES_LIST[selectedJokeIndex].title} ({selectedJokeIndex + 1}/{JOKES_LIST.length})
                </h3>
              </div>

              <div
                dir="rtl"
                className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 text-base sm:text-lg leading-relaxed text-slate-100 font-medium my-4 min-h-[120px] flex items-center justify-center text-center"
              >
                {JOKES_LIST[selectedJokeIndex].content}
              </div>

              <div className="flex items-center justify-between mt-4">
                <button
                  onClick={handleNextJoke}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-slate-950 font-black text-sm transition-all"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>نوکتەی داهاتوو</span>
                </button>

                <button
                  onClick={() => setSelectedJokeIndex(null)}
                  className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold"
                >
                  تەواو
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
