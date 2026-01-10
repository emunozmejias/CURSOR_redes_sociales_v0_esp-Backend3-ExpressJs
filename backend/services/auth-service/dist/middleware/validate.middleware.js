"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRequest = validateRequest;
const zod_1 = require("zod");
/**
 * Middleware de validación usando Zod
 * Valida body, query y params de la petición
 */
function validateRequest(schema) {
    return (req, res, next) => {
        try {
            schema.parse({
                body: req.body,
                query: req.query,
                params: req.params,
            });
            next();
        }
        catch (error) {
            if (error instanceof zod_1.ZodError) {
                const errors = error.errors.map(e => ({
                    field: e.path.slice(1).join('.'), // Quitar 'body.' del path
                    message: e.message,
                }));
                return res.status(400).json({
                    success: false,
                    error: 'Error de validación',
                    details: errors,
                });
            }
            next(error);
        }
    };
}
