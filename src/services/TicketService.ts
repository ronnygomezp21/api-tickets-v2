import { TicketRepository } from "../repositories/TicketRepository";
import { Ticket } from "../entities/Ticket";
import { HttpError } from "../config/http.error";
import { HttpStatus } from "../config/HttpStatus";
import { AppDataSource } from "../config/data-source";
import { Assignment } from "../entities/Assignment";
import { IPayload } from "../interfaces/IPayload";
import { ProfileRepository } from "../repositories/ProfileRepository";

export class TicketService {
  private ticketRepository: TicketRepository;
  private profileRepository: ProfileRepository;

  constructor() {
    // Aquí inicializo mi repositorio. Decidí no usar inyección por constructor en esta clase específica
    // para mantener la simplicidad, ya que el servicio está fuertemente ligado a TicketRepository.
    this.ticketRepository = new TicketRepository();
    this.profileRepository = new ProfileRepository();
  }

  public async getTickets(currentUser : IPayload): Promise<Ticket[]> {
    // Obtengo todos los tickets registrados haciendo uso del repositorio.
    const profile = await this.profileRepository.findById(currentUser.profile_id)
    
    if(profile!.name === 'SOPORTE'){
      return await this.ticketRepository.findAll();
    }

    return await this.ticketRepository.findAll(currentUser.id);
  }

  public async getTicketById(id: string): Promise<Ticket> {
    // Busco un ticket específico. Si no existe, lanzo un error 404 para informar al cliente.
    const ticket = await this.ticketRepository.findById(id);
    
    if (!ticket) {
      throw new HttpError("Ticket no encontrado", HttpStatus.NOT_FOUND);
    }
    
    return ticket;
  }

  public async createTicket(data: Partial<Ticket>): Promise<Ticket> {
    // Registro un nuevo ticket. Confío en que los datos ya vienen validados desde la capa anterior.
    return await this.ticketRepository.create(data);
  }

  public async updateTicket(id: string, data: Partial<Ticket>, currentUserId: string): Promise<Partial<Ticket>> {
    // Decidí implementar una transacción aquí para asegurar que la actualización del ticket
    // y la creación del registro de asignación (Assignment) ocurran de forma atómica.
    return await AppDataSource.transaction(async (manager) => {

      const existingTicket = await manager.findOne(Ticket, { where: { id } });
      
      if (!existingTicket) {
        throw new HttpError("Ticket no encontrado", HttpStatus.NOT_FOUND);
      }

      // Implementé esta validación para evitar que un ticket que ya está en proceso o resuelto 
      // vuelva a un estado 'OPEN', manteniendo la integridad del flujo de trabajo.
      if (data.status === "OPEN" && (existingTicket.status === "IN_PROGRESS" || existingTicket.status === "RESOLVED" || existingTicket.status === "REJECTED")) {
        throw new HttpError("El ticket no puede pasar al estado OPEN", HttpStatus.BAD_REQUEST);
      }

      // Si el estado no cambia y el usuario asignado es el mismo, retorno los datos actuales
      // para evitar actualizaciones innecesarias en la base de datos.
      if (data.status === existingTicket.status && existingTicket.assigned_to === currentUserId) {
       return {
         id: existingTicket.id,
         status: existingTicket.status,
         updated_at: existingTicket.updated_at,
       };
    }

      data.assigned_to = currentUserId;

      // Creo un registro en la tabla de asignaciones para llevar el historial de quién tomó el ticket.
      const assignment = manager.create(Assignment, {
        user_id: currentUserId,
        ticket_id: id
      });

      await manager.save(Assignment, assignment);
      await manager.update(Ticket, id, data);

      const ticket = await manager.findOne(Ticket, { where: { id } }) as Ticket;

      const newDataTicket = {
        id: ticket.id,
        status: ticket.status,
        updated_at: ticket.updated_at,
      }
      
      return newDataTicket;
    });
  }

  public async deleteTicket(id: string): Promise<void> {
    // Antes de borrar, verifico si el ticket existe. No quiero intentar eliminar algo que no está.
    const existingTicket = await this.ticketRepository.findById(id);
    
    if (!existingTicket) {
      throw new HttpError("Ticket no encontrado", HttpStatus.NOT_FOUND);
    }
    
    await this.ticketRepository.delete(id);
  }
}
