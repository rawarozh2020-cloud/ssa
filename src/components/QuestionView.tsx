import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Info, Home, AlertTriangle, ArrowRight, CheckCircle, XCircle, Sparkles, HelpCircle } from 'lucide-react';
import { Question, Team, TeamId } from '../types';
import { AnalogClock } from './AnalogClock';
import { sounds } from '../utils/audio';
import confetti from 'canvas-confetti';

interface QuestionViewProps {
  question: Question;
  teams: Record<TeamId, Team>;
  currentTurn: TeamId;
  onAnswerResult: (isCorrect: boolean, teamId: TeamId, points: number) => void;
  onGoHome: () => void;
  onGoToEnd: () => void;
  onGoToPenalty: () => void;
}

export const QuestionView: React.FC<QuestionViewProps> = ({
  question,
  teams,
  currentTurn,
  onAnswerResult,
  onGoHome,
  onGoToEnd,
  onGoToPenalty,
}) => {
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [answeringTeam, setAnsweringTeam] = useState<TeamId>(currentTurn);

  const handleSelectOption = (optionKey: 'A' | 'B' | 'C' | 'D') => {
    if (isRevealed) return;

    setSelectedOption(optionKey);
    setIsRevealed(true);

    const isCorrect = optionKey === question.correctOption;

    if (isCorrect) {
      sounds.playCorrect();
      // Trigger confetti celebration
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 },
        });
      } catch {
        // ignore
      }
      onAnswerResult(true, answeringTeam, question.points);
    } else {
      sounds.playWrong();
      onAnswerResult(false, answeringTeam, 0);
    }
  };

  const handleTimeUp = () => {
    if (!isRevealed) {
      setIsRevealed(true);
      onAnswerResult(false, answeringTeam, 0);
    }
  };

  return (
    <div className="relative w-full h-full min-h-[600px] flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#06142e] via-[#0b2450] to-[#040f24] select-none text-white p-3 sm:p-5">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(37,99,235,0.25)_0%,transparent_70%)] pointer-events-none" />

      {/* Top Banner with Active Team and Category Info */}
      <div className="relative z-10 flex items-center justify-between bg-slate-900/80 backdrop-blur-sm border border-slate-700 px-4 py-2 rounded-xl mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xs sm:text-sm font-bold text-slate-300">
            بوار: <span className="text-cyan-400 font-extrabold uppercase">{question.categoryId}</span> • پرسیاری ژمارە {question.questionNumber}
          </span>
          <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono text-xs border border-amber-500/30">
            {question.points} خاڵ
          </span>
        </div>

        {/* Turn Selector for Answering Team */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-300">وەڵامدەرەوە:</span>
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => {
                sounds.playClick();
                setAnsweringTeam('computer');
              }}
              className={`px-2.5 py-0.5 rounded text-xs font-bold transition-all ${
                answeringTeam === 'computer'
                  ? 'bg-red-600 text-white shadow-[0_0_10px_rgba(239,68,68,0.5)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {teams.computer.name}
            </button>
            <button
              onClick={() => {
                sounds.playClick();
                setAnsweringTeam('oil');
              }}
              className={`px-2.5 py-0.5 rounded text-xs font-bold transition-all ${
                answeringTeam === 'oil'
                  ? 'bg-blue-600 text-white shadow-[0_0_10px_rgba(59,130,246,0.5)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {teams.oil.name}
            </button>
          </div>
        </div>
      </div>

      {/* Main Question & Timer Presentation Row */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-4 items-center my-auto">
        {/* Left / Center 9 cols: The Classic Islamic Ornate Question Frame (Slide 4-35 replica) */}
        <div className="md:col-span-9 flex flex-col justify-center">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative rounded-3xl p-1 bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 shadow-[0_0_35px_rgba(245,158,11,0.4)]"
          >
            {/* Inner Dark Blue Geometric Texture Area */}
            <div className="relative bg-[#0b1c3c] rounded-[22px] px-6 sm:px-10 py-6 sm:py-8 border-2 border-amber-500/40 text-center overflow-hidden min-h-[140px] flex items-center justify-center">
              {/* Islamic Arabesque Geometric Background pattern simulation */}
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#38bdf8_1.5px,transparent_1.5px)] [background-size:16px_16px] pointer-events-none" />

              {/* Decorative Corner Ornaments */}
              <div className="absolute top-2 left-2 text-amber-400/50 font-serif text-lg">✦</div>
              <div className="absolute top-2 right-2 text-amber-400/50 font-serif text-lg">✦</div>
              <div className="absolute bottom-2 left-2 text-amber-400/50 font-serif text-lg">✦</div>
              <div className="absolute bottom-2 right-2 text-amber-400/50 font-serif text-lg">✦</div>

              {/* Question Text in Vibrant Golden Yellow (PowerPoint style) */}
              <h2
                dir="rtl"
                className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#fde047] leading-relaxed tracking-wide font-sans filter drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] select-text"
              >
                {question.questionText}
              </h2>
            </div>
          </motion.div>
        </div>

        {/* Right 3 cols: Analog Clock Timer */}
        <div className="md:col-span-3 flex justify-center items-center">
          <AnalogClock initialSeconds={30} onTimeUp={handleTimeUp} autoStart={!isRevealed} />
        </div>
      </div>

      {/* 4 Multiple Choice Option Boxes (Slide 4-35 Grid: A, B on top, C, D on bottom) */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 my-3 max-w-5xl mx-auto w-full">
        {(['A', 'B', 'C', 'D'] as const).map((optKey) => {
          const optionText = question.options[optKey];
          const isChosen = selectedOption === optKey;
          const isThisCorrect = optKey === question.correctOption;

          let btnStyle = 'bg-gradient-to-r from-blue-950 via-slate-900 to-blue-950 border-2 border-cyan-400/70 hover:border-amber-300 text-white shadow-[0_0_15px_rgba(6,182,212,0.25)]';

          if (isRevealed) {
            if (isThisCorrect) {
              btnStyle = 'bg-gradient-to-r from-emerald-900 via-emerald-800 to-green-950 border-3 border-emerald-400 text-white shadow-[0_0_25px_rgba(16,185,129,0.7)] animate-pulse';
            } else if (isChosen && !isThisCorrect) {
              btnStyle = 'bg-gradient-to-r from-red-950 via-red-900 to-rose-950 border-3 border-red-500 text-red-200 shadow-[0_0_20px_rgba(239,68,68,0.7)]';
            } else {
              btnStyle = 'bg-slate-950/60 border border-slate-800 text-slate-500 opacity-60';
            }
          }

          return (
            <motion.button
              key={optKey}
              whileHover={!isRevealed ? { scale: 1.02 } : {}}
              whileTap={!isRevealed ? { scale: 0.98 } : {}}
              onClick={() => handleSelectOption(optKey)}
              disabled={isRevealed}
              className={`relative rounded-2xl p-3 sm:p-4 flex items-center justify-between cursor-pointer transition-all duration-300 ${btnStyle}`}
            >
              {/* Option Letter Indicator Box (Left) */}
              <div className="flex items-center justify-center w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-slate-950/80 border border-cyan-400/50 font-black text-base sm:text-lg text-cyan-300 shadow-inner mr-3">
                {optKey}
              </div>

              {/* Option Content Text */}
              <div
                dir="rtl"
                className="flex-1 text-center font-bold text-sm sm:text-base md:text-lg text-white tracking-wide"
              >
                {optionText}
              </div>

              {/* Status Icon */}
              <div className="w-8 flex items-center justify-end">
                {isRevealed && isThisCorrect && (
                  <CheckCircle className="w-6 h-6 text-emerald-400 fill-emerald-950" />
                )}
                {isRevealed && isChosen && !isThisCorrect && (
                  <XCircle className="w-6 h-6 text-red-400 fill-red-950" />
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Bottom Control Arrow Buttons Bar (Slide 4-35 replica: Info, End, home, Sza) */}
      <div className="relative z-10 flex items-center justify-between max-w-5xl mx-auto w-full pt-2 border-t border-slate-800">
        {/* Info Button (i) */}
        <button
          onClick={() => {
            sounds.playClick();
            setShowInfoModal(true);
          }}
          className="w-10 h-10 rounded-xl bg-blue-900/80 hover:bg-blue-800 border-2 border-cyan-400 flex items-center justify-center text-cyan-200 shadow-lg transition-colors cursor-pointer"
          title="زانیاری و ڕوونکردنەوەی پرسیار"
        >
          <Info className="w-5 h-5 font-black" />
        </button>

        {/* Action Arrows: End, home, Sza */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* End Button (Slide replica arrow) */}
          <button
            onClick={() => {
              sounds.playClick();
              onGoToEnd();
            }}
            className="flex items-center gap-1.5 px-4 sm:px-6 py-2 rounded-xl bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 hover:from-blue-600 hover:to-indigo-600 text-white text-xs sm:text-sm font-bold border border-blue-400 shadow-md transition-all cursor-pointer"
          >
            <span>End</span>
            <ArrowRight className="w-4 h-4 rotate-180" />
          </button>

          {/* Home Button (Slide replica arrow) */}
          <button
            onClick={() => {
              sounds.playClick();
              onGoHome();
            }}
            className="flex items-center gap-1.5 px-5 sm:px-8 py-2 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-700 hover:from-blue-500 hover:to-cyan-500 text-white text-xs sm:text-sm font-black border-2 border-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.5)] transition-all cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>home (خشتە)</span>
          </button>

          {/* Sza / Penalty Button (Slide replica arrow) */}
          <button
            onClick={() => {
              sounds.playClick();
              onGoToPenalty();
            }}
            className="flex items-center gap-1.5 px-4 sm:px-6 py-2 rounded-xl bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 hover:from-amber-500 hover:to-orange-500 text-white text-xs sm:text-sm font-bold border border-amber-300 shadow-md transition-all cursor-pointer"
          >
            <AlertTriangle className="w-4 h-4" />
            <span>Sza (سزا)</span>
          </button>
        </div>
      </div>

      {/* Info & Explanation Modal */}
      <AnimatePresence>
        {showInfoModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-slate-900 border-2 border-cyan-400 rounded-2xl max-w-lg w-full p-6 text-white shadow-2xl"
            >
              <div className="flex items-center gap-2 text-cyan-400 mb-3">
                <HelpCircle className="w-6 h-6" />
                <h3 className="text-lg font-bold">ڕوونکردنەوەی وەڵامی دروست</h3>
              </div>
              <p dir="rtl" className="text-slate-200 text-sm sm:text-base leading-relaxed mb-4">
                {question.explanation || 'وەڵامی دروست دیاریکراوە بەپێی پڕۆگرامی زانستی پەیمانگا.'}
              </p>
              <div className="flex justify-end">
                <button
                  onClick={() => setShowInfoModal(false)}
                  className="px-4 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm"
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
