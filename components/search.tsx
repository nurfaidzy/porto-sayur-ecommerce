"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { scrollToId } from "@/lib/utils";

type SearchState = {
  query: string;
  setQuery: (value: string) => void;
  submit: () => void;
};

const SearchContext = createContext<SearchState | null>(null);

export function SearchProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const value = useMemo<SearchState>(
    () => ({
      query,
      setQuery,
      submit: () => {
        if (!scrollToId("sayur")) router.push("/#sayur");
      },
    }),
    [query, router],
  );

  return (
    <SearchContext.Provider value={value}>{children}</SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) throw new Error("useSearch must be used inside SearchProvider");
  return context;
}
