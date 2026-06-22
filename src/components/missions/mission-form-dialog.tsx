"use client";

import { useState } from "react";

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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { MissionInput } from "@/lib/missions";
import type { Mission } from "@/lib/types";

interface MissionFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Jika ada → mode edit. */
  mission?: Mission | null;
  onSubmit: (input: MissionInput) => void;
}

export function MissionFormDialog({
  open,
  onOpenChange,
  mission,
  onSubmit,
}: MissionFormDialogProps) {
  const isEdit = Boolean(mission);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Misi" : "Tambah Misi"}</DialogTitle>
          <DialogDescription>
            User menyelesaikan misi ini untuk mendapat poin.
          </DialogDescription>
        </DialogHeader>

        <MissionFormFields
          key={mission?.id ?? "new"}
          mission={mission ?? null}
          isEdit={isEdit}
          onSubmit={(input) => {
            onSubmit(input);
            onOpenChange(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}

function MissionFormFields({
  mission,
  isEdit,
  onSubmit,
}: {
  mission: Mission | null;
  isEdit: boolean;
  onSubmit: (input: MissionInput) => void;
}) {
  const [title, setTitle] = useState(mission?.title ?? "");
  const [point, setPoint] = useState(mission ? String(mission.point) : "");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const pointNum = Number(point);

    if (!title.trim()) return setError("Judul misi wajib diisi.");
    if (!Number.isFinite(pointNum) || pointNum <= 0)
      return setError("Poin harus angka lebih dari 0.");

    onSubmit({ title, point: pointNum });
  }

  return (
    <>
      <form id="mission-form" onSubmit={handleSubmit} className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="mission-title">Judul Misi</Label>
          <Input
            id="mission-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="contoh: Skuad 10x"
            autoFocus
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="mission-point">Poin</Label>
          <Input
            id="mission-point"
            type="number"
            inputMode="numeric"
            min={1}
            value={point}
            onChange={(e) => setPoint(e.target.value)}
            placeholder="100"
          />
        </div>

        {error && (
          <p className="text-sm font-medium text-destructive">{error}</p>
        )}
      </form>

      <DialogFooter>
        <DialogClose render={<Button type="button" variant="ghost" />}>
          Batal
        </DialogClose>
        <Button type="submit" form="mission-form">
          {isEdit ? "Simpan Perubahan" : "Tambah"}
        </Button>
      </DialogFooter>
    </>
  );
}
