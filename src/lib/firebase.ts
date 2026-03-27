import { initializeApp, getApps } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBw8KNtRXLryAsu7PFObIDzUK2gTeaRzQ8",
  authDomain: "artha-sahayak-l33tx.firebaseapp.com",
  projectId: "artha-sahayak-l33tx",
  storageBucket: "artha-sahayak-l33tx.firebasestorage.app",
  messagingSenderId: "771634313976",
  appId: "1:771634313976:web:26002a6ac7429d2970590d",
  measurementId: "G-KT1SC2BJ93"
};

let app;
try {
  app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
} catch (error) {
  console.error('Error initializing Firebase:', error);
  app = initializeApp(firebaseConfig);
}

// Initialize services
export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;