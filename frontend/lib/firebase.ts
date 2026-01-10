import { initializeApp, getApps, getApp } from "firebase/app"
import { getFirestore } from "firebase/firestore"
import { getAuth } from "firebase/auth"
import { getStorage } from "firebase/storage"

// Configuración de Firebase usando variables de entorno
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "",
}

// Verificar que la configuración sea válida
const isConfigValid = 
  firebaseConfig.apiKey &&
  firebaseConfig.authDomain &&
  firebaseConfig.projectId &&
  firebaseConfig.storageBucket &&
  firebaseConfig.messagingSenderId &&
  firebaseConfig.appId

// Variables para almacenar las instancias
let app: ReturnType<typeof getApp> | undefined
let db: ReturnType<typeof getFirestore> | undefined
let auth: ReturnType<typeof getAuth> | undefined
let storage: ReturnType<typeof getStorage> | undefined

// Función para inicializar Firebase
const initFirebase = () => {
  // Si ya está inicializado, retornar las instancias existentes
  if (app) {
    return { app, db, auth, storage }
  }

  // Si la configuración no es válida, no inicializar
  if (!isConfigValid) {
    // Solo mostrar warning en el cliente, no durante el build
    if (typeof window !== 'undefined') {
      console.warn('Firebase configuration is missing or invalid')
    }
    return { app: undefined, db: undefined, auth: undefined, storage: undefined }
  }

  try {
    // Inicializar Firebase (evitar múltiples inicializaciones)
    app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig)

    // Servicios de Firebase
    db = getFirestore(app)
    auth = getAuth(app)
    storage = getStorage(app)

    return { app, db, auth, storage }
  } catch (error) {
    // Si falla durante el build (SSR), no lanzar error, solo retornar undefined
    if (typeof window === 'undefined') {
      // Durante el build, simplemente no inicializar Firebase
      return { app: undefined, db: undefined, auth: undefined, storage: undefined }
    }
    // En el cliente, lanzar el error
    console.error('Error inicializando Firebase:', error)
    throw error
  }
}

// Inicializar Firebase solo si estamos en el cliente y la configuración es válida
// Durante el build (SSR), esto NO se ejecutará si las variables no están disponibles
if (typeof window !== 'undefined' && isConfigValid) {
  initFirebase()
}

// Exportar servicios (pueden ser undefined durante build si las variables no están disponibles)
export { app, db, auth, storage, initFirebase }