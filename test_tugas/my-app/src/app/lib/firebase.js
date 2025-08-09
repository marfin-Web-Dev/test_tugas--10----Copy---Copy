import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCo61zp5pyYrcHWbkbOFkkaGn8TG_JYzrY",
  authDomain: "belajar-dewe.firebaseapp.com",
  databaseURL: "https://belajar-dewe.firebaseio.com",
  projectId: "belajar-dewe",
  storageBucket: "belajar-dewe.appspot.com",
  messagingSenderId: "463963514357",
  appId: "1:463963514357:web:ef4b4bcf9c43d7b177ecbc",
  measurementId: "G-DW8Z21TMX7",
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const auth = getAuth(app);

export { auth };
