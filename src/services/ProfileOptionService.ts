import { ProfileOptionRepository } from "../repositories/ProfileOptionRepository";
import { ProfileOption } from "../entities/ProfileOption";
import { HttpError } from "../config/http.error";
import { HttpStatus } from "../config/HttpStatus";
import { AppDataSource } from "../config/data-source";
import { DeleteProfileOptionsDto } from "../interfaces/profile-options";

export class ProfileOptionService {
  private profileOptionRepository: ProfileOptionRepository;

  constructor(profileOptionRepository: ProfileOptionRepository) {
    this.profileOptionRepository = profileOptionRepository;
  }

  async getProfileOptions(): Promise<ProfileOption[]> {
    return await this.profileOptionRepository.findAll();
  }

  async findById(id: string): Promise<ProfileOption | null> {
    // Busco una relación específica entre perfil y opción. Si no la encuentro, informo al cliente con un 404.
    const profileOption = await this.profileOptionRepository.findById(id);
    if (!profileOption) {
      throw new HttpError("Opción de perfil no encontrada", HttpStatus.NOT_FOUND);
    }
    return profileOption;
  }

  async create(data: { profileOptions: Partial<ProfileOption>[] }): Promise<ProfileOption[]> {
    try {
      // Opté por usar una transacción aquí para que la creación masiva de opciones sea atómica; 
      // o se guardan todas correctamente o no se guarda ninguna, manteniendo la consistencia.
      return await AppDataSource.manager.transaction(async (manager) => {
        
        const newProfileOptions = data.profileOptions.map(option => 
          manager.create(ProfileOption, option)
        );

        const savedOptions = await manager.save(ProfileOption, newProfileOptions);

        return savedOptions;
      });
    } catch (_) {
      // Capturo cualquier fallo en la transacción y lo transformo en un error controlado.
      throw new HttpError("Error al registrar las opciones de perfil", HttpStatus.BAD_REQUEST);
    }
  }

  async update(id: string, data: Partial<ProfileOption>): Promise<ProfileOption | null> {
    // Verifico existencia antes de actualizar. Me gusta ser explícito con estas validaciones de negocio.
    const profileOption = await this.profileOptionRepository.findById(id);
    if (!profileOption) {
      throw new HttpError("Opción de perfil no encontrada", HttpStatus.NOT_FOUND);
    }
    return await this.profileOptionRepository.update(id, data);
  }

  async delete(data: DeleteProfileOptionsDto): Promise<string[]> {
  try {
    // También manejo la eliminación masiva dentro de una transacción por seguridad e integridad referencial.
    return await AppDataSource.manager.transaction(async (manager) => {
      
      await manager.delete(ProfileOption, data.options);

      return data.options;
    });
  } catch (error) {
    throw new HttpError("Error al procesar la eliminación de las opciones de perfil", HttpStatus.BAD_REQUEST);
  }
}
}
