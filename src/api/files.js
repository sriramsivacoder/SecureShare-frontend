import api from "./axiosInstance";

export const getFiles = () => api.get("/files");
export const getFileStats = () => api.get("/files/stats");
export const deleteFile = (id) => api.delete(`/files/${id}`);
export const downloadFile = (id) => api.get(`/files/${id}/download`, { responseType: "blob" });

export const uploadFile = (file, onProgress) => {
  const form = new FormData();
  form.append("file", file);

  return api.post("/files/upload", form, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (e) => {
      if (onProgress && e.total) {
        onProgress(Math.round((e.loaded * 100) / e.total));
      }
    }
  });
};
