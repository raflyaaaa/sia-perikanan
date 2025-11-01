import { FiBell, FiSearch } from "react-icons/fi";
import useAuthStore from "../store/useAuthStore";

const Topbar = ({ title = "Dashboard" }) => {
  const { user } = useAuthStore();

  return (
    <header className="bg-white shadow-md border-b border-sky-100">
      <div className="px-6 py-4 flex items-center justify-between">
        {/* Title */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
          <p className="text-sm text-gray-500 mt-1">
            Sistem Informasi Arsip Dokumen
          </p>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Search (Optional) */}
          <div className="hidden md:flex items-center bg-sky-50 rounded-lg px-4 py-2 w-64">
            <FiSearch className="text-sky-600 mr-2" />
            <input
              type="text"
              placeholder="Cari dokumen..."
              className="bg-transparent outline-none text-sm w-full text-gray-700 placeholder-gray-400"
            />
          </div>

          {/* Notification */}
          <button className="relative p-2 bg-sky-50 rounded-lg hover:bg-sky-100 transition">
            <FiBell className="text-xl text-sky-600" />
            <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </button>

          {/* User Avatar */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-sky-500 to-cyan-400 rounded-full flex items-center justify-center text-white font-bold">
              {user?.name?.charAt(0) || "U"}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
