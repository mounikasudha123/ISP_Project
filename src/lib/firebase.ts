import type { FirebaseApp } from "firebase/app";
import type { Auth } from "firebase/auth";
import type { Firestore } from "firebase/firestore";

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const firebaseConfigured = Object.values(config).every((value) => Boolean(value));
let appPromise: Promise<FirebaseApp> | undefined;

async function getApp() {
  if (!firebaseConfigured) throw new Error("Firebase is not configured.");
  appPromise ??= import("firebase/app").then(({ initializeApp }) => initializeApp(config));
  return appPromise;
}

export async function getFirebaseAuth(): Promise<Auth> {
  const [app, { getAuth }] = await Promise.all([getApp(), import("firebase/auth")]);
  return getAuth(app);
}

export async function getFirebaseFirestore(): Promise<Firestore> {
  const [app, { getFirestore }] = await Promise.all([getApp(), import("firebase/firestore")]);
  return getFirestore(app);
}

export async function getGoogleProvider() {
  const { GoogleAuthProvider } = await import("firebase/auth");
  return new GoogleAuthProvider();
}
