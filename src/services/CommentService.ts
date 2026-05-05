import { CommentRepository } from "../repositories/CommentRepository";
import { TicketRepository } from "../repositories/TicketRepository";
import { Comment } from "../entities/Comment";
import { HttpError } from "../config/http.error";
import { HttpStatus } from "../config/HttpStatus";

export class CommentService {
  private commentRepository: CommentRepository;
  private ticketRepository: TicketRepository;

  constructor(commentRepository: CommentRepository, ticketRepository: TicketRepository) {
    // Inyecto ambos repositorios para poder interactuar con los tickets y sus comentarios de forma desacoplada.
    this.commentRepository = commentRepository;
    this.ticketRepository = ticketRepository;
  }

  async getCommentsByTicketId(ticketId: string): Promise<Comment[]> {
    // Antes de buscar comentarios, verifico que el ticket pertenezca a la base de datos para evitar consultas en vano.
    const ticket = await this.ticketRepository.findById(ticketId);
    if (!ticket) {
      throw new HttpError("Ticket no encontrado", HttpStatus.NOT_FOUND);
    }
    // Retorno todos los comentarios asociados a este ticket específico.
    return await this.commentRepository.findByTicketId(ticketId);
  }

  async create(data: Partial<Comment>): Promise<Comment> {
    // Me aseguro de que el ticket al que se quiere comentar exista realmente.
    const ticket = await this.ticketRepository.findById(data.ticket_id!);
    if (!ticket) {
      throw new HttpError("Ticket no encontrado", HttpStatus.NOT_FOUND);
    }
    // Procedo a registrar el comentario una vez validada la existencia del ticket.
    return await this.commentRepository.create(data);
  }
}
