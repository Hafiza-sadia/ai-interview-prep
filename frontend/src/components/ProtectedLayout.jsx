import { Outlet } from "react-router-dom";
import AppLayout from "./AppLayout";
import { ProtectedRoute } from "../features/auth/protected";

export default function ProtectedLayout() {
  return (
    <ProtectedRoute>
      <AppLayout>
        <Outlet />
      </AppLayout>
    </ProtectedRoute>
  );
}
