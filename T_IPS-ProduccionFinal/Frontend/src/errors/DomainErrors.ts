// src/errors/DomainErrors.ts

// Tipos de errores posibles
export type ErrorType = 'Validation' | 'Conflict' | 'NotFound' | 'Unauthorized' | 'Forbidden' | 'Internal';

// Estructura de un error de dominio
interface DomainError {
  code: string;
  message: string;
  type: ErrorType;
}

// Catálogo de errores de dominio
export const Errors = {
  BaseQuestion: {
    InvalidId: {
      code: 'BASE_QUESTION_INVALID_ID',
      message: 'El ID de la pregunta base no es válido',
      type: 'Validation' as ErrorType
    },
    NotFound: {
      code: 'BASE_QUESTION_NOT_FOUND',
      message: 'La pregunta base no fue encontrada',
      type: 'NotFound' as ErrorType
    }
  },
  
  User: {
    InvalidEmail: {
      code: 'USER_INVALID_EMAIL',
      message: 'El correo electrónico no es válido',
      type: 'Validation' as ErrorType
    },
    InvalidPassword: {
      code: 'USER_INVALID_PASSWORD',
      message: 'La contraseña no cumple con los requisitos mínimos',
      type: 'Validation' as ErrorType
    },
    EmailAlreadyExists: {
      code: 'USER_EMAIL_EXISTS',
      message: 'Ya existe un usuario con este correo electrónico',
      type: 'Conflict' as ErrorType
    },
    NotFound: {
      code: 'USER_NOT_FOUND',
      message: 'El usuario no fue encontrado',
      type: 'NotFound' as ErrorType
    },
    InvalidCredentials: {
      code: 'USER_INVALID_CREDENTIALS',
      message: 'Credenciales inválidas',
      type: 'Unauthorized' as ErrorType
    }
  },
  
  Specialist: {
    NotFound: {
      code: 'SPECIALIST_NOT_FOUND',
      message: 'El especialista no fue encontrado',
      type: 'NotFound' as ErrorType
    },
    InvalidSpecialty: {
      code: 'SPECIALIST_INVALID_SPECIALTY',
      message: 'La especialidad del especialista no es válida',
      type: 'Validation' as ErrorType
    },
    AlreadyExists: {
      code: 'SPECIALIST_EXISTS',
      message: 'Ya existe un especialista con este correo electrónico',
      type: 'Conflict' as ErrorType
    }
  },
  
  Appointment: {
    NotFound: {
      code: 'APPOINTMENT_NOT_FOUND',
      message: 'La cita no fue encontrada',
      type: 'NotFound' as ErrorType
    },
    InvalidDate: {
      code: 'APPOINTMENT_INVALID_DATE',
      message: 'La fecha de la cita no es válida',
      type: 'Validation' as ErrorType
    },
    AlreadyBooked: {
      code: 'APPOINTMENT_ALREADY_BOOKED',
      message: 'La cita ya ha sido reservada',
      type: 'Conflict' as ErrorType
    },
    PastDate: {
      code: 'APPOINTMENT_PAST_DATE',
      message: 'No se pueden crear citas en fechas pasadas',
      type: 'Validation' as ErrorType
    },
    InvalidStatus: {
      code: 'APPOINTMENT_INVALID_STATUS',
      message: 'El estado de la cita no es válido',
      type: 'Validation' as ErrorType
    }
  },
  
  ClinicalHistory: {
    NotFound: {
      code: 'CLINICAL_HISTORY_NOT_FOUND',
      message: 'La historia clínica no fue encontrada',
      type: 'NotFound' as ErrorType
    },
    InvalidPatient: {
      code: 'CLINICAL_HISTORY_INVALID_PATIENT',
      message: 'El paciente no es válido para esta historia clínica',
      type: 'Validation' as ErrorType
    },
    AlreadyExists: {
      code: 'CLINICAL_HISTORY_EXISTS',
      message: 'Ya existe una historia clínica para este paciente',
      type: 'Conflict' as ErrorType
    }
  },
  
  Authentication: {
    TokenExpired: {
      code: 'AUTH_TOKEN_EXPIRED',
      message: 'El token de autenticación ha expirado',
      type: 'Unauthorized' as ErrorType
    },
    InvalidToken: {
      code: 'AUTH_INVALID_TOKEN',
      message: 'El token de autenticación no es válido',
      type: 'Unauthorized' as ErrorType
    },
    Unauthorized: {
      code: 'AUTH_UNAUTHORIZED',
      message: 'No estás autorizado para realizar esta acción',
      type: 'Unauthorized' as ErrorType
    },
    SessionExpired: {
      code: 'AUTH_SESSION_EXPIRED',
      message: 'Tu sesión ha expirado, por favor inicia sesión nuevamente',
      type: 'Unauthorized' as ErrorType
    }
  },
  
  Authorization: {
    Forbidden: {
      code: 'AUTHZ_FORBIDDEN',
      message: 'No tienes permisos para acceder a este recurso',
      type: 'Forbidden' as ErrorType
    },
    InsufficientRole: {
      code: 'AUTHZ_INSUFFICIENT_ROLE',
      message: 'Tu rol no tiene permisos suficientes para esta acción',
      type: 'Forbidden' as ErrorType
    }
  },
  
  General: {
    Unexpected: {
      code: 'GENERAL_UNEXPECTED',
      message: 'Ha ocurrido un error inesperado',
      type: 'Internal' as ErrorType
    },
    ServiceUnavailable: {
      code: 'GENERAL_SERVICE_UNAVAILABLE',
      message: 'El servicio no está disponible en este momento',
      type: 'Internal' as ErrorType
    },
    NetworkError: {
      code: 'GENERAL_NETWORK_ERROR',
      message: 'Error de red al intentar conectar con el servidor',
      type: 'Internal' as ErrorType
    }
  }
};

export default Errors;