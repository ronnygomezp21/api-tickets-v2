export interface IPayload {
  id: string;
  name: string;
  email: string;
  profile_id: string;
  // Campos estándar de JWT que se agregarán automáticamente (opcional agregarlos a la interfaz):
  // iat?: number; // Fecha de emisión
  // exp?: number; // Fecha de expiración
}
