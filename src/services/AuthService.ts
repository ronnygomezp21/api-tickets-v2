import { ILoginRequest, IRegisterRequest } from "../interfaces/auth.interface";
import { UserRepository } from "../repositories/UserRepository";
import { HttpError } from "../config/http.error";
import { HttpStatus } from "../config/HttpStatus";
import { comparePassword, encryptPassword } from "../utils/bcrypt";
import { AppDataSource } from "../config/data-source";
import { Profile } from "../entities/Profile";
import { generateAuthToken } from "../middlewares/auth.middleware";

/**
 * Servicio de Autenticación
 * Me encargo de gestionar el acceso de los usuarios y el registro de nuevos perfiles.
 * Implemento lógica de validación de credenciales y generación de tokens JWT.
 */
export class AuthService {
  private userRepository: UserRepository;
  private profileRepository = AppDataSource.getRepository(Profile);

  constructor() {
    // Inicializo el repositorio en el constructor para evitar el uso excesivo de inyección de dependencias 
    // en este módulo, que es bastante directo y nuclear para la autenticación.
    this.userRepository = new UserRepository();
  }

  public async login(data: ILoginRequest) {
    // Busco al usuario por email para verificar si existe en mi base de datos.
    const user = await this.userRepository.findByEmail(data.email);

    // Si no lo encuentro o la contraseña no coincide, lanzo un error 401. 
    // Decidí usar un mensaje genérico por seguridad, para no dar pistas de qué falló exactamente.
    if (!user || !(await comparePassword(data.password, user.password))) {
      throw new HttpError("Credenciales incorrectas", HttpStatus.UNAUTHORIZED);
    }

    // Una vez validado, genero un token JWT. Incluyo los datos necesarios para que el 
    // frontend pueda manejar el estado del usuario sin exponer información sensible.
    const token = generateAuthToken({
      id: user.id,
      name: user.name,
      email: user.email,
      profile_id: user.profile.id
    });

    const { password, profile_id, ...userWithoutPassword } = user;

    return {
      ...userWithoutPassword,
      token
    };
  }

  public async register(data: IRegisterRequest){
    // Verifico si el correo ya está en uso antes de proceder con el registro.
    const existingUser = await this.userRepository.findByEmail(data.email);

    if (existingUser) {
      throw new HttpError("El correo electrónico ya se encuentra registrado", HttpStatus.CONFLICT);
    }

    // Busco el perfil 'CLIENTE' por defecto. Si no existe, considero que es un error crítico de configuración.
    const profile = await this.profileRepository.findOneBy({ name: "CLIENTE" });
    if (!profile) {
      throw new HttpError("Perfil CLIENTE no encontrado", HttpStatus.INTERNAL_SERVER_ERROR);
    }

    // Encripto la contraseña usando bcrypt antes de persistirla para asegurar la integridad de los datos.
    const hashedPassword = await encryptPassword(data.password);

    const savedUser = await this.userRepository.saveUser({
      ...data,
      password: hashedPassword,
      profile: profile
    });

    // Al retornar el usuario, me aseguro de excluir el campo password para que nunca viaje hacia el cliente.
    const { password, profile_id,  ...userWithoutPassword } = savedUser;
    return userWithoutPassword;
  }
}
