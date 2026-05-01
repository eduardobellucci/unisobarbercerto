import type { Request, Response } from "express";
import { schedulesService } from "../services/schedulesService";
import { response } from "../utils/response";

export const schedulesController = {
  list(req: Request, res: Response) {
    const barberId = typeof req.query.barberId === "string" ? req.query.barberId : undefined;
    return response.ok(res, schedulesService.list(barberId));
  },
  create(req: Request, res: Response) {
    const { barberId, date, time } = req.body;
    if (!barberId || !date || !time) {
      return response.badRequest(res, "Dados inválidos para criar horário.");
    }
    const created = schedulesService.create({ barberId, date, time });
    if (!created) {
      return response.badRequest(res, "Horário já cadastrado.");
    }
    return response.created(res, created);
  },
  remove(req: Request, res: Response) {
    const removed = schedulesService.remove(req.params.id);
    if (!removed) {
      return response.notFound(res, "Horário não encontrado.");
    }
    return res.status(204).send();
  },
};

