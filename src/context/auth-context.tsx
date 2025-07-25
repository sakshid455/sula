
'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { onAuthStateChanged, User, signOut, createUserWithEmailAndPassword, signInWithEmailAndPassword, PhoneAuthProvider, signInWithCredential } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';
import type { Language } from './language-context';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  loginWithEmail: (email: string, pass: string) => Promise<any>;
  signupWithEmail: (email: string, pass: string, details: UserDetails) => Promise<any>;
  loginWithOtp: (confirmationResult: any, otp: string) => Promise<any>;
  signupWithOtp: (confirmationResult: any, otp: string, details: UserDetails) => Promise<any>;
  logout: () => Promise<void>;
}

interface UserDetails {
    age: string;
    income: string;
    profession: string;
    location: string;
    language: Language;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  loginWithEmail: async () => {},
  signupWithEmail: async () => {},
  loginWithOtp: async () => {},
  signupWithOtp: async () => {},
  logout: async () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const saveUserDetails = async (userId: string, details: UserDetails) => {
    const userDocRef = doc(db, 'users', userId);
    await setDoc(userDocRef, details, { merge: true });
  }

  const loginWithEmail = (email: string, pass: string) => {
    return signInWithEmailAndPassword(auth, email, pass);
  };
  
  const signupWithEmail = async (email: string, pass: string, details: UserDetails) => {
      const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
      await saveUserDetails(userCredential.user.uid, details);
      return userCredential;
  }

  const loginWithOtp = (confirmationResult: any, otp: string) => {
      return confirmationResult.confirm(otp);
  }

  const signupWithOtp = async (confirmationResult: any, otp: string, details: UserDetails) => {
      const userCredential = await confirmationResult.confirm(otp);
      await saveUserDetails(userCredential.user.uid, details);
      return userCredential;
  }

  const logout = async () => {
    setUser(null);
    await signOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, loading, loginWithEmail, signupWithEmail, loginWithOtp, signupWithOtp, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
