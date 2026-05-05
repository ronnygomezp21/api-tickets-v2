import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { IPayload } from "../interfaces/IPayload";
import { HttpError } from "../config/http.error";
import { HttpStatus } from "../config/HttpStatus";

declare global {
  namespace Express {
    interface Request {
      auth: {
        user: IPayload;
      };
    }
  }
}
export const generateAuthToken = (payload: IPayload): string => {
  const secret = process.env.JWT_SECRET!;
  return jwt.sign(payload, secret, { expiresIn: "7d" });
};

export const verifyToken = (req: Request, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new HttpError("Token de acceso no proporcionado o formato inválido", HttpStatus.UNAUTHORIZED);
  }

  const token = authHeader.split(" ")[1];

  try {
    const secret = process.env.JWT_SECRET!;
    const payload = jwt.verify(token!, secret) as unknown as IPayload;
    
    req.auth = { user: payload };
    
    next();
  } catch (error) {
    throw new HttpError("Token invalido o expirado", HttpStatus.UNAUTHORIZED);
  }
};