"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginSchema = exports.registerSchema = void 0;
const zod_1 = require("zod");
/**
 * Esquema de validación para registro
 */
exports.registerSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z
            .string({ required_error: 'El email es requerido' })
            .email('El email no es válido'),
        password: zod_1.z
            .string({ required_error: 'La contraseña es requerida' })
            .min(6, 'La contraseña debe tener al menos 6 caracteres'),
        username: zod_1.z
            .string({ required_error: 'El nombre de usuario es requerido' })
            .min(3, 'El nombre de usuario debe tener al menos 3 caracteres')
            .max(20, 'El nombre de usuario no puede tener más de 20 caracteres')
            .regex(/^[a-zA-Z0-9_]+$/, 'El nombre de usuario solo puede contener letras, números y guiones bajos'),
    }),
});
/**
 * Esquema de validación para login
 */
exports.loginSchema = zod_1.z.object({
    body: zod_1.z.object({
        email: zod_1.z
            .string({ required_error: 'El email es requerido' })
            .email('El email no es válido'),
        password: zod_1.z
            .string({ required_error: 'La contraseña es requerida' })
            .min(1, 'La contraseña es requerida'),
    }),
});
