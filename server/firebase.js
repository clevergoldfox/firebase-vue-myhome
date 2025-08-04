// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc } from "firebase/firestore"; // if using Firestore
import { getAuth } from "firebase/auth"; // if using Auth

const firebaseConfig = { 
    apiKey : "AIzaSyBeR-vpBHlAnMBhsX2Aod4xej-z-GWj9kk" , 
    authDomain : "myhome-27a27.firebaseapp.com" , 
    projectId : "myhome-27a27" , 
    storageBucket : "myhome-27a27.firebasestorage.app" , 
    messagingSenderId : "236440153010" , 
    appId : "1:236440153010:web:8ccf42648e3428ff81d2ab" , 
    measurementId : "G-ZDVXP2VZDF" 
  };

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);