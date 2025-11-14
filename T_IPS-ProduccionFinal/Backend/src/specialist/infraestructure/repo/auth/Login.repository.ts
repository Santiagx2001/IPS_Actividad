// src/specialist/infraestructure/repo/auth/Login.repository.ts

import { PrismaClient } from "@prisma/client";
import { Specialist } from "../../../domain/entities/EntityLogin";
import { SpecialistRepository } from "../../../domain/repositories/LoginSpecialist.Repository";
import { DomainError } from "@src_shared";
import { ErrorCode } from "@src_shared";

const prisma = new PrismaClient();

export class LoginSpecialistPrismaRepository implements SpecialistRepository {
  async findByEmail(email: string): Promise<Specialist> {
    const credential = await prisma.credentialUser.findUnique({
      where: { email },
      include: {
        User: {
          include: {
            Especialista: {
              select: {
                User_idUser: true,
                spec_data: true,
              },
            },
            rol: true,
          },
        },
      },
    });

    console.log("Credential found:", JSON.stringify(credential, null, 2));

    if (!credential) {
      throw new DomainError(ErrorCode.CREDENTIAL_NOT_FOUND);
    }

    if (!credential.emailVerified) {
      throw new DomainError(ErrorCode.EMAIL_NOT_VERIFIED);
    }

    if (!credential.User || credential.User.length === 0) {
      throw new DomainError(ErrorCode.USER_NOT_FOUND);
    }

    const user = credential.User[0];

    // Verificar que el usuario tenga rol de "Especialista"
    if (user.rol.rol_name !== "Especialista") {
      throw new DomainError(ErrorCode.NOT_A_SPECIALIST);
    }

    // Verificar que el usuario tenga un registro de especialista
    if (!user.Especialista || user.Especialista.length === 0) {
      throw new DomainError(ErrorCode.SPECIALIST_RECORD_NOT_FOUND);
    }

    const especialista = user.Especialista[0];

    return new Specialist(
      especialista.User_idUser,
      credential.email,
      user.status,
      credential.password
    );
  }
}

export default LoginSpecialistPrismaRepository;
