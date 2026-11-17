import React, { createContext, useContext, useEffect, useState } from "react";
import type { LaptopSummary } from "@technoryn/shared";

interface CompareContextType {
  selectedLaptops: LaptopSummary[];
  addToCompare: (laptop: LaptopSummary) => boolean;
  removeFromCompare: (slug: string) => void;
  isInCompare: (slug: string) => boolean;
  clearCompare: () => void;
}

const CompareContext = createContext<CompareContextType | undefined>(undefined);

const STORAGE_KEY = "technoryn_compare_queue";

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [selectedLaptops, setSelectedLaptops] = useState<LaptopSummary[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedLaptops));
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [selectedLaptops]);

  const addToCompare = (laptop: LaptopSummary): boolean => {
    if (selectedLaptops.some((l) => l.slug === laptop.slug)) {
      return false;
    }
    if (selectedLaptops.length >= 3) {
      alert("You can compare up to 3 laptops at a time.");
      return false;
    }
    setSelectedLaptops((prev) => [...prev, laptop]);
    return true;
  };

  const removeFromCompare = (slug: string) => {
    setSelectedLaptops((prev) => prev.filter((l) => l.slug !== slug));
  };

  const isInCompare = (slug: string) => {
    return selectedLaptops.some((l) => l.slug === slug);
  };

  const clearCompare = () => {
    setSelectedLaptops([]);
  };

  return (
    <CompareContext.Provider
      value={{
        selectedLaptops,
        addToCompare,
        removeFromCompare,
        isInCompare,
        clearCompare,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error("useCompare must be used within a CompareProvider");
  }
  return context;
}
