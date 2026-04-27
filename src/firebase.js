import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// 👇 REEMPLAZA ESTO CON LO QUE COPIASTE DE FIREBASE 👇
const firebaseConfig = {
  apiKey: "AIzaSyCQ15FTWZwFbcMx7L8s57Epn9SyHSKLks0",
  authDomain: "casa-del-baguette.firebaseapp.com",
  projectId: "casa-del-baguette",
  storageBucket: "casa-del-baguette.firebasestorage.app",
  messagingSenderId: "483423311984",
  appId: "1:483423311984:web:de6a8df9911be8a8ffbcb5",
};
// 👆 HASTA AQUÍ 👆

// Inicializamos Firebase
const app = initializeApp(firebaseConfig);

// Exportamos "auth" para que tus componentes puedan usarlo
export const auth = getAuth(app);
