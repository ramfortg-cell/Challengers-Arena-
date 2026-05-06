import React from 'react';
import { HelpCircle, BookOpen, Star, Zap } from 'lucide-react';

export default function Guide() {
  const steps = [
    { title: 'Configuration du Profil', icon: BookOpen, desc: 'Remplissez vos informations et attendez la validation administrative.' },
    { title: 'Étude des Rubriques', icon: Star, desc: 'Allez dans "Documents" pour télécharger les PDF de vos 13 rubriques.' },
    { title: 'Entraînement', icon: Zap, desc: 'Pratiquez seul vs PC pour monter en compétence avant les matchs.' },
    { title: 'Arène Collective', icon: HelpCircle, desc: 'Rejoignez votre équipe et participez aux compétitions live.' },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-white/5 rounded-lg text-accent-orange border border-white/10">
          <HelpCircle size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tighter">Guide d'Utilisation</h1>
          <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest leading-none">Maîtrisez l'interface Challengers ARENA</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {steps.map((step, i) => (
          <div key={i} className="glass-panel p-8 relative overflow-hidden group">
            <step.icon size={48} className="absolute right-[-10px] bottom-[-10px] opacity-5 group-hover:scale-110 transition-transform" />
            <div className="text-accent-orange font-black text-4xl mb-4">0{i+1}</div>
            <h3 className="text-lg font-bold uppercase tracking-tight mb-2">{step.title}</h3>
            <p className="text-sm opacity-60 leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>

      <div className="glass-panel p-8">
        <h2 className="text-xl font-black uppercase tracking-tight mb-6">FAQ - Questions Fréquentes</h2>
        <div className="space-y-6">
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-accent-orange">Comment sont calculées les statistiques ?</h4>
            <p className="text-xs opacity-70">Le taux de réussite est basé sur le ratio bonnes réponses / questions totales sur l'ensemble de vos sessions (solo et groupe).</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-accent-orange">Qui peut lancer un match collectif ?</h4>
            <p className="text-xs opacity-70">Tout joueur peut initier un match, mais un capitaine doit être désigné pour chaque équipe lors de la configuration.</p>
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-bold text-accent-orange">Ma catégorie d'âge peut-elle changer ?</h4>
            <p className="text-xs opacity-70">Oui, contactez un administrateur si vous passez dans la catégorie 15-22 ans.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
