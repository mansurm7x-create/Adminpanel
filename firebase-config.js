// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDc9C1h0Vm3C30qEmJRRmLULOiIwjuAi0o",
  authDomain: "boss-6af79.firebaseapp.com",
  databaseURL: "https://boss-6af79-default-rtdb.firebaseio.com",
  projectId: "boss-6af79",
  storageBucket: "boss-6af79.firebasestorage.app",
  messagingSenderId: "185942999070",
  appId: "1:185942999070:web:d6626a79ceb0b18c49ee0f",
  measurementId: "G-NS3DWWWHG3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };