// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBhfjKQRsaUSi0CpBtlQd6ImdcK2f25eJA",
  authDomain: "router2-2-2de57.firebaseapp.com",
  projectId: "router2-2-2de57",
  storageBucket: "router2-2-2de57.firebasestorage.app",
  messagingSenderId: "637178961945",
  appId: "1:637178961945:web:37b16c25590554d11aca88",
  measurementId: "G-P7TVB09RVT"
};

// Firebase 초기화
const app = initializeApp(firebaseConfig);

// Firestore 데이터베이스 초기화
export const db = getFirestore(app);
export default app;