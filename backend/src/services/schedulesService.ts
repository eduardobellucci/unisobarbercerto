import { schedules } from "../data/schedules";
import type { ScheduleSlot } from "../types";
import { generateId } from "../utils/id";

export const schedulesService = {
  list(barberId?: string) {
    return barberId ? schedules.filter((slot) => slot.barberId === barberId) : schedules;
  },
  create(payload: Omit<ScheduleSlot, "id">) {
    const exists = schedules.some(
      (slot) => slot.barberId === payload.barberId && slot.date === payload.date && slot.time === payload.time
    );
    if (exists) {
      return null;
    }
    const newSlot: ScheduleSlot = { ...payload, id: generateId("schedule") };
    schedules.push(newSlot);
    return newSlot;
  },
  remove(id: string) {
    const index = schedules.findIndex((slot) => slot.id === id);
    if (index === -1) return false;
    schedules.splice(index, 1);
    return true;
  },
};

