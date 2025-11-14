// src/specialist/presentation/controllers/auth/registerSpecialist.controller.ts

import { PrismaClient, DocumentType } from "@prisma/client";
import bcrypt from "bcryptjs";
import { Request, Response } from "express";
import {
  generateVerificationToken,
  sendVerificationToken,
} from "../../../../shared/services/emailService";
import { DomainError } from "@src_shared";
import { ErrorCode, Message, HttpStatus } from "@src_shared";

const prisma = new PrismaClient();

export const registerUser = async (req: Request, res: Response) => {
  const {
    firstname,
    second_firstname,
    lastname,
    second_lastname,
    phone,
    document_type,
    document,
    email,
    password,
  } = req.body || {};

  const errors: string[] = [];

  if (!firstname) errors.push("El nombre es obligatorio.");
  if (!lastname) errors.push("El apellido es obligatorio.");
  if (!document_type) errors.push("El tipo de documento es obligatorio.");
  if (!document) errors.push("El documento es obligatorio.");
  if (!email) errors.push("El correo es obligatorio.");
  if (!password) errors.push("La contraseña es obligatoria.");
  if (!phone) errors.push("El número de teléfono es obligatorio.");

  const docStr = document?.toString();
  if (docStr && (docStr.length < 4 || docStr.length > 13)) {
    errors.push("El documento debe tener entre 4 y 13 caracteres.");
  }

  if (phone && (phone.length < 5 || phone.length > 15)) {
    errors.push("El teléfono debe tener entre 5 y 15 caracteres.");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email && !emailRegex.test(email)) {
    errors.push("El correo no tiene un formato válido.");
  }

  if (document_type && !Object.values(DocumentType).includes(document_type)) {
    errors.push(
      `Tipo de documento invalido. Valores válidos: ${Object.values(
        DocumentType
      ).join(", ")}`
    );
  }

  if (errors.length > 0) {
    console.log(errors)
    throw new DomainError(ErrorCode.VALIDATION_ERROR, errors.join(" | "));
    
  }

  const existingEmail = await prisma.credentialUser.findUnique({
    where: { email },
  });
  if (existingEmail) throw new DomainError(ErrorCode.EMAIL_ALREADY_EXISTS);

  const existingDoc = await prisma.credentialUser.findFirst({
    where: { document: Number(document) },
  });
  if (existingDoc) throw new DomainError(ErrorCode.DOCUMENT_ALREADY_EXISTS);

  const hashedPassword = await bcrypt.hash(password, 10);

  // Generar token de verificación y expiración
  const verificationToken = generateVerificationToken();
  const tokenExpiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 horas

  const result = await prisma.$transaction(async (tx) => {
    const credentials = await tx.credentialUser.create({
      data: {
        email,
        password: hashedPassword,
        document: Number(document),
        emailVerified: false,
        verificationToken,
        tokenExpiresAt,
      },
    });

    const rol = await tx.rol.findFirst({ where: { rol_name: "Especialista" } });
    if (!rol)
      throw new DomainError(ErrorCode.UNKNOWN, "Rol 'Especialista' no encontrado");

    const user = await tx.user.create({
      data: {
        firstname,
        second_firstname,
        lastname,
        second_lastname,
        document_type,
        phone,
        credential_users_idcredential_users: credentials.id,
        rol_idrol: rol.id,
        birthdate: new Date(),
        gender: "Otro",
        sex: "Otro",
        language: "Espanol",
      },
    });

    // Crear registro en spec_data (puedes ajustar los campos según tu lógica de negocio)
    const specData = await tx.specData.create({
      data: {
        biography: "",
        picture: Buffer.from(""),
        cv: Buffer.from(""),
        exp_lab: "",
        educational_certificates: Buffer.from(""),
        degrees: Buffer.from(""),
        working_experience: "",
      },
    });

    // Crear registro en especialista
    await tx.specialist.create({
      data: {
        spec_data_idspec_data: specData.id,
        User_idUser: user.id,
        User_credential_users_idcredential_users: credentials.id,
        User_rol_idrol: rol.id,
      },
    });

    return { user, credentials };
  });

  //* Enviar email de verificación con botón
  await sendVerificationToken(
    email,
    verificationToken,
    `${firstname} ${lastname}`
  );

  return res.status(HttpStatus.CREATED).json({
    message: Message.USER_CREATED,
    user: {
      id: result.user.id,
      email: email,
      firstname: firstname,
      lastname: lastname,
      emailVerified: false,
    },
    nextStep: "Revisa tu email y haz clic en el enlace de verificación",
  });
};
