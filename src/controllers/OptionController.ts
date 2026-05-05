import { Request, Response } from "express";
import { HttpResponse } from "../utils/httpResponse";
import { OptionService } from "../services/OptionService";
import { OptionRepository } from "../repositories/OptionRepository";

export class OptionController {
  private httpResponse: HttpResponse;
  private optionService: OptionService;

  constructor() {
    this.httpResponse = new HttpResponse();
    const optionRepository = new OptionRepository();
    this.optionService = new OptionService(optionRepository);
  }

  public async getOptions(req: Request, res: Response) {
    const result = await this.optionService.getOptions();
    return this.httpResponse.Success({ res, data: result });
  }

  public async findById(req: Request, res: Response) {
    const { id } = req.params;
    const result = await this.optionService.findById(id as string);
    return this.httpResponse.Success({ res, data: result });
  }

  public async create(req: Request, res: Response) {
    const result = await this.optionService.create(req.body);
    return this.httpResponse.Success({ res, data: result });
  }

  public async update(req: Request, res: Response) {
    const { id } = req.params;
    const result = await this.optionService.update(id as string, req.body);
    return this.httpResponse.Success({ res, data: result });
  }

  public async delete(req: Request, res: Response) {
    const { id } = req.params;
    await this.optionService.delete(id as string);
    return this.httpResponse.Success({ res, data: null });
  }
}
