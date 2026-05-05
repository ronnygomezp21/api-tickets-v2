import { ProfileRepository } from "../repositories/ProfileRepository";
import { Profile } from "../entities/Profile";
import { HttpError } from "../config/http.error";
import { HttpStatus } from "../config/HttpStatus";

export class ProfileService {
  private profileRepository: ProfileRepository;

  constructor(profileRepository: ProfileRepository) {
    // Uso inyección de dependencias para poder sustituir este repositorio fácilmente por un mock en los tests.
    this.profileRepository = profileRepository;
  }

  async getProfiles(): Promise<Profile[]> {
    // Recupero la lista completa de perfiles para que el frontend pueda mostrarlos, por ejemplo, en un select.
    return await this.profileRepository.findAll();
  }

  async findById(id: string): Promise<Profile | null> {
    // Busco el perfil. Si no está en mi DB, notifico la ausencia con un error 404.
    const profile = await this.profileRepository.findById(id);
    if (!profile) {
      throw new HttpError("Perfil no encontrado", HttpStatus.NOT_FOUND);
    }
    return profile;
  }

  async create(data: Partial<Profile>): Promise<Profile> {
    // Creo un nuevo perfil. Decidí mantener esta operación lo más atómica posible.
    return await this.profileRepository.create(data);
  }

  async update(id: string, data: Partial<Profile>): Promise<Profile | null> {
    // Verifico que el perfil exista antes de intentar aplicar los cambios.
    await this.findById(id);
    return await this.profileRepository.update(id, data);
  }

  async delete(id: string): Promise<void> {
    // Valido la existencia del registro antes de ejecutar el borrado en el repositorio.
    await this.findById(id);
    await this.profileRepository.delete(id);
  }
}
