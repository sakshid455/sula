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

// Initialize Firebase only once
let app;
if (typeof window !== 'undefined' && !getApps().length) {
  app = initializeApp(firebaseConfig);
} else if (typeof window !== 'undefined') {
  app = getApps()[0];
} else {
  // Server-side: create a dummy app reference
  app = null as any;
}

// Initialize services only on client-side
let db;
let auth;

if (typeof window !== 'undefined' && app) {
  db = getFirestore(app);
  auth = getAuth(app);
} else {
  // Server-side: export null values
  db = null as any;
  auth = null as any;
}

export { db, auth, app as default };