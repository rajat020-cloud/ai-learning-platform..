import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
    apiKey: "AIzaSyCiz2WHKLShfTLT-FnWZiWkoDm8ZjUtLcE",
    authDomain: "learning-platform-f2375.firebaseapp.com",
    projectId: "learning-platform-f2375",
    storageBucket: "learning-platform-f2375.firebasestorage.app",
    messagingSenderId: "608422434244",
    appId: "1:608422434244:web:71d61fbb20225c6ef50091",
    measurementId: "G-EH985J4KEM"
};

// Initialize Firebase
let app;
let auth;

try {
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
    auth = getAuth(app);
} catch (error) {
    console.warn('Firebase initialization failed (this is expected during build):', error.message);
}

export { app, auth };
