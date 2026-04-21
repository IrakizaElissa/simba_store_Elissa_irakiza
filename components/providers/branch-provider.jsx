"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getPublicBranchById, getPublicDefaultBranchId, publicBranches } from "@/lib/public-branches";

const BranchContext = createContext(null);

export function BranchProvider({ children }) {
  const [branchId, setBranchId] = useState(getPublicDefaultBranchId());

  useEffect(() => {
    const savedBranch = window.localStorage.getItem("simba-branch");
    if (savedBranch) {
      setBranchId(savedBranch);
    }
  }, []);

  const branches = publicBranches;
  const selectedBranch = getPublicBranchById(branchId);

  const changeBranch = (nextBranchId) => {
    setBranchId(nextBranchId);
    window.localStorage.setItem("simba-branch", nextBranchId);
  };

  const value = useMemo(
    () => ({
      branches,
      branchId: selectedBranch.id,
      selectedBranch,
      setBranchId: changeBranch,
    }),
    [branches, selectedBranch]
  );

  return <BranchContext.Provider value={value}>{children}</BranchContext.Provider>;
}

export function useBranch() {
  const context = useContext(BranchContext);
  if (!context) {
    throw new Error("useBranch must be used inside BranchProvider");
  }

  return context;
}
