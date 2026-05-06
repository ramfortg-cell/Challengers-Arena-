import { ShieldAlert, LogOut } from 'lucide-react';
import { auth } from '../../lib/firebase';
import { useNavigate } from 'react-router-dom';

export default function PendingValidation() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-md w-full glass-panel p-8 text-center border-t-4 border-t-accent-orange">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-white/5 rounded-full mb-6">
          <ShieldAlert size={32} className="text-accent-orange animate-pulse" />
        </div>
        <h1 className="text-2xl font-black uppercase tracking-tighter mb-4">Validation en attente</h1>
        <p className="text-sm opacity-70 leading-relaxed mb-8">
          Votre compte a été créé avec succès. Un administrateur doit maintenant valider votre accès. 
          Vous recevrez un accès complet dès que votre profil sera approuvé.
        </p>
        <button
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 mx-auto text-xs font-bold uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity"
        >
          <LogOut size={14} />
          Retour à la connexion
        </button>
      </div>
    </div>
  );
}
