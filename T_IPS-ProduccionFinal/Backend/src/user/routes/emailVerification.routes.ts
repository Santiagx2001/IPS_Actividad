import { Router } from "express";
import { verifyToken } from "../controllers/Verificacion/emailVerification.controller";

const router = Router();

// Ruta para verificar el token de verificación
//router.patch("/verify-email", verifyToken);
router.put("/verify-email", verifyToken);

export default router;