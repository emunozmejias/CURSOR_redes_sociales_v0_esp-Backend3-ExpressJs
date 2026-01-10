"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postsService = void 0;
const shared_1 = require("@socialapp/shared");
// Tipos de Firestore
const FieldValue = shared_1.firebaseAdmin.firestore.FieldValue;
const POSTS_COLLECTION = 'posts';
const COMMENTS_COLLECTION = 'comments';
const USERS_COLLECTION = 'users';
class PostsService {
    /**
     * Obtiene todos los posts ordenados por fecha
     */
    async getAllPosts(currentUserId) {
        try {
            const snapshot = await shared_1.db
                .collection(POSTS_COLLECTION)
                .orderBy('createdAt', 'desc')
                .get();
            const posts = await Promise.all(snapshot.docs.map(doc => this.mapDocToPost(doc, currentUserId)));
            return posts;
        }
        catch (error) {
            console.error('Error obteniendo posts:', error);
            return [];
        }
    }
    /**
     * Obtiene un post por ID
     */
    async getPostById(postId, currentUserId) {
        try {
            const doc = await shared_1.db.collection(POSTS_COLLECTION).doc(postId).get();
            if (!doc.exists) {
                return null;
            }
            return this.mapDocToPost(doc, currentUserId);
        }
        catch (error) {
            console.error('Error obteniendo post:', error);
            return null;
        }
    }
    /**
     * Obtiene posts de un usuario específico
     */
    async getUserPosts(userId, currentUserId) {
        try {
            const snapshot = await shared_1.db
                .collection(POSTS_COLLECTION)
                .where('authorId', '==', userId)
                .get();
            const posts = await Promise.all(snapshot.docs.map(doc => this.mapDocToPost(doc, currentUserId)));
            // Ordenar por fecha en cliente (para evitar índice compuesto)
            posts.sort((a, b) => {
                const dateA = a.createdAt?.toMillis() || 0;
                const dateB = b.createdAt?.toMillis() || 0;
                return dateB - dateA;
            });
            return posts;
        }
        catch (error) {
            console.error('Error obteniendo posts del usuario:', error);
            return [];
        }
    }
    /**
     * Crea un nuevo post
     */
    async createPost(userId, content, image) {
        try {
            // Obtener perfil del usuario
            const userDoc = await shared_1.db.collection(USERS_COLLECTION).doc(userId).get();
            const userProfile = userDoc.data();
            if (!userProfile) {
                return { success: false, error: 'Usuario no encontrado' };
            }
            const postData = {
                authorId: userId,
                author: {
                    name: userProfile.displayName || 'Usuario',
                    username: `@${userProfile.username || 'usuario'}`,
                    avatar: userProfile.photoURL || '/user-avatar.jpg',
                },
                content: content.trim(),
                image: image || null,
                likes: 0,
                likedBy: [],
                commentCount: 0,
                createdAt: FieldValue.serverTimestamp(),
                updatedAt: FieldValue.serverTimestamp(),
            };
            const docRef = await shared_1.db.collection(POSTS_COLLECTION).add(postData);
            // Construir post para respuesta
            const post = {
                id: docRef.id,
                authorId: userId,
                author: postData.author,
                content: postData.content,
                image: postData.image || undefined,
                likes: 0,
                liked: false,
                likedBy: [],
                commentCount: 0,
                comments: [],
                timestamp: 'ahora',
            };
            return { success: true, data: { id: docRef.id, post } };
        }
        catch (error) {
            console.error('Error creando post:', error);
            return { success: false, error: 'Error al crear la publicación' };
        }
    }
    /**
     * Actualiza un post existente
     */
    async updatePost(postId, userId, updates) {
        try {
            const postRef = shared_1.db.collection(POSTS_COLLECTION).doc(postId);
            const postDoc = await postRef.get();
            if (!postDoc.exists) {
                return { success: false, error: 'Publicación no encontrada' };
            }
            const postData = postDoc.data();
            if (postData?.authorId !== userId) {
                return { success: false, error: 'No tienes permiso para editar esta publicación' };
            }
            const updateData = {
                updatedAt: FieldValue.serverTimestamp(),
            };
            if (updates.content !== undefined) {
                updateData.content = updates.content.trim();
            }
            if (updates.image !== undefined) {
                updateData.image = updates.image || null;
            }
            await postRef.update(updateData);
            return { success: true };
        }
        catch (error) {
            console.error('Error actualizando post:', error);
            return { success: false, error: 'Error al actualizar la publicación' };
        }
    }
    /**
     * Elimina un post y sus comentarios
     */
    async deletePost(postId, userId) {
        try {
            const postRef = shared_1.db.collection(POSTS_COLLECTION).doc(postId);
            const postDoc = await postRef.get();
            if (!postDoc.exists) {
                return { success: false, error: 'Publicación no encontrada' };
            }
            const postData = postDoc.data();
            if (postData?.authorId !== userId) {
                return { success: false, error: 'No tienes permiso para eliminar esta publicación' };
            }
            // Eliminar comentarios asociados
            const commentsSnapshot = await shared_1.db
                .collection(COMMENTS_COLLECTION)
                .where('postId', '==', postId)
                .get();
            const batch = shared_1.db.batch();
            commentsSnapshot.docs.forEach(doc => batch.delete(doc.ref));
            batch.delete(postRef);
            await batch.commit();
            return { success: true };
        }
        catch (error) {
            console.error('Error eliminando post:', error);
            return { success: false, error: 'Error al eliminar la publicación' };
        }
    }
    /**
     * Da o quita like a un post
     */
    async toggleLike(postId, userId) {
        try {
            const postRef = shared_1.db.collection(POSTS_COLLECTION).doc(postId);
            const postDoc = await postRef.get();
            if (!postDoc.exists) {
                return { success: false, error: 'Publicación no encontrada' };
            }
            const postData = postDoc.data();
            const likedBy = postData.likedBy || [];
            const hasLiked = likedBy.includes(userId);
            if (hasLiked) {
                // Quitar like
                await postRef.update({
                    likes: FieldValue.increment(-1),
                    likedBy: FieldValue.arrayRemove(userId),
                });
                return {
                    success: true,
                    data: { liked: false, likes: Math.max(0, postData.likes - 1) }
                };
            }
            else {
                // Dar like
                await postRef.update({
                    likes: FieldValue.increment(1),
                    likedBy: FieldValue.arrayUnion(userId),
                });
                return {
                    success: true,
                    data: { liked: true, likes: postData.likes + 1 }
                };
            }
        }
        catch (error) {
            console.error('Error en toggle like:', error);
            return { success: false, error: 'Error al procesar el like' };
        }
    }
    /**
     * Obtiene comentarios de un post
     */
    async getComments(postId) {
        try {
            const snapshot = await shared_1.db
                .collection(COMMENTS_COLLECTION)
                .where('postId', '==', postId)
                .get();
            const comments = snapshot.docs.map(doc => {
                const data = doc.data();
                return {
                    id: doc.id,
                    author: data.author,
                    content: data.content,
                    timestamp: this.formatTimestamp(data.createdAt),
                    createdAtMs: data.createdAt?.toMillis() || 0,
                };
            });
            // Ordenar por fecha (más antiguos primero)
            comments.sort((a, b) => (a.createdAtMs || 0) - (b.createdAtMs || 0));
            // Eliminar el campo temporal
            return comments.map(({ createdAtMs, ...comment }) => comment);
        }
        catch (error) {
            console.error('Error obteniendo comentarios:', error);
            return [];
        }
    }
    /**
     * Agrega un comentario a un post
     */
    async addComment(postId, userId, content) {
        try {
            // Verificar que el post existe
            const postRef = shared_1.db.collection(POSTS_COLLECTION).doc(postId);
            const postDoc = await postRef.get();
            if (!postDoc.exists) {
                return { success: false, error: 'Publicación no encontrada' };
            }
            // Obtener nombre del usuario
            const userDoc = await shared_1.db.collection(USERS_COLLECTION).doc(userId).get();
            const userName = userDoc.data()?.displayName || 'Usuario';
            // Crear comentario
            const commentData = {
                postId,
                authorId: userId,
                author: userName,
                content: content.trim(),
                createdAt: FieldValue.serverTimestamp(),
            };
            const docRef = await shared_1.db.collection(COMMENTS_COLLECTION).add(commentData);
            // Incrementar contador de comentarios
            await postRef.update({
                commentCount: FieldValue.increment(1),
            });
            const comment = {
                id: docRef.id,
                author: userName,
                content: content.trim(),
                timestamp: 'ahora',
            };
            return { success: true, data: { id: docRef.id, comment } };
        }
        catch (error) {
            console.error('Error agregando comentario:', error);
            return { success: false, error: 'Error al agregar comentario' };
        }
    }
    /**
     * Mapea un documento de Firestore a formato Post
     */
    async mapDocToPost(doc, currentUserId) {
        const data = doc.data();
        const comments = await this.getComments(doc.id);
        return {
            id: doc.id,
            authorId: data.authorId,
            author: data.author,
            content: data.content,
            image: data.image || undefined,
            likes: data.likes || 0,
            liked: currentUserId ? (data.likedBy || []).includes(currentUserId) : false,
            likedBy: data.likedBy || [],
            commentCount: data.commentCount || comments.length,
            comments,
            timestamp: this.formatTimestamp(data.createdAt),
            createdAt: data.createdAt,
        };
    }
    /**
     * Formatea un timestamp a texto legible en español
     */
    formatTimestamp(timestamp) {
        if (!timestamp)
            return 'ahora';
        const date = timestamp.toDate();
        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);
        if (diffMins < 1)
            return 'ahora';
        if (diffMins < 60)
            return `${diffMins}min`;
        if (diffHours < 24)
            return `${diffHours}h`;
        if (diffDays < 7)
            return `${diffDays}d`;
        return date.toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'short',
        });
    }
}
exports.postsService = new PostsService();
