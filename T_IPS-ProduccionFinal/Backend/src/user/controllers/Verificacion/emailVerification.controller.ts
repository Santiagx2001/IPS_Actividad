import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { sendWelcomeEmail } from "../../../shared/services/emailService";

const prisma = new PrismaClient();

// Verificar token de enlace (único método)
export const verifyToken = async (req: Request, res: Response) => {
  const { token } = req.body || req.query;

  if (!token || typeof token !== "string") {
    return res.status(400).json({
      error: "Token de verificación requerido.",
    });
  }

  try {
    // Buscar el usuario por token
    const credentials = await prisma.credentialUser.findFirst({
      where: { verificationToken: token },
      include: { User: true },
    });

    if (!credentials) {
      return res.status(404).json({
        error: "Token de verificación inválido.",
      });
    }

    // Verificar si ya está verificado
    if (credentials.emailVerified) {
      return res.status(200).json({
        message: "La cuenta ya está verificada.",
        alreadyVerified: true,
      });
    }

    // Verificar si el token ha expirado
    if (
      !credentials.tokenExpiresAt ||
      new Date() > credentials.tokenExpiresAt
    ) {
      return res.status(400).json({
        error: "El enlace de verificación ha expirado. Solicita uno nuevo.",
      });
    }

    // Actualizar el estado de verificación
    await prisma.credentialUser.update({
      where: { id: credentials.id },
      data: {
        emailVerified: true,
        verificationToken: null,
        tokenExpiresAt: null,
      },
    });

    // Generar token JWT
    const user = credentials.User[0];
    const jwtToken = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "1d" }
    );

    // Enviar email de bienvenida
    const fullName = `${user.firstname} ${user.lastname}`;

    try {
      await sendWelcomeEmail(credentials.email, fullName);
    } catch (emailError) {
      console.error("Error al enviar email de bienvenida:", emailError);
    }

    console.log(`Cuenta verificada exitosamente: ${credentials.email}`);

    return res.status(200).json({
      message: "Cuenta verificada exitosamente.",
      token: jwtToken,
      user: {
        id: user.id,
        email: credentials.email,
        firstname: user.firstname,
        lastname: user.lastname,
        emailVerified: true,
      },
    });
  } catch (error) {
    console.error("Error al verificar token:", error);
    return res.status(500).json({
      error: "Error interno del servidor.",
    });
  }
};
