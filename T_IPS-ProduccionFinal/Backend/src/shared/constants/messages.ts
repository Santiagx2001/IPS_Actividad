// src/shared/constants/messages.ts

export enum Message {
    INVALID_TOKEN = "Token inválido o expirado.",
    USER_CREATED = "Usuario creado correctamente.",
    USER_NOT_FOUND = "El usuario no existe.",
    UNAUTORIZED = "No tienes permisos para acceder a este recurso.",
    SERVER_ERROR = "Ha ocurrido un error inesperado. Intenta nuevamente mas tarde.",

    // Login Specialist
    CREDENTIAL_NOT_FOUND = "Usuario no encontrado o credenciales inválidas.",
    EMAIL_NOT_VERIFIED = "Debes verificar la bandeja de entrada de tu correo personal.",
    NOT_A_SPECIALIST = "El usuario no es un especialista.",
    SPECIALIST_RECORD_NOT_FOUND = "No se encontró registro de especialista.",
    INVALID_PASSWORD = "Contraseña incorrecta.",

    // Register Specialist
    EMAIL_ALREADY_EXISTS = "El correo ya esta registrado.",
    DOCUMENT_ALREADY_EXISTS = "El documento ya esta registrado.",
    VALIDATION_ERROR = "Los datos enviados no son validos."
}
