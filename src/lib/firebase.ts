import { initializeApp, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

// Check if Firebase environment variables are present
const requiredEnvVars = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_STORAGE_BUCKET',
  'VITE_FIREBASE_MESSAGING_SENDER_ID',
  'VITE_FIREBASE_APP_ID'
];

const missingVars = requiredEnvVars.filter(varName => !import.meta.env[varName]);
const isFirebaseConfigured = missingVars.length === 0;

let app: FirebaseApp | null = null;
let db: Firestore | null = null;

if (isFirebaseConfigured) {
  try {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
  } catch (error: any) {
    if (!/already exists/.test(error.message)) {
      console.error('Firebase initialization error:', error.message);
    }
  }
} else {
  console.warn('Firebase not configured. Missing environment variables:', missingVars.join(', '));
}

export { db };

export const handleFirebaseError = (error: any): string => {
  // Log the complete error object for debugging
  console.error('Firebase Error Details:', {
    error,
    code: error?.code,
    message: error?.message,
    stack: error?.stack
  });

  // Check if error is a string
  if (typeof error === 'string') {
    return error;
  }

  // Check if error is an Error instance
  if (error instanceof Error) {
    return error.message;
  }

  // Handle missing or invalid error object
  if (!error || typeof error !== 'object') {
    return 'An unexpected error occurred. Please try again.';
  }

  // Handle specific Firebase error codes
  switch (error.code) {
    case 'permission-denied':
      return 'Unable to save data. Please try again later or contact support.';
    case 'not-found':
      return 'The requested resource was not found.';
    case 'already-exists':
      return 'This record already exists.';
    case 'failed-precondition':
      return 'Operation failed. Please ensure all required fields are filled.';
    case 'unavailable':
      return 'Service temporarily unavailable. Please try again later.';
    case 'resource-exhausted':
      return 'Too many requests. Please try again later.';
    case 'cancelled':
      return 'Operation was cancelled. Please try again.';
    case 'data-loss':
      return 'Critical error: Data loss occurred. Please contact support.';
    case 'unauthenticated':
      return 'Authentication required. Please try again.';
    default:
      // If we have a message in the error object, use it
      if (error.message) {
        return error.message;
      }
      // Final fallback
      return 'An unexpected error occurred. Please try again.';
  }
};