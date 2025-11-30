// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC1nv4kHH7OakLpdGHgxhYQpeyDG3m30CE",
  authDomain: "workshop2-9cb97.firebaseapp.com",
  projectId: "workshop2-9cb97",
  storageBucket: "workshop2-9cb97.firebasestorage.app",
  messagingSenderId: "401313050565",
  appId: "1:401313050565:web:0399f95b86a1c2f9e2e5ac",
  measurementId: "G-LHGW2QFJ1F"
};

// Initialize Firebase 
const app = initializeApp(firebaseConfig);

//Export for use in other files 
export const auth = getAuth(app);
export const db = getFirestore(app);