"use client";

import { useSyncExternalStore } from "react";

import {
  addPoints,
  addWins,
  clearHistory,
  resetUser,
  spendPoints,
  userStore,
} from "@/lib/user";

export function useUser() {
  const user = useSyncExternalStore(
    userStore.subscribe,
    userStore.getSnapshot,
    userStore.getServerSnapshot,
  );

  return {
    points: user.points,
    history: user.history,
    addPoints,
    spendPoints,
    addWins,
    clearHistory,
    resetUser,
  };
}
