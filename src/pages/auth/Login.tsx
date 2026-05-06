import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../../lib/firebase';
import { Trophy, LogIn, UserPlus, Chrome } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/');
    } catch (err: any) {
      setError('Nom d\'utilisateur ou mot de passe incorrect.');
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    setError('');
    setLoading(true);
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/');
    } catch (err: any) {
      setError('Erreur lors de la connexion Google.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-orange rounded-full mb-4 shadow-[0_0_20px_rgba(255,140,0,0.4)]">
            <Trophy size={32} className="text-white" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter uppercase mb-2">Challengers ARENA</h1>
          <p className="text-sm opacity-60 font-medium tracking-widest uppercase">L'EXCELLENCE PAR LA COMPÉTITION</p>
        </div>

        <div className="glass-panel p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest mb-2 opacity-70">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-accent-orange outline-none transition-colors"
                required
                placeholder="votre@email.com"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest mb-2 opacity-70">
                Mot de passe
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-accent-orange outline-none transition-colors"
                required
                placeholder="••••••••"
              />
            </div>

            {error && (
              <p className="text-red-400 text-xs font-bold text-center bg-red-400/10 py-2 rounded">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="orange-button w-full flex items-center justify-center gap-2"
            >
              <LogIn size={18} />
              {loading ? 'CONNEXION...' : 'SE CONNECTER'}
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <div className="relative flex justify-center text-[10px] font-bold uppercase">
              <span className="bg-[#002366] px-2 opacity-40">Ou utiliser</span>
            </div>
          </div>

          <button
            onClick={signInWithGoogle}
            disabled={loading}
            className="w-full py-3 bg-white rounded-lg text-royal-blue font-bold text-sm flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors mb-4"
          >
            <Chrome size={18} />
            CONTINUER AVEC GOOGLE
          </button>

          <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <p className="text-xs opacity-60 mb-4">Nouveau sur Challengers ARENA ?</p>
            <Link
              to="/signup"
              className="text-white font-bold text-sm flex items-center justify-center gap-2 hover:text-accent-orange transition-colors"
            >
              <UserPlus size={16} />
              CRÉER UN COMPTE
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
