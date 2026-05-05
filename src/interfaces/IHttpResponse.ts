import { Response } from "express";
import { HttpStatus } from "../config/HttpStatus";

export interface IHttpResponse {
  readonly res: Response;
  statusCode?: HttpStatus;
  message?: string;
  data?: any;
}
