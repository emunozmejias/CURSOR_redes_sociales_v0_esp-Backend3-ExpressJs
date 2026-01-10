(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/lib/firebase.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "app",
    ()=>app,
    "auth",
    ()=>auth,
    "db",
    ()=>db,
    "storage",
    ()=>storage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/app/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/app/dist/esm/index.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$firestore$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/firestore/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/firestore/dist/index.esm.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/auth/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/auth/dist/esm/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$storage$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/storage/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/storage/dist/index.esm.js [app-client] (ecmascript)");
;
;
;
;
// Configuración de Firebase usando variables de entorno
const firebaseConfig = {
    apiKey: ("TURBOPACK compile-time value", "AIzaSyB0FQ9TXc-DJMmzvWn-IRyCwhKc47NJNTE"),
    authDomain: ("TURBOPACK compile-time value", "cursor-redes-sociales-v0-esp.firebaseapp.com"),
    projectId: ("TURBOPACK compile-time value", "cursor-redes-sociales-v0-esp"),
    storageBucket: ("TURBOPACK compile-time value", "cursor-redes-sociales-v0-esp.firebasestorage.app"),
    messagingSenderId: ("TURBOPACK compile-time value", "677119685674"),
    appId: ("TURBOPACK compile-time value", "1:677119685674:web:3b83ee5187522ee56cff53")
};
// Inicializar Firebase (evitar múltiples inicializaciones)
const app = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getApps"])().length > 0 ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getApp"])() : (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$app$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["initializeApp"])(firebaseConfig);
// Servicios de Firebase
const db = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$firestore$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getFirestore"])(app);
const auth = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getAuth"])(app);
const storage = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$storage$2f$dist$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getStorage"])(app);
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/api-client.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "authApi",
    ()=>authApi,
    "default",
    ()=>__TURBOPACK__default__export__,
    "postsApi",
    ()=>postsApi,
    "usersApi",
    ()=>usersApi
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/firebase.ts [app-client] (ecmascript)");
"use client";
;
// URL base del API Gateway
const API_BASE = ("TURBOPACK compile-time value", "http://localhost:3001/api") || 'http://localhost:3001/api';
/**
 * Obtiene el token de autenticación actual
 */ async function getAuthToken() {
    const user = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"].currentUser;
    if (!user) return null;
    try {
        return await user.getIdToken();
    } catch (error) {
        console.error('Error obteniendo token:', error);
        return null;
    }
}
/**
 * Realiza una petición HTTP al API
 */ async function request(endpoint, options = {}) {
    const token = await getAuthToken();
    const headers = {
        'Content-Type': 'application/json'
    };
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }
    // Merge con headers adicionales si existen
    if (options.headers) {
        const optHeaders = options.headers;
        Object.assign(headers, optHeaders);
    }
    try {
        const response = await fetch(`${API_BASE}${endpoint}`, {
            ...options,
            headers
        });
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('API Error:', error);
        return {
            success: false,
            error: 'Error de conexión con el servidor'
        };
    }
}
const authApi = {
    /**
   * Registra un nuevo usuario
   */ register: (email, password, username)=>request('/auth/register', {
            method: 'POST',
            body: JSON.stringify({
                email,
                password,
                username
            })
        }),
    /**
   * Inicia sesión (obtiene datos del usuario)
   */ login: (email, password)=>request('/auth/login', {
            method: 'POST',
            body: JSON.stringify({
                email,
                password
            })
        }),
    /**
   * Cierra sesión
   */ logout: ()=>request('/auth/logout', {
            method: 'POST'
        }),
    /**
   * Verifica si el token es válido
   */ verify: ()=>request('/auth/verify'),
    /**
   * Obtiene los datos del usuario actual
   */ me: ()=>request('/auth/me')
};
const postsApi = {
    /**
   * Obtiene todos los posts
   */ getAll: ()=>request('/posts'),
    /**
   * Obtiene un post por ID
   */ getById: (id)=>request(`/posts/${id}`),
    /**
   * Obtiene posts de un usuario
   */ getUserPosts: (userId)=>request(`/posts/user/${userId}`),
    /**
   * Crea un nuevo post
   */ create: (content, image)=>request('/posts', {
            method: 'POST',
            body: JSON.stringify({
                content,
                image
            })
        }),
    /**
   * Actualiza un post
   */ update: (id, content, image)=>request(`/posts/${id}`, {
            method: 'PUT',
            body: JSON.stringify({
                content,
                image
            })
        }),
    /**
   * Elimina un post
   */ delete: (id)=>request(`/posts/${id}`, {
            method: 'DELETE'
        }),
    /**
   * Da o quita like a un post
   */ toggleLike: (id)=>request(`/posts/${id}/like`, {
            method: 'POST'
        }),
    /**
   * Obtiene comentarios de un post
   */ getComments: (id)=>request(`/posts/${id}/comments`),
    /**
   * Agrega un comentario a un post
   */ addComment: (id, content)=>request(`/posts/${id}/comments`, {
            method: 'POST',
            body: JSON.stringify({
                content
            })
        })
};
const usersApi = {
    /**
   * Obtiene el perfil del usuario actual
   */ getProfile: ()=>request('/users/profile'),
    /**
   * Actualiza el perfil del usuario actual
   */ updateProfile: (updates)=>request('/users/profile', {
            method: 'PUT',
            body: JSON.stringify(updates)
        }),
    /**
   * Obtiene información pública de un usuario
   */ getById: (id)=>request(`/users/${id}`)
};
// Export por defecto del cliente completo
const apiClient = {
    auth: authApi,
    posts: postsApi,
    users: usersApi
};
const __TURBOPACK__default__export__ = apiClient;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/lib/auth-context.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AuthProvider",
    ()=>AuthProvider,
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/firebase/auth/dist/esm/index.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@firebase/auth/dist/esm/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/firebase.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/api-client.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const AuthContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createContext"])(undefined);
function AuthProvider({ children }) {
    _s();
    const [user, setUser] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    /**
   * Obtiene los datos del usuario desde el backend
   */ const fetchUserData = async ()=>{
        try {
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authApi"].me();
            if (response.success && response.data) {
                return response.data;
            }
            return null;
        } catch (error) {
            console.error('Error obteniendo datos del usuario:', error);
            return null;
        }
    };
    /**
   * Refresca los datos del usuario desde el backend
   */ const refreshUser = async ()=>{
        const userData = await fetchUserData();
        if (userData) {
            setUser(userData);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthProvider.useEffect": ()=>{
            // Suscribirse a cambios en el estado de autenticación de Firebase
            const unsubscribe = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["onAuthStateChanged"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"], {
                "AuthProvider.useEffect.unsubscribe": async (firebaseUser)=>{
                    if (firebaseUser) {
                        // Usuario autenticado en Firebase, obtener datos del backend
                        const userData = await fetchUserData();
                        setUser(userData);
                    } else {
                        // Usuario no autenticado
                        setUser(null);
                    }
                    setLoading(false);
                }
            }["AuthProvider.useEffect.unsubscribe"]);
            return ({
                "AuthProvider.useEffect": ()=>unsubscribe()
            })["AuthProvider.useEffect"];
        }
    }["AuthProvider.useEffect"], []);
    /**
   * Inicia sesión con email y contraseña
   */ const login = async (email, password)=>{
        try {
            // Autenticar con Firebase (cliente) - esto valida la contraseña
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signInWithEmailAndPassword"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"], email, password);
            // Obtener datos del usuario desde el backend
            const userData = await fetchUserData();
            if (userData) {
                setUser(userData);
                return {
                    success: true
                };
            }
            return {
                success: false,
                error: 'Error al obtener datos del usuario'
            };
        } catch (error) {
            const firebaseError = error;
            return {
                success: false,
                error: getAuthErrorMessage(firebaseError.code)
            };
        }
    };
    /**
   * Registra un nuevo usuario
   */ const register = async (email, password, username)=>{
        try {
            // Primero registrar en el backend (crea el usuario en Firebase Admin + perfil en Firestore)
            const backendResponse = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authApi"].register(email, password, username);
            if (!backendResponse.success) {
                return {
                    success: false,
                    error: backendResponse.error
                };
            }
            // Luego autenticar en el cliente para obtener la sesión
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signInWithEmailAndPassword"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"], email, password);
            // Usar los datos que devolvió el backend
            if (backendResponse.data?.user) {
                setUser(backendResponse.data.user);
            }
            return {
                success: true
            };
        } catch (error) {
            const firebaseError = error;
            return {
                success: false,
                error: getAuthErrorMessage(firebaseError.code)
            };
        }
    };
    /**
   * Cierra la sesión
   */ const logout = async ()=>{
        await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$firebase$2f$auth$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["signOut"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$firebase$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["auth"]);
        setUser(null);
    };
    /**
   * Actualiza el perfil del usuario
   */ const updateProfile = async (updates)=>{
        if (!user) {
            return {
                success: false,
                error: "No hay usuario autenticado"
            };
        }
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usersApi"].updateProfile(updates);
        if (result.success) {
            // Actualizar el usuario local con los cambios
            setUser({
                ...user,
                ...updates
            });
        }
        return {
            success: result.success,
            error: result.error
        };
    };
    const value = {
        user,
        loading,
        login,
        register,
        logout,
        updateProfile,
        refreshUser
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(AuthContext.Provider, {
        value: value,
        children: children
    }, void 0, false, {
        fileName: "[project]/lib/auth-context.tsx",
        lineNumber: 176,
        columnNumber: 10
    }, this);
}
_s(AuthProvider, "NiO5z6JIqzX62LS5UWDgIqbZYyY=");
_c = AuthProvider;
function useAuth() {
    _s1();
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useContext"])(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth debe ser usado dentro de un AuthProvider");
    }
    return context;
}
_s1(useAuth, "b9L3QQ+jgeyIrH0NfHrJ8nn7VMU=");
/**
 * Traduce errores de Firebase a español
 */ function getAuthErrorMessage(code) {
    switch(code){
        case "auth/email-already-in-use":
            return "Este correo electrónico ya está registrado";
        case "auth/invalid-email":
            return "El correo electrónico no es válido";
        case "auth/weak-password":
            return "La contraseña debe tener al menos 6 caracteres";
        case "auth/user-not-found":
            return "No existe una cuenta con este correo electrónico";
        case "auth/wrong-password":
            return "Contraseña incorrecta";
        case "auth/invalid-credential":
            return "Credenciales inválidas";
        case "auth/too-many-requests":
            return "Demasiados intentos. Intenta más tarde";
        case "auth/network-request-failed":
            return "Error de conexión. Verifica tu internet";
        default:
            return "Error de autenticación";
    }
}
var _c;
__turbopack_context__.k.register(_c, "AuthProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/suppress-font-warnings.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SuppressFontWarnings",
    ()=>SuppressFontWarnings
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function SuppressFontWarnings() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SuppressFontWarnings.useEffect": ()=>{
            if ("TURBOPACK compile-time truthy", 1) {
                const originalWarn = console.warn;
                console.warn = ({
                    "SuppressFontWarnings.useEffect": function(...args) {
                        const message = args[0];
                        // Suprimir warnings específicos de preload de fuentes
                        if (typeof message === 'string' && message.includes('was preloaded using link preload') && message.includes('woff2')) {
                            return; // No mostrar este warning
                        }
                        originalWarn.apply(console, args);
                    }
                })["SuppressFontWarnings.useEffect"];
                // Restaurar console.warn al desmontar el componente
                return ({
                    "SuppressFontWarnings.useEffect": ()=>{
                        console.warn = originalWarn;
                    }
                })["SuppressFontWarnings.useEffect"];
            }
        }
    }["SuppressFontWarnings.useEffect"], []);
    return null;
}
_s(SuppressFontWarnings, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = SuppressFontWarnings;
var _c;
__turbopack_context__.k.register(_c, "SuppressFontWarnings");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_aff8252a._.js.map