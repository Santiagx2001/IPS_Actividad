// src/specialist/aplication/use-cases/auth/loginSpecialist.service.ts

import bcrypt from "bcryptjs";
import { LoginSpecialistPrismaRepository } from "../../../infraestructure/repo/auth/Login.repository";
import {
  SpecialistLoginInput,
  SpecialistLoginResult,
} from "../../../domain/types/LoginSpecialist";
import { DomainError } from "@src_shared";
import { ErrorCode } from "@src_shared";

const specialistRepository = new LoginSpecialistPrismaRepository();

export const loginSpecialistService = async (
  input: SpecialistLoginInput
): Promise<SpecialistLoginResult> => {
  if (!input.email)
    throw new DomainError(ErrorCode.UNKNOWN, "Email es requerido");

  if (!input.password)
    throw new DomainError(ErrorCode.UNKNOWN, "Contraseña es requerida");

  const specialist = await specialistRepository.findByEmail(input.email);

  // Comparar la contraseña proporcionada con el hash almacenado en la base de datos
  const passwordMatch = await bcrypt.compare(
    input.password,
    specialist.passwordHash
  );

  if (!passwordMatch) throw new DomainError(ErrorCode.INVALID_PASSWORD);

  if (specialist.status !== "Activo") {
    throw new DomainError(
      ErrorCode.UNKNOWN,
      `Cuenta no activa: ${specialist.status}`
    );
  }

  return { user: specialist };
};
