import React from 'react';
import { motion } from 'motion/react';
import { Trophy, Users, Flame, Volume2, VolumeX, Maximize, RotateCcw, AlertTriangle, Music, CheckCircle2, XCircle } from 'lucide-react';
import { CategoryId, Question, QuestionStatus, Team, TeamId } from '../types';
import { CATEGORIES } from '../data/questionsData';
import { InstituteLogo } from './InstituteLogo';
import { sounds } from '../utils/audio';

interface GameBoardProps {
  teams: Record<TeamId, Team>;
  currentTurn: TeamId;
  questionStatuses: Record<string, QuestionStatus>;
  questions: Question[];
  onSelectQuestion: (question: Question) => void;
  onSwitchTurn: () => void;
  onUpdateScore: (teamId: TeamId, delta: number) => void;
  onGoToEnd: () => void;
  onGoToPenalty: () => void;
  onGoToSongs: () => void;
  onResetGame: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const GameBoard: React.FC<GameBoardProps> = ({
  teams,
  currentTurn,
  questionStatuses,
  questions,
  onSelectQuestion,
  onSwitchTurn,
  onUpdateScore,
  onGoToEnd,
  onGoToPenalty,
  onGoToSongs,
  onResetGame,
  isMuted,
  onToggleMute,
}) => {
  const toggleFullScreen = () => {
    sounds.playClick();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const handleQuestionClick = (categoryId: CategoryId, questionNumber: number) => {
    sounds.playClick();
    const q = questions.find(
      (item) => item.categoryId === categoryId && item.questionNumber === questionNumber
    );
    if (q) {
      onSelectQuestion(q);
    }
  };

  // Calculate answered count
  const answeredCount = Object.values(questionStatuses).filter((s: QuestionStatus) => Boolean(s?.isAnswered)).length;
  const totalQuestions = CATEGORIES.length * 5;

  return (
    <div className="relative w-full h-full min-h-[650px] flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#061126] via-[#091a3c] to-[#040b1a] select-none text-white p-3 sm:p-5">
      {/* Background Subtle Theatrical Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(30,58,138,0.35)_0%,transparent_70%)] pointer-events-none" />

      {/* Top Header & Live Scoreboard */}
      <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-2xl p-3 sm:px-6 shadow-xl mb-4">
        {/* Team 1 (Computer) Score Card */}
        <div
          onClick={() => {
            sounds.playClick();
            if (currentTurn !== 'computer') onSwitchTurn();
          }}
          className={`flex items-center gap-3 px-4 py-2 rounded-xl cursor-pointer transition-all border ${
            currentTurn === 'computer'
              ? 'bg-red-950/80 border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)] scale-105'
              : 'bg-slate-800/60 border-slate-700 hover:bg-slate-800 opacity-80'
          }`}
        >
          <div className="w-8 h-8 rounded-full bg-red-600 border border-white flex items-center justify-center font-bold text-sm shadow">
            1
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-sm sm:text-base text-red-200">{teams.computer.name}</span>
              {currentTurn === 'computer' && (
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
              )}
            </div>
            <div className="text-xl font-black text-red-400">{teams.computer.score} خاڵ</div>
          </div>
          <div className="flex flex-col gap-1 ml-2 border-r border-slate-700 pr-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                sounds.playClick();
                onUpdateScore('computer', 10);
              }}
              className="px-1.5 py-0.5 text-[10px] bg-red-800/70 hover:bg-red-700 rounded text-white"
              title="+10 خاڵ"
            >
              +10
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                sounds.playClick();
                onUpdateScore('computer', -10);
              }}
              className="px-1.5 py-0.5 text-[10px] bg-slate-700 hover:bg-slate-600 rounded text-slate-300"
              title="-10 خاڵ"
            >
              -10
            </button>
          </div>
        </div>

        {/* Center Title Badge (Slide 3 replica) */}
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-2 border-amber-400/70 rounded-full px-5 py-1.5 shadow-lg">
            <InstituteLogo size="sm" showText={false} className="mr-1" />
            <h1 className="text-sm sm:text-lg md:text-xl font-black text-white tracking-wide">
              مسابقات معهد العلم <span className="text-amber-400">(موسم الاول)</span>
            </h1>
          </div>
          <div className="flex items-center gap-2 text-[11px] text-slate-300 mt-1">
            <span>تەواوکراو: {answeredCount} لە {totalQuestions}</span>
            <span>•</span>
            <span className="text-amber-300 font-semibold">
              نۆرەی وەڵامدانەوە: {teams[currentTurn].name}
            </span>
          </div>
        </div>

        {/* Team 2 (Oil) Score Card */}
        <div
          onClick={() => {
            sounds.playClick();
            if (currentTurn !== 'oil') onSwitchTurn();
          }}
          className={`flex items-center gap-3 px-4 py-2 rounded-xl cursor-pointer transition-all border ${
            currentTurn === 'oil'
              ? 'bg-blue-950/80 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.4)] scale-105'
              : 'bg-slate-800/60 border-slate-700 hover:bg-slate-800 opacity-80'
          }`}
        >
          <div className="flex flex-col gap-1 mr-2 border-l border-slate-700 pl-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                sounds.playClick();
                onUpdateScore('oil', 10);
              }}
              className="px-1.5 py-0.5 text-[10px] bg-blue-800/70 hover:bg-blue-700 rounded text-white"
              title="+10 خاڵ"
            >
              +10
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                sounds.playClick();
                onUpdateScore('oil', -10);
              }}
              className="px-1.5 py-0.5 text-[10px] bg-slate-700 hover:bg-slate-600 rounded text-slate-300"
              title="-10 خاڵ"
            >
              -10
            </button>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-sm sm:text-base text-blue-200">{teams.oil.name}</span>
              {currentTurn === 'oil' && (
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
              )}
            </div>
            <div className="text-xl font-black text-blue-400">{teams.oil.score} خاڵ</div>
          </div>
          <div className="w-8 h-8 rounded-full bg-blue-600 border border-white flex items-center justify-center font-bold text-sm shadow">
            2
          </div>
        </div>
      </div>

      {/* Main Grid: 7 Categories on Left x 5 Numbers on Right (Slide 3) */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-5xl mx-auto w-full my-auto">
        <div className="bg-slate-900/90 backdrop-blur-xl border-2 border-slate-600/80 rounded-3xl p-3 sm:p-5 shadow-[0_15px_40px_rgba(0,0,0,0.7)] flex flex-col gap-2.5">
          {CATEGORIES.map((cat) => {
            return (
              <div key={cat.id} className="grid grid-cols-12 gap-2 sm:gap-3 items-center">
                {/* Category Pill on the Left (Col 1-4) */}
                <div className="col-span-4 sm:col-span-3">
                  <div className="relative overflow-hidden bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border-2 border-cyan-400/60 rounded-full px-3 py-1.5 sm:py-2 text-center shadow-md flex items-center justify-center">
                    <span className="text-xs sm:text-sm md:text-base font-extrabold text-white tracking-wide truncate">
                      {cat.name}
                    </span>
                  </div>
                </div>

                {/* Question Number Buttons 1 to 5 (Col 5-12) */}
                <div className="col-span-8 sm:col-span-9 grid grid-cols-5 gap-1.5 sm:gap-2.5">
                  {[1, 2, 3, 4, 5].map((num) => {
                    const statusKey = `${cat.id}-${num}`;
                    const status = questionStatuses[statusKey];
                    const isAnswered = status?.isAnswered;
                    const winnerTeam = status?.answeredByTeam;
                    const isCorrect = status?.isCorrect;

                    let bgStyle = 'bg-gradient-to-b from-blue-900/90 via-blue-800 to-indigo-900 border-2 border-cyan-400/80 hover:border-amber-300 hover:scale-105 text-white shadow-[0_0_12px_rgba(6,182,212,0.3)]';
                    
                    if (isAnswered) {
                      if (winnerTeam === 'computer') {
                        bgStyle = 'bg-red-900/90 border-2 border-red-500 text-red-100 shadow-[0_0_10px_rgba(239,68,68,0.5)]';
                      } else if (winnerTeam === 'oil') {
                        bgStyle = 'bg-blue-900/90 border-2 border-blue-500 text-blue-100 shadow-[0_0_10px_rgba(59,130,246,0.5)]';
                      } else {
                        bgStyle = 'bg-slate-800/80 border-2 border-slate-600 text-slate-400 opacity-60';
                      }
                    }

                    return (
                      <motion.button
                        key={num}
                        whileHover={!isAnswered ? { scale: 1.08 } : {}}
                        whileTap={!isAnswered ? { scale: 0.95 } : {}}
                        onClick={() => handleQuestionClick(cat.id, num)}
                        className={`relative rounded-full py-1.5 sm:py-2 flex items-center justify-center font-black text-sm sm:text-base md:text-lg cursor-pointer transition-all duration-200 ${bgStyle}`}
                      >
                        {/* Number Display */}
                        <span>{num}</span>

                        {/* Answered Indicators */}
                        {isAnswered && (
                          <div className="absolute -top-1 -right-1">
                            {isCorrect ? (
                              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 fill-slate-900" />
                            ) : (
                              <XCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-400 fill-slate-900" />
                            )}
                          </div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Bar: Action Shortcuts & End Button (Slide 3 replica) */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mt-3 pt-2 border-t border-slate-800">
        {/* Left Host Shortcuts (Penalty, Songs, Sounds, Fullscreen) */}
        <div className="flex items-center gap-2">
          {/* Penalty (Sza) button */}
          <button
            onClick={() => {
              sounds.playClick();
              onGoToPenalty();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-900/60 hover:bg-amber-800 border border-amber-500/50 text-amber-200 text-xs sm:text-sm font-bold transition-colors"
            title="سزاکان (نوکتە / کاریۆکی)"
          >
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span>سزا (Sza)</span>
          </button>

          {/* Karaoke / Songs list */}
          <button
            onClick={() => {
              sounds.playClick();
              onGoToSongs();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-900/60 hover:bg-indigo-800 border border-indigo-500/50 text-indigo-200 text-xs sm:text-sm font-bold transition-colors"
            title="گۆرانییەکان"
          >
            <Music className="w-4 h-4 text-indigo-400" />
            <span>گۆرانییەکان</span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={onToggleMute}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            title={isMuted ? 'دەنگ بەکاربخە' : 'دەنگ بێدەنگ بکە'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>

          {/* Full Screen */}
          <button
            onClick={toggleFullScreen}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            title="پڕ بە پڕی شاشە"
          >
            <Maximize className="w-4 h-4" />
          </button>

          {/* Reset Game */}
          <button
            onClick={() => {
              if (window.confirm('ئایا دڵنیایت لە دەستپێکردنەوەی سەرلەنوێی یارییەکە؟')) {
                onResetGame();
              }
            }}
            className="p-2 rounded-lg bg-slate-800 hover:bg-red-900/60 text-slate-300 hover:text-red-300 transition-colors"
            title="سەرلەنوێ یاری بکەوە"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Right: "End" Button as seen in Slide 3 */}
        <motion.button
          id="btn-board-end"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            sounds.playFanfare();
            onGoToEnd();
          }}
          className="px-6 py-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-sm sm:text-base shadow-[0_0_20px_rgba(37,99,235,0.6)] border border-blue-300/60 flex items-center gap-2 cursor-pointer transition-all"
        >
          <Trophy className="w-4 h-4 text-amber-300" />
          <span>End (کۆتایی)</span>
        </motion.button>
      </div>
    </div>
  );
};
