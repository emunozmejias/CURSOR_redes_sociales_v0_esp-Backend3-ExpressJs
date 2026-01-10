/**
 * Tipos de Post para compatibilidad
 * Los tipos principales están definidos en @/lib/api-client
 */

export interface Post {
  id: string
  authorId?: string
  author: {
    name: string
    avatar: string
    username: string
  }
  content: string
  image?: string
  likes: number
  liked?: boolean
  likedBy?: string[]
  comments: Comment[]
  timestamp: string
}

export interface Comment {
  id: string
  author: string
  content: string
  timestamp: string
}
