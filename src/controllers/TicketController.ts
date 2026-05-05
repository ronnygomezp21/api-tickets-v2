import { Request, Response } from "express";
import { TicketService } from "../services/TicketService";
import { HttpResponse } from "../utils/httpResponse";

export class TicketController {
  private ticketService: TicketService;
  private httpResponse: HttpResponse;

  constructor() {
    this.ticketService = new TicketService();
    this.httpResponse = new HttpResponse();
  }

  public async getTickets(req: Request, res: Response) {
    const tickets = await this.ticketService.getTickets(req.auth.user);
    return this.httpResponse.Success({ res, data: tickets });
  }

  public async getTicketById(req: Request, res: Response) {
    const ticket = await this.ticketService.getTicketById(req.params.id as string);
    return this.httpResponse.Success({ res, data: ticket });
  }

  public async createTicket(req: Request, res: Response) {
    const ticket = await this.ticketService.createTicket(req.body);
    return this.httpResponse.Success({ res, data: ticket });
  }

  public async updateTicket(req: Request, res: Response) {
    const ticket = await this.ticketService.updateTicket(req.params.id as string, req.body, req.auth.user.id);
    return this.httpResponse.Success({ res, data: ticket });
  }

  public async deleteTicket(req: Request, res: Response) {
    await this.ticketService.deleteTicket(req.params.id as string);
    return this.httpResponse.Success({ res, data: null });
  }
}
