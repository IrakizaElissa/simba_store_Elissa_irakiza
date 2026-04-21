import branchDataset from "@/data/simba_branches.json";

export const publicBranches = branchDataset.branches;

export function getPublicBranchById(branchId) {
  return publicBranches.find((branch) => branch.id === branchId) ?? publicBranches[0];
}

export function getPublicDefaultBranchId() {
  return publicBranches[0]?.id;
}
