

// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAc28bbp4fB1VeJJMk5jGwP0tnj3Dw5f94",
  authDomain: "interviewprep-1516b.firebaseapp.com",
  projectId: "interviewprep-1516b",
  storageBucket: "interviewprep-1516b.firebasestorage.app",
  messagingSenderId: "26233032964",
  appId: "1:26233032964:web:6b147ac6682eafcce98051",
  measurementId: "G-RWGXQND1E7"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);



// this is a useful command 
// npm install -g firebase-tools
