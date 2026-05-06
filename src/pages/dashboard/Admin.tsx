import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  collection, 
  getDocs, 
  doc, 
  updateDoc, 
  query, 
  where 
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { UserProfile } from '../../types';
import { Check, X, Shield, UserCog, UserCheck, Clock } from 'lucide-react';

export default function Admin() {
  const { isMainAdmin } = useAuth();
  const [pendingUsers, setPendingUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPendingUsers();
  }, []);

  const fetchPendingUsers = async () => {
    try {
      const q = query(collection(db, 'users'), where('status', '==', 'PENDING'));
      const snap = await getDocs(q);
      setPendingUsers(snap.docs.map(doc => doc.data() as UserProfile));
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'users');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (userId: string, status: 'APPROVED' | 'REJECTED') => {
    try {
      await updateDoc(doc(db, 'users', userId), { status });
      setPendingUsers(prev => prev.filter(u => u.uid !== userId));
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${userId}`);
    }
  };

  const promoteToAdmin = async (userId: string) => {
    if (!isMainAdmin) return;
    try {
      await updateDoc(doc(db, 'users', userId), { role: 'ADMIN' });
      // Update local state if needed
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${userId}`);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-white/5 rounded-lg text-accent-orange border border-white/10">
          <Shield size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tighter">Gestion Administrative</h1>
          <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest leading-none">Administration centrale de l'Arène</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pending Requests */}
        <div className="glass-panel overflow-hidden">
          <div className="p-4 bg-white/5 border-b border-white/10 flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              <Clock size={14} className="text-accent-orange" /> Demandes en attente
            </h3>
            <span className="text-[10px] bg-accent-orange text-white px-2 py-0.5 rounded-full font-bold">
              {pendingUsers.length}
            </span>
          </div>

          <div className="divide-y divide-white/5 max-h-[400px] overflow-y-auto">
            {pendingUsers.length > 0 ? pendingUsers.map((user) => (
              <div key={user.uid} className="p-6 flex items-center justify-between hover:bg-white/5 transition-colors">
                <div>
                  <div className="text-sm font-bold uppercase">{user.firstName} {user.lastName}</div>
                  <div className="text-[10px] opacity-40 uppercase tracking-widest">{user.email}</div>
                  <div className="mt-1 inline-block px-1.5 py-0.5 bg-white/10 rounded text-[9px] font-bold text-accent-orange uppercase">
                    {user.ageCategory === 'CAT_1' ? '9-14 ANS' : '15-22 ANS'}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleStatusChange(user.uid, 'APPROVED')}
                    className="p-2 bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white rounded-lg transition-all"
                    title="Approuver"
                  >
                    <Check size={18} />
                  </button>
                  <button 
                    onClick={() => handleStatusChange(user.uid, 'REJECTED')}
                    className="p-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg transition-all"
                    title="Rejeter"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
            )) : (
              <div className="p-12 text-center opacity-30">
                <UserCheck size={32} className="mx-auto mb-2" />
                <p className="text-xs font-bold uppercase tracking-widest">Aucune demande en attente</p>
              </div>
            )}
          </div>
        </div>

        {/* System Stats / Config */}
        <div className="space-y-6">
           <div className="glass-panel p-6">
              <h3 className="text-xs font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
                <UserCog size={14} className="text-accent-orange" /> Contrôle d'Accès
              </h3>
              <div className="space-y-4">
                 <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5">
                    <div>
                       <div className="text-xs font-bold uppercase tracking-tight">Utilisateurs Joueurs</div>
                       <div className="text-[9px] opacity-40 font-bold uppercase">Limite : 20</div>
                    </div>
                    <div className="text-xl font-black">{20 - pendingUsers.length}/20</div>
                 </div>
                 <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5">
                    <div>
                       <div className="text-xs font-bold uppercase tracking-tight">Administrateurs</div>
                       <div className="text-[9px] opacity-40 font-bold uppercase">Limite : 5</div>
                    </div>
                    <div className="text-xl font-black">2/5</div>
                 </div>
              </div>
           </div>

           <div className="glass-panel p-6 border-l-4 border-l-accent-orange">
              <h3 className="text-xs font-bold uppercase tracking-widest mb-4">Message Global</h3>
              <textarea 
                placeholder="Diffuser un message à tous les joueurs..."
                className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-xs outline-none focus:border-accent-orange mb-4 min-h-[100px]"
              />
              <button className="orange-button w-full text-xs">DIFFUSER DANS L'ARÈNE</button>
           </div>
        </div>
      </div>
    </div>
  );
}
