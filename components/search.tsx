"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

type SearchState = {
  query: string;
  setQuery: (value: string) => void;
  submit: () => void;
};

const SearchContext = createContext<SearchState>({
  query: "",
  setQuery: () => {},
  submit: () => {},
});

export function SearchProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const value = useMemo<SearchState>(
    () => ({
      query,
      setQuery,
      submit: () => {
        const target = document.getElementById("sayur");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        else router.push("/#sayur");
      },
    }),
    [query, router],
  );

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
}

export function useSearch() {
  return useContext(SearchContext);
}
