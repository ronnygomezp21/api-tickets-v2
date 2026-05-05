import { UserRepository } from "../repositories/UserRepository";
import { User } from "../entities/User";
import { HttpError } from "../config/http.error";
import { HttpStatus } from "../config/HttpStatus";
import { encryptPassword } from "../utils/bcrypt";

/**
 * UserService
 * Gestiona los procesos de usuarios.
 * Implementa el patrón de inyección de dependencias para facilitar pruebas unitarias.
 */

export class UserService {
  private userRepository: UserRepository;

  constructor(userRepository: UserRepository) {
    // Aquí implementé el patrón de Inyección de Dependencias. Esto me permite pasar un mock 
    // del repositorio fácilmente cuando escribo las pruebas unitarias.
    this.userRepository = userRepository;
  }

  async getUsers(): Promise<Partial<User>[]> {
    // Obtengo la lista de todos los usuarios registrados.
    const users = await this.userRepository.findAll();
    // Decidí mapear el resultado para excluir la contraseña. Nunca debemos exponer hashes en mis endpoints de lectura.
    return users.map(({ password, ...user }) => user);
  }

  async findById(id: string): Promise<User | null> {
    // Verifico si el usuario solicitado existe para evitar retornos vacíos inesperados.
    const user = await this.userRepository.findById(id);
    if (!user) {
      // Lanzo una clase de error personalizada (HttpError) para que el middleware central de manejo de errores
      // la capture y devuelva el código de estado adecuado (404 en este caso).
      throw new HttpError("Usuario no encontrado", HttpStatus.NOT_FOUND);
    }
    return user;
  }

  async create(data: Partial<User>): Promise<Partial<User>> {
    // Antes de crear un usuario, me aseguro de que el correo electrónico sea único en mi sistema.
    const emailExists = await this.userRepository.findByEmail(data.email as string);
    if (emailExists) {
      throw new HttpError("El correo electrónico ya se encuentra registrado", HttpStatus.BAD_REQUEST);
    }

    // Cifrar contraseña (Seguridad: Se utiliza salt para prevenir ataques de diccionario)
    data.password = await encryptPassword(data.password as string);

    // Persisto el nuevo usuario haciendo uso del repositorio inyectado.
    const createdUser = await this.userRepository.saveUser(data);
    
    // Retorno el objeto creado sin el campo sensible de la contraseña.
    const { password, ...userWithoutPassword } = createdUser;
    
    return userWithoutPassword;
  }

  async update(id: string, data: Partial<User>): Promise<User | null> {
    // Primero compruebo que el usuario a actualizar realmente exista en mi base de datos.
    await this.findById(id);
    // Realizo la actualización delegando la lógica de persistencia al repositorio.
    return await this.userRepository.update(id, data);
  }

  async delete(id: string): Promise<void> {
    // Me aseguro de que el usuario exista antes de proceder con el borrado físico.
    await this.findById(id);
    await this.userRepository.delete(id);
  }
}
