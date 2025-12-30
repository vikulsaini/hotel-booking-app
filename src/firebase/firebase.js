import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAXaqbp21uhfY6_Z3I7ZCjWidEneacQxqc",
  authDomain: "days-stay-hotel.firebaseapp.com",
  projectId: "days-stay-hotel",
  storageBucket: "days-stay-hotel.firebasestorage.app",
  messagingSenderId: "164517972006",
  appId: "1:164517972006:web:8c4eb6ad2c7656ed8ffee7",
  measurementId: "G-BRT55Q4C4L"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
