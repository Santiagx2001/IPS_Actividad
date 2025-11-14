// src/specialist/presentation/routes/specialistAuth.routes.ts

import { Router } from "express";
import { loginSpecialistController } from "../controllers/auth/loginSpecialist.controller";
import { registerUser } from "../controllers/auth/registerSpecialist.controller";
import { asyncHandler } from "@src_shared";

const router = Router();

router.post("/register", asyncHandler(registerUser));
router.post("/login", loginSpecialistController);

export default router;