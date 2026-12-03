import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { User } from "firebase/auth";
import { firebaseConfigured, getFirebaseAuth, getFirebaseFirestore, getGoogleProvider } from "../lib/firebase";

export interface AuthUser {
  uid: string;
  email: string;
  displayName: string;
  isDemo: boolean;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  demoMode: boolean;
  authError: string;
  signIn: (email: string, password: string, rememberMe?: boolean) => Promise<void>;
  signUp: (name: string, email: string, password: string, profile?: { college?: string; graduationYear?: string | number; preferredLanguage?: string }, rememberMe?: boolean) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  enterDemo: () => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const DEMO_USER_STORAGE_KEY = "preppath-demo-user";
const profileKeyFor = (uid: string) => `preppath-profile-${uid}`;
const stateKeyFor = (uid: string) => `preppath-user-data-${uid}`;

const fromFirebase = (user: User): AuthUser => ({
  uid: user.uid,
  email: user.email ?? "",
  displayName: user.displayName ?? user.email?.split("@")[0] ?? "Student",
  isDemo: false,
});

async function syncStudentAccount(uid: string, email: string, displayName: string, profile?: { college?: string; graduationYear?: string | number; preferredLanguage?: string }) {
  if (!firebaseConfigured) return;
  const [{ doc, setDoc }, db] = await Promise.all([import("firebase/firestore"), getFirebaseFirestore()]);
  const payload = {
    uid,
    email: email.toLowerCase(),
    displayName,
    role: "student",
    accountType: "student",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    lastLoginAt: new Date().toISOString(),
    profile: {
      name: displayName,
      college: profile?.college ?? "",
      graduationYear: profile?.graduationYear ?? "",
      preferredLanguage: profile?.preferredLanguage ?? "Java",
      dailyStudyGoal: 60,
      placementTarget: "",
      darkMode: false,
    },
  };
  await setDoc(doc(db, "users", uid), payload, { merge: true });
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    if (!firebaseConfigured) {
      const saved = localStorage.getItem(DEMO_USER_STORAGE_KEY);
      if (saved) setUser(JSON.parse(saved) as AuthUser);
      setLoading(false);
      return;
    }
    let active = true;
    let unsubscribe: (() => void) | undefined;
    void getFirebaseAuth().then(async (auth) => {
      if (!active) return;
      const { onAuthStateChanged } = await import("firebase/auth");
      unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        const nextUser = firebaseUser ? fromFirebase(firebaseUser) : null;
        setUser(nextUser);

        if (firebaseUser) {
          const fallbackName = firebaseUser.displayName ?? firebaseUser.email?.split("@")[0] ?? "Student";
          void syncStudentAccount(firebaseUser.uid, firebaseUser.email ?? "", fallbackName).catch(() => undefined);
        }

        setLoading(false);
        setAuthError("");
      });
    }).catch((error: unknown) => {
      if (!active) return;
      setAuthError(error instanceof Error ? error.message : "Could not initialize Firebase authentication.");
      setLoading(false);
    });
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  const value = useMemo<AuthContextValue>(() => ({
    user,
    loading,
    demoMode: !firebaseConfigured,
    authError,
    signIn: async (email, password, rememberMe = true) => {
      if (!firebaseConfigured) throw new Error("Firebase is not configured. Continue in demo mode instead.");
      const [{ signInWithEmailAndPassword, setPersistence, browserLocalPersistence, browserSessionPersistence }, auth] = await Promise.all([import("firebase/auth"), getFirebaseAuth()]);
      await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
      await signInWithEmailAndPassword(auth, email, password);
    },
    signUp: async (name, email, password, profile = {}, rememberMe = true) => {
      if (!firebaseConfigured) throw new Error("Firebase is not configured. Continue in demo mode instead.");
      const [{ createUserWithEmailAndPassword, updateProfile, setPersistence, browserLocalPersistence, browserSessionPersistence }, auth] = await Promise.all([import("firebase/auth"), getFirebaseAuth()]);
      await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(credential.user, { displayName: name });
      const nextUser: AuthUser = {
        uid: credential.user.uid,
        email: credential.user.email ?? email,
        displayName: name,
        isDemo: false,
      };
      localStorage.setItem(profileKeyFor(nextUser.uid), JSON.stringify({
        name,
        college: profile.college ?? "",
        preferredLanguage: profile.preferredLanguage ?? "Java",
        graduationYear: profile.graduationYear ?? "",
      }));
      localStorage.removeItem(stateKeyFor(nextUser.uid));
      await syncStudentAccount(nextUser.uid, nextUser.email, nextUser.displayName, profile);
      setUser(nextUser);
    },
    signInWithGoogle: async () => {
      if (!firebaseConfigured) throw new Error("Firebase is not configured. Continue in demo mode instead.");
      const [{ signInWithPopup }, auth, googleProvider] = await Promise.all([import("firebase/auth"), getFirebaseAuth(), getGoogleProvider()]);
      await signInWithPopup(auth, googleProvider);
    },
    resetPassword: async (email) => {
      if (!firebaseConfigured) throw new Error("Password reset requires Firebase configuration.");
      const [{ sendPasswordResetEmail }, auth] = await Promise.all([import("firebase/auth"), getFirebaseAuth()]);
      await sendPasswordResetEmail(auth, email);
    },
    enterDemo: () => {
      const demoUser: AuthUser = {
        uid: "demo-user",
        email: "student@preppath.demo",
        displayName: "Alex Morgan",
        isDemo: true,
      };
      localStorage.setItem(DEMO_USER_STORAGE_KEY, JSON.stringify(demoUser));
      setUser(demoUser);
    },
    logout: async () => {
      if (firebaseConfigured && user && !user.isDemo) {
        const [{ signOut }, auth] = await Promise.all([import("firebase/auth"), getFirebaseAuth()]);
        await signOut(auth);
      }
      if (user?.isDemo || !firebaseConfigured) {
        localStorage.removeItem(DEMO_USER_STORAGE_KEY);
      }
      if (user) {
        localStorage.removeItem(profileKeyFor(user.uid));
        localStorage.removeItem(stateKeyFor(user.uid));
      }
      setUser(null);
    },
  }), [authError, loading, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
