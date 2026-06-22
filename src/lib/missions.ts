// Repository CRUD Mission di atas localStorage.

import { createLocalStore, STORAGE_KEYS } from "./storage";
import type { Mission } from "./types";

export const missionsStore = createLocalStore<Mission[]>(
  STORAGE_KEYS.missions,
  [],
);

export interface MissionInput {
  title: string;
  point: number;
}

function nextId(list: Mission[]): number {
  return list.reduce((max, m) => Math.max(max, m.id), 0) + 1;
}

export function getMissions(): Mission[] {
  return missionsStore.get();
}

export function addMission(input: MissionInput): Mission {
  const mission: Mission = {
    id: nextId(missionsStore.get()),
    title: input.title.trim(),
    point: Math.max(0, Math.round(input.point)),
    createdAt: Date.now(),
  };
  missionsStore.set((prev) => [...prev, mission]);
  return mission;
}

export function updateMission(id: number, input: MissionInput): void {
  missionsStore.set((prev) =>
    prev.map((m) =>
      m.id === id
        ? {
            ...m,
            title: input.title.trim(),
            point: Math.max(0, Math.round(input.point)),
          }
        : m,
    ),
  );
}

export function deleteMission(id: number): void {
  missionsStore.set((prev) => prev.filter((m) => m.id !== id));
}
