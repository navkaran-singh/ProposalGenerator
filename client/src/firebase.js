// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAsD6YfZ__WRplu8lDIOLpwxzsNtvrNg2Y",
  authDomain: "freelance-proposal-805c1.firebaseapp.com",
  projectId: "freelance-proposal-805c1",
  storageBucket: "freelance-proposal-805c1.firebasestorage.app",
  messagingSenderId: "98314040714",
  appId: "1:98314040714:web:9183433fb17875a5f10473",
  measurementId: "G-ZXSRECHETR",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
