// Configuración de Firebase Admin
export { firebaseAdmin, db, auth, storage } from './config/firebase-admin'

// Tipos de Usuario
export type {
  User,
  UserProfile,
  UpdateProfileDto,
  AuthTokenPayload,
} from './types/user.types'

// Tipos de Post
export type {
  Post,
  PostAuthor,
  Comment,
  CreatePostDto,
  UpdatePostDto,
  AddCommentDto,
} from './types/post.types'

// Utilidades de Respuesta
export {
  successResponse,
  errorResponse,
  ErrorCodes,
} from './utils/response.utils'

export type { ApiResponse, ErrorCode } from './utils/response.utils'
