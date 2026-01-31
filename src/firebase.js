import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyAWYt45IQmWn7DbcGei6KdxD_69KSgbAYk",
  authDomain: "hackathon-7395e.firebaseapp.com",
  projectId: "hackathon-7395e",
  storageBucket: "hackathon-7395e.firebasestorage.app",
  messagingSenderId: "99768747432",
  appId: "1:99768747432:web:1fa50aa70d1cec0555499d",
  measurementId: "G-FJ6ME13L97"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);