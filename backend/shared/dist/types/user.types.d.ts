/**
 * Usuario completo de la aplicación
 */
export interface User {
    id: string;
    email: string;
    username: string;
    displayName: string;
    photoURL: string | null;
    bio: string;
    location: string;
    website: string;
    createdAt: string;
}
/**
 * Perfil de usuario almacenado en Firestore
 */
export interface UserProfile {
    username: string;
    displayName: string;
    bio: string;
    location: string;
    website: string;
    photoURL: string | null;
    createdAt: string;
}
/**
 * Datos para actualizar el perfil
 */
export interface UpdateProfileDto {
    displayName?: string;
    bio?: string;
    location?: string;
    website?: string;
    photoURL?: string;
}
/**
 * Payload del token de autenticación
 */
export interface AuthTokenPayload {
    uid: string;
    email: string;
    username?: string;
}
//# sourceMappingURL=user.types.d.ts.map