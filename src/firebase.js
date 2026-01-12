// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { ToastContainer, toast } from 'react-toastify';

const firebaseConfig = {
  apiKey: "AIzaSyAGx3koi_9p2y6Rrwqt7Ic8PZSbEXVEd0o",
  authDomain: "netflix-d77eb.firebaseapp.com",
  projectId: "netflix-d77eb",
  storageBucket: "netflix-d77eb.firebasestorage.app",
  messagingSenderId: "972364698228",
  appId: "1:972364698228:web:e0ad59195561c71fd43721",
  measurementId: "G-W5106VZC17"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth=getAuth();
const db= getFirestore();

const signup=async(name,email,password)=>{
    try{
        const res =await createUserWithEmailAndPassword(auth,email,password);
        const user=res.user;
        await addDoc(collection(db,"user"),{
            uid:user.uid,
            name,
            authProvider:"local",
            email,
        });

    }
    catch(error){
        console.log(error);
        toast.error(error.code.split("/")[1].split("-").join(" "));
    }

}

const login =async(email,password)=>{
    try{
        await signInWithEmailAndPassword(auth,email,password)
    }
    catch(error){
        console.log(error);
        toast.error(error.code.split("/")[1].split("-").join(" "));
    }
}

const logout=()=>{
    signOut(auth)
}

export {auth,db,login,logout,signup}