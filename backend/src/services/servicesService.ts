import { appointments } from "../data/appointments";
import { services } from "../data/services";
import type { Service } from "../types";
import { generateId } from "../utils/id";

export const servicesService = {
  list(barberId?: string) {
    return barberId ? services.filter((service) => service.barberId === barberId) : services;
  },
  get(id: string) {
    return services.find((service) => service.id === id);
  },
  create(payload: Omit<Service, "id">) {
    const newService: Service = { ...payload, id: generateId("service") };
    services.push(newService);
    return newService;
  },
  update(id: string, payload: Partial<Omit<Service, "id">>) {
    const index = services.findIndex((service) => service.id === id);
    if (index === -1) return null;
    services[index] = { ...services[index], ...payload };
    return services[index];
  },
  remove(id: string) {
    const index = services.findIndex((service) => service.id === id);
    if (index === -1) return false;
    services.splice(index, 1);

    for (let i = appointments.length - 1; i >= 0; i -= 1) {
      if (appointments[i].serviceId === id) {
        appointments[i] = { ...appointments[i], status: "Cancelado" };
      }
    }

    return true;
  },
};

