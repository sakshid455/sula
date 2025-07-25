
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "artha-sahayak-l33tx",
  appId: "1:771634313976:web:26002a6ac7429d2970590d",
  storageBucket: "artha-sahayak-l33tx.firebasestorage.app",
  apiKey: "AIzaSyBw8KNtRXLryAsu7PFObIDzUK2gTeaRzQ8",
  authDomain: "artha-sahayak-l33tx.firebaseapp.com",
  messagingSenderId: "771634313976"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };

declare global {
  interface Window {
    recaptchaVerifier: any;
  }
}
