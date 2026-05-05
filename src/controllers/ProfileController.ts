import { Request, Response } from "express";
import { HttpResponse } from "../utils/httpResponse";
import { ProfileService } from "../services/ProfileService";
import { ProfileRepository } from "../repositories/ProfileRepository";

export class ProfileController {
  private httpResponse: HttpResponse;
  private profileService: ProfileService;

  constructor() {
    this.httpResponse = new HttpResponse();
    const profileRepository = new ProfileRepository();
    this.profileService = new ProfileService(profileRepository);
  }

  public async getProfiles(req: Request, res: Response) {
    const result = await this.profileService.getProfiles();
    return this.httpResponse.Success({ res, data: result });
  }

  public async findById(req: Request, res: Response) {
    const { id } = req.params;
    const result = await this.profileService.findById(id as string);
    return this.httpResponse.Success({ res, data: result });
  }

  public async create(req: Request, res: Response) {
    const result = await this.profileService.create(req.body);
    return this.httpResponse.Success({ res, data: result });
  }

  public async update(req: Request, res: Response) {
    const { id } = req.params;
    const result = await this.profileService.update(id as string, req.body);
    return this.httpResponse.Success({ res, data: result });
  }

  public async delete(req: Request, res: Response) {
    const { id } = req.params;
    await this.profileService.delete(id as string);
    return this.httpResponse.Success({ res, data: null });
  }
}
