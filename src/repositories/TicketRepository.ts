import { AppDataSource } from "../config/data-source";
import { Ticket } from "../entities/Ticket";

export class TicketRepository {
  private repository = AppDataSource.getRepository(Ticket);

  public async findAll(currentUserId? : string): Promise<Ticket[]> {
    return await this.repository.find(
      {
        relations : {
          user : true, 
          assignee : true
        },
        select : {
          id: true,
          title : true,
          description: true,
          status: true,
          priority : true,
          user: {
            name : true
          },
          assignee: {
            id : true,
            name : true
          }
        },
        where : {
          ...(currentUserId ? { user_id: currentUserId } : {})
        },
        order: {
          created_at: 'DESC'
        }
      }
    );
  }

  public async findById(id: string): Promise<Ticket | null> {
    return await this.repository.findOne({ where: { id } });
  }

  public async create(data: Partial<Ticket>): Promise<Ticket> {
    const newTicket = this.repository.create(data);
    return await this.repository.save(newTicket);
  }

  public async update(id: string, data: Partial<Ticket>): Promise<Ticket | null> {
    await this.repository.update(id, data);
    return this.findById(id);
  }

  public async delete(id: string): Promise<void> {
    await this.repository.delete(id);
  }
}
