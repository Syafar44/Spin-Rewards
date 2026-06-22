"use client";

import { useSyncExternalStore } from "react";

import {
  addMission,
  deleteMission,
  missionsStore,
  updateMission,
  type MissionInput,
} from "@/lib/missions";
import type { Mission } from "@/lib/types";

export interface UseMissionsResult {
  missions: Mission[];
  add: (input: MissionInput) => void;
  update: (id: number, input: MissionInput) => void;
  remove: (id: number) => void;
}

export function useMissions(): UseMissionsResult {
  const missions = useSyncExternalStore(
    missionsStore.subscribe,
    missionsStore.getSnapshot,
    missionsStore.getServerSnapshot,
  );

  const sorted = [...missions].sort((a, b) => b.createdAt - a.createdAt);

  return {
    missions: sorted,
    add: addMission,
    update: updateMission,
    remove: deleteMission,
  };
}
