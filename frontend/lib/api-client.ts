"use client"

import { auth } from "./firebase"

// URL base del API Gateway
const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'

/**
 * Estructura de respuesta estándar del API
 */
interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
  message?: string
  details?: unknown
}

/**
 * Tipo de Usuario
 */
export interface User {
  id: string
  email: string
  username: string
  displayName: string
  photoURL: string | null
  bio: string
  location: string
  website: string
  createdAt: string
}

/**
 * Tipo de Post
 */
export interface Post {
  id: string
  authorId: string
  author: {
    name: string
    avatar: string
    username: string
  }
  content: string
  image?: string
  likes: number
  liked: boolean
  likedBy: string[]
  commentCount: number
  comments: Comment[]
  timestamp: string
}

/**
 * Tipo de Comentario
 */
export interface Comment {
  id: string
  author: string
  content: string
  timestamp: string
}

/**
 * Obtiene el token de autenticación actual
 */
async function getAuthToken(): Promise<string | null> {
  if (!auth) return null
  
  const user = auth.currentUser
  if (!user) return null
  
  try {
    return await user.getIdToken()
  } catch (error) {
    console.error('Error obteniendo token:', error)
    return null
  }
}

/**
 * Realiza una petición HTTP al API
 */
async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = await getAuthToken()
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  // Merge con headers adicionales si existen
  if (options.headers) {
    const optHeaders = options.headers as Record<string, string>
    Object.assign(headers, optHeaders)
  }

  try {
    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    })

    const data = await response.json()
    return data
  } catch (error) {
    console.error('API Error:', error)
    return { 
      success: false, 
      error: 'Error de conexión con el servidor' 
    }
  }
}

// =====================================
// API DE AUTENTICACIÓN
// =====================================

export const authApi = {
  /**
   * Registra un nuevo usuario
   */
  register: (email: string, password: string, username: string) =>
    request<{ user: User; customToken: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, username }),
    }),

  /**
   * Inicia sesión (obtiene datos del usuario)
   */
  login: (email: string, password: string) =>
    request<{ user: User; customToken: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  /**
   * Cierra sesión
   */
  logout: () =>
    request('/auth/logout', { method: 'POST' }),

  /**
   * Verifica si el token es válido
   */
  verify: () =>
    request<{ uid: string; email: string }>('/auth/verify'),

  /**
   * Obtiene los datos del usuario actual
   */
  me: () =>
    request<User>('/auth/me'),
}

// =====================================
// API DE POSTS
// =====================================

export const postsApi = {
  /**
   * Obtiene todos los posts
   */
  getAll: () =>
    request<Post[]>('/posts'),

  /**
   * Obtiene un post por ID
   */
  getById: (id: string) =>
    request<Post>(`/posts/${id}`),

  /**
   * Obtiene posts de un usuario
   */
  getUserPosts: (userId: string) =>
    request<Post[]>(`/posts/user/${userId}`),

  /**
   * Crea un nuevo post
   */
  create: (content: string, image?: string) =>
    request<{ id: string; post: Post }>('/posts', {
      method: 'POST',
      body: JSON.stringify({ content, image }),
    }),

  /**
   * Actualiza un post
   */
  update: (id: string, content?: string, image?: string) =>
    request(`/posts/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ content, image }),
    }),

  /**
   * Elimina un post
   */
  delete: (id: string) =>
    request(`/posts/${id}`, { method: 'DELETE' }),

  /**
   * Da o quita like a un post
   */
  toggleLike: (id: string) =>
    request<{ liked: boolean; likes: number }>(`/posts/${id}/like`, {
      method: 'POST',
    }),

  /**
   * Obtiene comentarios de un post
   */
  getComments: (id: string) =>
    request<Comment[]>(`/posts/${id}/comments`),

  /**
   * Agrega un comentario a un post
   */
  addComment: (id: string, content: string) =>
    request<{ id: string; comment: Comment }>(`/posts/${id}/comments`, {
      method: 'POST',
      body: JSON.stringify({ content }),
    }),
}

// =====================================
// API DE USUARIOS
// =====================================

export const usersApi = {
  /**
   * Obtiene el perfil del usuario actual
   */
  getProfile: () =>
    request<User>('/users/profile'),

  /**
   * Actualiza el perfil del usuario actual
   */
  updateProfile: (updates: Partial<{
    displayName: string
    bio: string
    location: string
    website: string
    photoURL: string
  }>) =>
    request('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(updates),
    }),

  /**
   * Obtiene información pública de un usuario
   */
  getById: (id: string) =>
    request<Partial<User>>(`/users/${id}`),
}

// Export por defecto del cliente completo
const apiClient = {
  auth: authApi,
  posts: postsApi,
  users: usersApi,
}

export default apiClient
