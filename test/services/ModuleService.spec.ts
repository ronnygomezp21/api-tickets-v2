import { ModuleService } from "../../src/services/ModuleService";
import { ModuleRepository } from "../../src/repositories/ModuleRepository";
import { HttpError } from "../../src/config/http.error";
import { Module } from "../../src/entities/Module";

jest.mock("../../src/repositories/ModuleRepository");

describe("ModuleService", () => {
  let moduleService: ModuleService;
  let moduleRepositoryMock: jest.Mocked<ModuleRepository>;

  beforeEach(() => {
    moduleRepositoryMock = new ModuleRepository() as jest.Mocked<ModuleRepository>;
    moduleService = new ModuleService(moduleRepositoryMock);
    jest.clearAllMocks();
  });

  describe("getModules", () => {
    it("debe listar los modulos", async () => {
      moduleRepositoryMock.findAll.mockResolvedValue([{ id: "1", name: "Mod" } as Module]);
      const result = await moduleService.getModules();
      expect(result).toHaveLength(1);
    });
  });

  describe("findById", () => {
    it("debe retornar el modulo si existe", async () => {
      moduleRepositoryMock.findById.mockResolvedValue({ id: "1", name: "Mod" } as Module);
      const result = await moduleService.findById("1");
      expect(result?.name).toBe("Mod");
    });

    it("debe lanzar HttpError si el modulo no existe", async () => {
      moduleRepositoryMock.findById.mockResolvedValue(null);
      await expect(moduleService.findById("1")).rejects.toThrow(HttpError);
    });
  });

  describe("create", () => {
    it("debe crear un modulo exitosamente", async () => {
      moduleRepositoryMock.create.mockResolvedValue({ id: "1", name: "Test" } as Module);
      const result = await moduleService.create({ name: "Test" });
      expect(result.id).toBe("1");
    });
  });

  describe("update", () => {
    it("debe actualizar el modulo si existe", async () => {
      moduleRepositoryMock.findById.mockResolvedValue({ id: "1" } as Module);
      moduleRepositoryMock.update.mockResolvedValue({ id: "1", name: "Upd" } as Module);
      const result = await moduleService.update("1", { name: "Upd" });
      expect(result?.name).toBe("Upd");
    });

    it("debe lanzar HttpError si no existe al actualizar", async () => {
      moduleRepositoryMock.findById.mockResolvedValue(null);
      await expect(moduleService.update("1", {})).rejects.toThrow(HttpError);
    });
  });

  describe("delete", () => {
    it("debe eliminar el modulo si existe", async () => {
      moduleRepositoryMock.findById.mockResolvedValue({ id: "1" } as Module);
      moduleRepositoryMock.delete.mockResolvedValue();
      await expect(moduleService.delete("1")).resolves.not.toThrow();
    });
  });
});
