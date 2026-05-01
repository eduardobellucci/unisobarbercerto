import type { Request, Response } from "express";
import { dashboardService } from "../services/dashboardService";
import { response } from "../utils/response";

export const dashboardController = {
  summary(req: Request, res: Response) {
    return response.ok(res, dashboardService.summary());
  },
};

