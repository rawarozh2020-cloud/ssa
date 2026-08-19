import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Trophy, RotateCcw, Home, Award, Sparkles, Star } from 'lucide-react';
import { Team, TeamId } from '../types';
import { InstituteLogo } from './InstituteLogo';
import { sounds } from '../utils/audio';
import confetti from 'canvas-confetti';

interface EndGameViewProps {
  teams: Record<TeamId, Team>;
  onPlayAgain: () => void;
  onGoHome: () => void;
}

export const EndGameView: React.FC<EndGameViewProps> = ({
  teams,
  onPlayAgain,
  onGoHome,
}) => {
  useEffect(() => {
    sounds.playFanfare();
    try {
      // Fire multi-stage victory confetti
      const count = 200;
      const defaults = { origin: { y: 0.7 } };

      const fire = (particleRatio: number, opts: confetti.Options) => {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio),
        });
      };

      fire(0.25, { spread: 26, startVelocity: 55 });
      fire(0.2, { spread: 60 });
      fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
      fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
      fire(0.1, { spread: 120, startVelocity: 45 });
    } catch {
      // ignore
    }
  }, []);

  const compScore = teams.computer.score;
  const oilScore = teams.oil.score;

  let winnerText = 'یەکسانبوون!';
  let winnerTeam: Team | null = null;
  if (compScore > oilScore) {
    winnerTeam = teams.computer;
    winnerText = `پاڵەوانی پێشبڕکێکە: تیمی ${teams.computer.name} 🏆`;
  } else if (oilScore > compScore) {
    winnerTeam = teams.oil;
    winnerText = `پاڵەوانی پێشبڕکێکە: تیمی ${teams.oil.name} 🏆`;
  }

  return (
    <div className="relative w-full h-full min-h-[600px] flex flex-col justify-between items-center overflow-hidden bg-gradient-to-b from-[#06122b] via-[#0b234f] to-[#040c1e] select-none text-white p-4 sm:p-6">
      {/* Spotlight Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(56,189,248,0.25)_0%,transparent_75%)] pointer-events-none" />

      {/* Top Thank You Frame (Slide 37 exact replica) */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-2xl w-full my-auto text-center"
      >
        {/* Golden Arabesque Ornate Outer Border */}
        <div className="relative rounded-3xl p-1 bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 shadow-[0_0_40px_rgba(245,158,11,0.5)]">
          {/* Inner Deep Blue Presentation Card */}
          <div className="relative bg-[#091b3e] rounded-[22px] px-8 sm:px-14 py-8 sm:py-12 border-2 border-amber-500/50 flex flex-col items-center justify-center">
            {/* Islamic geometric pattern subtle backdrop */}
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#38bdf8_1.5px,transparent_1.5px)] [background-size:16px_16px] pointer-events-none" />

            {/* Corner Stars */}
            <div className="absolute top-3 left-3 text-amber-400 font-serif text-xl">✦</div>
            <div className="absolute top-3 right-3 text-amber-400 font-serif text-xl">✦</div>
            <div className="absolute bottom-3 left-3 text-amber-400 font-serif text-xl">✦</div>
            <div className="absolute bottom-3 right-3 text-amber-400 font-serif text-xl">✦</div>

            {/* "Thank you!" Main Presentation Text (Slide 37) */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-wide font-sans mb-3 filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              Thank you!
            </h1>

            {/* Kurdish / Arabic sub-banner */}
            <p className="text-sm sm:text-lg text-amber-300 font-bold tracking-wider">
              سوپاس بۆ بەشداریکردنی هەموو فێرخوازان و مامۆستایانی بەڕێز
            </p>

            {/* Winner Trophy Box */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-6 p-4 rounded-2xl bg-slate-950/80 border-2 border-amber-400/80 w-full flex flex-col items-center justify-center shadow-inner"
            >
              <div className="flex items-center gap-2 text-amber-400 mb-1">
                <Trophy className="w-7 h-7 animate-bounce" />
                <span className="text-lg sm:text-xl font-black">{winnerText}</span>
              </div>

              {/* Final Score Comparison */}
              <div className="grid grid-cols-2 gap-4 w-full mt-3 pt-3 border-t border-slate-800 text-center">
                <div className="p-2 rounded-xl bg-red-950/60 border border-red-500/40">
                  <div className="text-xs text-red-300 font-bold">{teams.computer.name}</div>
                  <div className="text-2xl font-black text-white">{teams.computer.score} خاڵ</div>
                </div>
                <div className="p-2 rounded-xl bg-blue-950/60 border border-blue-500/40">
                  <div className="text-xs text-blue-300 font-bold">{teams.oil.name}</div>
                  <div className="text-2xl font-black text-white">{teams.oil.score} خاڵ</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Institute Logo at Bottom Center (Slide 37 exact replica) */}
      <div className="relative z-10 flex flex-col items-center my-2">
        <InstituteLogo size="md" showText={true} />
      </div>

      {/* Action Buttons */}
      <div className="relative z-10 flex items-center justify-center gap-4 mt-2">
        <button
          onClick={() => {
            sounds.playClick();
            onGoHome();
          }}
          className="flex items-center gap-2 px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs sm:text-sm border border-slate-700 transition-all cursor-pointer"
        >
          <Home className="w-4 h-4" />
          <span>گەڕانەوە بۆ خشتە</span>
        </button>

        <button
          onClick={() => {
            sounds.playWhoosh();
            onPlayAgain();
          }}
          className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs sm:text-sm shadow-[0_0_20px_rgba(245,158,11,0.5)] border border-amber-200 transition-all cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>پێشبڕکێی نوێ</span>
        </button>
      </div>
    </div>
  );
};
