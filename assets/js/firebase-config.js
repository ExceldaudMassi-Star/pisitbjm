// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyCI9C5gkeNuZZAw_-uVIGXbQERbWwQTxw8",
    authDomain: "visitbanjarmasin.firebaseapp.com",
    projectId: "visitbanjarmasin",
    storageBucket: "visitbanjarmasin.firebasestorage.app",
    messagingSenderId: "999193406425",
    appId: "1:999193406425:web:6493d8eecc975606d047c8",
    measurementId: "G-MRHGKMYVBS"
};

// Initialize Firebase
if (typeof firebase !== 'undefined') {
    firebase.initializeApp(firebaseConfig);
    console.log('Firebase initialized');
} else {
    console.error('Firebase SDK not loaded. Make sure the scripts are included in the HTML.');
}