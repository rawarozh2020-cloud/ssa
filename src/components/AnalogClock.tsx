import React, { useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { sounds } from '../utils/audio';

interface AnalogClockProps {
  initialSeconds?: number;
  onTimeUp?: () => void;
  autoStart?: boolean;
}

export const AnalogClock: React.FC<AnalogClockProps> = ({
  initialSeconds = 30,
  onTimeUp,
  autoStart = true,
}) => {
  const [totalSeconds, setTotalSeconds] = useState(initialSeconds);
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);
  const [isClockMuted, setIsClockMuted] = useState(sounds.isMuted);

  useEffect(() => {
    setTimeLeft(initialSeconds);
    setTotalSeconds(initialSeconds);
    setIsRunning(autoStart);
    if (autoStart) {
      sounds.playClockStart();
    }
  }, [initialSeconds, autoStart]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            if (onTimeUp) onTimeUp();
            sounds.playTimeUpAlarm();
            return 0;
          }
          // Play clock ticking sound on every second
          // If in the final 5 seconds, play urgent high-tension warning tick
          const isUrgent = prev <= 6;
          sounds.playTick(isUrgent);
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning, timeLeft, onTimeUp]);

  const handleReset = () => {
    sounds.playClockStart();
    setTimeLeft(totalSeconds);
    setIsRunning(true);
  };

  const handleTogglePlay = () => {
    if (!isRunning) {
      sounds.playClockStart();
      setIsRunning(true);
    } else {
      sounds.playClick();
      setIsRunning(false);
    }
  };

  const handleToggleMute = () => {
    sounds.isMuted = !sounds.isMuted;
    setIsClockMuted(sounds.isMuted);
    if (!sounds.isMuted) {
      sounds.playTick(false);
    }
  };

  // Calculate clock hand angle
  // Total 360 degrees for initialSeconds
  const elapsed = totalSeconds - timeLeft;
  const secondHandAngle = (elapsed / totalSeconds) * 360;

  const isLow = timeLeft <= 5 && timeLeft > 0;

  return (
    <div className="flex flex-col items-center select-none group">
      {/* Clock Face Container */}
      <div
        className={`relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-full bg-slate-100 shadow-[0_8px_25px_rgba(0,0,0,0.5)] border-4 ${
          isLow ? 'border-red-500 animate-pulse' : 'border-slate-300'
        } flex items-center justify-center transition-all duration-300`}
      >
        {/* Subtle radial inner glow */}
        <div className="absolute inset-1 rounded-full bg-gradient-to-br from-white to-slate-200 shadow-inner" />

        {/* Clock hour numbers */}
        {[
          { num: 12, top: '6%', left: '50%', transform: 'translateX(-50%)' },
          { num: 3, top: '50%', right: '8%', transform: 'translateY(-50%)' },
          { num: 6, bottom: '6%', left: '50%', transform: 'translateX(-50%)' },
          { num: 9, top: '50%', left: '8%', transform: 'translateY(-50%)' },
        ].map((item) => (
          <span
            key={item.num}
            style={{
              position: 'absolute',
              top: item.top,
              bottom: item.bottom,
              left: item.left,
              right: item.right,
              transform: item.transform,
            }}
            className="text-[10px] sm:text-xs font-bold text-slate-700 pointer-events-none"
          >
            {item.num}
          </span>
        ))}

        {/* Outer tick marks */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-0.5 h-1.5 bg-slate-400"
            style={{
              top: '3px',
              transformOrigin: '50% 45px',
              transform: `rotate(${i * 30}deg)`,
            }}
          />
        ))}

        {/* Clock Hand (Second Hand) */}
        <div
          className="absolute w-1 rounded-full bg-red-600 shadow-sm transition-transform duration-1000 ease-linear origin-bottom z-10"
          style={{
            height: '40%',
            bottom: '50%',
            transform: `rotate(${secondHandAngle}deg)`,
          }}
        />

        {/* Center pin */}
        <div className="absolute w-3 h-3 rounded-full bg-slate-900 border-2 border-amber-400 z-20 shadow-md" />

        {/* Digital countdown overlay badge */}
        <div
          className={`absolute bottom-2 px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-black shadow-md transition-all ${
            timeLeft === 0
              ? 'bg-red-600 text-white animate-bounce ring-2 ring-red-400'
              : isLow
              ? 'bg-red-600 text-white animate-pulse ring-2 ring-amber-400'
              : 'bg-slate-900/90 text-amber-300 border border-slate-700'
          }`}
        >
          {timeLeft === 0 ? 'انتهى الوقت!' : `${timeLeft}s`}
        </div>
      </div>

      {/* Mini Controls under clock */}
      <div className="flex items-center gap-1.5 mt-2 bg-slate-900/60 backdrop-blur-sm p-1 rounded-lg border border-slate-700/50">
        <button
          onClick={handleTogglePlay}
          className={`p-1.5 rounded-md text-xs flex items-center justify-center transition-colors ${
            isRunning ? 'bg-amber-600 text-white' : 'bg-emerald-600 text-white'
          }`}
          title={isRunning ? 'وەستاندن' : 'دەستپێکردن'}
        >
          {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
        <button
          onClick={handleReset}
          className="p-1.5 rounded-md text-xs bg-slate-700 hover:bg-slate-600 text-white transition-colors"
          title="سەرلەنوێ"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        {/* Mute/Unmute clock sound */}
        <button
          onClick={handleToggleMute}
          className={`p-1.5 rounded-md text-xs transition-colors ${
            isClockMuted
              ? 'bg-red-950/80 text-red-400 border border-red-500/50'
              : 'bg-slate-700 hover:bg-slate-600 text-emerald-400'
          }`}
          title={isClockMuted ? 'دەنگی کاتژمێر کارپێبکە' : 'دەنگی کاتژمێر بێدەنگ بکە'}
        >
          {isClockMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>

        {/* Presets: 30s / 45s / 60s */}
        <div className="flex items-center gap-0.5 border-r border-slate-600 pr-1 mr-1">
          {[30, 45, 60].map((s) => (
            <button
              key={s}
              onClick={() => {
                sounds.playClick();
                setTotalSeconds(s);
                setTimeLeft(s);
                setIsRunning(true);
              }}
              className={`px-1.5 py-0.5 text-[10px] rounded font-semibold transition-colors ${
                totalSeconds === s
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-300 hover:bg-slate-700'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
