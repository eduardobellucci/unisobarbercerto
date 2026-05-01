import type { Request, Response } from "express";
import { appointmentsService } from "../services/appointmentsService";
import type { AppointmentStatus } from "../types";
import { response } from "../utils/response";

const validStatuses: AppointmentStatus[] = ["Confirmado", "Cancelado", "Concluído"];

export const appointmentsController = {
  list(req: Request, res: Response) {
    const barberId = typeof req.query.barberId === "string" ? req.query.barberId : undefined;
    const status = typeof req.query.status === "string" ? (req.query.status as AppointmentStatus) : undefined;
    return response.ok(res, appointmentsService.list({ barberId, status }));
  },
  create(req: Request, res: Response) {
    const { barberId, serviceId, clientName, date, time } = req.body;
    if (!barberId || !serviceId || !clientName || !date || !time) {
      return response.badRequest(res, "Dados inválidos para criar agendamento.");
    }
    const created = appointmentsService.create({ barberId, serviceId, clientName, date, time });
    if (!created) {
      return response.badRequest(res, "Horário indisponível para esse barbeiro.");
    }
    return response.created(res, created);
  },
  cancel(req: Request, res: Response) {
    const updated = appointmentsService.cancel(req.params.id);
    if (!updated) {
      return response.notFound(res, "Agendamento não encontrado.");
    }
    return response.ok(res, updated);
  },
  updateStatus(req: Request, res: Response) {
    const { status } = req.body as { status?: AppointmentStatus };
    if (!status || !validStatuses.includes(status)) {
      return response.badRequest(res, "Status inválido.");
    }
    const updated = appointmentsService.updateStatus(req.params.id, status);
    if (!updated) {
      return response.notFound(res, "Agendamento não encontrado.");
    }
    return response.ok(res, updated);
  },
};

