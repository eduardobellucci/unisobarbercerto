import type { Request, Response } from "express";
import { authService } from "../services/authService";
import { response } from "../utils/response";

export const authController = {
  login(req: Request, res: Response) {
    const { email, password } = req.body;
    if (!email || !password) {
      return response.badRequest(res, "Email e senha são obrigatórios.");
    }
    const user = authService.login(email, password);
    if (!user) {
      return response.unauthorized(res, "Credenciais inválidas.");
    }
    return response.ok(res, user);
  },
};

