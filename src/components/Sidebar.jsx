import { NavLink } from "react-router-dom";
import {
  FiHome,
  FiFileText,
  FiPlusCircle,
  FiClock,
  FiUsers,
  FiLogOut,
} from "react-icons/fi";
import { GiWaveCrest } from "react-icons/gi";
import useAuthStore from "../store/useAuthStore";

const Sidebar = () => {
  const { user, logout } = useAuthStore();
  const isAdmin = user?.role === "admin";

  const menuItems = [
    { path: "/dashboard", icon: FiHome, label: "Dashboard", adminOnly: false },
    {
      path: "/documents",
      icon: FiFileText,
      label: "Dokumen",
      adminOnly: false,
    },
    {
      path: "/documents/new",
      icon: FiPlusCircle,
      label: "Tambah Dokumen",
      adminOnly: true,
    },
    {
      path: "/history",
      icon: FiClock,
      label: "Riwayat Akses",
      adminOnly: true,
    },
    { path: "/users", icon: FiUsers, label: "Kelola User", adminOnly: true },
  ];

  return (
    <aside className="w-64 bg-sky-950 text-white min-h-screen flex flex-col shadow-2xl">
      {/* Logo & Title */}
      <div className="p-6 ocean-gradient">
        <div className="flex items-center space-x-3">
          <GiWaveCrest className="text-4xl text-white" />
          <div>
            <h1 className="text-xl font-bold">SIA Dokumen</h1>
            <p className="text-xs text-sky-100">Dinas Perikanan</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="px-6 py-4 bg-sky-900 border-b border-sky-800">
        <p className="text-sm text-sky-200">Selamat datang,</p>
        <p className="font-semibold">{user?.name || "User"}</p>
        <span
          className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${
            isAdmin ? "bg-cyan-500 text-white" : "bg-teal-500 text-white"
          }`}
        >
          {isAdmin ? "Administrator" : "Karyawan"}
        </span>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 py-6 space-y-1">
        {menuItems.map((item) => {
          // Skip admin-only items for non-admin users
          if (item.adminOnly && !isAdmin) return null;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center space-x-3 px-6 py-3 transition-colors duration-200
                ${
                  isActive
                    ? "bg-sky-700 text-white border-r-4 border-cyan-400"
                    : "text-sky-200 hover:bg-sky-800 hover:text-white"
                }
              `}
            >
              <item.icon className="text-xl" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="p-6 border-t border-sky-800">
        <button
          onClick={logout}
          className="flex items-center space-x-3 w-full px-4 py-3 bg-red-600 hover:bg-red-700 rounded-lg transition-colors duration-200 font-medium"
        >
          <FiLogOut className="text-xl" />
          <span>Keluar</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
