export class HttpError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode: number) {
    super(message); // Llamada obligatoria al constructor padre (Error)
    
    this.statusCode = statusCode;
    this.isOperational = true; // Por defecto los errores HTTP que lanzamos son operacionales

    // Captura el stack trace para depuración, excluyendo el constructor actual de la traza
    Error.captureStackTrace(this, this.constructor);
  }
}
