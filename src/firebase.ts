// Firebase configuration placeholder.
// To connect to a real Firebase project, replace the values below with your
// Firebase project's config (from Firebase Console -> Project settings -> Web app).
// The app runs fully in offline/demo mode using localStorage if these are empty.

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyA2wmf_VfNkVQWoba_SGIKIL827Mxnufns',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'seva-marketplace-temp.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'seva-marketplace-temp',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'seva-marketplace-temp.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '151570385661',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:151570385661:web:23ba0bcb7cc508764d0c94',
};

export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
