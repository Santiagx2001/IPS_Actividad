// src/specialist/presentation/controllers/auth/loginSpecialist.controller.ts

import { NextFunction, Request, Response } from "express";
import { SpecialistLoginInputSchema } from "../../../presentation/validators/specialistSchemas";
import { loginSpecialistService } from "../../../aplication/use-cases/auth/loginSpecialist.service";
import jwt from "jsonwebtoken";
import { SECRET_KEY } from "../../../middleware/authMiddleware";

export const loginSpecialistController = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Validar entrada con Zod
  const parseResult = SpecialistLoginInputSchema.safeParse(req.body);
  if (!parseResult.success) {
    return res.status(400).json({
      message: "Datos inválidos",
      errors: parseResult.error.issues,
    });
  }

  try {
    const { user } = await loginSpecialistService(parseResult.data);

    console.log("🔑 Creating token with SECRET_KEY:", SECRET_KEY); // Debug log
    const token = jwt.sign({ id: user.id }, SECRET_KEY, { expiresIn: "1d" });
    console.log("✅ Token created successfully for user:", user.id); // Debug log

    return res.status(200).json({
      message: "Login exitoso",
      token,
      userId: user.id,
      email: user.email,
      status: user.status,
    });
  } catch (error) {
    console.error("❌ Error al iniciar sesión:", error);
    next(error);
  }
};

export default loginSpecialistController;
