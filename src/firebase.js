import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Configuração pública do app web (a segurança fica nas regras do Firestore).
const firebaseConfig = {
  apiKey: "AIzaSyALEPkddbsyWdFKD2A3eY3CDGmak5zKxcM",
  authDomain: "oio-feedback.firebaseapp.com",
  projectId: "oio-feedback",
  storageBucket: "oio-feedback.firebasestorage.app",
  messagingSenderId: "673610680350",
  appId: "1:673610680350:web:808fb6b0d187a9eb3f860f",
};

export const db = getFirestore(initializeApp(firebaseConfig));
