// src/shared/middleware/errorHandler.ts

import { NextFunction, Request, Response } from "express";
import { mapErrorToHttp } from "../errors/errorMapper";

export function errorHandler(err: unknown, req: Request, res: Response, next: NextFunction) {
  const { status, message, code } = mapErrorToHttp(err);

  res.status(status).json({
    success: false,
    code,
    message,
  });
}