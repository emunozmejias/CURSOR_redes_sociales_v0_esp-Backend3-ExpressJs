import { db, auth } from '@socialapp/shared'
import type { User, UserProfile } from '@socialapp/shared'

const USERS_COLLECTION = 'users'

interface ServiceResult<T = void> {
  success: boolean
  data?: T
  error?: string
}

/**
 * Información pública de un usuario
 */
interface PublicUserInfo {
  id: string
  username: string
  displayName: string
  photoURL: string | null
  bio: string
}

class UsersService {
  /**
   * Obtiene el perfil completo de un usuario
   */
  async getUserProfile(userId: string): Promise<User | null> {
    try {
      // Obtener datos de Firebase Auth
      const userRecord = await auth.getUser(userId)
      
      // Obtener perfil de Firestore
      const profileDoc = await db.collection(USERS_COLLECTION).doc(userId).get()
      const profile = profileDoc.data() as UserProfile | undefined

      return {
        id: userId,
        email: userRecord.email!,
        username: profile?.username || userRecord.displayName || 'usuario',
        displayName: profile?.displayName || userRecord.displayName || 'Usuario',
        photoURL: profile?.photoURL || userRecord.photoURL || null,
        bio: profile?.bio || '',
        location: profile?.location || '',
        website: profile?.website || '',
        createdAt: profile?.createdAt || new Date().toISOString(),
      }
    } catch (error) {
      console.error('Error obteniendo perfil:', error)
      return null
    }
  }

  /**
   * Actualiza el perfil de un usuario
   */
  async updateProfile(
    userId: string,
    updates: Partial<UserProfile>
  ): Promise<ServiceResult> {
    try {
      const updateData: Record<string, unknown> = {}

      // Solo incluir campos que fueron proporcionados
      if (updates.displayName !== undefined) {
        updateData.displayName = updates.displayName.trim()
      }
      if (updates.bio !== undefined) {
        updateData.bio = updates.bio.trim()
      }
      if (updates.location !== undefined) {
        updateData.location = updates.location.trim()
      }
      if (updates.website !== undefined) {
        updateData.website = updates.website.trim()
      }
      if (updates.photoURL !== undefined) {
        updateData.photoURL = updates.photoURL || null
      }

      // Si no hay nada que actualizar
      if (Object.keys(updateData).length === 0) {
        return { success: true }
      }

      // Actualizar en Firestore
      await db.collection(USERS_COLLECTION).doc(userId).set(updateData, { merge: true })

      // También actualizar displayName y photoURL en Firebase Auth si cambiaron
      const authUpdates: { displayName?: string; photoURL?: string } = {}
      
      if (updates.displayName !== undefined) {
        authUpdates.displayName = updates.displayName.trim()
      }
      if (updates.photoURL !== undefined) {
        authUpdates.photoURL = updates.photoURL || undefined
      }

      if (Object.keys(authUpdates).length > 0) {
        await auth.updateUser(userId, authUpdates)
      }

      return { success: true }
    } catch (error) {
      console.error('Error actualizando perfil:', error)
      return { success: false, error: 'Error al actualizar perfil' }
    }
  }

  /**
   * Obtiene información pública de un usuario por ID
   */
  async getUserById(userId: string): Promise<PublicUserInfo | null> {
    try {
      const profileDoc = await db.collection(USERS_COLLECTION).doc(userId).get()
      
      if (!profileDoc.exists) {
        // Intentar obtener solo de Firebase Auth
        try {
          const userRecord = await auth.getUser(userId)
          return {
            id: userId,
            username: userRecord.displayName || 'usuario',
            displayName: userRecord.displayName || 'Usuario',
            photoURL: userRecord.photoURL || null,
            bio: '',
          }
        } catch {
          return null
        }
      }

      const profile = profileDoc.data() as UserProfile

      // Retornar solo información pública
      return {
        id: userId,
        username: profile.username || 'usuario',
        displayName: profile.displayName || 'Usuario',
        photoURL: profile.photoURL || null,
        bio: profile.bio || '',
      }
    } catch (error) {
      console.error('Error obteniendo usuario:', error)
      return null
    }
  }

  /**
   * Busca usuarios por nombre de usuario
   */
  async searchUsers(query: string, limit: number = 10): Promise<PublicUserInfo[]> {
    try {
      // Buscar usuarios cuyo username comience con el query
      const snapshot = await db
        .collection(USERS_COLLECTION)
        .where('username', '>=', query.toLowerCase())
        .where('username', '<=', query.toLowerCase() + '\uf8ff')
        .limit(limit)
        .get()

      return snapshot.docs.map(doc => {
        const data = doc.data() as UserProfile
        return {
          id: doc.id,
          username: data.username || 'usuario',
          displayName: data.displayName || 'Usuario',
          photoURL: data.photoURL || null,
          bio: data.bio || '',
        }
      })
    } catch (error) {
      console.error('Error buscando usuarios:', error)
      return []
    }
  }
}

export const usersService = new UsersService()
