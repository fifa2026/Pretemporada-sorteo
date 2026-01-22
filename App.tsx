
import React, { useState } from 'react';
import { TEAMS } from './constants';
import { Team, DrawStatus } from './types';
import Bolillero from './components/Bolillero';
import TeamCard from './components/TeamCard';

const App: React.FC = () => {
  const [status, setStatus] = useState<DrawStatus>(DrawStatus.IDLE);
  const [drawnTeams, setDrawnTeams] = useState<Team[]>([]);
  const [currentDrawnTeam, setCurrentDrawnTeam] = useState<Team | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);

  const shuffleArray = <T,>(array: T[]): T[] => {
    const newArr = [...array];
    for (let i = newArr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }
    return newArr;
  };

  const startDraw = async () => {
    if (status !== DrawStatus.IDLE) {
      setDrawnTeams([]);
      setCurrentDrawnTeam(null);
    }
    
    setStatus(DrawStatus.PICKING);
    const shuffled = shuffleArray(TEAMS);
    const tempDrawn: Team[] = [];

    for (let i = 0; i < shuffled.length; i++) {
      setIsSpinning(true);
      setCurrentDrawnTeam(null);
      await new Promise(resolve => setTimeout(resolve, 1500));
      setIsSpinning(false);
      const picked = shuffled[i];
      setCurrentDrawnTeam(picked);
      await new Promise(resolve => setTimeout(resolve, 1000));
      tempDrawn.push(picked);
      setDrawnTeams([...tempDrawn]);
    }

    setStatus(DrawStatus.COMPLETED);
    setCurrentDrawnTeam(null);
  };

  // Mapeo según requerimiento del usuario (10 equipos):
  // PO 1: Equipos 0 y 1 -> Ganador es "Equipo D"
  // PO 2: Equipos 2 y 3 -> Ganador es "Equipo E"
  // Resto son directos: 4(A), 5(B), 6(C), 7(F), 8(G), 9(H)

  const po1 = drawnTeams.slice(0, 2);
  const po2 = drawnTeams.slice(2, 4);
  const qfA = drawnTeams[4];
  const qfB = drawnTeams[5];
  const qfC = drawnTeams[6];
  const qfF = drawnTeams[7];
  const qfG = drawnTeams[8];
  const qfH = drawnTeams[9];

  return (
    <div className="h-screen w-full text-amber-50 flex flex-col items-center p-2 md:p-4 overflow-hidden select-none">
      {/* Header Compacto */}
      <header className="text-center mb-4 relative w-full flex-shrink-0">
        <h1 className="text-3xl md:text-5xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-amber-200 via-amber-500 to-amber-700 uppercase">
          Copa de Pretemporada
        </h1>
        <div className="flex items-center justify-center gap-2 mt-1">
          <span className="h-px w-8 bg-amber-900/50"></span>
          <p className="text-amber-700/80 font-bold tracking-[0.2em] text-[10px] uppercase">Sorteo de Cuadros Oficial</p>
          <span className="h-px w-8 bg-amber-900/50"></span>
        </div>
      </header>

      <main className="w-full flex-grow grid grid-cols-12 gap-2 md:gap-4 max-w-[1600px] h-full items-center">
        
        {/* COLUMNA IZQUIERDA: LADO A */}
        <section className="col-span-3 flex flex-col gap-4 h-full justify-center">
          <div className="space-y-6">
            {/* Enfrentamiento 1 */}
            <div className="bg-neutral-950/60 border border-amber-900/30 rounded-xl p-3 shadow-xl backdrop-blur-md">
              <h3 className="text-amber-600 font-black text-[9px] tracking-widest mb-3 border-b border-amber-900/20 pb-1">LLAVE 1 - CUARTOS</h3>
              <div className="space-y-2">
                {qfA ? <TeamCard team={qfA} /> : <div className="h-10 border border-amber-900/10 bg-neutral-900/40 rounded flex items-center px-3 text-amber-900/20 font-bold text-[9px]">CUARTOS EQUIPO A</div>}
                <div className="text-center text-amber-800/30 text-[10px] font-black italic">VS</div>
                {qfB ? <TeamCard team={qfB} /> : <div className="h-10 border border-amber-900/10 bg-neutral-900/40 rounded flex items-center px-3 text-amber-900/20 font-bold text-[9px]">CUARTOS EQUIPO B</div>}
              </div>
            </div>

            {/* Enfrentamiento 2 */}
            <div className="bg-neutral-950/60 border border-amber-900/30 rounded-xl p-3 shadow-xl backdrop-blur-md">
              <h3 className="text-amber-600 font-black text-[9px] tracking-widest mb-3 border-b border-amber-900/20 pb-1">LLAVE 2 - CUARTOS</h3>
              <div className="space-y-2">
                {qfC ? <TeamCard team={qfC} /> : <div className="h-10 border border-amber-900/10 bg-neutral-900/40 rounded flex items-center px-3 text-amber-900/20 font-bold text-[9px]">CUARTOS EQUIPO C</div>}
                <div className="text-center text-amber-800/30 text-[10px] font-black italic">VS</div>
                <div className="h-10 border border-amber-500/20 bg-amber-500/5 rounded flex items-center px-3 text-amber-500/40 font-black italic text-[9px] tracking-widest uppercase">
                  GANADOR PLAY-OFF 1 (EQ. D)
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COLUMNA CENTRAL: BOLILLERO Y PLAYOFFS */}
        <section className="col-span-6 flex flex-col items-center justify-between h-full py-4">
          <div className="relative flex flex-col items-center">
            <Bolillero isSpinning={isSpinning} isDrawing={!!currentDrawnTeam} />
            
            {/* Animación de Revelado */}
            {currentDrawnTeam && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="animate-[reveal_0.5s_cubic-bezier(0.34,1.56,0.64,1)_forwards] scale-125 z-50">
                   <div className="bg-gradient-to-b from-amber-50 to-amber-200 p-4 rounded-xl shadow-[0_0_50px_rgba(245,158,11,0.5)] flex flex-col items-center border-4 border-amber-500">
                      <img 
                        src={`https://flagcdn.com/w160/${currentDrawnTeam.flagCode}.png`} 
                        className="w-20 h-12 object-cover rounded shadow-lg mb-2 border border-black/10" 
                        alt={currentDrawnTeam.name}
                      />
                      <span className="text-black font-black text-[11px] uppercase tracking-tighter text-center">{currentDrawnTeam.name}</span>
                   </div>
                </div>
              </div>
            )}
          </div>

          {/* PLAY-OFFS (Debajo del bolillero) */}
          <div className="w-full max-w-md grid grid-cols-2 gap-4 mb-4">
            <div className="bg-neutral-900/80 border border-amber-500/20 rounded-xl p-2">
              <h4 className="text-amber-500 font-black text-[8px] tracking-widest mb-2 text-center uppercase">Play-Off 1</h4>
              <div className="flex flex-col gap-1">
                {po1[0] ? <TeamCard team={po1[0]} /> : <div className="h-8 border border-amber-900/10 rounded flex items-center justify-center text-[8px] text-amber-900/30">PENDIENTE</div>}
                {po1[1] ? <TeamCard team={po1[1]} /> : <div className="h-8 border border-amber-900/10 rounded flex items-center justify-center text-[8px] text-amber-900/30">PENDIENTE</div>}
              </div>
            </div>
            <div className="bg-neutral-900/80 border border-amber-500/20 rounded-xl p-2">
              <h4 className="text-amber-500 font-black text-[8px] tracking-widest mb-2 text-center uppercase">Play-Off 2</h4>
              <div className="flex flex-col gap-1">
                {po2[0] ? <TeamCard team={po2[0]} /> : <div className="h-8 border border-amber-900/10 rounded flex items-center justify-center text-[8px] text-amber-900/30">PENDIENTE</div>}
                {po2[1] ? <TeamCard team={po2[1]} /> : <div className="h-8 border border-amber-900/10 rounded flex items-center justify-center text-[8px] text-amber-900/30">PENDIENTE</div>}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 mb-4">
            <button
              onClick={startDraw}
              disabled={status === DrawStatus.PICKING}
              className={`
                px-10 py-3 rounded-full font-black text-sm tracking-[0.2em] transition-all uppercase
                ${status === DrawStatus.PICKING 
                  ? 'bg-neutral-900 text-amber-900/40 cursor-not-allowed border border-amber-900/20' 
                  : 'bg-gradient-to-b from-amber-400 to-amber-700 text-amber-950 shadow-[0_0_30px_rgba(245,158,11,0.2)] hover:scale-105 active:scale-95 border-b-4 border-amber-800'}
              `}
            >
              {status === DrawStatus.IDLE ? 'COMENZAR SORTEO' : 'REINICIAR'}
            </button>
            <div className="text-amber-900/60 font-black text-[8px] tracking-[0.4em] uppercase">Simulacion Oficial FIFA Style</div>
          </div>
        </section>

        {/* COLUMNA DERECHA: LADO B */}
        <section className="col-span-3 flex flex-col gap-4 h-full justify-center">
          <div className="space-y-6">
            {/* Enfrentamiento 3 */}
            <div className="bg-neutral-950/60 border border-amber-900/30 rounded-xl p-3 shadow-xl backdrop-blur-md">
              <h3 className="text-amber-600 font-black text-[9px] tracking-widest mb-3 border-b border-amber-900/20 pb-1 text-right">CUARTOS - LLAVE 3</h3>
              <div className="space-y-2">
                <div className="h-10 border border-amber-500/20 bg-amber-500/5 rounded flex items-center px-3 text-amber-500/40 font-black italic text-[9px] tracking-widest uppercase">
                  GANADOR PLAY-OFF 2 (EQ. E)
                </div>
                <div className="text-center text-amber-800/30 text-[10px] font-black italic">VS</div>
                {qfF ? <TeamCard team={qfF} /> : <div className="h-10 border border-amber-900/10 bg-neutral-900/40 rounded flex items-center px-3 text-amber-900/20 font-bold text-[9px] justify-end">CUARTOS EQUIPO F</div>}
              </div>
            </div>

            {/* Enfrentamiento 4 */}
            <div className="bg-neutral-950/60 border border-amber-900/30 rounded-xl p-3 shadow-xl backdrop-blur-md">
              <h3 className="text-amber-600 font-black text-[9px] tracking-widest mb-3 border-b border-amber-900/20 pb-1 text-right">CUARTOS - LLAVE 4</h3>
              <div className="space-y-2">
                {qfG ? <TeamCard team={qfG} /> : <div className="h-10 border border-amber-900/10 bg-neutral-900/40 rounded flex items-center px-3 text-amber-900/20 font-bold text-[9px] justify-end">CUARTOS EQUIPO G</div>}
                <div className="text-center text-amber-800/30 text-[10px] font-black italic">VS</div>
                {qfH ? <TeamCard team={qfH} /> : <div className="h-10 border border-amber-900/10 bg-neutral-900/40 rounded flex items-center px-3 text-amber-900/20 font-bold text-[9px] justify-end">CUARTOS EQUIPO H</div>}
              </div>
            </div>
          </div>
        </section>
      </main>

      <style>{`
        @keyframes reveal {
          0% { transform: scale(0.1) rotate(-10deg); opacity: 0; filter: blur(10px); }
          60% { transform: scale(1.1) rotate(2deg); opacity: 1; filter: blur(0); }
          100% { transform: scale(1) rotate(0deg); opacity: 1; filter: blur(0); }
        }
      `}</style>
    </div>
  );
};

export default App;
