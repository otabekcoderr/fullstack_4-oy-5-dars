import { Outlet } from "react-router-dom";
import AdminNavbar from "../pages/admin/AdminNavbar";

function AdminLayout() {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-white">
      <AdminNavbar />
      <main className="flex-1 min-w-0">
        <Outlet />
      </main>
    </div>
  );
}
export default AdminLayout;
