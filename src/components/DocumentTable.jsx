import { FiDownload, FiTrash2, FiEdit, FiEye } from "react-icons/fi";
import { useState } from "react";

const DocumentTable = ({ documents, onDelete, onView, isAdmin }) => {
  const [sortField, setSortField] = useState("uploadedAt");
  const [sortDirection, setSortDirection] = useState("desc");

  const getCategoryBadge = (category) => {
    const badges = {
      Budidaya: "bg-green-100 text-green-700 border-green-300",
      Tangkap: "bg-sky-100 text-sky-700 border-sky-300",
      Pengolahan: "bg-orange-100 text-orange-700 border-orange-300",
    };

    return badges[category] || "bg-gray-100 text-gray-700 border-gray-300";
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedDocuments = [...documents].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];

    if (sortDirection === "asc") {
      return aValue > bValue ? 1 : -1;
    } else {
      return aValue < bValue ? 1 : -1;
    }
  });

  if (documents.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md border border-sky-100 p-12 text-center">
        <div className="text-gray-400 mb-4">
          <FiEye className="text-6xl mx-auto" />
        </div>
        <p className="text-gray-600 text-lg">Tidak ada dokumen ditemukan</p>
        <p className="text-gray-400 text-sm mt-2">
          Coba ubah filter atau kata kunci pencarian
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md border border-sky-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-sky-600 to-cyan-500 text-white">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold">
                <button
                  onClick={() => handleSort("title")}
                  className="hover:text-cyan-200 transition"
                >
                  Judul Dokumen
                </button>
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold">
                <button
                  onClick={() => handleSort("category")}
                  className="hover:text-cyan-200 transition"
                >
                  Bidang
                </button>
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold">
                <button
                  onClick={() => handleSort("uploadedAt")}
                  className="hover:text-cyan-200 transition"
                >
                  Tanggal Upload
                </button>
              </th>
              <th className="px-6 py-4 text-left text-sm font-semibold">
                Oleh
              </th>
              <th className="px-6 py-4 text-center text-sm font-semibold">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {sortedDocuments.map((doc) => (
              <tr key={doc.id} className="hover:bg-sky-50 transition-colors">
                <td className="px-6 py-4">
                  <div>
                    <p className="font-medium text-gray-800">{doc.title}</p>
                    {doc.description && (
                      <p className="text-xs text-gray-500 mt-1 line-clamp-1">
                        {doc.description}
                      </p>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getCategoryBadge(
                      doc.category
                    )}`}
                  >
                    {doc.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {new Date(doc.uploadedAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {doc.uploaderName || doc.uploadedBy}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center space-x-2">
                    <button
                      onClick={() => onView(doc)}
                      className="p-2 bg-sky-100 text-sky-600 rounded-lg hover:bg-sky-200 transition"
                      title="Lihat Detail"
                    >
                      <FiEye />
                    </button>
                    <button
                      onClick={() => window.open(doc.fileUrl, "_blank")}
                      className="p-2 bg-cyan-100 text-cyan-600 rounded-lg hover:bg-cyan-200 transition"
                      title="Unduh"
                    >
                      <FiDownload />
                    </button>
                    {isAdmin && (
                      <>
                        <button
                          className="p-2 bg-orange-100 text-orange-600 rounded-lg hover:bg-orange-200 transition"
                          title="Edit"
                        >
                          <FiEdit />
                        </button>
                        <button
                          onClick={() => onDelete(doc.id)}
                          className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                          title="Hapus"
                        >
                          <FiTrash2 />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DocumentTable;
