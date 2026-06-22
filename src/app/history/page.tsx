"use client";

import { useState } from "react";
import Link from "next/link";
import { Gift, History as HistoryIcon, Trash2 } from "lucide-react";
import { toast } from "sonner";

import { ConfirmDialog } from "@/components/confirm-dialog";
import { RarityBadge } from "@/components/prizes/rarity-badge";
import { SiteHeader } from "@/components/site-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { NumberTicker } from "@/components/ui/number-ticker";
import { useUser } from "@/hooks/use-user";
import { formatDateTime, formatRupiah } from "@/lib/format";

export default function HistoryPage() {
  const { history, clearHistory } = useUser();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const totalValue = history.reduce((sum, record) => sum + record.price, 0);

  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader />

      <main className="mx-auto w-full max-w-3xl flex-1 space-y-6 px-4 py-8">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-heading text-2xl font-bold tracking-tight">
              Riwayat Hadiah
            </h1>
            <p className="text-sm text-muted-foreground">
              Semua hadiah yang sudah kamu menangkan.
            </p>
          </div>
          {history.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 text-destructive hover:text-destructive"
              onClick={() => setConfirmOpen(true)}
            >
              <Trash2 className="size-4" />
              Hapus
            </Button>
          )}
        </div>

        {history.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:max-w-xs">
            <Card className="p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Total Hadiah
              </p>
              <NumberTicker
                value={history.length}
                className="text-2xl font-bold text-foreground"
              />
            </Card>
            <Card className="p-4">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Total Nilai
              </p>
              <p className="text-xl font-bold text-foreground">
                {formatRupiah(totalValue)}
              </p>
            </Card>
          </div>
        )}

        {history.length === 0 ? (
          <Card className="flex flex-col items-center gap-3 py-14 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-secondary text-secondary-foreground">
              <HistoryIcon className="size-7" />
            </span>
            <p className="font-heading text-lg font-semibold">
              Belum ada riwayat
            </p>
            <p className="max-w-sm text-sm text-muted-foreground">
              Menangkan hadiah lewat spin dulu, nanti otomatis muncul di sini.
            </p>
            <Button render={<Link href="/" />} className="gap-1.5">
              <Gift className="size-4" />
              Mulai Spin
            </Button>
          </Card>
        ) : (
          <div className="space-y-2">
            {history.map((record) => (
              <Card
                key={record.id}
                className="flex-row items-center justify-between gap-3 p-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-secondary text-secondary-foreground">
                    <Gift className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-medium">{record.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDateTime(record.wonAt)}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <RarityBadge rarity={record.rarity} />
                  <span className="text-sm text-muted-foreground">
                    {formatRupiah(record.price)}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title="Hapus semua riwayat?"
        description="Daftar hadiah yang dimenangkan akan dikosongkan. Saldo poin tidak berubah."
        onConfirm={() => {
          clearHistory();
          toast.success("Riwayat dihapus");
        }}
      />
    </div>
  );
}
