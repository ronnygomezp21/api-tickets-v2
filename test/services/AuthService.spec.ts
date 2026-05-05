import { AuthService } from "../../src/services/AuthService";
import { UserRepository } from "../../src/repositories/UserRepository";
import { HttpError } from "../../src/config/http.error";
import { comparePassword, encryptPassword } from "../../src/utils/bcrypt";
import { generateAuthToken } from "../../src/middlewares/auth.middleware";
import { User } from "../../src/entities/User";

jest.mock("../../src/repositories/UserRepository");
jest.mock("../../src/utils/bcrypt");
jest.mock("../../src/middlewares/auth.middleware");

// Mocking Data Source
jest.mock("../../src/config/data-source", () => ({
  AppDataSource: {
    getRepository: jest.fn().mockReturnValue({
      findOneBy: jest.fn().mockResolvedValue({ id: "prof-1", name: "CLIENTE" })
    })
  }
}));

describe("AuthService", () => {
  let authService: AuthService;
  let userRepositoryMock: jest.Mocked<UserRepository>;

  beforeEach(() => {
    userRepositoryMock = new UserRepository() as jest.Mocked<UserRepository>;
    
    // Al instanciar internamente el repo, podemos sobreescribir la propiedad para inyectar nuestro mock
    authService = new AuthService();
    (authService as unknown as { userRepository: UserRepository }).userRepository = userRepositoryMock;

    jest.clearAllMocks();
  });

  describe("login", () => {
    it("debe realizar el login exitosamente y retornar token (Caso de Exito)", async () => {
      userRepositoryMock.findByEmail.mockResolvedValue({ 
        id: "1", email: "test@test.com", password: "hash", profile: { id: "p1" } 
      } as User);
      (comparePassword as jest.Mock).mockResolvedValue(true);
      (generateAuthToken as jest.Mock).mockReturnValue("fake-token");

      const result = await authService.login({ email: "test@test.com", password: "pwd" });

      expect(result.token).toBe("fake-token");
      expect(result).not.toHaveProperty("password");
    });

    it("debe lanzar HttpError por credenciales inválidas si el email no existe (Caso de Error)", async () => {
      userRepositoryMock.findByEmail.mockResolvedValue(null);

      await expect(authService.login({ email: "wrong@test.com", password: "pwd" })).rejects.toThrow(HttpError);
    });

    it("debe lanzar HttpError si la contraseña no coincide", async () => {
      userRepositoryMock.findByEmail.mockResolvedValue({ password: "hash" } as User);
      (comparePassword as jest.Mock).mockResolvedValue(false);

      await expect(authService.login({ email: "test@test.com", password: "wrong" })).rejects.toThrow(HttpError);
    });
  });

  describe("register", () => {
    it("debe registrar al usuario exitosamente", async () => {
      userRepositoryMock.findByEmail.mockResolvedValue(null);
      (encryptPassword as jest.Mock).mockResolvedValue("hashed-pwd");
      userRepositoryMock.saveUser.mockResolvedValue({ id: "1", email: "new@test.com", password: "hashed" } as User);

      const result = await authService.register({ email: "new@test.com", password: "pwd", name: "Test" });
      expect(userRepositoryMock.saveUser).toHaveBeenCalled();
      expect(result).not.toHaveProperty("password");
    });

    it("debe lanzar HttpError si el email ya existe", async () => {
      userRepositoryMock.findByEmail.mockResolvedValue({ id: "1" } as User);
      await expect(authService.register({ email: "exist@test.com", password: "pwd", name: "Test" })).rejects.toThrow(HttpError);
    });

    it("debe lanzar HttpError si el perfil CLIENTE no existe", async () => {
      userRepositoryMock.findByEmail.mockResolvedValue(null);
      
      const repoMock = { findOneBy: jest.fn().mockResolvedValue(null) };
      (authService as unknown as { profileRepository: { findOneBy: jest.Mock } }).profileRepository = repoMock;

      await expect(authService.register({ email: "new@test.com", password: "pwd", name: "Test" })).rejects.toThrow(HttpError);
    });
  });
});
