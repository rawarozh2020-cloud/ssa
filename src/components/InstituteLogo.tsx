import React from 'react';

interface InstituteLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  className?: string;
}

export const InstituteLogo: React.FC<InstituteLogoProps> = ({
  size = 'md',
  showText = true,
  className = '',
}) => {
  const sizeClasses = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32',
  };

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      {/* Emblem Frame */}
      <div
        className={`relative bg-white rounded-2xl p-2.5 shadow-2xl border-2 border-emerald-500/30 flex items-center justify-center ${sizeClasses[size]}`}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full filter drop-shadow-md"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Green Cogwheel */}
          <circle cx="50" cy="50" r="38" stroke="#059669" strokeWidth="4" fill="#f0fdf4" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <rect
              key={deg}
              x="47"
              y="6"
              width="6"
              height="8"
              rx="2"
              fill="#059669"
              transform={`rotate(${deg} 50 50)`}
            />
          ))}

          {/* Open Book at bottom */}
          <path
            d="M 28 66 Q 50 60 50 72 Q 50 60 72 66 L 72 74 Q 50 68 50 78 Q 50 68 28 74 Z"
            fill="#d97706"
          />

          {/* Oil Rig / Derrick Tower in center */}
          <path d="M 40 64 L 46 32 L 54 32 L 60 64 Z" fill="none" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="42" y1="56" x2="58" y2="56" stroke="#1e293b" strokeWidth="2" />
          <line x1="44" y1="46" x2="56" y2="46" stroke="#1e293b" strokeWidth="2" />
          <line x1="42" y1="56" x2="56" y2="46" stroke="#1e293b" strokeWidth="1.5" />
          <line x1="58" y1="56" x2="44" y2="46" stroke="#1e293b" strokeWidth="1.5" />
          
          {/* Flame on top */}
          <path
            d="M 50 20 C 46 25 44 28 47 31 C 49 32 51 32 53 31 C 56 28 54 25 50 20 Z"
            fill="#ea580c"
          />
          <path
            d="M 50 23 C 48 26 47 28 49 30 C 50 31 51 31 52 30 C 54 28 52 26 50 23 Z"
            fill="#facc15"
          />
        </svg>
      </div>

      {/* Typography Badge */}
      {showText && (
        <div className="mt-2 text-center">
          <div className="text-sm md:text-base font-black text-slate-800 tracking-wider bg-white/90 backdrop-blur-sm px-3 py-0.5 rounded-md shadow-sm border border-slate-200">
            معهد العلم
          </div>
          <div className="text-[10px] md:text-xs font-semibold text-slate-600">
            لعلوم الحاسوب والنفط والغاز
          </div>
        </div>
      )}
    </div>
  );
};
