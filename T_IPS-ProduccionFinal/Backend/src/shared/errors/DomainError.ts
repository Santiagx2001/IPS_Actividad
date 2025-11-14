// src/shared/errors/DomainError.ts

import { ErrorCode } from "../constants";

export class DomainError extends Error {
    public readonly code: ErrorCode;

    constructor(code: ErrorCode, message?: string){
        super(message || code);
        this.code = code;
    }
}