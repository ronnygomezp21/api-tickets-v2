import { Request, Response } from "express";
import { HttpResponse } from "../utils/httpResponse";
import { AuthService } from "../services/AuthService";
import { HttpError } from "../config/http.error";
import { HttpStatus } from "../config/HttpStatus";

export class AuthController {
  private httpResponse: HttpResponse;
  private authService: AuthService;

  constructor() {
    this.httpResponse = new HttpResponse();
    this.authService = new AuthService();
  }

  public async login(req: Request, res: Response){
      const result = await this.authService.login(req.body);
  
      return this.httpResponse.Success({
        res,
        data: result
      });
   
  }

  public async register(req: Request, res: Response) {
      const result = await this.authService.register(req.body);

      return this.httpResponse.Success({
        res,
        data: result
      });
  }
}
