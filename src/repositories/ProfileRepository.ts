import { AppDataSource } from "../config/data-source";
import { Profile } from "../entities/Profile";

export class ProfileRepository {
  private repository = AppDataSource.getRepository(Profile);

  async findAll(): Promise<Profile[]> {
    return await this.repository.find();
  }

  async findById(id: string): Promise<Profile | null> {
    if (id) {
      const profile = await this.repository.findOne({ where: { id } });
      return profile;
    }
    return null;
  }

  async create(data: Partial<Profile>): Promise<Profile> {
    const newProfile = this.repository.create(data);
    return await this.repository.save(newProfile);
  }

  async update(id: string, data: Partial<Profile>): Promise<Profile | null> {
    if (data !== undefined) {
      await this.repository.update(id, data);
    }
    return this.findById(id);
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
