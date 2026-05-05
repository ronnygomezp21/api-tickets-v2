import { Request, Response, NextFunction } from "express";
import { ZodError, ZodObject } from "zod";
import { HttpError } from "../config/http.error";
import { HttpStatus } from "../config/HttpStatus";

export const validate = (schema: ZodObject) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      return next();
    } catch (error) {
      if (error instanceof ZodError) {
        const message =
          error.issues[0]?.message || "Datos de validación incorrectos";

        throw new HttpError(message, HttpStatus.BAD_REQUEST);
      }
      throw new HttpError(
        "Internal server error",
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  };
};
