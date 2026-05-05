import { AppDataSource } from "../config/data-source";
import { ProfileOption } from "../entities/ProfileOption";

export class ProfileOptionRepository {
  private repository = AppDataSource.getRepository(ProfileOption);

  async findAll(): Promise<ProfileOption[]> {
    return await this.repository.find({
      relations : {
        option : true,
        profile : true
      },
      select : {
        profile : {
          id : true,
          name : true,
          description : true,
        }
      }
    });
  }

  async findById(id: string): Promise<ProfileOption | null> {
    if (id) {
      return await this.repository.findOne({ where: { id } });
    }
    return null;
  }

  async create(data: Partial<ProfileOption>): Promise<ProfileOption> {
    const newProfileOption = this.repository.create(data);
    return await this.repository.save(newProfileOption);
  }

  async update(id: string, data: Partial<ProfileOption>): Promise<ProfileOption | null> {
    if (data !== undefined) {
      await this.repository.update(id, data);
    }
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
