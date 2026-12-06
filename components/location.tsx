"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { locations, type Location } from "@/lib/catalog";

type LocationValue = {
  location: Location;
  setLocation: (id: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
};

const LocationContext = createContext<LocationValue | null>(null);

export function LocationProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState("sleman");
  const [open, setOpen] = useState(false);

  const value = useMemo<LocationValue>(() => {
    const location = locations.find((item) => item.id === id) ?? locations[0];
    return {
      location,
      setLocation: (next: string) => {
        setId(next);
        setOpen(false);
      },
      open,
      setOpen,
    };
  }, [id, open]);

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (!context) throw new Error("useLocation must be used inside LocationProvider");
  return context;
}
