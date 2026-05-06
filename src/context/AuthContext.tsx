import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { UserProfile } from '../types';

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  isAdmin: boolean;
  isMainAdmin: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  loading: true,
  isAdmin: false,
  isMainAdmin: false,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        const userRef = doc(db, 'users', firebaseUser.uid);
        const profileDoc = await getDoc(userRef);
        if (profileDoc.exists()) {
          const profileData = profileDoc.data() as UserProfile;
          // Auto-promote Gervidson Ramfort to MAIN_ADMIN
          if (profileData.email === 'ramfortg@gmail.com') {
             if (profileData.role !== 'MAIN_ADMIN' || profileData.status !== 'APPROVED') {
                await updateDoc(userRef, { role: 'MAIN_ADMIN', status: 'APPROVED' });
                setProfile({ ...profileData, role: 'MAIN_ADMIN', status: 'APPROVED' });
             } else {
                setProfile(profileData);
             }
          } else {
             setProfile(profileData);
          }
        } else {
          // If profile doesn't exist (e.g. first Google Login), create it
          const newProfile: UserProfile = {
            uid: firebaseUser.uid,
            firstName: firebaseUser.displayName?.split(' ')[0] || 'Challenger',
            lastName: firebaseUser.displayName?.split(' ').slice(1).join(' ') || '',
            email: firebaseUser.email || '',
            role: 'PLAYER',
            ageCategory: 'CAT_1',
            status: firebaseUser.email === 'ramfortg@gmail.com' ? 'APPROVED' : 'PENDING',
            createdAt: new Date(),
          };
          if (firebaseUser.email === 'ramfortg@gmail.com') newProfile.role = 'MAIN_ADMIN';
          
          await setDoc(userRef, newProfile);
          setProfile(newProfile);
        }
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const isAdmin = profile?.role === 'ADMIN' || profile?.role === 'MAIN_ADMIN';
  const isMainAdmin = profile?.role === 'MAIN_ADMIN';

  return (
    <AuthContext.Provider value={{ user, profile, loading, isAdmin, isMainAdmin }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
