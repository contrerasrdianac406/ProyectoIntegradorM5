import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// configuracion de firebase y las variables de entorno
const firebaseConfig = {

    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// inicializar firebase  
const app = initializeApp(firebaseConfig);
// traer la conexion de la BD
export const db = getFirestore(app);