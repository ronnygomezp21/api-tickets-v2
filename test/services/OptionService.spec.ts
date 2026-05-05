import { OptionService } from "../../src/services/OptionService";
import { OptionRepository } from "../../src/repositories/OptionRepository";
import { HttpError } from "../../src/config/http.error";
import { Option } from "../../src/entities/Option";

jest.mock("../../src/repositories/OptionRepository");

describe("OptionService", () => {
  let optionService: OptionService;
  let optionRepositoryMock: jest.Mocked<OptionRepository>;

  beforeEach(() => {
    optionRepositoryMock = new OptionRepository() as jest.Mocked<OptionRepository>;
    optionService = new OptionService(optionRepositoryMock);
    jest.clearAllMocks();
  });

  describe("getOptions", () => {
    it("debe listar las opciones exitosamente", async () => {
      optionRepositoryMock.findAll.mockResolvedValue([{ id: "1", name: "Opt" } as Option]);
      const result = await optionService.getOptions();
      expect(result).toHaveLength(1);
    });
  });

  describe("findById", () => {
    it("debe retornar la opción si existe", async () => {
      optionRepositoryMock.findById.mockResolvedValue({ id: "1", name: "Opt" } as Option);
      const result = await optionService.findById("1");
      expect(result?.name).toBe("Opt");
    });

    it("debe lanzar HttpError si la opción no existe", async () => {
      optionRepositoryMock.findById.mockResolvedValue(null);
      await expect(optionService.findById("1")).rejects.toThrow(HttpError);
    });
  });

  describe("create", () => {
    it("debe crear una opción exitosamente", async () => {
      optionRepositoryMock.create.mockResolvedValue({ id: "1", name: "Test" } as Option);
      const result = await optionService.create({ name: "Test" });
      expect(result.id).toBe("1");
    });
  });

  describe("update", () => {
    it("debe actualizar la opción si existe", async () => {
      optionRepositoryMock.findById.mockResolvedValue({ id: "1" } as Option);
      optionRepositoryMock.update.mockResolvedValue({ id: "1", name: "Upd" } as Option);
      const result = await optionService.update("1", { name: "Upd" });
      expect(result?.name).toBe("Upd");
    });

    it("debe lanzar HttpError si no existe al actualizar", async () => {
      optionRepositoryMock.findById.mockResolvedValue(null);
      await expect(optionService.update("1", {})).rejects.toThrow(HttpError);
    });
  });

  describe("delete", () => {
    it("debe eliminar la opción si existe", async () => {
      optionRepositoryMock.findById.mockResolvedValue({ id: "1" } as Option);
      optionRepositoryMock.delete.mockResolvedValue();
      await expect(optionService.delete("1")).resolves.not.toThrow();
    });
  });
});
