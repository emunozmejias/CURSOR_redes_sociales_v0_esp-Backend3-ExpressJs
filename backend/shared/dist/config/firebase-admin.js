"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.storage = exports.auth = exports.db = exports.firebaseAdmin = void 0;
const admin = __importStar(require("firebase-admin"));
const dotenv = __importStar(require("dotenv"));
const path = __importStar(require("path"));
const fs = __importStar(require("fs"));
// Cargar variables de entorno desde el archivo .env del módulo shared
// Busca en múltiples ubicaciones posibles
const possibleEnvPaths = [
    path.resolve(__dirname, '../../.env'), // Desde src/config/ -> shared/.env
    path.resolve(__dirname, '../../../.env'), // Desde dist/config/ -> shared/.env
    path.resolve(process.cwd(), '.env'), // Desde el directorio de trabajo actual
    path.resolve(process.cwd(), '../shared/.env'), // Desde service -> shared/.env
    path.resolve(process.cwd(), '../../shared/.env'), // Otra posible ruta
];
for (const envPath of possibleEnvPaths) {
    if (fs.existsSync(envPath)) {
        dotenv.config({ path: envPath });
        console.log(`📁 Variables de entorno cargadas desde: ${envPath}`);
        break;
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
        });
        console.log('✅ Firebase Admin inicializado con archivo de credenciales');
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
        });
        console.log('✅ Firebase Admin inicializado con variables de entorno');
    }
    // Opción C: Fallback para desarrollo local sin credenciales
    else {
        console.warn('⚠️ Firebase Admin no configurado correctamente.');
        console.warn('   Configura GOOGLE_APPLICATION_CREDENTIALS o las variables FIREBASE_*');
        admin.initializeApp({
            projectId: 'demo-project',
        });
    }
}
exports.firebaseAdmin = admin;
exports.db = admin.firestore();
exports.auth = admin.auth();
exports.storage = admin.storage();
