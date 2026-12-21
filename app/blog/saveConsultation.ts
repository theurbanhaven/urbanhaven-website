"use client";

import {
  initializeApp,
  getApps,
  getApp,
} from "firebase/app";

import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";

import type { validate } from "./field";

export async function saveConsultation(
  lead: NonNullable<ReturnType<typeof validate>>
) {
  const firebaseConfig = {
    apiKey:
      process.env.NEXT_PUBLIC_FIREBASE_API_KEY,

    authDomain:
      process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,

    projectId:
      process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,

    storageBucket:
      process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,

    messagingSenderId:
      process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,

    appId:
      process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };

  const app = getApps().some(
    (app) => app.name === "[DEFAULT]"
  )
    ? getApp()
    : initializeApp(firebaseConfig);

  const db = getFirestore(app);

  const docRef = await addDoc(
    collection(db, "blogConsultation"),
    {
      ...lead,
      source: "UrbanHaven Blog",
      status: "new",
      createdAt: serverTimestamp(),
    }
  );

  return docRef.id;
}