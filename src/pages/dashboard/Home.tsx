import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  Library, 
  User, 
  Users, 
  BarChart3, 
  FileText, 
  HelpCircle,
  Trophy,
  Activity
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const { profile } = useAuth();

  const menuItems = [
    { title: 'Stockage de documents', icon: Library, path: '/documents', description: 'Accédez aux rubriques et ressources' },
    { title: 'Entraînement individuel', icon: User, path: '/train-solo', description: 'Vs l\'ordinateur' },
    { title: 'Entraînement collectif', icon: Users, path: '/train-group', description: 'Compétition par équipe' },
    { title: 'Données analytiques', icon: BarChart3, path: '/stats', description: 'Vos performances en détails' },
    { title: 'Règlements', icon: FileText, path: '/rules', description: 'Les règles de l\'arène' },
    { title: 'Guide d\'utilisation', icon: HelpCircle, path: '/guide', description: 'Comment utiliser l\'app' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="relative overflow-hidden glass-panel p-8 md:p-12 border-l-4 border-l-accent-orange">
        <div className="relative z-10">
          <div className="flex items-center gap-3 text-accent-orange mb-2">
            <Trophy size={20} />
            <span className="text-xs font-bold tracking-[0.3em] uppercase">Bienvenue, Challenger</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">
            {profile?.firstName} {profile?.lastName}
          </h1>
          <p className="max-w-xl opacity-70 text-sm md:text-base leading-relaxed">
            Bienvenue dans votre tableau de bord. Préparez-vous à l'excellence. 
            Consultez les documents de votre catégorie (<strong>{profile?.ageCategory === 'CAT_1' ? '9-14 ans' : '15-22 ans'}</strong>) 
            ou lancez un entraînement pour grimper dans le classement.
          </p>
        </div>
        <Activity className="absolute right-[-20px] top-[-20px] w-64 h-64 opacity-5 text-white" />
      </div>

      {/* Grid Menu */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.map((item, index) => (
          <Link
            key={index}
            to={item.path}
            className="group glass-panel p-6 hover:border-accent-orange transition-all hover:translate-y-[-4px]"
          >
            <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-4 group-hover:bg-accent-orange group-hover:text-white transition-colors">
              <item.icon size={24} />
            </div>
            <h3 className="text-lg font-bold uppercase tracking-tight mb-2">{item.title}</h3>
            <p className="text-xs opacity-50 uppercase tracking-widest">{item.description}</p>
          </Link>
        ))}
      </div>

      {/* Quick Stats Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-bold uppercase tracking-widest">Dernière activité</h3>
            <span className="text-[10px] opacity-40 uppercase">Voir tout</span>
          </div>
          <div className="space-y-4">
            {[1, 2].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-accent-orange/20 flex items-center justify-center text-accent-orange">
                    <Library size={16} />
                  </div>
                  <div>
                    <div className="text-xs font-bold">Document consulté : Rubrique Bible</div>
                    <div className="text-[10px] opacity-40">Il y a 2 heures</div>
                  </div>
                </div>
                <div className="text-[10px] font-bold text-accent-orange">LECTURE</div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 bg-accent-orange text-white">
          <h3 className="text-sm font-bold uppercase tracking-widest mb-6 leading-none">Statistiques Globales</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-[10px] font-bold uppercase mb-1">
                <span>Taux de réussite</span>
                <span>85%</span>
              </div>
              <div className="w-full h-1 bg-black/20 rounded-full overflow-hidden">
                <div className="h-full bg-white w-[85%]" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-2xl font-black">12</div>
                <div className="text-[9px] font-bold uppercase opacity-80">Matchs joués</div>
              </div>
              <div>
                <div className="text-2xl font-black">4</div>
                <div className="text-[9px] font-bold uppercase opacity-80">Rubriques maîtrisées</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
