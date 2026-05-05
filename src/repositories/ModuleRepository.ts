import { AppDataSource } from "../config/data-source";
import { Module } from "../entities/Module";

export class ModuleRepository {
  private repository = AppDataSource.getRepository(Module);

  async findAll() : Promise<Module[]> {
    const modules = await this.repository.find();
    return modules;
  }
  
  async create(data: Partial<Module>): Promise<Module> {
    const newModule = this.repository.create(data);
    return await this.repository.save(newModule);
  }

  async update(id: string, data: Partial<Module>): Promise<Module | null> {
    await this.repository.update(id, data);
    return this.findById(id);
  }

  async findById(id: string): Promise<Module | null> {
    if(id){
      return await this.repository.findOne({ where: { id }});
    }
    return null;
  }

  async delete(id: string): Promise<void> {
    await this.repository.update(id, { active: false });
  }
}
