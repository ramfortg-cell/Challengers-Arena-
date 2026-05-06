import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  Users, 
  Settings2, 
  Flag, 
  Zap, 
  MessageSquare,
  ChevronRight,
  ShieldCheck,
  Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type MatchPart = 1 | 2 | 3;
type MatchStatus = 'CONFIG' | 'PLAYING' | 'SUMMARY';

export default function TrainGroup() {
  const { profile } = useAuth();
  const [status, setStatus] = useState<MatchStatus>('CONFIG');
  const [currentPart, setCurrentPart] = useState<MatchPart>(1);
  const [matchConfig, setMatchConfig] = useState({
    format: '2v2',
    level: profile?.ageCategory || 'CAT_1',
  });

  const nextPart = () => {
    if (currentPart < 3) setCurrentPart((p) => (p + 1) as MatchPart);
    else setStatus('SUMMARY');
  };

  if (status === 'CONFIG') {
    return (
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center gap-4 border-b border-white/10 pb-6">
          <div className="p-3 bg-accent-orange rounded-lg text-white">
            <Users size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-black uppercase tracking-tighter">Entraînement Collectif</h1>
            <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest leading-none">Configuration du match par équipes</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="glass-panel p-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-accent-orange mb-6 flex items-center gap-2">
                <Settings2 size={14} /> Paramètres Généraux
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold opacity-40 uppercase tracking-widest mb-2">Format de match</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['2v2', '3v3', '4v4', '2v3', 'VS_PC'].map((f) => (
                      <button
                        key={f}
                        onClick={() => setMatchConfig({ ...matchConfig, format: f })}
                        className={`py-2 text-[10px] font-bold border rounded transition-all ${
                          matchConfig.format === f ? 'bg-accent-orange border-accent-orange text-white' : 'border-white/10 bg-white/5 opacity-60'
                        }`}
                      >
                        {f.replace('_', ' ')}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold opacity-40 uppercase tracking-widest mb-2">Catégorie d'Age</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['CAT_1', 'CAT_2'].map((c) => (
                      <button
                        key={c}
                        onClick={() => setMatchConfig({ ...matchConfig, level: c as any })}
                        className={`py-2 text-[10px] font-bold border rounded transition-all ${
                          matchConfig.level === c ? 'bg-accent-orange border-accent-orange text-white' : 'border-white/10 bg-white/5 opacity-60'
                        }`}
                      >
                        {c === 'CAT_1' ? '9-14 ANS' : '15-22 ANS'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-panel p-6">
              <h3 className="text-xs font-bold uppercase tracking-widest text-accent-orange mb-6 flex items-center gap-2">
                <Cpu size={14} /> Assistance IA
              </h3>
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5">
                <span className="text-[10px] font-bold opacity-70">Suggestions de remplacement IA</span>
                <div className="w-10 h-5 bg-accent-orange/20 rounded-full relative p-1">
                  <div className="w-3 h-3 bg-accent-orange rounded-full" />
                </div>
              </div>
            </div>
          </div>

          <div className="glass-panel p-6 flex flex-col">
            <h3 className="text-xs font-bold uppercase tracking-widest text-accent-orange mb-6">Constitution des Équipes</h3>
            <div className="flex-1 border-2 border-dashed border-white/5 rounded-xl flex flex-col items-center justify-center p-8 opacity-40 text-center">
              <Users size={48} className="mb-4" />
              <p className="text-xs font-bold uppercase tracking-widest">En attente de joueurs...</p>
              <p className="text-[10px] mt-2">Connectez d'autres terminaux pour l'Arène Collective</p>
            </div>
            <button 
              onClick={() => setStatus('PLAYING')}
              className="orange-button w-full mt-6 flex items-center justify-center gap-2"
            >
              LANCER LE MATCH <Flag size={18} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* HUD Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
        <div className="flex items-center gap-8">
          <div className="text-center">
            <div className="text-[10px] font-bold opacity-40 uppercase tracking-widest mb-1">PARTIE</div>
            <div className="text-2xl font-black text-accent-orange">{currentPart}/3</div>
          </div>
          <div>
            <div className="text-[10px] font-bold opacity-40 uppercase tracking-widest mb-1">MATCH</div>
            <div className="text-sm font-bold uppercase">{matchConfig.format} | {matchConfig.level === 'CAT_1' ? '9-14' : '15-22'}</div>
          </div>
        </div>

        <div className="flex items-center gap-12">
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-xs font-bold uppercase">ÉQUIPE ALFA</div>
              <div className="text-xl font-black text-accent-orange">1200 pts</div>
            </div>
            <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center font-bold text-accent-orange">A</div>
          </div>
          <div className="text-2xl font-black opacity-20">VS</div>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center font-bold text-blue-400">B</div>
            <div className="text-left">
              <div className="text-xs font-bold uppercase">ÉQUIPE BETA</div>
              <div className="text-xl font-black text-blue-400">1150 pts</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Game Stage */}
      <div className="grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <div className="glass-panel p-12 min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-4 left-4 p-2 bg-accent-orange/10 border border-accent-orange/20 rounded-md flex items-center gap-2">
              <Zap size={14} className="text-accent-orange animate-pulse" />
              <span className="text-[9px] font-bold uppercase">Phase Collective</span>
            </div>

            <div className="text-center max-w-2xl">
                <h2 className="text-3xl font-bold leading-tight mb-8">
                  {currentPart === 1 && "Quelle est la distance moyenne entre la Terre et la Lune ?"}
                  {currentPart === 2 && "Question Individuelle : Rubrique Bible (10 questions)"}
                  {currentPart === 3 && "PHASE ÉCLAIR : Questions à Risques !"}
                </h2>
                
                <div className="flex gap-4 justify-center">
                    <button onClick={nextPart} className="orange-button px-12">VALIDER RÉPONSE</button>
                    <button className="bg-white/5 py-3 px-8 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all">SUIVANT</button>
                </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
             <TeamStatus side="LEFT" team="ALFA" color="accent-orange" />
             <TeamStatus side="RIGHT" team="BETA" color="blue-400" />
          </div>
        </div>

        {/* Sidebar info */}
        <div className="space-y-6">
           <div className="glass-panel p-6">
             <h4 className="text-[10px] font-bold uppercase opacity-40 mb-4 tracking-widest">Conseils de l'IA (Arbitrage)</h4>
             <div className="p-4 bg-accent-orange/5 border border-accent-orange/20 rounded-lg text-[11px] leading-relaxed italic">
               "L'Équipe Alfa semble plus réactive sur la rubrique Sciences. Suggérez une intensification des questions Bible pour équilibrer."
             </div>
           </div>

           <div className="glass-panel p-6">
             <h4 className="text-[10px] font-bold uppercase opacity-40 mb-4 tracking-widest">Temps restant</h4>
             <div className="text-4xl font-black text-center mb-2">00:45</div>
             <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
               <div className="h-full bg-accent-orange w-3/4" />
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}

function TeamStatus({ team, color, side }: { team: string, color: string, side: 'LEFT' | 'RIGHT' }) {
  return (
    <div className={`glass-panel p-4 border-l-4 ${side === 'LEFT' ? 'border-l-accent-orange' : 'border-l-blue-400'}`}>
       <div className="flex items-center justify-between mb-3">
         <span className="text-[10px] font-bold uppercase tracking-widest">{team}</span>
         <span className="text-[10px] font-bold opacity-40 uppercase">Connectés: 4/4</span>
       </div>
       <div className="flex gap-1">
          {[1, 2, 3, 4].map(p => (
            <div key={p} className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
               <div className={`h-full opacity-50 ${side === 'LEFT' ? 'bg-accent-orange' : 'bg-blue-400'}`} />
            </div>
          ))}
       </div>
    </div>
  );
}
