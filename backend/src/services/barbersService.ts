import { barbers } from "../data/barbers";
import { appointments } from "../data/appointments";
import { schedules } from "../data/schedules";
import { services } from "../data/services";
import type { Barber } from "../types";
import { generateId } from "../utils/id";

export const barbersService = {
  list() {
    return barbers;
  },
  get(id: string) {
    return barbers.find((barber) => barber.id === id);
  },
  create(payload: Omit<Barber, "id">) {
    const newBarber: Barber = { ...payload, id: generateId("barber") };
    barbers.push(newBarber);
    return newBarber;
  },
  update(id: string, payload: Partial<Omit<Barber, "id">>) {
    const index = barbers.findIndex((barber) => barber.id === id);
    if (index === -1) return null;
    barbers[index] = { ...barbers[index], ...payload };
    return barbers[index];
  },
  remove(id: string) {
    const index = barbers.findIndex((barber) => barber.id === id);
    if (index === -1) return false;
    barbers.splice(index, 1);

    for (let i = services.length - 1; i >= 0; i -= 1) {
      if (services[i].barberId === id) {
        services.splice(i, 1);
      }
    }

    for (let i = schedules.length - 1; i >= 0; i -= 1) {
      if (schedules[i].barberId === id) {
        schedules.splice(i, 1);
      }
    }

    for (let i = appointments.length - 1; i >= 0; i -= 1) {
      if (appointments[i].barberId === id) {
        appointments[i] = { ...appointments[i], status: "Cancelado" };
      }
    }

    return true;
  },
};

