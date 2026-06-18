import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createShare, getShares, revokeShare } from "../api/shares";

export function useShares() {
  return useQuery({
    queryKey: ["shares"],
    queryFn: async () => {
      const { data } = await getShares();
      return data;
    }
  });
}

export function useCreateShare() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload) => createShare(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["shares"] });
      qc.invalidateQueries({ queryKey: ["fileStats"] });
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to create share link");
    }
  });
}

export function useRevokeShare() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => revokeShare(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["shares"] });
      qc.invalidateQueries({ queryKey: ["fileStats"] });
      toast.success("Share link revoked");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Failed to revoke share");
    }
  });
}
