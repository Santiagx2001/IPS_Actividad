// src/shared/errors/errorMapper.ts

import { DomainError } from "./DomainError";
import { ErrorCode } from "../constants";
import { Message } from "../constants";
import { HttpStatus } from "../constants";

export function mapErrorToHttp(error: unknown) {
  if (!(error instanceof DomainError)) {
    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      message: Message.SERVER_ERROR,
      code: ErrorCode.UNKNOWN,
    };
  }

  switch (error.code) {
    case ErrorCode.CREDENTIAL_NOT_FOUND:
      return {
        status: HttpStatus.NOT_FOUND,
        message: Message.CREDENTIAL_NOT_FOUND,
        code: error.code,
      };
    case ErrorCode.USER_NOT_FOUND:
      return {
        status: HttpStatus.NOT_FOUND,
        message: Message.USER_NOT_FOUND,
        code: error.code,
      };
    case ErrorCode.NOT_A_SPECIALIST:
      return {
        status: HttpStatus.UNAUTHORIZED,
        message: Message.NOT_A_SPECIALIST,
        code: error.code,
      };
    case ErrorCode.SPECIALIST_RECORD_NOT_FOUND:
      return {
        status: HttpStatus.NOT_FOUND,
        message: Message.SPECIALIST_RECORD_NOT_FOUND,
        code: error.code,
      };

    case ErrorCode.EMAIL_NOT_VERIFIED:
      return {
        status: HttpStatus.UNAUTHORIZED,
        message: Message.EMAIL_NOT_VERIFIED,
        code: error.code,
      };

    case ErrorCode.INVALID_PASSWORD:
      return {
        status: HttpStatus.UNAUTHORIZED,
        message: Message.INVALID_PASSWORD,
        code: error.code,
      };

    case ErrorCode.EMAIL_ALREADY_EXISTS:
      return {
        status: HttpStatus.CONFLICT,
        message: Message.EMAIL_ALREADY_EXISTS,
        code: error.code,
      };
    case ErrorCode.DOCUMENT_ALREADY_EXISTS:
      return {
        status: HttpStatus.CONFLICT,
        message: Message.DOCUMENT_ALREADY_EXISTS,
        code: error.code,
      };

    case ErrorCode.VALIDATION_ERROR:
      return {
        status: HttpStatus.BAD_REQUEST,
        message: Message.VALIDATION_ERROR,
        code: error.code,
      };

    default:
      return {
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        message: Message.SERVER_ERROR,
        code: ErrorCode.UNKNOWN,
      };
  }
}
