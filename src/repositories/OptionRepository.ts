import { AppDataSource } from "../config/data-source";
import { Option } from "../entities/Option";

export class OptionRepository {
  private repository = AppDataSource.getRepository(Option);

  async findAll(): Promise<Option[]> {
    return await this.repository.find(
      {
        relations: {
          module: true,
        }
      }
    );
  }

  async findById(id: string): Promise<Option | null> {
    if (id) {
      return await this.repository.findOne({ where: { id }});
    }
    return null;
  }

  async create(data: Partial<Option>): Promise<Option> {
    const newOption = this.repository.create(data);
    return await this.repository.save(newOption);
  }

  async update(id: string, data: Partial<Option>): Promise<Option | null> {
    if(data != undefined){
      await this.repository.update(id, data);
    }
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
