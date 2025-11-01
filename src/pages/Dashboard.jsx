import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { FiFileText, FiTrendingUp } from "react-icons/fi";
import { GiFishingBoat, GiFishEggs, GiFishCooked } from "react-icons/gi";
import { documentService } from "../services/documentService";

const Dashboard = () => {
  const { setPageTitle } = useOutletContext();
  const [stats, setStats] = useState({
    total: 0,
    budidaya: 0,
    tangkap: 0,
    pengolahan: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setPageTitle("Dashboard");
    loadStatistics();
  }, [setPageTitle]);

  const loadStatistics = async () => {
    try {
      const response = await documentService.getStatistics();
      if (response.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error("Error loading statistics:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const cards = [
    {
      title: "Budidaya",
      count: stats.budidaya,
      icon: GiFishEggs,
      gradient: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      textColor: "text-green-600",
      borderColor: "border-green-200",
    },
    {
      title: "Tangkap",
      count: stats.tangkap,
      icon: GiFishingBoat,
      gradient: "from-sky-500 to-sky-600",
      bgColor: "bg-sky-50",
      textColor: "text-sky-600",
      borderColor: "border-sky-200",
    },
    {
      title: "Pengolahan & Pemasaran",
      count: stats.pengolahan,
      icon: GiFishCooked,
      gradient: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
      textColor: "text-orange-600",
      borderColor: "border-orange-200",
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="ocean-gradient rounded-xl p-8 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Dashboard Arsip Dokumen</h2>
            <p className="text-sky-100">
              Sistem pengelolaan arsip digital Dinas Perikanan Banyuwangi
            </p>
          </div>
          <FiTrendingUp className="text-6xl opacity-50" />
        </div>
      </div>

      {/* Total Documents Card */}
      <div className="card border-2 border-cyan-200 bg-gradient-to-r from-cyan-50 to-sky-50">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-600 font-medium mb-2">Total Dokumen</p>
            <h3 className="text-5xl font-bold text-cyan-600">{stats.total}</h3>
            <p className="text-sm text-gray-500 mt-2">
              Dokumen tersimpan di sistem
            </p>
          </div>
          <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-sky-500 rounded-full flex items-center justify-center">
            <FiFileText className="text-5xl text-white" />
          </div>
        </div>
      </div>

      {/* Category Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`card ${card.bgColor} border-2 ${card.borderColor} hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
          >
            <div className="flex items-center justify-between mb-4">
              <div
                className={`p-3 rounded-lg bg-gradient-to-br ${card.gradient}`}
              >
                <card.icon className="text-3xl text-white" />
              </div>
            </div>
            <h4 className={`text-lg font-semibold ${card.textColor} mb-2`}>
              {card.title}
            </h4>
            <p className="text-4xl font-bold text-gray-800">{card.count}</p>
            <p className="text-sm text-gray-500 mt-2">dokumen</p>
          </div>
        ))}
      </div>

      {/* Info Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card border-l-4 border-sky-500">
          <h4 className="text-lg font-bold text-gray-800 mb-3">
            📋 Tentang Sistem
          </h4>
          <p className="text-gray-600 text-sm leading-relaxed">
            Sistem ini dikembangkan berdasarkan jurnal "Perancangan Sistem
            Informasi Arsip Dokumen Berbasis Web pada Dinas Perikanan
            Banyuwangi" (2025). Sistem ini bertujuan untuk mendigitalkan proses
            pencatatan arsip yang sebelumnya dilakukan secara manual.
          </p>
        </div>

        <div className="card border-l-4 border-cyan-500">
          <h4 className="text-lg font-bold text-gray-800 mb-3">
            🎯 Fitur Utama
          </h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start">
              <span className="text-cyan-500 mr-2">•</span>
              Penyimpanan dokumen terstruktur berdasarkan bidang
            </li>
            <li className="flex items-start">
              <span className="text-cyan-500 mr-2">•</span>
              Pencarian dan filter dokumen yang cepat
            </li>
            <li className="flex items-start">
              <span className="text-cyan-500 mr-2">•</span>
              Riwayat akses untuk monitoring aktivitas
            </li>
            <li className="flex items-start">
              <span className="text-cyan-500 mr-2">•</span>
              Role-based access control (Admin & Karyawan)
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
