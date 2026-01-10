"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = void 0;
const shared_1 = require("@socialapp/shared");
const USERS_COLLECTION = 'users';
class AuthService {
    /**
     * Registra un nuevo usuario
     */
    async register(email, password, username) {
        try {
            // Crear usuario en Firebase Auth
            const userRecord = await shared_1.auth.createUser({
                email,
                password,
                displayName: username,
            });
            // Crear perfil en Firestore
            const userProfile = {
                username,
                displayName: username,
                bio: '¡Hola! Soy nuevo en SocialApp 👋',
                location: '',
                website: '',
                photoURL: null,
                createdAt: new Date().toISOString(),
            };
            await shared_1.db.collection(USERS_COLLECTION).doc(userRecord.uid).set(userProfile);
            // Crear token personalizado para el cliente
            const customToken = await shared_1.auth.createCustomToken(userRecord.uid);
            const user = {
                id: userRecord.uid,
                email: userRecord.email,
                username,
                displayName: username,
                photoURL: null,
                bio: userProfile.bio,
                location: '',
                website: '',
                createdAt: userProfile.createdAt,
            };
            return { success: true, data: { user, customToken } };
        }
        catch (error) {
            const errorMessage = this.getErrorMessage(error);
            console.error('Error en registro:', error);
            return { success: false, error: errorMessage };
        }
    }
    /**
     * Inicia sesión
     * Nota: Firebase Admin SDK no puede validar contraseñas directamente
     * La validación de contraseñas se hace en el cliente con Firebase Auth
     * Este endpoint verifica que el usuario existe y devuelve sus datos
     */
    async login(email, password) {
        try {
            // Verificar que el usuario existe
            const userRecord = await shared_1.auth.getUserByEmail(email);
            // Obtener perfil de Firestore
            const profileDoc = await shared_1.db.collection(USERS_COLLECTION).doc(userRecord.uid).get();
            const profile = profileDoc.data();
            // Crear token personalizado
            const customToken = await shared_1.auth.createCustomToken(userRecord.uid);
            const user = {
                id: userRecord.uid,
                email: userRecord.email,
                username: profile?.username || userRecord.displayName || 'usuario',
                displayName: profile?.displayName || userRecord.displayName || 'Usuario',
                photoURL: profile?.photoURL || userRecord.photoURL || null,
                bio: profile?.bio || '',
                location: profile?.location || '',
                website: profile?.website || '',
                createdAt: profile?.createdAt || new Date().toISOString(),
            };
            return { success: true, data: { user, customToken } };
        }
        catch (error) {
            console.error('Error en login:', error);
            return { success: false, error: 'Credenciales inválidas' };
        }
    }
    /**
     * Verifica un ID token de Firebase
     */
    async verifyToken(idToken) {
        try {
            const decodedToken = await shared_1.auth.verifyIdToken(idToken);
            return {
                success: true,
                data: {
                    uid: decodedToken.uid,
                    email: decodedToken.email || ''
                }
            };
        }
        catch (error) {
            console.error('Error verificando token:', error);
            return { success: false, error: 'Token inválido o expirado' };
        }
    }
    /**
     * Obtiene el usuario actual a partir del token
     */
    async getCurrentUser(idToken) {
        try {
            // Verificar y decodificar el token
            const decodedToken = await shared_1.auth.verifyIdToken(idToken);
            // Obtener datos del usuario de Firebase Auth
            const userRecord = await shared_1.auth.getUser(decodedToken.uid);
            // Obtener perfil de Firestore
            const profileDoc = await shared_1.db.collection(USERS_COLLECTION).doc(userRecord.uid).get();
            const profile = profileDoc.data();
            const user = {
                id: userRecord.uid,
                email: userRecord.email,
                username: profile?.username || userRecord.displayName || 'usuario',
                displayName: profile?.displayName || userRecord.displayName || 'Usuario',
                photoURL: profile?.photoURL || userRecord.photoURL || null,
                bio: profile?.bio || '',
                location: profile?.location || '',
                website: profile?.website || '',
                createdAt: profile?.createdAt || new Date().toISOString(),
            };
            return { success: true, data: user };
        }
        catch (error) {
            console.error('Error obteniendo usuario actual:', error);
            return { success: false, error: 'No se pudo obtener el usuario' };
        }
    }
    /**
     * Traduce errores de Firebase a mensajes en español
     */
    getErrorMessage(error) {
        const firebaseError = error;
        switch (firebaseError.code) {
            case 'auth/email-already-exists':
                return 'Este correo electrónico ya está registrado';
            case 'auth/invalid-email':
                return 'El correo electrónico no es válido';
            case 'auth/invalid-password':
                return 'La contraseña debe tener al menos 6 caracteres';
            case 'auth/user-not-found':
                return 'No existe una cuenta con este correo electrónico';
            case 'auth/weak-password':
                return 'La contraseña es muy débil';
            case 'auth/operation-not-allowed':
                return 'Operación no permitida';
            default:
                console.error('Firebase error code:', firebaseError.code);
                return 'Error de autenticación';
        }
    }
}
exports.authService = new AuthService();
