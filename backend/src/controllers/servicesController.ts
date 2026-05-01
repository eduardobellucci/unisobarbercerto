import type { Request, Response } from "express";
import { servicesService } from "../services/servicesService";
import { response } from "../utils/response";

export const servicesController = {
  list(req: Request, res: Response) {
    const barberId = typeof req.query.barberId === "string" ? req.query.barberId : undefined;
    return response.ok(res, servicesService.list(barberId));
  },
  get(req: Request, res: Response) {
    const service = servicesService.get(req.params.id);
    if (!service) {
      return response.notFound(res, "Serviço não encontrado.");
    }
    return response.ok(res, service);
  },
  create(req: Request, res: Response) {
    const { name, description, price, duration, barberId } = req.body;
    if (!name || !description || !price || !duration || !barberId) {
      return response.badRequest(res, "Dados inválidos para criar serviço.");
    }
    const created = servicesService.create({
      name,
      description,
      price: Number(price),
      duration: Number(duration),
      barberId,
    });
    return response.created(res, created);
  },
  update(req: Request, res: Response) {
    const updated = servicesService.update(req.params.id, req.body);
    if (!updated) {
      return response.notFound(res, "Serviço não encontrado.");
    }
    return response.ok(res, updated);
  },
  remove(req: Request, res: Response) {
    const removed = servicesService.remove(req.params.id);
    if (!removed) {
      return response.notFound(res, "Serviço não encontrado.");
    }
    return res.status(204).send();
  },
};

