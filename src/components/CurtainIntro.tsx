import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Play, Trophy, Users, BookOpen } from 'lucide-react';
import { InstituteLogo } from './InstituteLogo';
import { sounds } from '../utils/audio';

interface CurtainIntroProps {
  onStart: () => void;
}

export const CurtainIntro: React.FC<CurtainIntroProps> = ({ onStart }) => {
  const handleStart = () => {
    sounds.playWhoosh();
    onStart();
  };

  return (
    <div className="relative w-full h-full min-h-[600px] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#081329] via-[#0f2854] to-[#040d1e] select-none text-white">
      {/* Background Stage Lighting / Spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(56,189,248,0.25)_0%,rgba(15,23,42,0.85)_70%,rgba(2,6,23,0.98)_100%)] pointer-events-none" />

      {/* Decorative Theatrical Left Curtain Drapery */}
      <div className="absolute left-0 top-0 bottom-0 w-28 sm:w-48 md:w-64 bg-gradient-to-r from-[#031538] via-[#0a2f77] to-transparent opacity-90 pointer-events-none">
        <div className="h-full w-full opacity-60 bg-[repeating-linear-gradient(90deg,rgba(0,0,0,0.4)_0px,transparent_15px,rgba(255,255,255,0.08)_30px,rgba(0,0,0,0.5)_45px)]" />
      </div>

      {/* Decorative Theatrical Right Curtain Drapery */}
      <div className="absolute right-0 top-0 bottom-0 w-28 sm:w-48 md:w-64 bg-gradient-to-l from-[#031538] via-[#0a2f77] to-transparent opacity-90 pointer-events-none">
        <div className="h-full w-full opacity-60 bg-[repeating-linear-gradient(-90deg,rgba(0,0,0,0.4)_0px,transparent_15px,rgba(255,255,255,0.08)_30px,rgba(0,0,0,0.5)_45px)]" />
      </div>

      {/* Floating Sparkles & Light Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(16)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-cyan-300/40 blur-[1px]"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.9, 0.2],
              scale: [0.8, 1.3, 0.8],
            }}
            transition={{
              duration: 3 + Math.random() * 3,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Center Stage Presentation Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center max-w-2xl px-6 py-8 text-center"
      >
        {/* Institute Logo Frame */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mb-8 filter drop-shadow-[0_10px_25px_rgba(0,0,0,0.8)]"
        >
          <InstituteLogo size="xl" showText={true} />
        </motion.div>

        {/* Primary Title Banner - Kurdish: پەیمانگای (عیلم) */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="w-full relative mb-4"
        >
          <div className="relative bg-gradient-to-r from-slate-900/90 via-black to-slate-900/90 border-2 border-slate-400/50 rounded-xl px-8 py-3.5 shadow-[0_0_30px_rgba(30,58,138,0.5)]">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-wide font-sans">
              پەیمانگای (عیلم)
            </h1>
            <p className="text-xs sm:text-sm text-cyan-300/90 mt-0.5 font-medium">
              معهد العلم لعلوم الحاسوب والنفط والغاز
            </p>
          </div>
        </motion.div>

        {/* Subtitle Banner - Kurdish: پێشبڕکێی نێوان فێرخوازان */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="w-full relative mb-10"
        >
          <div className="relative bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-500/60 rounded-lg px-6 py-3 shadow-[0_4px_20px_rgba(0,0,0,0.6)]">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-amber-300 font-sans tracking-wide">
              پێشبڕکێی نێوان فێرخوازان
            </h2>
            <div className="flex items-center justify-center gap-4 mt-2 text-[11px] sm:text-xs text-slate-300">
              <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-blue-400" /> کۆمپیوتەر vs نەوت</span>
              <span>•</span>
              <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5 text-emerald-400" /> 7 بوارە سەرەکییەکان</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Trophy className="w-3.5 h-3.5 text-amber-400" /> وەرزی یەکەم</span>
            </div>
          </div>
        </motion.div>

        {/* Golden Start Button as seen in Slide 1 */}
        <motion.button
          id="btn-start-intro"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          transition={{ delay: 0.8, type: 'spring', stiffness: 400, damping: 20 }}
          onClick={handleStart}
          className="group relative cursor-pointer px-10 py-3.5 rounded-full bg-gradient-to-b from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-black text-xl sm:text-2xl shadow-[0_0_35px_rgba(245,158,11,0.6)] border-2 border-amber-200 transition-all flex items-center gap-3"
        >
          <Sparkles className="w-5 h-5 text-amber-950 animate-spin" style={{ animationDuration: '4s' }} />
          <span>Start</span>
          <Play className="w-5 h-5 fill-slate-950 text-slate-950 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </motion.div>
    </div>
  );
};
