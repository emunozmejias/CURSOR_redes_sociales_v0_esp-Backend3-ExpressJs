"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorCodes = exports.errorResponse = exports.successResponse = exports.storage = exports.auth = exports.db = exports.firebaseAdmin = void 0;
// Configuración de Firebase Admin
var firebase_admin_1 = require("./config/firebase-admin");
Object.defineProperty(exports, "firebaseAdmin", { enumerable: true, get: function () { return firebase_admin_1.firebaseAdmin; } });
Object.defineProperty(exports, "db", { enumerable: true, get: function () { return firebase_admin_1.db; } });
Object.defineProperty(exports, "auth", { enumerable: true, get: function () { return firebase_admin_1.auth; } });
Object.defineProperty(exports, "storage", { enumerable: true, get: function () { return firebase_admin_1.storage; } });
// Utilidades de Respuesta
var response_utils_1 = require("./utils/response.utils");
Object.defineProperty(exports, "successResponse", { enumerable: true, get: function () { return response_utils_1.successResponse; } });
Object.defineProperty(exports, "errorResponse", { enumerable: true, get: function () { return response_utils_1.errorResponse; } });
Object.defineProperty(exports, "ErrorCodes", { enumerable: true, get: function () { return response_utils_1.ErrorCodes; } });
