import * as admin from 'firebase-admin'
import * as dotenv from 'dotenv'
import * as path from 'path'
import * as fs from 'fs'

// Cargar variables de entorno desde el archivo .env del módulo shared
// Busca en múltiples ubicaciones posibles
const possibleEnvPaths = [
  path.resolve(__dirname, '../../.env'),      // Desde src/config/ -> shared/.env
  path.resolve(__dirname, '../../../.env'),   // Desde dist/config/ -> shared/.env
  path.resolve(process.cwd(), '.env'),        // Desde el directorio de trabajo actual
  path.resolve(process.cwd(), '../shared/.env'), // Desde service -> shared/.env
  path.resolve(process.cwd(), '../../shared/.env'), // Otra posible ruta
]

for (const envPath of possibleEnvPaths) {
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath })
    console.log(`📁 Variables de entorno cargadas desde: ${envPath}`)
    break
  }
}

// Inicializar Firebase Admin SDK
// Opción 1: Usando archivo de credenciales (recomendado para desarrollo)
// Descarga el archivo desde: Firebase Console > Project Settings > Service Accounts

if (!admin.apps.length) {
  // Opción A: Con archivo de credenciales (GOOGLE_APPLICATION_CREDENTIALS)
  if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
    admin.initializeApp({
      credential: admin.credential.applicationDefault(),
    })
    console.log('✅ Firebase Admin inicializado con archivo de credenciales')
  }
  // Opción B: Con variables de entorno individuales (para Docker/producción)
  else if (process.env.FIREBASE_PROJECT_ID) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: process.env.FIREBASE_PROJECT_ID,
        clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
        // La private key viene con \n literales que hay que convertir
        privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      }),
    })
    console.log('✅ Firebase Admin inicializado con variables de entorno')
  }
  // Opción C: Fallback para desarrollo local sin credenciales
  else {
    console.warn('⚠️ Firebase Admin no configurado correctamente.')
    console.warn('   Configura GOOGLE_APPLICATION_CREDENTIALS o las variables FIREBASE_*')
    admin.initializeApp({
      projectId: 'demo-project',
    })
  }
}

export const firebaseAdmin = admin
export const db = admin.firestore()
export const auth = admin.auth()
export const storage = admin.storage()
