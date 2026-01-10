import type { Timestamp } from 'firebase-admin/firestore';
/**
 * Autor de un post
 */
export interface PostAuthor {
    name: string;
    avatar: string;
    username: string;
}
/**
 * Post completo
 */
export interface Post {
    id: string;
    authorId: string;
    author: PostAuthor;
    content: string;
    image?: string;
    likes: number;
    liked?: boolean;
    likedBy: string[];
    commentCount: number;
    comments: Comment[];
    timestamp: string;
    createdAt?: Timestamp;
    updatedAt?: Timestamp;
}
/**
 * Comentario de un post
 */
export interface Comment {
    id: string;
    postId?: string;
    authorId?: string;
    author: string;
    content: string;
    timestamp: string;
}
/**
 * DTO para crear un post
 */
export interface CreatePostDto {
    content: string;
    image?: string;
}
/**
 * DTO para actualizar un post
 */
export interface UpdatePostDto {
    content?: string;
    image?: string;
}
/**
 * DTO para agregar un comentario
 */
export interface AddCommentDto {
    content: string;
}
//# sourceMappingURL=post.types.d.ts.map