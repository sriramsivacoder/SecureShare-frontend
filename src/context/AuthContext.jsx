import { createContext, useCallback, useContext, useEffect, useReducer } from "react";
import { getMe, login as apiLogin, logout as apiLogout, register as apiRegister } from "../api/auth";

const AuthContext = createContext(null);

const initialState = {
  user: null,
  accessToken: sessionStorage.getItem("accessToken") || null,
  isLoading: true,
  isAuthenticated: false
};

function authReducer(state, action) {
  switch (action.type) {
    case "SET_USER":
      return { ...state, user: action.payload, isAuthenticated: true, isLoading: false };
    case "SET_TOKEN":
      sessionStorage.setItem("accessToken", action.payload);
      return { ...state, accessToken: action.payload };
    case "LOGOUT":
      sessionStorage.removeItem("accessToken");
      return { ...initialState, isLoading: false, accessToken: null };
    case "LOADING_DONE":
      return { ...state, isLoading: false };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Load current user on mount
  useEffect(() => {
    const token = sessionStorage.getItem("accessToken");
    if (!token) {
      dispatch({ type: "LOADING_DONE" });
      return;
    }

    getMe()
      .then(({ data }) => dispatch({ type: "SET_USER", payload: data }))
      .catch(() => dispatch({ type: "LOGOUT" }));
  }, []);

  // Listen for forced logout events (token expiration)
  useEffect(() => {
    const handler = () => dispatch({ type: "LOGOUT" });
    window.addEventListener("auth:logout", handler);
    return () => window.removeEventListener("auth:logout", handler);
  }, []);

  const login = useCallback(async (credentials) => {
    const { data } = await apiLogin(credentials);
    sessionStorage.setItem("accessToken", data.accessToken);
    dispatch({ type: "SET_TOKEN", payload: data.accessToken });
    dispatch({ type: "SET_USER", payload: data.user });
    return data;
  }, []);

  const register = useCallback(async (userData) => {
    const { data } = await apiRegister(userData);
    return data;
  }, []);

  const logout = useCallback(async () => {
    try { await apiLogout(); } catch (_) { /* ignore */ }
    dispatch({ type: "LOGOUT" });
  }, []);

  const refreshUser = useCallback(async () => {
    const { data } = await getMe();
    dispatch({ type: "SET_USER", payload: data });
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
