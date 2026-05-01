import type { Request, Response } from "express";
import { settingsService } from "../services/settingsService";
import { response } from "../utils/response";

export const settingsController = {
  get(req: Request, res: Response) {
    return response.ok(res, settingsService.get());
  },
  update(req: Request, res: Response) {
    const updated = settingsService.update(req.body);
    return response.ok(res, updated);
  },
};

