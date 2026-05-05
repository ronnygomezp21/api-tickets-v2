import { Request, Response } from "express";
import { HttpResponse } from "../utils/httpResponse";
import { CommentService } from "../services/CommentService";
import { CommentRepository } from "../repositories/CommentRepository";
import { TicketRepository } from "../repositories/TicketRepository";

export class CommentController {
  private httpResponse: HttpResponse;
  private commentService: CommentService;

  constructor() {
    this.httpResponse = new HttpResponse();
    const commentRepository = new CommentRepository();
    const ticketRepository = new TicketRepository();
    this.commentService = new CommentService(commentRepository, ticketRepository);
  }

  public async getCommentsByTicketId(req: Request, res: Response) {
    const { id } = req.params;
    const result = await this.commentService.getCommentsByTicketId(id as string);
    return this.httpResponse.Success({ res, data: result });
  }

  public async create(req: Request, res: Response) {
    const data = {
      ...req.body,
      user_id: req.auth.user.id
    };
    const result = await this.commentService.create(data);
    return this.httpResponse.Success({ res, data: result });
  }
}
