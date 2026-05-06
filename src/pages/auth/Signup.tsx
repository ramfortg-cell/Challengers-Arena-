import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../../lib/firebase';
import { Trophy, ArrowRight, UserPlus, LogIn } from 'lucide-react';

export default function Signup() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [category, setCategory] = useState<'CAT_1' | 'CAT_2'>('CAT_1');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password);
      
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        firstName,
        lastName,
        email,
        role: 'PLAYER',
        ageCategory: category,
        status: 'PENDING',
        createdAt: serverTimestamp(),
      });

      navigate('/pending-validation');
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue lors de l\'inscription.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-accent-orange rounded-full mb-4 shadow-[0_0_20px_rgba(255,140,0,0.4)]">
            <UserPlus size={32} className="text-white" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter uppercase mb-2">Inscription</h1>
          <p className="text-sm opacity-60 font-medium tracking-widest">REJOINDRE L'ARÈNE</p>
        </div>

        <div className="glass-panel p-8">
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-1 shadow-sm opacity-70">
                  Prénom
                </label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:border-accent-orange outline-none transition-colors"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest mb-1 shadow-sm opacity-70">
                  Nom
                </label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:border-accent-orange outline-none transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest mb-1 shadow-sm opacity-70">
                Catégorie d'âge
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setCategory('CAT_1')}
                  className={`py-2 px-3 rounded-lg border text-xs font-bold transition-all ${
                    category === 'CAT_1' ? 'bg-accent-orange border-accent-orange text-white' : 'bg-white/5 border-white/10 opacity-70'
                  }`}
                >
                  9-14 ANS
                </button>
                <button
                  type="button"
                  onClick={() => setCategory('CAT_2')}
                  className={`py-2 px-3 rounded-lg border text-xs font-bold transition-all ${
                    category === 'CAT_2' ? 'bg-accent-orange border-accent-orange text-white' : 'bg-white/5 border-white/10 opacity-70'
                  }`}
                >
                  15-22 ANS
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest mb-1 shadow-sm opacity-70">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:border-accent-orange outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest mb-1 shadow-sm opacity-70">
                Mot de passe
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:border-accent-orange outline-none transition-colors"
                required
              />
            </div>

            {error && (
              <p className="text-red-400 text-[10px] font-bold text-center mt-2">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="orange-button w-full flex items-center justify-center gap-2 mt-4"
            >
              {loading ? 'INSCRIPTION...' : 'S\'INSCRIRE'}
              <ArrowRight size={18} />
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/10 text-center">
            <p className="text-[10px] opacity-60 mb-4 uppercase font-bold tracking-widest">Déjà un compte ?</p>
            <Link
              to="/login"
              className="text-white font-bold text-sm flex items-center justify-center gap-2 hover:text-accent-orange transition-colors"
            >
              <LogIn size={16} />
              SE CONNECTER
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
