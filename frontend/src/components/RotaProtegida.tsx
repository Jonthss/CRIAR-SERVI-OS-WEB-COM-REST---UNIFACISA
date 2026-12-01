import type { ReactNode } from "react";
import { Navigate } from "react-router";

export function RotaProtegida({ children }: { children: ReactNode }) {
    const token = localStorage.getItem("token");
    return token ? children : <Navigate to="/login" replace />;
}