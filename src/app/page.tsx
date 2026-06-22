"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { animate, useMotionValue } from "motion/react";
import confetti from "canvas-confetti";
import { Gift, Settings } from "lucide-react";
import { toast } from "sonner";

import { SiteHeader } from "@/components/site-header";
import { ResultDialog } from "@/components/spinner/result-dialog";
import { SpinWheel, type WheelSegment } from "@/components/spinner/spin-wheel";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { SparklesText } from "@/components/ui/sparkles-text";
import { usePrizes } from "@/hooks/use-prizes";
import { useUser } from "@/hooks/use-user";
import { commitResults, drawResults } from "@/lib/spin";
import { cn } from "@/lib/utils";
import type { WinRecord } from "@/lib/types";

const COST = { single: 100, multi: 1000 };
const CONFETTI_COLORS = ["#7cc6f5", "#f9a8d4", "#a78bfa", "#fcd34d"];

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function SpinnerPage() {
  const { prizes, withRarity } = usePrizes();
  const { points, spendPoints } = useUser();

  const rotate = useMotionValue(0);
  const [spinning, setSpinning] = useState(false);
  const [results, setResults] = useState<WinRecord[]>([]);
  const [resultOpen, setResultOpen] = useState(false);

  const segments = useMemo<WheelSegment[]>(
    () =>
      withRarity.map((p) => ({ id: p.id, label: p.title, tier: p.rarity })),
    [withRarity],
  );

  const noPrizes = prizes.length === 0;
  const noStock = !noPrizes && segments.length === 0;

  async function runSpin(count: number) {
    if (spinning) return;

    if (segments.length === 0) {
      toast.error("Belum ada hadiah yang tersedia.");
      return;
    }
    const cost = count === 1 ? COST.single : COST.multi;
    if (points < cost) {
      toast.error(`Poin kurang. Butuh ${cost} poin.`);
      return;
    }

    const records = drawResults(withRarity, count);
    if (records.length === 0) {
      toast.error("Stok hadiah habis.");
      return;
    }

    spendPoints(cost);
    setSpinning(true);

    const seg = 360 / segments.length;
    const fullTurns = count === 1 ? 5 : 3;
    const duration = count === 1 ? 3.4 : 1.1;

    for (let i = 0; i < records.length; i++) {
      const idx = segments.findIndex((s) => s.id === records[i].prizeId);
      const center = idx * seg + seg / 2;
      const jitter = (Math.random() - 0.5) * seg * 0.6;
      const desiredMod = (((360 - (center + jitter)) % 360) + 360) % 360;

      const current = rotate.get();
      const currentMod = ((current % 360) + 360) % 360;
      let delta = desiredMod - currentMod;
      if (delta < 0) delta += 360;

      const target = current + fullTurns * 360 + delta;
      await animate(rotate, target, {
        duration,
        ease: [0.16, 1, 0.3, 1],
      }).finished;

      if (count > 1 && i < records.length - 1) await wait(220);
    }

    commitResults(records);

    const big = records.some((r) => r.rarity === "legendary");
    confetti({
      particleCount: big ? 180 : 90,
      spread: big ? 120 : 80,
      startVelocity: 45,
      origin: { x: 0.5, y: 0.4 },
      colors: CONFETTI_COLORS,
    });

    setResults(records);
    setResultOpen(true);
    setSpinning(false);
  }

  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-8 px-4 py-10 text-center">
        <div className="space-y-2">
          <SparklesText className="text-4xl sm:text-5xl">
            Spin Rewards
          </SparklesText>
          <p className="text-sm text-muted-foreground">
            Putar rodanya & menangkan hadiah impianmu ✨
          </p>
        </div>

        {noPrizes ? (
          <Card className="flex max-w-sm flex-col items-center gap-3 py-12 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-secondary text-secondary-foreground">
              <Gift className="size-7" />
            </span>
            <p className="font-heading text-lg font-semibold">
              Belum ada hadiah
            </p>
            <p className="text-sm text-muted-foreground">
              Tambah hadiah dulu di panel admin supaya roda bisa diputar.
            </p>
            <Button
              render={<Link href="/admin/prizes" />}
              className="gap-1.5"
            >
              <Settings className="size-4" />
              Ke Panel Admin
            </Button>
          </Card>
        ) : (
          <>
            <SpinWheel segments={segments} rotate={rotate} />

            {noStock && (
              <p className="text-sm font-medium text-muted-foreground">
                Semua stok hadiah habis. Tambah stok di panel admin.
              </p>
            )}

            <div className="flex flex-col items-center gap-3">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <ShimmerButton
                  onClick={() => runSpin(1)}
                  disabled={spinning || noStock || points < COST.single}
                  background="linear-gradient(135deg, #38bdf8, #818cf8)"
                  className={cn(
                    "flex-col gap-0 px-8 py-3",
                    (spinning || noStock || points < COST.single) &&
                      "cursor-not-allowed opacity-50",
                  )}
                >
                  <span className="text-base font-bold">Spin 1x</span>
                  <span className="text-xs opacity-90">
                    {COST.single} poin
                  </span>
                </ShimmerButton>

                <ShimmerButton
                  onClick={() => runSpin(11)}
                  disabled={spinning || noStock || points < COST.multi}
                  background="linear-gradient(135deg, #f472b6, #c084fc)"
                  className={cn(
                    "flex-col gap-0 px-8 py-3",
                    (spinning || noStock || points < COST.multi) &&
                      "cursor-not-allowed opacity-50",
                  )}
                >
                  <span className="text-base font-bold">Spin 11x</span>
                  <span className="text-xs opacity-90">{COST.multi} poin</span>
                </ShimmerButton>
              </div>

              <p className="text-xs text-muted-foreground">
                Spin 11x = 11 putaran sekaligus, hemat 100 poin 🎁 · Kurang poin?{" "}
                <Link
                  href="/missions"
                  className="font-medium text-primary underline-offset-2 hover:underline"
                >
                  Kerjakan misi
                </Link>
              </p>
            </div>
          </>
        )}
      </main>

      <ResultDialog
        open={resultOpen}
        onOpenChange={setResultOpen}
        records={results}
      />
    </div>
  );
}
