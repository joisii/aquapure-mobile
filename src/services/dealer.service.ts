
import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from 'firebase/firestore';

import { db } from '@/config/firebase';

export async function applyForDealer(
  uid: string,
  name: string,
  email: string,
  businessName: string,
  phone: string
) {
  const applicationRef = doc(db, 'dealerApplications', uid);

  const existingApplication = await getDoc(applicationRef);

  if (
    existingApplication.exists() &&
    existingApplication.data().status === 'pending'
  ) {
    throw new Error('Your application is already pending.');
  }

  await setDoc(applicationRef, {
    uid,
    name,
    email,
    businessName,
    phone,
    status: 'pending',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}
