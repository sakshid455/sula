import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, connectFirestoreEmulator } from 'firebase/firestore';
import { getAuth, connectAuthEmulator } from 'firebase/auth';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBw8KNtRXLryAsu7PFObIDzUK2gTeaRzQ8",
  authDomain: "artha-sahayak-l33tx.firebaseapp.com",
  projectId: "artha-sahayak-l33tx",
  storageBucket: "artha-sahayak-l33tx.firebasestorage.app",
  messagingSenderId: "771634313976",
  appId: "1:771634313976:web:26002a6ac7429d2970590d",
  measurementId: "G-KT1SC2BJ93"
};

// Initialize Firebase
let app;
try {
  app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
} catch (error) {
  console.error('Error initializing Firebase:', error);
  app = initializeApp(firebaseConfig);
}

// Initialize Firestore with error handling
let db;
let auth;

try {
  db = getFirestore(app);
  auth = getAuth(app);
} catch (error) {
  console.error('Error initializing Firebase services:', error);
  // Create dummy exports to prevent runtime errors
  db = null as any;
  auth = null as any;
}


export { db, auth, app as default };
