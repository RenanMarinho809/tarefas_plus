import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBpVejl5E-RsUHd1A9JoLHtk915-tqMGuk",
    authDomain: "tarefasplus-5f319.firebaseapp.com",
    projectId: "tarefasplus-5f319",
    storageBucket: "tarefasplus-5f319.firebasestorage.app",
    messagingSenderId: "1099410221556",
    appId: "1:1099410221556:web:432f5dddefdc674f7f71a1"
};


const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);

export { db };