import api from "./axiosInstance";

export const register = (data) => api.post("/auth/register", data);
export const login = (data) => api.post("/auth/login", data);
export const logout = () => api.post("/auth/logout");
export const getMe = () => api.get("/auth/me");
export const updateProfile = (data) => api.patch("/users/profile", data);
export const changePassword = (data) => api.patch("/users/change-password", data);
