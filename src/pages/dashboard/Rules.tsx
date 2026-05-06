import React from 'react';
import { FileText, Shield, AlertTriangle } from 'lucide-react';

export default function Rules() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-white/5 rounded-lg text-accent-orange border border-white/10">
          <FileText size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tighter">Règlements du Jeu</h1>
          <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest leading-none">Code de conduite et règles de l'arène</p>
        </div>
      </div>

      <div className="glass-panel p-8 space-y-10">
        <section>
          <div className="flex items-center gap-2 text-accent-orange mb-4">
            <Shield size={18} />
            <h2 className="text-xl font-black uppercase tracking-tight">1. Éthique et Intégrité</h2>
          </div>
          <div className="space-y-4 opacity-70 text-sm leading-relaxed">
            <p>
              Chaque Challenger s'engage à concourir avec honnêteté. L'utilisation de ressources externes pendant un match collectif ou un entraînement individuel est strictement interdite.
            </p>
            <p>
              Le respect mutuel entre équipes est la base de Challengers ARENA. Tout comportement antisportif entraînera une dégradation du rang neural.
            </p>
          </div>
        </section>

        <section>
          <div className="flex items-center gap-2 text-accent-orange mb-4">
            <AlertTriangle size={18} />
            <h2 className="text-xl font-black uppercase tracking-tight">2. Déroulement des Matchs</h2>
          </div>
          <div className="space-y-6">
            <div className="p-4 bg-white/5 rounded-lg border border-white/5">
              <h4 className="text-xs font-bold uppercase text-accent-orange mb-2">Phase 1 : Questions Collectives</h4>
              <p className="text-[11px] opacity-70">Toute l'équipe participe. Rapidité et précision sont récompensées. 100 pts par réponse correcte.</p>
            </div>
            <div className="p-4 bg-white/5 rounded-lg border border-white/5">
              <h4 className="text-xs font-bold uppercase text-accent-orange mb-2">Phase 2 : Questions Individuelles</h4>
              <p className="text-[11px] opacity-70">Duel en face-à-face. Les rubriques Bible et Curriculum sont obligatoires. 150 pts par réponse correcte.</p>
            </div>
            <div className="p-4 bg-white/5 rounded-lg border border-white/5">
              <h4 className="text-xs font-bold uppercase text-accent-orange mb-2">Phase 3 : Éclair & Risques</h4>
              <p className="text-[11px] opacity-70">Le capitaine peut remplacer un joueur. Les questions rapportent double mais retirent des points en cas d'erreur.</p>
            </div>
          </div>
        </section>

        <section>
           <h2 className="text-xl font-black uppercase tracking-tight mb-4">3. Arbitrage Automatique</h2>
           <p className="opacity-70 text-sm leading-relaxed">
             Le système ARENA utilise une IA d'arbitrage (v4.0) pour valider les réponses instantanément. En cas de litige technique, seul l'Administrateur Principal peut invalider un résultat.
           </p>
        </section>
      </div>

      <footer className="p-6 bg-accent-orange/10 border border-accent-orange/20 rounded-xl text-center">
        <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">Dernière mise à jour : 06 Mai 2026 // Par Gervidson Ramfort</p>
      </footer>
    </div>
  );
}
