import { Request, Response, NextFunction } from "express";
import { UserRepository } from "../repositories/UserRepository";
import { HttpError } from "../config/http.error";
import { HttpStatus } from "../config/HttpStatus";

export const validateRoleUpdateTicket = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const userId = req.auth.user.id;
  const userRepository = new UserRepository();
  
  const user = await userRepository.findById(userId);

  if (!user) {
    throw new HttpError("No autorizado", HttpStatus.UNAUTHORIZED);
  }

  const profileName = user.profile.name;

  if (profileName === "ADMIN" || profileName === "SOPORTE") {
    next();
    return;
  }

  if (profileName === "CLIENTE") {
    throw new HttpError("No está autorizado para realizar esta acción", HttpStatus.UNAUTHORIZED);
  }

  throw new HttpError("No autorizado", HttpStatus.UNAUTHORIZED);
};
