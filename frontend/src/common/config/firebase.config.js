import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyC_80wW73kckcVgoqKAoQo9LJUCpDirtlY',
  authDomain: 'meetular123.firebaseapp.com',
  projectId: 'meetular123',
  storageBucket: 'meetular123.firebasestorage.app',
  messagingSenderId: '82555386041',
  appId: '1:82555386041:web:10d81e50d84f5e0a1b0368',
  measurementId: 'G-0ES91MX7Q5',
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// Console logging for authentication details
// console.log('🔥 Firebase Config:', {
//   projectId: firebaseConfig.projectId,
//   authDomain: firebaseConfig.authDomain,
//   apiKey: firebaseConfig.apiKey ? '***' + firebaseConfig.apiKey.slice(-4) : 'Not set',
// });

// Monitor authentication state changes
// auth.onAuthStateChanged((user) => {
//   if (user) {
//     console.log('👤 User authenticated:', {
//       uid: user.uid,
//       email: user.email,
//       displayName: user.displayName,
//       photoURL: user.photoURL,
//       emailVerified: user.emailVerified,
//       providerId: user.providerData[0]?.providerId || 'unknown',
//       creationTime: user.metadata.creationTime,
//       lastSignInTime: user.metadata.lastSignInTime,
//     });
//   } else {
//     console.log('🚫 User signed out or not authenticated');
//   }
// });

export { auth, provider };
