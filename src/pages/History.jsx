import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { FiClock, FiEye, FiDownload } from "react-icons/fi";
import { documentService } from "../services/documentService";
import useAuthStore from "../store/useAuthStore";

const History = () => {
  const { setPageTitle } = useOutletContext();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setPageTitle("Riwayat Akses Dokumen");

    // Check if user is admin
    if (user?.role !== "admin") {
      alert("Hanya admin yang dapat melihat riwayat akses");
      navigate("/dashboard");
      return;
    }

    loadHistory();
  }, [setPageTitle, user, navigate]);

  const loadHistory = async () => {
    try {
      const response = await documentService.getHistory();
      if (response.success) {
        setHistory(response.data);
      }
    } catch (error) {
      console.error("Error loading history:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getActionIcon = (action) => {
    switch (action) {
      case "view":
        return <FiEye className="text-sky-600" />;
      case "download":
        return <FiDownload className="text-cyan-600" />;
      default:
        return <FiClock className="text-gray-600" />;
    }
  };

  const getActionText = (action) => {
    switch (action) {
      case "view":
        return "Melihat";
      case "download":
        return "Mengunduh";
      default:
        return action;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat riwayat...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="card border-l-4 border-sky-500">
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-sky-100 rounded-lg">
            <FiClock className="text-3xl text-sky-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Riwayat Akses Dokumen
            </h2>
            <p className="text-gray-600">
              Monitoring aktivitas akses dokumen oleh pengguna sistem
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card bg-sky-50 border-sky-200">
          <p className="text-sm font-semibold text-sky-600 mb-1">
            Total Aktivitas
          </p>
          <p className="text-3xl font-bold text-gray-800">{history.length}</p>
        </div>
        <div className="card bg-cyan-50 border-cyan-200">
          <p className="text-sm font-semibold text-cyan-600 mb-1">Hari Ini</p>
          <p className="text-3xl font-bold text-gray-800">
            {
              history.filter((h) => {
                const today = new Date().toISOString().split("T")[0];
                return h.accessedAt.startsWith(today);
              }).length
            }
          </p>
        </div>
        <div className="card bg-teal-50 border-teal-200">
          <p className="text-sm font-semibold text-teal-600 mb-1">Minggu Ini</p>
          <p className="text-3xl font-bold text-gray-800">
            {
              history.filter((h) => {
                const weekAgo = new Date();
                weekAgo.setDate(weekAgo.getDate() - 7);
                return new Date(h.accessedAt) > weekAgo;
              }).length
            }
          </p>
        </div>
      </div>

      {/* History List */}
      <div className="card">
        <h3 className="text-lg font-bold text-gray-800 mb-4">Log Aktivitas</h3>

        {history.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <FiClock className="text-6xl mx-auto mb-4 text-gray-300" />
            <p>Belum ada riwayat akses</p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.map((item) => (
              <div
                key={item.id}
                className="flex items-start space-x-4 p-4 bg-sky-50 rounded-lg border border-sky-100 hover:bg-sky-100 transition"
              >
                <div className="flex-shrink-0 mt-1">
                  {getActionIcon(item.action)}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold text-gray-800">
                        {item.documentTitle}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        <span className="font-medium">{item.accessedBy}</span>{" "}
                        melakukan aksi{" "}
                        <span className="font-medium text-sky-600">
                          {getActionText(item.action)}
                        </span>
                      </p>
                    </div>
                    <div className="text-right text-sm text-gray-500 whitespace-nowrap ml-4">
                      {new Date(item.accessedAt).toLocaleString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
