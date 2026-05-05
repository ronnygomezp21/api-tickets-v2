import { Response } from "express";
import { HttpStatus } from "../config/HttpStatus";
import { IHttpResponse } from "../interfaces/IHttpResponse";

export class HttpResponse {
  public Error(httpResponse: IHttpResponse): Response {
    const statusCode = httpResponse.statusCode ?? HttpStatus.INTERNAL_SERVER_ERROR;
    const data = httpResponse.data !== undefined ? httpResponse.data : null;

    return httpResponse.res.status(statusCode).json({
      statusCode: statusCode,
      message: httpResponse.message,
      data: data
    });
  }

  public Success(httpResponse: IHttpResponse): Response {
    const statusCode = httpResponse.statusCode ?? HttpStatus.OK;
    const message = httpResponse.message ?? "Operación exitosa";
    const data = httpResponse.data ?? null;

    return httpResponse.res.status(statusCode).json({
      statusCode: statusCode,
      message: message,
      data: data
    });
  }
}
