// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app"; // imports the function that starts up your Firebase app
import {getFirestore} from "firebase/firestore"; // imports the function to connect to Firestore database
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB8lyRI8jIhW-YBCyTJYYF3koOg-ZysAVg", // unique key that identifies your app to Firebase
  authDomain: "next14-cc-db7a9.firebaseapp.com", // the domain used for authentication
  projectId: "next14-cc-db7a9", // your unique Firebase project ID
  storageBucket: "next14-cc-db7a9.firebasestorage.app", // where your files and images are stored
  messagingSenderId: "155335201855", // used for Firebase Cloud Messaging (push notifications)
  appId: "1:155335201855:web:20ba27e7fff7208bdf948a" // unique ID for this specific app
};

// Initialize Firebase
const app = initializeApp(firebaseConfig); // starts up Firebase using your config above
export const db = getFirestore(app); // creates the Firestore database connection and exports it so other files can use it