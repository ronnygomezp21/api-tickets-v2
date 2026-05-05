import { Request, Response } from "express";
import { HttpResponse } from "../utils/httpResponse";
import { UserService } from "../services/UserService";
import { UserRepository } from "../repositories/UserRepository";

export class UserController {
  private httpResponse: HttpResponse;
  private userService: UserService;

  constructor() {
    this.httpResponse = new HttpResponse();
    const userRepository = new UserRepository();
    this.userService = new UserService(userRepository);
  }

  public async getUsers(req: Request, res: Response) {
    const result = await this.userService.getUsers();
    return this.httpResponse.Success({ res, data: result });
  }

  public async findById(req: Request, res: Response) {
    const { id } = req.params;
    const result = await this.userService.findById(id as string);
    return this.httpResponse.Success({ res, data: result });
  }

  public async create(req: Request, res: Response) {
    const result = await this.userService.create(req.body);
    return this.httpResponse.Success({ res, data: result });
  }

  public async update(req: Request, res: Response) {
    const { id } = req.params;
    const result = await this.userService.update(id as string, req.body);
    return this.httpResponse.Success({ res, data: result });
  }

  public async delete(req: Request, res: Response) {
    const { id } = req.params;
    await this.userService.delete(id as string);
    return this.httpResponse.Success({ res, data: null });
  }
}
