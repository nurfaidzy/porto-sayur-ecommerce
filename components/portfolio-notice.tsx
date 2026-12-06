"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

type PortfolioNoticeValue = {
  openNotice: () => void;
};

const PortfolioNoticeContext = createContext<PortfolioNoticeValue | null>(null);

export function PortfolioNoticeProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openNotice = useCallback(() => setOpen(true), []);

  return (
    <PortfolioNoticeContext.Provider value={{ openNotice }}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md gap-4">
          <Badge variant="butter" className="w-fit">
            Demo portofolio
          </Badge>
          <DialogTitle className="font-display text-2xl font-bold tracking-[-0.03em]">
            Ini website portofolio
          </DialogTitle>
          <DialogDescription className="text-sm leading-relaxed text-muted-foreground">
            Pasar Pagi adalah demo portofolio. Tidak ada pesanan, pembayaran,
            atau WhatsApp yang benar-benar dikirim.
          </DialogDescription>
          <Button
            type="button"
            size="pill"
            className="mt-2 w-full"
            onClick={() => setOpen(false)}
          >
            Mengerti
          </Button>
        </DialogContent>
      </Dialog>
    </PortfolioNoticeContext.Provider>
  );
}

export function usePortfolioNotice() {
  const context = useContext(PortfolioNoticeContext);
  if (!context)
    throw new Error(
      "usePortfolioNotice must be used inside PortfolioNoticeProvider",
    );
  return context;
}
