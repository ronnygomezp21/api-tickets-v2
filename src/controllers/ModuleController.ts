import { Request, Response } from "express";
import { HttpResponse } from "../utils/httpResponse";
import { ModuleService } from "../services/ModuleService";
import { ModuleRepository } from "../repositories/ModuleRepository";

export class ModuleController {
  private httpResponse: HttpResponse;
  private moduleService: ModuleService;

  constructor() {
    this.httpResponse = new HttpResponse();
    const moduleRepository = new ModuleRepository();
    this.moduleService = new ModuleService(moduleRepository);
  }

  public async getModules(req: Request, res: Response) {
    const result = await this.moduleService.getModules();
    return this.httpResponse.Success({ res, data: result });
  }

  public async findById(req: Request, res: Response) {
    const { id } = req.params;
    const result = await this.moduleService.findById(id as string);
    return this.httpResponse.Success({ res, data: result });
  }

  public async create(req: Request, res: Response) {
    const result = await this.moduleService.create(req.body);
    return this.httpResponse.Success({ res, data: result });
  }

  public async update(req: Request, res: Response) {
    const { id } = req.params;
    const result = await this.moduleService.update(id as string, req.body);
    return this.httpResponse.Success({ res, data: result });
  }

  public async delete(req: Request, res: Response) {
    const { id } = req.params;
    await this.moduleService.delete(id as string);
    return this.httpResponse.Success({ res, data: null });
  }
}
