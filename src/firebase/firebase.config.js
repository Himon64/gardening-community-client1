import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDMdwqImZTOcp_FOGYPaUCy2gHiuZNAlUs",
  authDomain: "auth-integration-95700.firebaseapp.com",
  projectId: "auth-integration-95700",
  storageBucket: "auth-integration-95700.firebasestorage.app",
  messagingSenderId: "826317669804",
  appId: "1:826317669804:web:45a5a4117c9a674f2c2609"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);