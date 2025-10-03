// Import required Firebase SDKs
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; 

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCLlzEpT_78owm3INzYX_BOPtvlD9nt3g4",
  authDomain: "mcare-5360c.firebaseapp.com",
  projectId: "mcare-5360c",
  storageBucket: "mcare-5360c.appspot.com",  // 👈 fixed here
  messagingSenderId: "410599378428",
  appId: "1:410599378428:web:9739ea68ac5ed9b695f679",
  measurementId: "G-QHSW3SDWSV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
