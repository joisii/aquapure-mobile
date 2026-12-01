
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';

import {
  doc,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore';

import { auth, db } from '@/config/firebase';

// Register a new customer
export async function registerUser(
  name: string,
  email: string,
  password: string
) {
  // Create the account in Firebase Authentication
  const userCredential = await createUserWithEmailAndPassword(
    auth,
    email.trim(),
    password
  );

  const user = userCredential.user;

  // Save the customer's name in their Firebase Auth profile
  await updateProfile(user, {
    displayName: name.trim(),
  });

  // Create an additional customer profile in Firestore
  await setDoc(doc(db, 'users', user.uid), {
    uid: user.uid,
    name: name.trim(),
    email: email.trim(),
    role: 'customer',
    createdAt: serverTimestamp(),
  });

  return user;
}

// Login an existing customer
export async function loginUser(
  email: string,
  password: string
) {
  const userCredential = await signInWithEmailAndPassword(
    auth,
    email.trim(),
    password
  );

  return userCredential.user;
}

// Logout the currently logged-in user
export async function logoutUser() {
  await signOut(auth);
}
