import { Request, Response, NextFunction } from "express";
import { HttpResponse } from "../utils/httpResponse";

export interface ICustomError extends Error {
  statusCode: number;
  code?: string;
}

export const errorMiddleware = (
  error: ICustomError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  let statusCode = error.statusCode;
  let message = error.message ?? 'Error interno del servidor.';

  if (error.code || error.name === 'QueryFailedError') {
    statusCode = 500;
    message = 'Error interno en el servidor.';
  }

  const responseHandler = new HttpResponse();

  responseHandler.Error({
    res,
    statusCode,
    message
  });
};
