"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth"
import { auth, initFirebase } from "./firebase"
import { authApi, usersApi, type User } from "./api-client"

interface UserProfile {
  displayName?: string
  bio?: string
  location?: string
  website?: string
  photoURL?: string
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (email: string, password: string, username: string) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
  updateProfile: (updates: Partial<UserProfile>) => Promise<{ success: boolean; error?: string }>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface AuthProviderProps {
  children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  /**
   * Obtiene los datos del usuario desde el backend
   */
  const fetchUserData = async (): Promise<User | null> => {
    try {
      const response = await authApi.me()
      if (response.success && response.data) {
        return response.data
      }
      return null
    } catch (error) {
      console.error('Error obteniendo datos del usuario:', error)
      return null
    }
  }

  /**
   * Refresca los datos del usuario desde el backend
   */
  const refreshUser = async () => {
    const userData = await fetchUserData()
    if (userData) {
      setUser(userData)
    }
  }

  useEffect(() => {
    // Inicializar Firebase si no está inicializado
    if (!auth) {
      const initialized = initFirebase()
      if (!initialized.auth) {
        console.error('Firebase auth no disponible')
        setLoading(false)
        return
      }
    }

    // Suscribirse a cambios en el estado de autenticación de Firebase
    if (!auth) {
      setLoading(false)
      return
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // Usuario autenticado en Firebase, obtener datos del backend
        const userData = await fetchUserData()
        setUser(userData)
      } else {
        // Usuario no autenticado
        setUser(null)
      }
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  /**
   * Inicia sesión con email y contraseña
   */
  const login = async (email: string, password: string) => {
    try {
      // Asegurar que Firebase esté inicializado
      const { auth: firebaseAuth } = auth ? { auth } : initFirebase()
      if (!firebaseAuth) {
        return { success: false, error: 'Firebase no está configurado correctamente' }
      }

      // Autenticar con Firebase (cliente) - esto valida la contraseña
      await signInWithEmailAndPassword(firebaseAuth, email, password)
      
      // Obtener datos del usuario desde el backend
      // El token se obtiene automáticamente desde Firebase en cada petición
      const userData = await fetchUserData()
      
      if (userData) {
        setUser(userData)
        return { success: true }
      }
      
      return { success: false, error: 'Error al obtener datos del usuario' }
    } catch (error: unknown) {
      const firebaseError = error as { code?: string }
      return { success: false, error: getAuthErrorMessage(firebaseError.code) }
    }
  }

  /**
   * Registra un nuevo usuario
   */
  const register = async (email: string, password: string, username: string) => {
    try {
      // Primero registrar en el backend (crea el usuario en Firebase Admin + perfil en Firestore)
      const backendResponse = await authApi.register(email, password, username)
      
      if (!backendResponse.success) {
        return { success: false, error: backendResponse.error }
      }

      // Asegurar que Firebase esté inicializado
      const { auth: firebaseAuth } = auth ? { auth } : initFirebase()
      if (!firebaseAuth) {
        return { success: false, error: 'Firebase no está configurado correctamente' }
      }

      // Luego autenticar en el cliente para obtener la sesión
      await signInWithEmailAndPassword(firebaseAuth, email, password)
      
      // Usar los datos que devolvió el backend
      if (backendResponse.data?.user) {
        setUser(backendResponse.data.user)
      }

      return { success: true }
    } catch (error: unknown) {
      const firebaseError = error as { code?: string }
      return { success: false, error: getAuthErrorMessage(firebaseError.code) }
    }
  }

  /**
   * Cierra la sesión
   */
  const logout = async () => {
    const { auth: firebaseAuth } = auth ? { auth } : initFirebase()
    if (firebaseAuth) {
      await signOut(firebaseAuth)
    }
    setUser(null)
  }

  /**
   * Actualiza el perfil del usuario
   */
  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) {
      return { success: false, error: "No hay usuario autenticado" }
    }

    const result = await usersApi.updateProfile(updates)
    
    if (result.success) {
      // Actualizar el usuario local con los cambios
      setUser({
        ...user,
        ...updates,
      })
    }

    return { 
      success: result.success, 
      error: result.error 
    }
  }

  const value: AuthContextType = {
    user,
    loading,
    login,
    register,
    logout,
    updateProfile,
    refreshUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext)
  
  if (context === undefined) {
    throw new Error("useAuth debe ser usado dentro de un AuthProvider")
  }
  
  return context
}

/**
 * Traduce errores de Firebase a español
 */
function getAuthErrorMessage(code?: string): string {
  switch (code) {
    case "auth/email-already-in-use":
      return "Este correo electrónico ya está registrado"
    case "auth/invalid-email":
      return "El correo electrónico no es válido"
    case "auth/weak-password":
      return "La contraseña debe tener al menos 6 caracteres"
    case "auth/user-not-found":
      return "No existe una cuenta con este correo electrónico"
    case "auth/wrong-password":
      return "Contraseña incorrecta"
    case "auth/invalid-credential":
      return "Credenciales inválidas"
    case "auth/too-many-requests":
      return "Demasiados intentos. Intenta más tarde"
    case "auth/network-request-failed":
      return "Error de conexión. Verifica tu internet"
    default:
      return "Error de autenticación"
  }
}

// Re-export del tipo User para compatibilidad
export type { User }
