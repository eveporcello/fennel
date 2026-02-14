import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "@/config/firebase";

export function useAuthActions() {
  const signUp = async (
    email: string,
    password: string,
    displayName: string
  ) => {
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    await updateProfile(credential.user, { displayName });

    await setDoc(doc(db, "users", credential.user.uid), {
      email,
      displayName,
      createdAt: serverTimestamp(),
      seenDishIds: [],
    });

    return credential.user;
  };

  const signIn = async (email: string, password: string) => {
    const credential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    return credential.user;
  };

  const signOut = async () => {
    await firebaseSignOut(auth);
  };

  return { signUp, signIn, signOut };
}
