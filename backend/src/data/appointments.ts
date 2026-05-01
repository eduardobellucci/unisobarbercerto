import type { Appointment } from "../types";

export const appointments: Appointment[] = [
  {
    id: "a1",
    barberId: "b1",
    serviceId: "s1",
    clientName: "Mariana Costa",
    date: "2026-04-06",
    time: "13:00",
    status: "Confirmado",
  },
  {
    id: "a2",
    barberId: "b2",
    serviceId: "s5",
    clientName: "João Pedro",
    date: "2026-03-28",
    time: "10:00",
    status: "Concluído",
  },
  {
    id: "a3",
    barberId: "b3",
    serviceId: "s10",
    clientName: "Camila Rocha",
    date: "2026-04-02",
    time: "17:00",
    status: "Cancelado",
  },
  {
    id: "a4",
    barberId: "b4",
    serviceId: "s16",
    clientName: "Rafael Nunes",
    date: "2026-04-07",
    time: "11:30",
    status: "Confirmado",
  }
];

