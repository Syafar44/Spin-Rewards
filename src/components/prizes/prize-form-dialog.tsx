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
import { formatRupiah } from "@/lib/format";
import type { PrizeInput } from "@/lib/prizes";
import type { Prize } from "@/lib/types";

interface PrizeFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Jika ada → mode edit. */
  prize?: Prize | null;
  onSubmit: (input: PrizeInput) => void;
}

export function PrizeFormDialog({
  open,
  onOpenChange,
  prize,
  onSubmit,
}: PrizeFormDialogProps) {
  const isEdit = Boolean(prize);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEdit ? "Edit Hadiah" : "Tambah Hadiah"}</DialogTitle>
          <DialogDescription>
            Rarity & peluang menang dihitung otomatis dari harga — tidak perlu
            diisi manual.
          </DialogDescription>
        </DialogHeader>

        {/* Di-key per target supaya field selalu mulai dari nilai yang benar
            tanpa perlu sync via effect. */}
        <PrizeFormFields
          key={prize?.id ?? "new"}
          prize={prize ?? null}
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

function PrizeFormFields({
  prize,
  isEdit,
  onSubmit,
}: {
  prize: Prize | null;
  isEdit: boolean;
  onSubmit: (input: PrizeInput) => void;
}) {
  const [title, setTitle] = useState(prize?.title ?? "");
  const [price, setPrice] = useState(prize ? String(prize.price) : "");
  const [stock, setStock] = useState(prize ? String(prize.stock) : "");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const priceNum = Number(price);
    const stockNum = Number(stock);

    if (!title.trim()) return setError("Nama hadiah wajib diisi.");
    if (!Number.isFinite(priceNum) || priceNum <= 0)
      return setError("Harga harus angka lebih dari 0.");
    if (!Number.isFinite(stockNum) || stockNum < 0)
      return setError("Stok tidak boleh negatif.");

    onSubmit({ title, price: priceNum, stock: stockNum });
  }

  const priceNum = Number(price);
  const pricePreview =
    Number.isFinite(priceNum) && priceNum > 0 ? formatRupiah(priceNum) : null;

  return (
    <>
      <form id="prize-form" onSubmit={handleSubmit} className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="prize-title">Nama Hadiah</Label>
          <Input
            id="prize-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="contoh: Tas Selempang"
            autoFocus
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="prize-price">Harga (Rp)</Label>
          <Input
            id="prize-price"
            type="number"
            inputMode="numeric"
            min={1}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="100000"
          />
          {pricePreview && (
            <p className="text-xs text-muted-foreground">{pricePreview}</p>
          )}
        </div>

        <div className="grid gap-2">
          <Label htmlFor="prize-stock">Stok</Label>
          <Input
            id="prize-stock"
            type="number"
            inputMode="numeric"
            min={0}
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            placeholder="10"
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
        <Button type="submit" form="prize-form">
          {isEdit ? "Simpan Perubahan" : "Tambah"}
        </Button>
      </DialogFooter>
    </>
  );
}
