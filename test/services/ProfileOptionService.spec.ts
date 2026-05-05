import { ProfileOptionService } from "../../src/services/ProfileOptionService";
import { ProfileOptionRepository } from "../../src/repositories/ProfileOptionRepository";
import { HttpError } from "../../src/config/http.error";
import { AppDataSource } from "../../src/config/data-source";
import { ProfileOption } from "../../src/entities/ProfileOption";

jest.mock("../../src/repositories/ProfileOptionRepository");
jest.mock("../../src/config/data-source", () => ({
  AppDataSource: {
    manager: {
      transaction: jest.fn()
    }
  }
}));

describe("ProfileOptionService", () => {
  let profileOptionService: ProfileOptionService;
  let profileOptionRepositoryMock: jest.Mocked<ProfileOptionRepository>;

  beforeEach(() => {
    profileOptionRepositoryMock = new ProfileOptionRepository() as jest.Mocked<ProfileOptionRepository>;
    profileOptionService = new ProfileOptionService(profileOptionRepositoryMock);
    jest.clearAllMocks();
  });

  describe("create", () => {
    it("debe crear opciones de perfil exitosamente mediante transaccion", async () => {
      const mockOptions = [{ id: "1" }];
      (AppDataSource.manager.transaction as jest.Mock).mockImplementation(async (cb) => {
        const manager = { create: jest.fn().mockReturnValue({}), save: jest.fn().mockResolvedValue(mockOptions) };
        return cb(manager);
      });

      const result = await profileOptionService.create({ profileOptions: [{ profile_id: "1", option_id: "2" }] });
      expect(result).toEqual(mockOptions);
    });

    it("debe lanzar HttpError si falla la creacion", async () => {
      (AppDataSource.manager.transaction as jest.Mock).mockRejectedValue(new Error("DB error"));
      await expect(profileOptionService.create({ profileOptions: [] })).rejects.toThrow(HttpError);
    });
  });

  describe("delete", () => {
    it("debe eliminar opciones exitosamente mediante transaccion", async () => {
      (AppDataSource.manager.transaction as jest.Mock).mockImplementation(async (cb) => {
        const manager = { delete: jest.fn() };
        return cb(manager);
      });

      const result = await profileOptionService.delete({ options: ["1"] });
      expect(result).toEqual(["1"]);
    });

    it("debe lanzar HttpError si falla la eliminación", async () => {
      (AppDataSource.manager.transaction as jest.Mock).mockRejectedValue(new Error("DB error"));
      await expect(profileOptionService.delete({ options: ["1"] })).rejects.toThrow(HttpError);
    });
  });

  describe("getProfileOptions", () => {
    it("debe listar registros de perfil opciones", async () => {
      profileOptionRepositoryMock.findAll.mockResolvedValue([{ id: "1" } as ProfileOption]);
      const result = await profileOptionService.getProfileOptions();
      expect(result).toHaveLength(1);
    });
  });

  describe("findById", () => {
    it("debe retornar la opción de perfil si existe", async () => {
      profileOptionRepositoryMock.findById.mockResolvedValue({ id: "1" } as ProfileOption);
      const result = await profileOptionService.findById("1");
      expect(result?.id).toBe("1");
    });

    it("debe lanzar HttpError si la opción de perfil no existe", async () => {
      profileOptionRepositoryMock.findById.mockResolvedValue(null);
      await expect(profileOptionService.findById("1")).rejects.toThrow(HttpError);
    });
  });

  describe("update", () => {
    it("debe actualizar la opción de perfil si existe", async () => {
      profileOptionRepositoryMock.findById.mockResolvedValue({ id: "1" } as ProfileOption);
      profileOptionRepositoryMock.update.mockResolvedValue({ id: "1", option_id: "2" } as ProfileOption);
      const result = await profileOptionService.update("1", { option_id: "2" });
      expect(result?.option_id).toBe("2");
    });

    it("debe lanzar HttpError si no existe al actualizar", async () => {
      profileOptionRepositoryMock.findById.mockResolvedValue(null);
      await expect(profileOptionService.update("1", {})).rejects.toThrow(HttpError);
    });
  });
});
