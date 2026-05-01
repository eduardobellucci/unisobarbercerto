import type { Request, Response } from "express";
import { barbersService } from "../services/barbersService";
import { response } from "../utils/response";

export const barbersController = {
  list(req: Request, res: Response) {
    return response.ok(res, barbersService.list());
  },
  get(req: Request, res: Response) {
    const barber = barbersService.get(req.params.id);
    if (!barber) {
      return response.notFound(res, "Barbeiro não encontrado.");
    }
    return response.ok(res, barber);
  },
  create(req: Request, res: Response) {
    const { name, photo, description, specialties, rating, reviewCount } = req.body;
    if (!name || !photo || !description || !Array.isArray(specialties)) {
      return response.badRequest(res, "Dados inválidos para criar barbeiro.");
    }
    const created = barbersService.create({
      name,
      photo,
      description,
      specialties,
      rating: Number(rating ?? 0),
      reviewCount: Number(reviewCount ?? 0),
    });
    return response.created(res, created);
  },
  update(req: Request, res: Response) {
    const updated = barbersService.update(req.params.id, req.body);
    if (!updated) {
      return response.notFound(res, "Barbeiro não encontrado.");
    }
    return response.ok(res, updated);
  },
  remove(req: Request, res: Response) {
    const removed = barbersService.remove(req.params.id);
    if (!removed) {
      return response.notFound(res, "Barbeiro não encontrado.");
    }
    return res.status(204).send();
  },
};

