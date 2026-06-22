"use client";

import { useState } from "react";
import { Pencil, Plus, Sparkles, Target, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { ConfirmDialog } from "@/components/confirm-dialog";
import { MissionFormDialog } from "@/components/missions/mission-form-dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { NumberTicker } from "@/components/ui/number-ticker";
import { useMissions } from "@/hooks/use-missions";
import type { MissionInput } from "@/lib/missions";
import { formatNumber } from "@/lib/format";
import type { Mission } from "@/lib/types";

const SEED_MISSIONS: MissionInput[] = [
  { title: "Login Harian", point: 50 },
  { title: "Lengkapi Profil", point: 100 },
  { title: "Skuad 10x", point: 100 },
  { title: "Bagikan ke Teman", point: 150 },
  { title: "Belanja Pertama", point: 200 },
];

export default function MissionsAdminPage() {
  const { missions, add, update, remove } = useMissions();

  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState<Mission | null>(null);
  const [deleting, setDeleting] = useState<Mission | null>(null);

  const totalPoint = missions.reduce((sum, m) => sum + m.point, 0);

  function handleAdd(input: MissionInput) {
    add(input);
    toast.success(`Misi "${input.title}" ditambahkan`);
  }

  function handleUpdate(input: MissionInput) {
    if (!editing) return;
    update(editing.id, input);
    toast.success("Perubahan disimpan");
  }

  function handleDelete() {
    if (!deleting) return;
    remove(deleting.id);
    toast.success(`Misi "${deleting.title}" dihapus`);
  }

  function handleSeed() {
    SEED_MISSIONS.forEach(add);
    toast.success("Data contoh ditambahkan");
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <h1 className="font-heading text-2xl font-bold tracking-tight">
            Kelola Misi
          </h1>
          <p className="text-sm text-muted-foreground">
            User menyelesaikan misi untuk mendapat poin. Poin dipakai untuk spin.
          </p>
        </div>
        <Button onClick={() => setAddOpen(true)} className="gap-1.5">
          <Plus className="size-4" />
          Tambah Misi
        </Button>
      </div>

      {/* Ringkasan */}
      <div className="grid grid-cols-2 gap-3 sm:max-w-xs">
        <Card className="p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            Total Misi
          </p>
          <NumberTicker
            value={missions.length}
            className="text-2xl font-bold text-foreground"
          />
        </Card>
        <Card className="p-4">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            Total Poin
          </p>
          <NumberTicker
            value={totalPoint}
            className="text-2xl font-bold text-foreground"
          />
        </Card>
      </div>

      {missions.length === 0 ? (
        <Card className="flex flex-col items-center gap-4 py-14 text-center">
          <span className="grid size-14 place-items-center rounded-2xl bg-secondary text-secondary-foreground">
            <Target className="size-7" />
          </span>
          <div className="space-y-1">
            <p className="font-heading text-lg font-semibold">Belum ada misi</p>
            <p className="text-sm text-muted-foreground">
              Tambah misi pertama, atau isi data contoh untuk mencoba.
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={() => setAddOpen(true)} className="gap-1.5">
              <Plus className="size-4" />
              Tambah Misi
            </Button>
            <Button variant="outline" onClick={handleSeed} className="gap-1.5">
              <Sparkles className="size-4" />
              Isi Data Contoh
            </Button>
          </div>
        </Card>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {missions.map((mission) => (
            <Card key={mission.id} className="gap-0 p-0">
              <div className="flex items-start justify-between gap-2 p-4">
                <h3 className="min-w-0 truncate font-heading font-semibold">
                  {mission.title}
                </h3>
                <span className="shrink-0 rounded-full bg-secondary px-2.5 py-0.5 text-sm font-semibold text-secondary-foreground">
                  +{formatNumber(mission.point)}
                </span>
              </div>
              <div className="flex gap-1 border-t bg-muted/30 p-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1 gap-1.5"
                  onClick={() => setEditing(mission)}
                >
                  <Pencil className="size-3.5" />
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1 gap-1.5 text-destructive hover:text-destructive"
                  onClick={() => setDeleting(mission)}
                >
                  <Trash2 className="size-3.5" />
                  Hapus
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Dialogs */}
      <MissionFormDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        onSubmit={handleAdd}
      />
      <MissionFormDialog
        open={editing !== null}
        onOpenChange={(open) => !open && setEditing(null)}
        mission={editing}
        onSubmit={handleUpdate}
      />
      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(open) => !open && setDeleting(null)}
        title="Hapus misi?"
        description={
          deleting ? `"${deleting.title}" akan dihapus permanen.` : undefined
        }
        onConfirm={handleDelete}
      />
    </div>
  );
}
