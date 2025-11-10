import { Request, Response } from "express";
import  prisma  from "@prisma"; 

export const verifyEmailController = async (req: Request, res: Response) => {
  try {
    const { token } = req.query;

    if (!token || typeof token !== "string") {
      return res.status(400).json({ success: false, message: "Token inválido" });
    }

    // Buscar usuario con ese token
    const user = await prisma.credentialUser.findFirst({
      where: {
        verificationToken: token,
        tokenExpiresAt: { gte: new Date() }, // el token no debe estar expirado
      },
    });

    if (!user) {
      return res.status(400).json({ success: false, message: "Token inválido o expirado" });
    }

    // Actualizar estado del usuario
    await prisma.credentialUser.update({
      where: { id: user.id },
      data: {
        emailVerified: true,
        verificationToken: null,
        tokenExpiresAt: null,
      },
    });

    return res.json({ success: true, message: "Correo verificado correctamente ✅" });
  } catch (error) {
    console.error("Error al verificar email:", error);
    return res.status(500).json({ success: false, message: "Error interno del servidor" });
  }
};
