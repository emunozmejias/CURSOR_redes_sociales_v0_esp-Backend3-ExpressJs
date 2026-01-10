"use client"

import { useEffect, useState, useCallback } from "react"
import { PostCard } from "@/components/post-card"
import { postsApi, type Post, type User } from "@/lib/api-client"
import { Loader2, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"

interface FeedProps {
  currentUser: User | null
}

export function Feed({ currentUser }: FeedProps) {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  /**
   * Carga los posts desde el backend
   */
  const loadPosts = useCallback(async (showRefreshing = false) => {
    if (showRefreshing) setRefreshing(true)
    
    const response = await postsApi.getAll()
    
    if (response.success && response.data) {
      setPosts(response.data)
    }
    
    setLoading(false)
    setRefreshing(false)
  }, [])

  useEffect(() => {
    loadPosts()
  }, [loadPosts])

  /**
   * Maneja el like de un post
   */
  const handleLike = async (postId: string) => {
    if (!currentUser) return

    // Actualizar UI optimistamente
    setPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post.id === postId) {
          const newLiked = !post.liked
          return {
            ...post,
            liked: newLiked,
            likes: newLiked ? post.likes + 1 : post.likes - 1,
          }
        }
        return post
      })
    )

    // Enviar al backend
    const response = await postsApi.toggleLike(postId)
    
    // Si falla, revertir
    if (!response.success) {
      setPosts((prevPosts) =>
        prevPosts.map((post) => {
          if (post.id === postId) {
            const revertLiked = !post.liked
            return {
              ...post,
              liked: revertLiked,
              likes: revertLiked ? post.likes + 1 : post.likes - 1,
            }
          }
          return post
        })
      )
    }
  }

  /**
   * Maneja agregar un comentario
   */
  const handleComment = async (postId: string, comment: string) => {
    if (!currentUser) return

    const response = await postsApi.addComment(postId, comment)

    if (response.success && response.data) {
      setPosts((prevPosts) =>
        prevPosts.map((post) => {
          if (post.id === postId) {
            return {
              ...post,
              comments: [
                ...post.comments,
                response.data!.comment,
              ],
            }
          }
          return post
        })
      )
    }
  }

  /**
   * Maneja eliminar un post
   */
  const handleDelete = async (postId: string) => {
    if (!currentUser) return

    const response = await postsApi.delete(postId)

    if (response.success) {
      setPosts((prevPosts) => prevPosts.filter((post) => post.id !== postId))
    }
  }

  /**
   * Maneja editar un post
   */
  const handleEdit = async (postId: string, newContent: string, newImage?: string) => {
    if (!currentUser) return

    const response = await postsApi.update(postId, newContent, newImage)

    if (response.success) {
      setPosts((prevPosts) =>
        prevPosts.map((post) => {
          if (post.id === postId) {
            return {
              ...post,
              content: newContent,
              image: newImage || post.image,
            }
          }
          return post
        })
      )
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">Cargando publicaciones...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h2 className="text-3xl font-bold text-balance mb-2">Feed de Inicio</h2>
          <p className="text-muted-foreground">Descubre las últimas publicaciones de la comunidad</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => loadPosts(true)}
          disabled={refreshing}
          className="gap-2"
        >
          <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
          Actualizar
        </Button>
      </div>

      {posts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">No hay publicaciones todavía.</p>
          <p className="text-muted-foreground">¡Sé el primero en compartir algo!</p>
        </div>
      ) : (
        posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onLike={handleLike}
            onComment={handleComment}
            onDelete={handleDelete}
            onEdit={handleEdit}
            currentUser={currentUser}
          />
        ))
      )}
    </div>
  )
}
