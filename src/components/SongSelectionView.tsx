import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Music, Play, Pause, RotateCcw, Volume2, X, Mic2, Sparkles } from 'lucide-react';
import { SongItem } from '../types';
import { SONGS_LIST } from '../data/penaltiesData';
import { sounds } from '../utils/audio';

interface SongSelectionViewProps {
  onGoHome: () => void;
}

export const SongSelectionView: React.FC<SongSelectionViewProps> = ({ onGoHome }) => {
  const [activeSong, setActiveSong] = useState<SongItem | null>(null);
  const [currentLineIndex, setCurrentLineIndex] = useState<number>(0);
  const [isPlayingKaraoke, setIsPlayingKaraoke] = useState<boolean>(false);

  const handleSelectSong = (song: SongItem) => {
    sounds.playClick();
    setActiveSong(song);
    setCurrentLineIndex(0);
    setIsPlayingKaraoke(true);
  };

  const handleNextLine = () => {
    if (!activeSong) return;
    sounds.playClick();
    setCurrentLineIndex((prev) => (prev + 1) % activeSong.lyrics.length);
  };

  return (
    <div className="relative w-full h-full min-h-[600px] flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#030919] via-[#081836] to-[#020614] select-none text-white p-3 sm:p-5">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(59,130,246,0.2)_0%,transparent_75%)] pointer-events-none" />

      {/* Top Banner (Slide 38 replica) */}
      <div className="relative z-10 max-w-2xl mx-auto w-full text-center mt-2 mb-4">
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-2 border-slate-400/60 rounded-2xl px-6 py-3 shadow-[0_0_30px_rgba(0,0,0,0.8)]">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-wide font-sans">
            یەک لەم گۆرانیانە هەڵبژێرە
          </h1>
          <p className="text-xs text-cyan-300/90 mt-0.5">
            بەستەی گۆرانییە کوردییە ڕەسەنەکان (عەدنان کەریم و شاکارەکانی تری مۆسیقا)
          </p>
        </div>
      </div>

      {/* 3 Columns x 5 Rows Grid of Songs (Slide 38 replica - 15 cards) */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 max-w-4xl mx-auto w-full my-auto">
        {SONGS_LIST.map((song, index) => (
          <motion.button
            key={song.id}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleSelectSong(song)}
            className="group relative bg-gradient-to-r from-blue-950 via-blue-900 to-indigo-950 hover:from-blue-800 hover:to-indigo-800 border-2 border-cyan-400/80 hover:border-amber-300 rounded-xl px-4 py-2.5 text-center shadow-[0_0_12px_rgba(6,182,212,0.25)] cursor-pointer transition-all flex items-center justify-between"
          >
            <span className="w-5 h-5 rounded-full bg-cyan-900/60 text-cyan-300 font-mono text-xs flex items-center justify-center">
              {index + 1}
            </span>
            <span className="font-extrabold text-sm sm:text-base text-white truncate group-hover:text-amber-200">
              {song.artist}
            </span>
            <Music className="w-4 h-4 text-cyan-400 group-hover:text-amber-300 transition-colors" />
          </motion.button>
        ))}
      </div>

      {/* Bottom Home Arrow Button (Slide 38 bottom-left replica) */}
      <div className="relative z-10 flex items-center justify-start max-w-4xl mx-auto w-full pt-3">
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

      {/* Interactive Karaoke Sing-Along Modal */}
      <AnimatePresence>
        {activeSong && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-900 border-2 border-cyan-400 rounded-3xl max-w-2xl w-full p-6 text-white shadow-2xl relative flex flex-col justify-between min-h-[400px]"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <div className="flex items-center gap-2">
                  <Mic2 className="w-6 h-6 text-cyan-400 animate-pulse" />
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-white">{activeSong.title}</h3>
                    <p className="text-xs text-amber-300">{activeSong.artist}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setActiveSong(null);
                    setIsPlayingKaraoke(false);
                  }}
                  className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Live Lyrics Display */}
              <div className="my-6 space-y-3 text-center">
                {activeSong.lyrics.map((line, idx) => {
                  const isCurrent = idx === currentLineIndex;
                  return (
                    <motion.div
                      key={idx}
                      animate={isCurrent ? { scale: 1.08 } : { scale: 1 }}
                      className={`p-3 rounded-2xl transition-all duration-300 font-sans ${
                        isCurrent
                          ? 'bg-gradient-to-r from-amber-500/20 via-cyan-500/30 to-amber-500/20 border-2 border-cyan-400 text-amber-300 font-black text-lg sm:text-2xl shadow-[0_0_20px_rgba(6,182,212,0.4)]'
                          : 'text-slate-400 text-sm sm:text-base opacity-50'
                      }`}
                    >
                      {line}
                    </motion.div>
                  );
                })}
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between border-t border-slate-700 pt-3">
                <button
                  onClick={() => {
                    sounds.playClick();
                    setCurrentLineIndex(0);
                  }}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                  title="سەرلەنوێ لە دێڕی یەکەم"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  onClick={handleNextLine}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm sm:text-base shadow-lg transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>دێڕی داهاتوو (Next Verse)</span>
                </button>

                <button
                  onClick={() => {
                    setActiveSong(null);
                    setIsPlayingKaraoke(false);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs sm:text-sm font-bold"
                >
                  داخستن
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
