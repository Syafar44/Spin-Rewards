"use client";

import Link from "next/link";
import confetti from "canvas-confetti";
import { Sparkles, Target } from "lucide-react";
import { toast } from "sonner";

import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useMissions } from "@/hooks/use-missions";
import { useUser } from "@/hooks/use-user";
import { formatNumber } from "@/lib/format";
import type { Mission } from "@/lib/types";

const CONFETTI_COLORS = ["#7cc6f5", "#f9a8d4", "#a78bfa", "#fcd34d"];

export default function MissionsPage() {
  const { missions } = useMissions();
  const { addPoints } = useUser();

  function handleComplete(mission: Mission, event: React.MouseEvent) {
    addPoints(mission.point);

    const rect = event.currentTarget.getBoundingClientRect();
    confetti({
      particleCount: 60,
      spread: 70,
      startVelocity: 30,
      colors: CONFETTI_COLORS,
      origin: {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      },
    });

    toast.success(`Misi selesai! +${formatNumber(mission.point)} poin`);
  }

  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 space-y-6 px-4 py-8">
        <div className="space-y-1">
          <h1 className="font-heading text-2xl font-bold tracking-tight">
            Misi
          </h1>
          <p className="text-sm text-muted-foreground">
            Selesaikan misi untuk mengumpulkan poin, lalu pakai untuk spin.
          </p>
        </div>

        {missions.length === 0 ? (
          <Card className="flex flex-col items-center gap-3 py-14 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-secondary text-secondary-foreground">
              <Target className="size-7" />
            </span>
            <p className="font-heading text-lg font-semibold">Belum ada misi</p>
            <p className="max-w-sm text-sm text-muted-foreground">
              Admin belum membuat misi. Tambah lewat panel admin dulu.
            </p>
            <Button
              variant="outline"
              render={<Link href="/admin/missions" />}
              className="gap-1.5"
            >
              <Sparkles className="size-4" />
              Ke Panel Admin
            </Button>
          </Card>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {missions.map((mission) => (
              <Card
                key={mission.id}
                className="flex-row items-center justify-between gap-3 p-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                    <Target className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-medium">{mission.title}</p>
                    <p className="text-sm font-semibold text-primary">
                      +{formatNumber(mission.point)} poin
                    </p>
                  </div>
                </div>
                <Button
                  size="sm"
                  className="shrink-0"
                  onClick={(e) => handleComplete(mission, e)}
                >
                  Selesaikan
                </Button>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
