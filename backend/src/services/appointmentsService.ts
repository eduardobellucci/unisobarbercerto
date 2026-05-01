import { appointments } from "../data/appointments";
import { schedules } from "../data/schedules";
import type { Appointment, AppointmentStatus } from "../types";
import { generateId } from "../utils/id";

export const appointmentsService = {
  list(filters?: { barberId?: string; status?: AppointmentStatus }) {
    let list = appointments;
    if (filters?.barberId) {
      list = list.filter((appointment) => appointment.barberId === filters.barberId);
    }
    if (filters?.status) {
      list = list.filter((appointment) => appointment.status === filters.status);
    }
    return list;
  },
  create(payload: Omit<Appointment, "id" | "status"> & { status?: AppointmentStatus }) {
    const scheduleIndex = schedules.findIndex(
      (slot) => slot.barberId === payload.barberId && slot.date === payload.date && slot.time === payload.time
    );

    if (scheduleIndex === -1) {
      return null;
    }

    schedules.splice(scheduleIndex, 1);

    const newAppointment: Appointment = {
      ...payload,
      id: generateId("appointment"),
      status: payload.status ?? "Confirmado",
    };
    appointments.push(newAppointment);
    return newAppointment;
  },
  cancel(id: string) {
    const index = appointments.findIndex((appointment) => appointment.id === id);
    if (index === -1) return null;
    appointments[index] = { ...appointments[index], status: "Cancelado" };
    return appointments[index];
  },
  updateStatus(id: string, status: AppointmentStatus) {
    const index = appointments.findIndex((appointment) => appointment.id === id);
    if (index === -1) return null;
    appointments[index] = { ...appointments[index], status };
    return appointments[index];
  },
};

