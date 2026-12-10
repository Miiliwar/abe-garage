import React from "react";
import { Outlet } from "react-router-dom";
import AdminMenu from "../../components/Admin/AdminMenu/AdminMenu";

function AdminLayout() {
  return (
    <div className="container-fluid admin-pages" style={{ padding: 0 }}>
      <div className="row" style={{ margin: 0 }}>
        {/* Single Sidebar */}
        <div className="col-md-3 admin-left-side" style={{ padding: 0 }}>
          <AdminMenu />
        </div>

        {/* Page Content */}
        <div className="col-md-9 admin-right-side" style={{ padding: "20px" }}>
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
