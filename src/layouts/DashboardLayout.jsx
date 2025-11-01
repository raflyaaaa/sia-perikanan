import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { useState } from "react";

const DashboardLayout = () => {
  const [pageTitle, setPageTitle] = useState("Dashboard");

  return (
    <div className="flex min-h-screen bg-sky-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar title={pageTitle} />
        <main className="flex-1 p-6">
          <Outlet context={{ setPageTitle }} />
        </main>
        {/* Footer */}
        <footer className="bg-white border-t border-sky-100 py-4 px-6 text-center text-sm text-gray-600">
          <p>
            &copy; 2025 Dinas Perikanan Banyuwangi. Sistem Informasi Arsip
            Dokumen.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default DashboardLayout;
