import api from "./axiosInstance";

export const getShares = () => api.get("/shares");
export const createShare = (data) => api.post("/shares", data);
export const revokeShare = (id) => api.delete(`/shares/${id}`);
export const getShareInfo = (token) => api.get(`/shares/link/${token}`);
export const verifySharePassword = (token, password) =>
  api.post(`/shares/link/${token}/access`, { password });
export const downloadSharedFile = (token, accessToken) =>
  api.get(`/shares/link/${token}/download`, {
    responseType: "blob",
    headers: { Authorization: `Bearer ${accessToken}` }
  });
