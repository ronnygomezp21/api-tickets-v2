import { AppDataSource } from "../config/data-source";
import { User } from "../entities/User";
import { IRegisterRequest } from "../interfaces/auth.interface";

export class UserRepository {
  private repository = AppDataSource.getRepository(User);

  public async findByEmail(email: string): Promise<User | null> {
   if (!email) {
        return null; 
    }
    return await this.repository.findOne({ where: { email }, relations: { profile: { options: { option: true } } } });
  }

  public async saveUser(data: Partial<User>): Promise<User> {
    const newUser = this.repository.create(data);
    return await this.repository.save(newUser);
  }

  public async findById(id: string): Promise<User | null> {
   if (!id) {
        return null; 
    }
    return await this.repository.findOne({ where: { id }, relations: { profile: true } });
  }

  public async findAll(): Promise<User[]> {
    return await this.repository.find({ relations: { profile: true } });
  }

  public async update(id: string, data: Partial<User>): Promise<User | null> {
    if (data !== undefined) {
      await this.repository.update(id, data);
    }
    return this.findById(id);
  }

  public async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
