import { AppDataSource } from "../config/data-source";
import { Comment } from "../entities/Comment";

export class CommentRepository {
  private repository = AppDataSource.getRepository(Comment);

  async findByTicketId(ticket_id: string): Promise<Comment[]> {
    return await this.repository.find(
      { 
        where: { ticket_id }, 
        relations: { 
          user : {
            profile : true
          }
        },
        select : {
          id : true,
          content : true,
          ticket_id : true,
          user : {
            id : true,
            name : true,
            email : true,
            profile : {
              id : true,
              name : true,
            }
          },
        },
        order: {
          created_at: 'ASC'
        }
      }
    );
  }

  async create(data: Partial<Comment>): Promise<Comment> {
    const newComment = this.repository.create(data);
    return await this.repository.save(newComment);
  }
}
