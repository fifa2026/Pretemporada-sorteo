
import React from 'react';

interface BolilleroProps {
  isSpinning: boolean;
  isDrawing: boolean;
}

const Bolillero: React.FC<BolilleroProps> = ({ isSpinning, isDrawing }) => {
  return (
    <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto flex items-center justify-center">
      {/* Outer Glow */}
      <div className={`absolute inset-0 rounded-full blur-2xl transition-all duration-1000 ${isSpinning ? 'bg-amber-500/10 scale-110' : 'bg-amber-900/5'}`}></div>
      
      {/* The Drum */}
      <div className={`relative w-full h-full border-2 border-amber-900/30 rounded-full bg-neutral-950/80 backdrop-blur-xl overflow-hidden flex items-center justify-center transition-transform duration-500 shadow-[0_0_30px_rgba(0,0,0,0.5)] ${isSpinning ? 'scale-105 border-amber-600/50' : 'scale-100'}`}>
        
        {/* Animated Balls Interior */}
        <div className={`w-full h-full relative transition-all duration-300 ${isSpinning ? 'animate-[spin_4s_linear_infinite]' : ''}`}>
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-6 h-6 md:w-8 md:h-8 rounded-full border border-amber-200/20 shadow-lg bg-gradient-to-br from-amber-100 via-amber-400 to-amber-600`}
              style={{
                top: `${Math.random() * 60 + 20}%`,
                left: `${Math.random() * 60 + 20}%`,
                animation: isSpinning ? `bounce ${0.5 + Math.random()}s ease-in-out infinite alternate` : 'none',
              }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[6px] font-bold text-amber-950 opacity-40">🏆</div>
            </div>
          ))}
        </div>

        {/* Central Hub */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
           <div className="w-12 h-12 md:w-16 md:h-16 bg-neutral-900 rounded-full border border-amber-600/30 flex items-center justify-center shadow-[inset_0_0_15px_rgba(251,191,36,0.1)]">
              <svg className="w-6 h-6 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
           </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          from { transform: translateY(0) rotate(0deg); }
          to { transform: translateY(-30px) rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Bolillero;
