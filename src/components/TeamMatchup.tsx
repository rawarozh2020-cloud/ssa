import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Monitor, Fuel, Zap, ArrowLeft, Edit2, Check } from 'lucide-react';
import { Team, TeamId } from '../types';
import { sounds } from '../utils/audio';

interface TeamMatchupProps {
  teams: Record<TeamId, Team>;
  onUpdateTeam: (teamId: TeamId, updates: Partial<Team>) => void;
  onStartMatch: () => void;
  onBackToIntro: () => void;
}

export const TeamMatchup: React.FC<TeamMatchupProps> = ({
  teams,
  onUpdateTeam,
  onStartMatch,
  onBackToIntro,
}) => {
  const [editingTeam, setEditingTeam] = useState<TeamId | null>(null);
  const [tempName, setTempName] = useState('');

  const handleStartEditing = (teamId: TeamId) => {
    setEditingTeam(teamId);
    setTempName(teams[teamId].name);
  };

  const handleSaveEditing = (teamId: TeamId) => {
    if (tempName.trim()) {
      onUpdateTeam(teamId, { name: tempName.trim() });
    }
    setEditingTeam(null);
  };

  const handleStart = () => {
    sounds.playWhoosh();
    onStartMatch();
  };

  return (
    <div className="relative w-full h-full min-h-[600px] flex flex-col justify-between overflow-hidden bg-slate-950 select-none text-white p-4 sm:p-6 md:p-8">
      {/* Dynamic Carbon Fiber / Hex Pattern Grid Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

      {/* Top Bar with Back Button */}
      <div className="relative z-10 flex items-center justify-between w-full">
        <button
          onClick={onBackToIntro}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs sm:text-sm border border-slate-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>پەڕەی سەرەکی</span>
        </button>

        <div className="text-center">
          <span className="text-xs sm:text-sm uppercase tracking-widest text-amber-400 font-extrabold px-3 py-1 rounded-full bg-amber-950/40 border border-amber-500/30">
            ڕووبەڕووبوونەوەی تیمەکان • خولی فەرمی
          </span>
        </div>

        <div className="w-16" />
      </div>

      {/* Center Dual Arena VS Section */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-0 my-auto items-center">
        {/* Left Side: Red Team - الكومبيوتر (Computer) */}
        <motion.div
          initial={{ x: -60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-red-950/80 via-red-900/40 to-slate-950 border-2 border-red-600/60 rounded-2xl md:rounded-r-none p-6 md:p-8 shadow-[0_0_40px_rgba(220,38,38,0.3)] flex flex-col items-center justify-center min-h-[300px]"
        >
          {/* Badge Number 1 */}
          <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-red-600 border-2 border-white flex items-center justify-center font-black text-sm shadow-md">
            1
          </div>

          {/* Team Name Header (Slide 2 replica) */}
          <div className="w-full mb-6">
            {editingTeam === 'computer' ? (
              <div className="flex items-center gap-2 justify-center">
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="bg-slate-900 text-white font-bold text-xl px-3 py-1 rounded border border-red-500 text-center"
                  autoFocus
                />
                <button
                  onClick={() => handleSaveEditing('computer')}
                  className="p-1.5 bg-green-600 rounded text-white"
                >
                  <Check className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="relative bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-900 border-2 border-blue-400 rounded-xl px-6 py-2 shadow-lg text-center flex items-center justify-center gap-2 group">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">
                  {teams.computer.name}
                </h3>
                <button
                  onClick={() => handleStartEditing('computer')}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-white/10 rounded transition-opacity"
                  title="دەستکاریکردنی ناوی تیم"
                >
                  <Edit2 className="w-3.5 h-3.5 text-slate-300" />
                </button>
              </div>
            )}
            <p className="text-xs text-red-300 text-center mt-1 font-medium">بەشی کۆمپیوتەر و تەکنەلۆژیا</p>
          </div>

          {/* Icon Graphic: Computer Monitor (Slide 2) */}
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-2xl bg-gradient-to-t from-slate-900 to-slate-800 border-2 border-red-500/40 flex flex-col items-center justify-center p-4 shadow-2xl">
            <Monitor className="w-20 h-20 sm:w-24 sm:h-24 text-cyan-400 drop-shadow-[0_0_15px_rgba(6,182,212,0.8)]" />
            <div className="mt-2 px-3 py-0.5 rounded bg-slate-950/80 border border-slate-700 text-xs font-mono text-cyan-300">
              DEPT: COMP
            </div>
          </div>

          <div className="mt-4 text-center">
            <div className="text-xs text-slate-400">خاڵەکانی سەرەتایی</div>
            <div className="text-2xl font-black text-red-400">{teams.computer.score} خاڵ</div>
          </div>
        </motion.div>

        {/* Right Side: Blue Team - النفط (Oil) */}
        <motion.div
          initial={{ x: 60, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-bl from-blue-950/80 via-blue-900/40 to-slate-950 border-2 border-blue-600/60 rounded-2xl md:rounded-l-none p-6 md:p-8 shadow-[0_0_40px_rgba(37,99,235,0.3)] flex flex-col items-center justify-center min-h-[300px]"
        >
          {/* Badge Number 2 */}
          <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-blue-600 border-2 border-white flex items-center justify-center font-black text-sm shadow-md">
            2
          </div>

          {/* Team Name Header (Slide 2 replica) */}
          <div className="w-full mb-6">
            {editingTeam === 'oil' ? (
              <div className="flex items-center gap-2 justify-center">
                <input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="bg-slate-900 text-white font-bold text-xl px-3 py-1 rounded border border-blue-500 text-center"
                  autoFocus
                />
                <button
                  onClick={() => handleSaveEditing('oil')}
                  className="p-1.5 bg-green-600 rounded text-white"
                >
                  <Check className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="relative bg-gradient-to-r from-red-900 via-rose-900 to-red-900 border-2 border-red-400 rounded-xl px-6 py-2 shadow-lg text-center flex items-center justify-center gap-2 group">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white">
                  {teams.oil.name}
                </h3>
                <button
                  onClick={() => handleStartEditing('oil')}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-white/10 rounded transition-opacity"
                  title="دەستکاریکردنی ناوی تیم"
                >
                  <Edit2 className="w-3.5 h-3.5 text-slate-300" />
                </button>
              </div>
            )}
            <p className="text-xs text-blue-300 text-center mt-1 font-medium">بەشی نەوت و گاز و وزە</p>
          </div>

          {/* Icon Graphic: Oil Barrel (Slide 2) */}
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-2xl bg-gradient-to-t from-slate-900 to-slate-800 border-2 border-blue-500/40 flex flex-col items-center justify-center p-4 shadow-2xl">
            <Fuel className="w-20 h-20 sm:w-24 sm:h-24 text-amber-500 drop-shadow-[0_0_15px_rgba(245,158,11,0.8)]" />
            <div className="mt-2 px-3 py-0.5 rounded bg-slate-950/80 border border-slate-700 text-xs font-mono text-amber-300">
              DEPT: OIL & GAS
            </div>
          </div>

          <div className="mt-4 text-center">
            <div className="text-xs text-slate-400">خاڵەکانی سەرەتایی</div>
            <div className="text-2xl font-black text-blue-400">{teams.oil.score} خاڵ</div>
          </div>
        </motion.div>

        {/* Center 3D VS Badge and Glowing START Button */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center">
          {/* Glowing Lightning bolts */}
          <div className="relative flex items-center justify-center">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative"
            >
              {/* Metallic 3D VS text */}
              <div className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-slate-400 filter drop-shadow-[0_5px_15px_rgba(0,0,0,0.9)] stroke-2 stroke-slate-900">
                VS
              </div>
              <Zap className="absolute -top-3 -right-3 w-8 h-8 text-amber-400 fill-amber-400 animate-bounce" />
              <Zap className="absolute -bottom-3 -left-3 w-8 h-8 text-cyan-400 fill-cyan-400 animate-bounce" style={{ animationDelay: '0.5s' }} />
            </motion.div>
          </div>

          {/* Glowing Red-Orange START Button (Slide 2 center) */}
          <motion.button
            id="btn-matchup-start"
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleStart}
            className="mt-3 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-b from-orange-500 via-red-600 to-red-800 border-4 border-amber-300 shadow-[0_0_30px_rgba(239,68,68,0.8)] flex items-center justify-center font-black text-white text-base sm:text-lg tracking-wider cursor-pointer transition-all"
          >
            START
          </motion.button>
        </div>
      </div>

      {/* Bottom Info Bar */}
      <div className="relative z-10 text-center text-xs text-slate-400 mt-4">
        کلیک لە دوگمەی <span className="text-amber-400 font-bold">START</span> بکە بۆ چوونە ناو خشتەی 35 پرسیارەکە
      </div>
    </div>
  );
};
