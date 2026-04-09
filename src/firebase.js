import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAWaQyK-gEf8VVVXPvlZftWsHw_BJv4IEs",
  authDomain: "campuscareer-79255.firebaseapp.com",
  projectId: "campuscareer-79255",
  storageBucket: "campuscareer-79255.firebasestorage.app",
  messagingSenderId: "181632025232",
  appId: "1:181632025232:web:1ae3691f60e77f3857ce15",
  measurementId: "G-RH5YPW53KF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);