import { OptionRepository } from "../repositories/OptionRepository";
import { Option } from "../entities/Option";
import { HttpError } from "../config/http.error";
import { HttpStatus } from "../config/HttpStatus";

export class OptionService {
  private optionRepository: OptionRepository;

  constructor(optionRepository: OptionRepository) {
    // Aplico la inyección de dependencias para mantener el código testeable y modular.
    this.optionRepository = optionRepository;
  }

  async getOptions(): Promise<Option[]> {
    // Obtengo todas las opciones de mi repositorio de forma directa.
    return await this.optionRepository.findAll();
  }

  async findById(id: string): Promise<Option | null> {
    // Busco una opción por su ID. Si el resultado es nulo, lanzo una excepción HTTP controlada.
    const option = await this.optionRepository.findById(id);
    if (!option) {
      throw new HttpError("Opción no encontrada", HttpStatus.NOT_FOUND);
    }
    return option;
  }

  async create(data: Partial<Option>): Promise<Option> {
    // Registro una nueva opción en el sistema.
    return await this.optionRepository.create(data);
  }

  async update(id: string, data: Partial<Option>): Promise<Option | null> {
    // Me aseguro de que la opción exista antes de intentar modificar sus valores.
    await this.findById(id);
    return await this.optionRepository.update(id, data);
  }

  async delete(id: string): Promise<void> {
    // Valido la existencia del registro antes de proceder con su eliminación definitiva.
    await this.findById(id);
    await this.optionRepository.delete(id);
  }
}
