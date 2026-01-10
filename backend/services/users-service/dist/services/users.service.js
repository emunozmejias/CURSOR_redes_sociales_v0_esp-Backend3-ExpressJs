"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.usersService = void 0;
const shared_1 = require("@socialapp/shared");
const USERS_COLLECTION = 'users';
class UsersService {
    /**
     * Obtiene el perfil completo de un usuario
     */
    async getUserProfile(userId) {
        try {
            // Obtener datos de Firebase Auth
            const userRecord = await shared_1.auth.getUser(userId);
            // Obtener perfil de Firestore
            const profileDoc = await shared_1.db.collection(USERS_COLLECTION).doc(userId).get();
            const profile = profileDoc.data();
            return {
                id: userId,
                email: userRecord.email,
                username: profile?.username || userRecord.displayName || 'usuario',
                displayName: profile?.displayName || userRecord.displayName || 'Usuario',
                photoURL: profile?.photoURL || userRecord.photoURL || null,
                bio: profile?.bio || '',
                location: profile?.location || '',
                website: profile?.website || '',
                createdAt: profile?.createdAt || new Date().toISOString(),
            };
        }
        catch (error) {
            console.error('Error obteniendo perfil:', error);
            return null;
        }
    }
    /**
     * Actualiza el perfil de un usuario
     */
    async updateProfile(userId, updates) {
        try {
            const updateData = {};
            // Solo incluir campos que fueron proporcionados
            if (updates.displayName !== undefined) {
                updateData.displayName = updates.displayName.trim();
            }
            if (updates.bio !== undefined) {
                updateData.bio = updates.bio.trim();
            }
            if (updates.location !== undefined) {
                updateData.location = updates.location.trim();
            }
            if (updates.website !== undefined) {
                updateData.website = updates.website.trim();
            }
            if (updates.photoURL !== undefined) {
                updateData.photoURL = updates.photoURL || null;
            }
            // Si no hay nada que actualizar
            if (Object.keys(updateData).length === 0) {
                return { success: true };
            }
            // Actualizar en Firestore
            await shared_1.db.collection(USERS_COLLECTION).doc(userId).set(updateData, { merge: true });
            // También actualizar displayName y photoURL en Firebase Auth si cambiaron
            const authUpdates = {};
            if (updates.displayName !== undefined) {
                authUpdates.displayName = updates.displayName.trim();
            }
            if (updates.photoURL !== undefined) {
                authUpdates.photoURL = updates.photoURL || undefined;
            }
            if (Object.keys(authUpdates).length > 0) {
                await shared_1.auth.updateUser(userId, authUpdates);
            }
            return { success: true };
        }
        catch (error) {
            console.error('Error actualizando perfil:', error);
            return { success: false, error: 'Error al actualizar perfil' };
        }
    }
    /**
     * Obtiene información pública de un usuario por ID
     */
    async getUserById(userId) {
        try {
            const profileDoc = await shared_1.db.collection(USERS_COLLECTION).doc(userId).get();
            if (!profileDoc.exists) {
                // Intentar obtener solo de Firebase Auth
                try {
                    const userRecord = await shared_1.auth.getUser(userId);
                    return {
                        id: userId,
                        username: userRecord.displayName || 'usuario',
                        displayName: userRecord.displayName || 'Usuario',
                        photoURL: userRecord.photoURL || null,
                        bio: '',
                    };
                }
                catch {
                    return null;
                }
            }
            const profile = profileDoc.data();
            // Retornar solo información pública
            return {
                id: userId,
                username: profile.username || 'usuario',
                displayName: profile.displayName || 'Usuario',
                photoURL: profile.photoURL || null,
                bio: profile.bio || '',
            };
        }
        catch (error) {
            console.error('Error obteniendo usuario:', error);
            return null;
        }
    }
    /**
     * Busca usuarios por nombre de usuario
     */
    async searchUsers(query, limit = 10) {
        try {
            // Buscar usuarios cuyo username comience con el query
            const snapshot = await shared_1.db
                .collection(USERS_COLLECTION)
                .where('username', '>=', query.toLowerCase())
                .where('username', '<=', query.toLowerCase() + '\uf8ff')
                .limit(limit)
                .get();
            return snapshot.docs.map(doc => {
                const data = doc.data();
                return {
                    id: doc.id,
                    username: data.username || 'usuario',
                    displayName: data.displayName || 'Usuario',
                    photoURL: data.photoURL || null,
                    bio: data.bio || '',
                };
            });
        }
        catch (error) {
            console.error('Error buscando usuarios:', error);
            return [];
        }
    }
}
exports.usersService = new UsersService();
