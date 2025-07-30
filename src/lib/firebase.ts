// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBw8KNtRXLryAsu7PFObIDzUK2gTeaRzQ8",
  authDomain: "artha-sahayak-l33tx.firebaseapp.com",
  projectId: "artha-sahayak-l33tx",
  storageBucket: "artha-sahayak-l33tx.appspot.com",
  messagingSenderId: "771634313976",
  appId: "1:771634313976:web:26002a6ac7429d2970590d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
