import { Platform } from "react-native";
// import { initializeApp } from '@react-native-firebase/app';
// firebase/config.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


// 🔹 Tes config Firebase (depuis console Firebase)
// / Your Firebase configuration (keep these values from your project) ceci est ma v1
const firebaseConfig = {
  apiKey: "AIzaSyBqLHqmTSld0oqWv4Bn7uJaZg7VEmxb_ps",
  authDomain: "react-expo3.firebaseapp.com",
  projectId: "react-expo3",
  storageBucket: "react-expo3.firebasestorage.app",
  messagingSenderId: "464302167213",
  appId: "1:464302167213:web:8dd4ecf868f887a052a224"
};

// v2 
// Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyAzaw3f_e8fQWU_FUn2EvOA3dbaoT2aw7o",
//   authDomain: "expo-react3-v2.firebaseapp.com",
//   projectId: "expo-react3-v2",
//   storageBucket: "expo-react3-v2.firebasestorage.app",
//   messagingSenderId: "405662190328",
//   appId: "1:405662190328:web:8d4307bd2a9daf5fa3890d"
// };
export const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);
const EMULATOR_HOST = Platform.OS === "android" ? "10.0.2.2" : "localhost";
export const storage = getStorage();
// Initialize Firebase

// Export auth pour l'utiliser dans les pages

// 
// export const db = initializeFirestore(app,{
//   // experimentalAutoDetectLongPolling:true,
//   // localCache: persistentLocalCache({
//   //   tabManager: persistentMultipleTabManager()
//   // })

// });

// // // 🔥 IMPORTANT : activer seulement en dev
// if (__DEV__) {
//   connectFirestoreEmulator(db, "localhost", 8080);
//   connectAuthEmulator(auth, "http://localhost:9099");
//   connectStorageEmulator(storage, "localhost", 9199);
// }

