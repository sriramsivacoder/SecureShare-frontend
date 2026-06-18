import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteFile, getFileStats, getFiles, uploadFile, downloadFile } from "../api/files";
import { downloadBlob } from "../utils/formatters";

export function useFiles() {
  return useQuery({
    queryKey: ["files"],
    queryFn: async () => {
      const { data } = await getFiles();
      return data;
    }
  });
}

export function useFileStats() {
  return useQuery({
    queryKey: ["fileStats"],
    queryFn: async () => {
      const { data } = await getFileStats();
      return data;
    }
  });
}

export function useUploadFile() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ file, onProgress }) => uploadFile(file, onProgress),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["files"] });
      qc.invalidateQueries({ queryKey: ["fileStats"] });
      toast.success("File uploaded successfully");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Upload failed");
    }
  });
}

export function useDeleteFile() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id) => deleteFile(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["files"] });
      qc.invalidateQueries({ queryKey: ["fileStats"] });
      qc.invalidateQueries({ queryKey: ["shares"] });
      toast.success("File deleted");
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Delete failed");
    }
  });
}

export function useDownloadFile() {
  return useMutation({
    mutationFn: async ({ id, fileName }) => {
      const { data: blob } = await downloadFile(id);
      downloadBlob(blob, fileName);
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Download failed");
    }
  });
}
