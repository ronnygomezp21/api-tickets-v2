import { Request, Response } from "express";
import { HttpResponse } from "../utils/httpResponse";
import { ProfileOptionService } from "../services/ProfileOptionService";
import { ProfileOptionRepository } from "../repositories/ProfileOptionRepository";

export class ProfileOptionController {
  private httpResponse: HttpResponse;
  private profileOptionService: ProfileOptionService;

  constructor() {
    this.httpResponse = new HttpResponse();
    const profileOptionRepository = new ProfileOptionRepository();
    this.profileOptionService = new ProfileOptionService(profileOptionRepository);
  }

  public async getProfileOptions(req: Request, res: Response) {
    const result = await this.profileOptionService.getProfileOptions();
    return this.httpResponse.Success({ res, data: result });
  }

  public async findById(req: Request, res: Response) {
    const { id } = req.params;
    const result = await this.profileOptionService.findById(id as string);
    return this.httpResponse.Success({ res, data: result });
  }

  public async create(req: Request, res: Response) {
    const result = await this.profileOptionService.create(req.body);
    return this.httpResponse.Success({ res, data: result });
  }

  public async update(req: Request, res: Response) {
    const { id } = req.params;
    const result = await this.profileOptionService.update(id as string, req.body);
    return this.httpResponse.Success({ res, data: result });
  }

  public async delete(req: Request, res: Response) {
    await this.profileOptionService.delete(req.body);
    return this.httpResponse.Success({ res, data: null });
  }
}
