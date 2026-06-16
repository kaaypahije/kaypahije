import { AdminLayout } from "@/admin/layout/AdminLayout";
import { AdminProtectedRoute } from "@/admin/routes/AdminProtectedRoute";

export function AdminRoot() {
  return (
    <AdminProtectedRoute>
      <AdminLayout />
    </AdminProtectedRoute>
  );
}
