// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCU32s6sFI6gr_BbtPgxHsqYeBPAd9w_ts",
    authDomain: "bit-prep.firebaseapp.com",
    projectId: "bit-prep",
    storageBucket: "bit-prep.firebasestorage.app",
    messagingSenderId: "562524308015",
    appId: "1:562524308015:web:9bfa3ab4b90058a0dd7cda",
    measurementId: "G-D0KYV1RJYM"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);