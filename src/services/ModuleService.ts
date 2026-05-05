import { ModuleRepository } from "../repositories/ModuleRepository";
import { Module } from "../entities/Module";
import { HttpError } from "../config/http.error";

export class ModuleService {
  private moduleRepository: ModuleRepository;

  constructor(moduleRepository: ModuleRepository) {
    // Opté por inyectar el repositorio aquí para desacoplar el servicio de la persistencia directa de datos.
    this.moduleRepository = moduleRepository;
  }

  async getModules() : Promise<Module[]> {
    // Recupero todos los módulos disponibles. No aplico filtros aquí porque quiero la lista completa para el mapeo.
    return await this.moduleRepository.findAll();
  }

  async findById(id: string): Promise<Module | null> {
    // Verifico si el módulo existe. Si no, lanzo un 404 para que el cliente sepa que el ID no es válido.
    const module = await this.moduleRepository.findById(id);
    if(!module){
      throw new HttpError("Modulo no encontrado", 404);
    }
    return module;
  }
  
  async create(data: Partial<Module>): Promise<Module> {
    // Creo un nuevo módulo. El repositorio se encarga de la persistencia directa.
    return await this.moduleRepository.create(data);
  }

  async update(id: string, data: Partial<Module>): Promise<Module | null> {
    // Antes de actualizar, me aseguro de que el módulo realmente exista invocando a mi propio método de búsqueda.
    await this.findById(id);
    return await this.moduleRepository.update(id, data);
  }

  async delete(id: string): Promise<void> {
    // Al igual que en el update, valido la existencia antes de intentar borrar físicamente el registro.
    await this.findById(id);
    return await this.moduleRepository.delete(id);
  }
}
