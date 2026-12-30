// src/app/admin/layout.js
import AdminSidebar from "@/components/layout/AdminSidebar";

export const metadata = { title: "Admin" };
export const dynamic = "force-dynamic";

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-muted/30 md:flex-row">
      <AdminSidebar />
      <main className="min-w-0 flex-1 p-4 md:p-6">{children}</main>
    </div>
  );
}