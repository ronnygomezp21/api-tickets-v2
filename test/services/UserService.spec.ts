import { UserService } from "../../src/services/UserService";
import { UserRepository } from "../../src/repositories/UserRepository";
import { HttpError } from "../../src/config/http.error";
import { encryptPassword } from "../../src/utils/bcrypt";
import { User } from "../../src/entities/User";

jest.mock("../../src/repositories/UserRepository");
jest.mock("../../src/utils/bcrypt");

describe("UserService", () => {
  let userService: UserService;
  let userRepositoryMock: jest.Mocked<UserRepository>;

  beforeEach(() => {
    userRepositoryMock = new UserRepository() as jest.Mocked<UserRepository>;
    userService = new UserService(userRepositoryMock);
    jest.clearAllMocks();
  });

  describe("create", () => {
    it("debe crear un usuario exitosamente (Caso de Exito)", async () => {
      userRepositoryMock.findByEmail.mockResolvedValue(null);
      (encryptPassword as jest.Mock).mockResolvedValue("encrypted-pwd");
      userRepositoryMock.saveUser.mockResolvedValue({ id: "1", name: "User", email: "test@test.com", password: "encrypted-pwd" } as User);

      const result = await userService.create({ email: "test@test.com", password: "pwd" });

      expect(userRepositoryMock.findByEmail).toHaveBeenCalledWith("test@test.com");
      expect(encryptPassword).toHaveBeenCalledWith("pwd");
      expect(userRepositoryMock.saveUser).toHaveBeenCalled();
      expect(result).not.toHaveProperty("password");
      expect(result.email).toBe("test@test.com");
    });

    it("debe lanzar HttpError si el email ya existe (Caso de Error)", async () => {
      userRepositoryMock.findByEmail.mockResolvedValue({ id: "1", email: "test@test.com" } as User);

      await expect(userService.create({ email: "test@test.com" })).rejects.toThrow(HttpError);
      expect(userRepositoryMock.saveUser).not.toHaveBeenCalled();
    });
  });

  describe("findById", () => {
    it("debe retornar el usuario si existe", async () => {
      userRepositoryMock.findById.mockResolvedValue({ id: "1", name: "User" } as User);
      const result = await userService.findById("1");
      expect(result?.name).toBe("User");
    });

    it("debe lanzar HttpError si no existe", async () => {
      userRepositoryMock.findById.mockResolvedValue(null);
      await expect(userService.findById("1")).rejects.toThrow(HttpError);
    });
  });

  describe("getUsers", () => {
    it("debe listar usuarios sin contraseña", async () => {
      userRepositoryMock.findAll.mockResolvedValue([{ id: "1", password: "pwd", name: "User" } as User]);
      const result = await userService.getUsers();
      expect(result[0]).not.toHaveProperty("password");
      expect(result[0]?.name).toBe("User");
    });
  });

  describe("update", () => {
    it("debe actualizar si el usuario existe", async () => {
      userRepositoryMock.findById.mockResolvedValue({ id: "1" } as User);
      userRepositoryMock.update.mockResolvedValue({ id: "1", name: "New Name" } as User);
      const result = await userService.update("1", { name: "New Name" });
      expect(result?.name).toBe("New Name");
    });

    it("debe lanzar HttpError si no existe al actualizar", async () => {
      userRepositoryMock.findById.mockResolvedValue(null);
      await expect(userService.update("1", {})).rejects.toThrow(HttpError);
    });
  });

  describe("delete", () => {
    it("debe eliminar si el usuario existe", async () => {
      userRepositoryMock.findById.mockResolvedValue({ id: "1" } as User);
      userRepositoryMock.delete.mockResolvedValue();
      await expect(userService.delete("1")).resolves.not.toThrow();
    });

    it("debe lanzar HttpError si no existe al eliminar", async () => {
      userRepositoryMock.findById.mockResolvedValue(null);
      await expect(userService.delete("1")).rejects.toThrow(HttpError);
    });
  });
});
