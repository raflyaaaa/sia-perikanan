import { useEffect } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { FiUsers, FiUserPlus } from "react-icons/fi";
import useAuthStore from "../store/useAuthStore";

const Users = () => {
  const { setPageTitle } = useOutletContext();
  const navigate = useNavigate();
  const { user } = useAuthStore();

  useEffect(() => {
    setPageTitle("Kelola User");

    // Check if user is admin
    if (user?.role !== "admin") {
      alert("Hanya admin yang dapat mengelola user");
      navigate("/dashboard");
    }
  }, [setPageTitle, user, navigate]);

  // Mock users data
  const users = [
    {
      id: "1",
      name: "Administrator",
      username: "admin",
      email: "admin@dinas.go.id",
      role: "admin",
      createdAt: "2025-01-15",
    },
    {
      id: "2",
      name: "Karyawan Dinas",
      username: "karyawan",
      email: "karyawan@dinas.go.id",
      role: "karyawan",
      createdAt: "2025-02-20",
    },
    {
      id: "3",
      name: "Staf Budidaya",
      username: "budidaya01",
      email: "budidaya@dinas.go.id",
      role: "karyawan",
      createdAt: "2025-03-10",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="card flex items-center space-x-4 flex-1 mr-4">
          <div className="p-3 bg-sky-100 rounded-lg">
            <FiUsers className="text-3xl text-sky-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Manajemen User</h2>
            <p className="text-gray-600">
              Kelola akun pengguna sistem arsip dokumen
            </p>
          </div>
        </div>

        <button className="btn-primary flex items-center space-x-2 whitespace-nowrap">
          <FiUserPlus />
          <span>Tambah User</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-sky-50 border-sky-200">
          <p className="text-sm font-semibold text-sky-600 mb-1">Total User</p>
          <p className="text-3xl font-bold text-gray-800">{users.length}</p>
        </div>
        <div className="card bg-cyan-50 border-cyan-200">
          <p className="text-sm font-semibold text-cyan-600 mb-1">
            Administrator
          </p>
          <p className="text-3xl font-bold text-gray-800">
            {users.filter((u) => u.role === "admin").length}
          </p>
        </div>
        <div className="card bg-teal-50 border-teal-200">
          <p className="text-sm font-semibold text-teal-600 mb-1">Karyawan</p>
          <p className="text-3xl font-bold text-gray-800">
            {users.filter((u) => u.role === "karyawan").length}
          </p>
        </div>
      </div>

      {/* Users Table */}
      <div className="card">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Daftar User</h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-sky-100 border-b-2 border-sky-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-sky-800">
                  Nama
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-sky-800">
                  Username
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-sky-800">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-sky-800">
                  Role
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-sky-800">
                  Terdaftar
                </th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-sky-800">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((usr) => (
                <tr key={usr.id} className="hover:bg-sky-50 transition">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-sky-500 to-cyan-400 rounded-full flex items-center justify-center text-white font-bold">
                        {usr.name.charAt(0)}
                      </div>
                      <span className="font-medium text-gray-800">
                        {usr.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-600">{usr.username}</td>
                  <td className="px-6 py-4 text-gray-600">{usr.email}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                        usr.role === "admin"
                          ? "bg-cyan-100 text-cyan-700 border border-cyan-300"
                          : "bg-teal-100 text-teal-700 border border-teal-300"
                      }`}
                    >
                      {usr.role === "admin" ? "Administrator" : "Karyawan"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {new Date(usr.createdAt).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center space-x-2">
                      <button className="px-3 py-1 bg-sky-100 text-sky-600 rounded hover:bg-sky-200 transition text-sm">
                        Edit
                      </button>
                      <button className="px-3 py-1 bg-red-100 text-red-600 rounded hover:bg-red-200 transition text-sm">
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info */}
      <div className="card bg-cyan-50 border-cyan-200">
        <p className="text-sm text-cyan-900">
          <strong>💡 Info:</strong> Fitur ini dalam mode demo. Implementasi
          penuh CRUD user dapat ditambahkan sesuai kebutuhan.
        </p>
      </div>
    </div>
  );
};

export default Users;
