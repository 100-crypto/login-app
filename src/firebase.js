import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyB9nQALRZQwHmfPtvmclxCGheHsOSBYEe8",
  authDomain: "login-app-5956b.firebaseapp.com",
  projectId: "login-app-5956b",
  storageBucket: "login-app-5956b.appspot.com", // ✅ Must be .appspot.com
  messagingSenderId: "503452296908",
  appId: "1:503452296908:web:0e102ac24858029f954469"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);