import { appointments } from "../data/appointments";
import { barbers } from "../data/barbers";
import { services } from "../data/services";

export const dashboardService = {
  summary() {
    return {
      barbers: barbers.length,
      services: services.length,
      appointments: appointments.length,
    };
  },
};

