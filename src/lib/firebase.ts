import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyAwsTIWcla2PzKiC5fBCRbjFF94qo-nBCQ",
  authDomain: "nexutor-frontend-ai.firebaseapp.com",
  projectId: "nexutor-frontend-ai",
  storageBucket: "nexutor-frontend-ai.firebasestorage.app",
  messagingSenderId: "879944722931",
  appId: "1:879944722931:web:421355f08500b76d7b8a86",
  measurementId: "G-BFLPZQN9JF"
}

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]

export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)

export default app
