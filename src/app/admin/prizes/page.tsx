"use client";

import { useState } from "react";
import { Gift, Pencil, Plus, Sparkles, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { ConfirmDialog } from "@/components/confirm-dialog";
import { PrizeFormDialog } from "@/components/prizes/prize-form-dialog";
import { RarityBadge } from "@/components/prizes/rarity-badge";
import { BorderBeam } from "@/components/ui/border-beam";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { NumberTicker } from "@/components/ui/number-ticker";
import { usePrizes } from "@/hooks/use-prizes";
import type { PrizeInput } from "@/lib/prizes";
import { formatRupiah } from "@/lib/format";
import type { Prize } from "@/lib/types";

const SEED_PRIZES: PrizeInput[] = [
  { title: "Sticker Pack", price: 5000, stock: 50 },
  { title: "Lip Balm", price: 25000, stock: 30 },
  { title: "Tumbler Pastel", price: 50000, stock: 20 },
  { title: "Tas Selempang", price: 100000, stock: 10 },
  { title: "Skincare Set", price: 150000, stock: 8 },
  { title: "Smartwatch", price: 800000, stock: 3 },
  { title: "iPhone", price: 15000000, stock: 1 },
];

export default function PrizesPage() {
  const { prizes, withRarity, rarityById, add, update, remove } = usePrizes();

  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState<Prize | null>(null);
  const [deleting, setDeleting] = useState<Prize | null>(null);

  const totalStock = prizes.reduce((sum, p) => sum + p.stock, 0);
  const maxDropRate = Math.max(1, ...withRarity.map((p) => p.dropRate));

  function handleAdd(input: PrizeInput) {
    add(input);
    toast.success(`Hadiah "${input.title}" ditambahkan`);
  }

  function handleUpdate(input: PrizeInput) {
    if (!editing) return;
    update(editing.id, input);
    toast.success("Perubahan disimpan");
  }

  function handleDelete() {
    if (!deleting) return;
    remove(deleting.id);
    toast.success(`Hadiah "${deleting.title}" dihapus`);
  }

  function handleSeed() {
    SEED_PRIZES.forEach(add);
    toast.success("Data contoh ditambahkan");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-heading text-2xl font-bold tracking-tight">
            Kelola Hadiah
          </h1>
          <p className="text-sm text-muted-foreground">
            Rarity & peluang menang dihitung otomatis dari harga relatif ke semua
            hadiah.
          </p>
        </div>
        <Button onClick={() => setAddOpen(true)} className="gap-1.5">
          <Plus className="size-4" />
          Tambah Hadiah
        </Button>
      </div>

      {/* Ringkasan */}
      <div className="grid grid-cols-2 gap-3 sm:max-w-xs">
        <Card className="p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            Total Hadiah
          </p>
          <NumberTicker
            value={prizes.length}
            className="text-2xl font-bold text-foreground"
          />
        </Card>
        <Card className="p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            Total Stok
          </p>
          <NumberTicker
            value={totalStock}
            className="text-2xl font-bold text-foreground"
          />
        </Card>
      </div>

      {prizes.length === 0 ? (
        <Card className="flex flex-col items-center gap-4 py-14 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-secondary text-secondary-foreground">
            <Gift className="size-7" />
          </span>
          <div className="space-y-1">
            <p className="font-heading text-lg font-semibold">
              Belum ada hadiah
            </p>
            <p className="text-sm text-muted-foreground">
              Tambah hadiah pertama, atau isi data contoh untuk mencoba sistem
              rarity.
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => setAddOpen(true)} className="gap-1.5">
              <Plus className="size-4" />
              Tambah Hadiah
            </Button>
            <Button variant="outline" onClick={handleSeed} className="gap-1.5">
              <Sparkles className="size-4" />
              Isi Data Contoh
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {prizes.map((prize) => {
            const rarity = rarityById.get(prize.id);
            const isLegendary = rarity?.rarity === "legendary";
            return (
              <Card
                key={prize.id}
                className="relative gap-0 overflow-hidden p-0"
              >
                <div className="flex items-start justify-between gap-2 p-4 pb-3">
                  <div className="min-w-0">
                    <h3 className="truncate font-heading font-semibold">
                      {prize.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {formatRupiah(prize.price)}
                    </p>
                  </div>
                  {rarity ? (
                    <RarityBadge
                      rarity={rarity.rarity}
                      dropRate={rarity.dropRate}
                    />
                  ) : (
                    <Badge
                      variant="outline"
                      className="border-muted-foreground/30 text-muted-foreground"
                    >
                      Stok habis
                    </Badge>
                  )}
                </div>

                <div className="space-y-1.5 px-4 pb-4">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Stok: {prize.stock}</span>
                    <span>
                      Peluang: {rarity ? `${rarity.dropRate}%` : "—"}
                    </span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary transition-all"
                      style={{
                        width: rarity
                          ? `${(rarity.dropRate / maxDropRate) * 100}%`
                          : "0%",
                      }}
                    />
                  </div>
                </div>

                <div className="flex gap-1 border-t bg-muted/30 p-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex-1 gap-1.5"
                    onClick={() => setEditing(prize)}
                  >
                    <Pencil className="size-3.5" />
                    Edit
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex-1 gap-1.5 text-destructive hover:text-destructive"
                    onClick={() => setDeleting(prize)}
                  >
                    <Trash2 className="size-3.5" />
                    Hapus
                  </Button>
                </div>

                {isLegendary && (
                  <BorderBeam size={60} duration={5} colorFrom="#fbbf24" colorTo="#f472b6" />
                )}
              </Card>
            );
          })}
        </div>
      )}

      {/* Dialogs */}
      <PrizeFormDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        onSubmit={handleAdd}
      />
      <PrizeFormDialog
        open={editing !== null}
        onOpenChange={(open) => !open && setEditing(null)}
        prize={editing}
        onSubmit={handleUpdate}
      />
      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Hapus hadiah?"
        description={
          deleting
            ? `"${deleting.title}" akan dihapus permanen.`
            : undefined
        }
        onConfirm={handleDelete}
      />
    </div>
  );
}
