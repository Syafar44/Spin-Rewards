"use client";

import { Gift } from "lucide-react";

import { RarityBadge } from "@/components/prizes/rarity-badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatRupiah } from "@/lib/format";
import type { WinRecord } from "@/lib/types";

interface ResultDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  records: WinRecord[];
}

export function ResultDialog({ open, onOpenChange, records }: ResultDialogProps) {
  const single = records.length === 1;
  const win = records[0];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-center">
            {single ? "Selamat! 🎉" : `Kamu dapat ${records.length} hadiah! 🎉`}
          </DialogTitle>
          <DialogDescription className="text-center">
            {single
              ? "Hadiah berhasil dimenangkan."
              : "Semua hadiah dari Spin 11x."}
          </DialogDescription>
        </DialogHeader>

        {single && win ? (
          <div className="flex flex-col items-center gap-3 py-2">
            <span className="grid size-16 place-items-center rounded-2xl bg-secondary text-secondary-foreground">
              <Gift className="size-8" />
            </span>
            <p className="font-heading text-xl font-bold">{win.title}</p>
            <RarityBadge rarity={win.rarity} />
            <p className="text-sm text-muted-foreground">
              {formatRupiah(win.price)}
            </p>
          </div>
        ) : (
          <div className="grid max-h-72 grid-cols-2 gap-2 overflow-y-auto py-1">
            {records.map((record) => (
              <div
                key={record.id}
                className="flex items-center gap-2 rounded-xl border border-border bg-card p-2.5"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-secondary text-secondary-foreground">
                  <Gift className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{record.title}</p>
                  <RarityBadge rarity={record.rarity} className="mt-0.5" />
                </div>
              </div>
            ))}
          </div>
        )}

        <DialogFooter>
          <DialogClose render={<Button className="w-full sm:w-auto" />}>
            Mantap!
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
