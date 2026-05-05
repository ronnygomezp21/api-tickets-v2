import { CommentService } from "../../src/services/CommentService";
import { CommentRepository } from "../../src/repositories/CommentRepository";
import { TicketRepository } from "../../src/repositories/TicketRepository";
import { HttpError } from "../../src/config/http.error";
import { Comment } from "../../src/entities/Comment";
import { Ticket } from "../../src/entities/Ticket";

jest.mock("../../src/repositories/CommentRepository");
jest.mock("../../src/repositories/TicketRepository");

describe("CommentService", () => {
  let commentService: CommentService;
  let commentRepositoryMock: jest.Mocked<CommentRepository>;
  let ticketRepositoryMock: jest.Mocked<TicketRepository>;

  beforeEach(() => {
    commentRepositoryMock = new CommentRepository() as jest.Mocked<CommentRepository>;
    ticketRepositoryMock = new TicketRepository() as jest.Mocked<TicketRepository>;
    commentService = new CommentService(commentRepositoryMock, ticketRepositoryMock);
    jest.clearAllMocks();
  });

  describe("create", () => {
    it("debe crear un comentario si el ticket existe (Caso de Exito)", async () => {
      ticketRepositoryMock.findById.mockResolvedValue({ id: "ticket-1" } as Ticket);
      commentRepositoryMock.create.mockResolvedValue({ id: "comment-1", content: "test" } as Comment);

      const result = await commentService.create({ ticket_id: "ticket-1", content: "test" });
      expect(result.id).toBe("comment-1");
      expect(commentRepositoryMock.create).toHaveBeenCalled();
    });

    it("debe lanzar HttpError si el ticket no existe (Caso de Error)", async () => {
      ticketRepositoryMock.findById.mockResolvedValue(null);

      await expect(commentService.create({ ticket_id: "ticket-1" })).rejects.toThrow(HttpError);
      expect(commentRepositoryMock.create).not.toHaveBeenCalled();
    });
  });

  describe("getCommentsByTicketId", () => {
    it("debe retornar los comentarios si el ticket existe", async () => {
      ticketRepositoryMock.findById.mockResolvedValue({ id: "ticket-1" } as Ticket);
      commentRepositoryMock.findByTicketId.mockResolvedValue([{ id: "comment-1" } as Comment]);

      const result = await commentService.getCommentsByTicketId("ticket-1");
      expect(result).toHaveLength(1);
    });

    it("debe lanzar HttpError si el ticket no existe", async () => {
      ticketRepositoryMock.findById.mockResolvedValue(null);
      await expect(commentService.getCommentsByTicketId("ticket-1")).rejects.toThrow(HttpError);
    });
  });
});
