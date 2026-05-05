import { TicketService } from "../../src/services/TicketService";
import { TicketRepository } from "../../src/repositories/TicketRepository";
import { HttpError } from "../../src/config/http.error";
import { AppDataSource } from "../../src/config/data-source";
import { Ticket, TicketStatus } from "../../src/entities/Ticket";

jest.mock("../../src/repositories/TicketRepository");
jest.mock("../../src/config/data-source", () => ({
  AppDataSource: {
    transaction: jest.fn()
  }
}));

describe("TicketService", () => {
  let ticketService: TicketService;
  let ticketRepositoryMock: jest.Mocked<TicketRepository>;

  beforeEach(() => {
    ticketRepositoryMock = new TicketRepository() as jest.Mocked<TicketRepository>;
    // Inyectando mock si el servicio lo instancia internamente
    ticketService = new TicketService();
    (ticketService as unknown as { ticketRepository: TicketRepository }).ticketRepository = ticketRepositoryMock;
    jest.clearAllMocks();
  });

  describe("getTickets", () => {
    it("debe listar tickets", async () => {
      ticketRepositoryMock.findAll.mockResolvedValue([{ id: "1" }  as Ticket]);
      const result = await ticketService.getTickets();
      expect(result).toHaveLength(1);
    });
  });

  describe("getTicketById", () => {
    it("debe retornar ticket por ID", async () => {
      ticketRepositoryMock.findById.mockResolvedValue({ id: "1" } as Ticket);
      const result = await ticketService.getTicketById("1");
      expect(result.id).toBe("1");
    });

    it("debe lanzar HttpError si el ticket no existe", async () => {
      ticketRepositoryMock.findById.mockResolvedValue(null);
      await expect(ticketService.getTicketById("1")).rejects.toThrow(HttpError);
    });
  });

  describe("createTicket", () => {
    it("debe crear ticket exitosamente", async () => {
      ticketRepositoryMock.create.mockResolvedValue({ id: "1", title: "Test" } as Ticket);
      const result = await ticketService.createTicket({ title: "Test" });
      expect(result.id).toBe("1");
    });
  });

  describe("updateTicket", () => {
    it("debe actualizar estado de ticket exitosamente en transaccion", async () => {
      const mockTicket = { id: "1", status: "OPEN" };
      (AppDataSource.transaction as jest.Mock).mockImplementation(async (cb) => {
        const manager = {
          findOne: jest.fn().mockResolvedValue(mockTicket),
          create: jest.fn().mockReturnValue({}),
          save: jest.fn(),
          update: jest.fn()
        };
        return cb(manager);
      });

      const result = await ticketService.updateTicket("1", { status: TicketStatus.IN_PROGRESS }, "user-1");
      expect(result.id).toBe("1");
    });

    it("debe lanzar HttpError si el ticket no puede pasar a OPEN", async () => {
      const mockTicket = { id: "1", status: "IN_PROGRESS" };
      (AppDataSource.transaction as jest.Mock).mockImplementation(async (cb) => {
        const manager = { findOne: jest.fn().mockResolvedValue(mockTicket) };
        return cb(manager);
      });

      await expect(ticketService.updateTicket("1", { status: TicketStatus.OPEN }, "user-1")).rejects.toThrow(HttpError);
    });

    it("debe retornar datos iguales si estado no cambia y asignacion es igual", async () => {
      const mockTicket = { id: "1", status: "IN_PROGRESS", assigned_to: "user-1" };
      (AppDataSource.transaction as jest.Mock).mockImplementation(async (cb) => {
        const manager = { findOne: jest.fn().mockResolvedValue(mockTicket) };
        return cb(manager);
      });

      const result = await ticketService.updateTicket("1", { status: TicketStatus.IN_PROGRESS }, "user-1");
      expect(result.id).toBe("1");
    });

    it("debe lanzar HttpError si ticket no existe al actualizar", async () => {
      (AppDataSource.transaction as jest.Mock).mockImplementation(async (cb) => {
        const manager = { findOne: jest.fn().mockResolvedValue(null) };
        return cb(manager);
      });

      await expect(ticketService.updateTicket("1", {}, "user-1")).rejects.toThrow(HttpError);
    });
  });

  describe("deleteTicket", () => {
    it("debe eliminar el ticket", async () => {
      ticketRepositoryMock.findById.mockResolvedValue({ id: "1" } as Ticket);
      ticketRepositoryMock.delete.mockResolvedValue();
      await expect(ticketService.deleteTicket("1")).resolves.not.toThrow();
    });

    it("debe lanzar HttpError si no existe al eliminar", async () => {
      ticketRepositoryMock.findById.mockResolvedValue(null);
      await expect(ticketService.deleteTicket("1")).rejects.toThrow(HttpError);
    });
  });
});
