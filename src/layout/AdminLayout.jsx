import { Outlet } from "react-router-dom";
import AdminNavbar from "../pages/admin/AdminNavbar";

function AdminLayout() {
  return (
    <>
      <div className="flex">
        <AdminNavbar />
        <Outlet></Outlet>
      </div>
    </>
  );
}
export default AdminLayout;
