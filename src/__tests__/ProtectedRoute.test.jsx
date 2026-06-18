import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ProtectedRoute from "../routes/ProtectedRoute";

vi.mock("../hooks/useAuth", () => ({
  useAuth: vi.fn()
}));

import { useAuth } from "../hooks/useAuth";

function Protected() {
  return <div>Protected Content</div>;
}
function LoginPage() {
  return <div>Login Page</div>;
}

function renderWithAuth(authState) {
  useAuth.mockReturnValue(authState);
  const qc = new QueryClient();
  return render(
    <QueryClientProvider client={qc}>
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/dashboard"
            element={<ProtectedRoute><Protected /></ProtectedRoute>}
          />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>
  );
}

describe("ProtectedRoute", () => {
  it("renders children when authenticated", () => {
    renderWithAuth({ isAuthenticated: true, isLoading: false });
    expect(screen.getByText("Protected Content")).toBeInTheDocument();
  });

  it("redirects to /login when unauthenticated", () => {
    renderWithAuth({ isAuthenticated: false, isLoading: false });
    expect(screen.getByText("Login Page")).toBeInTheDocument();
  });

  it("shows spinner while loading", () => {
    renderWithAuth({ isAuthenticated: false, isLoading: true });
    expect(screen.getByLabelText(/loading/i)).toBeInTheDocument();
  });
});
