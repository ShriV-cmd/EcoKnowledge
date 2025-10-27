
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut
} from "firebase/auth";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  onSnapshot
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export async function googleSignIn() {
  return await signInWithPopup(auth, provider);
}

export async function googleSignOut() {
  return await signOut(auth);
}

export const db = getFirestore(app);

export async function ensureUserDoc(uid, cityId = "default") {
  const ref = doc(db, "users", uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    await setDoc(ref, {
      score: 0,
      lifetime: 0,
      cityId,
      createdAt: Date.now(),
      lastActive: Date.now()
    });
  }
}

export async function updateScores(uid, ecoDelta = 0, lifetimeDelta = 0) {
  const ref = doc(db, "users", uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) return;
  const data = snap.data();

  const newEco = Math.min(Math.max((data.score || 0) + ecoDelta, 0), 100);
  const newLife = (data.lifetime || 0) + lifetimeDelta;

  await updateDoc(ref, {
    score: newEco,
    lifetime: newLife,
    lastActive: Date.now()
  });
}

export function watchUser(uid, cb) {
  return onSnapshot(doc(db, "users", uid), (d) =>
    cb(d.exists() ? d.data() : null)
  );
}

