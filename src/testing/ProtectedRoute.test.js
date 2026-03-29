import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import { AuthContext } from "../auth-system/AuthContext";

const Dashboard = () => <h1>Dashboard</h1>;
const Login = () => <h1>Login Page</h1>;

test("redirects to login if not authenticated", () => {
  render(
    <AuthContext.Provider value={{ user: null }}>
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>
  );

  expect(screen.getByText("Login Page")).toBeInTheDocument();
});