import { ProfileService } from "../../src/services/ProfileService";
import { ProfileRepository } from "../../src/repositories/ProfileRepository";
import { HttpError } from "../../src/config/http.error";
import { Profile } from "../../src/entities/Profile";

jest.mock("../../src/repositories/ProfileRepository");

describe("ProfileService", () => {
  let profileService: ProfileService;
  let profileRepositoryMock: jest.Mocked<ProfileRepository>;

  beforeEach(() => {
    profileRepositoryMock = new ProfileRepository() as jest.Mocked<ProfileRepository>;
    profileService = new ProfileService(profileRepositoryMock);
    jest.clearAllMocks();
  });

  describe("getProfiles", () => {
    it("debe listar los perfiles exitosamente", async () => {
      profileRepositoryMock.findAll.mockResolvedValue([{ id: "1", name: "Admin" } as Profile]);
      const result = await profileService.getProfiles();
      expect(result).toHaveLength(1);
      expect(result[0]?.name).toBe("Admin");
    });
  });

  describe("findById", () => {
    it("debe retornar perfil por ID", async () => {
      profileRepositoryMock.findById.mockResolvedValue({ id: "1" } as Profile);
      const result = await profileService.findById("1");
      expect(result?.id).toBe("1");
    });

    it("debe lanzar HttpError si el perfil no existe", async () => {
      profileRepositoryMock.findById.mockResolvedValue(null);
      await expect(profileService.findById("1")).rejects.toThrow(HttpError);
    });
  });

  describe("create", () => {
    it("debe crear un perfil", async () => {
      profileRepositoryMock.create.mockResolvedValue({ id: "1", name: "Test" } as Profile);
      const result = await profileService.create({ name: "Test" });
      expect(result.id).toBe("1");
    });
  });

  describe("update", () => {
    it("debe actualizar el perfil", async () => {
      profileRepositoryMock.findById.mockResolvedValue({ id: "1" } as Profile);
      profileRepositoryMock.update.mockResolvedValue({ id: "1", name: "Updated" } as Profile);
      const result = await profileService.update("1", { name: "Updated" });
      expect(result?.name).toBe("Updated");
    });

    it("debe lanzar HttpError si no existe al actualizar", async () => {
      profileRepositoryMock.findById.mockResolvedValue(null);
      await expect(profileService.update("1", {})).rejects.toThrow(HttpError);
    });
  });

  describe("delete", () => {
    it("debe eliminar el perfil", async () => {
      profileRepositoryMock.findById.mockResolvedValue({ id: "1" } as Profile);
      profileRepositoryMock.delete.mockResolvedValue();
      await expect(profileService.delete("1")).resolves.not.toThrow();
    });

    it("debe lanzar HttpError si no existe al eliminar", async () => {
      profileRepositoryMock.findById.mockResolvedValue(null);
      await expect(profileService.delete("1")).rejects.toThrow(HttpError);
    });
  });
});
