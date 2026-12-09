// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDMrBcuBhuZqaPHWg_2hmhXr1fOJW6Bypw",
  authDomain: "elitefashion-4454b.firebaseapp.com",
  projectId: "elitefashion-4454b",
  storageBucket: "elitefashion-4454b.firebasestorage.app",
  messagingSenderId: "432154004460",
  appId: "1:432154004460:web:17dd42c61416ff5de5cec9",
  measurementId: "G-T326HV1X0J"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app