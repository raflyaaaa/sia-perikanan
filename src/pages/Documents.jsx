import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import SearchBar from "../components/SearchBar";
import DocumentTable from "../components/DocumentTable";
import { documentService } from "../services/documentService";
import useAuthStore from "../store/useAuthStore";

const Documents = () => {
  const { setPageTitle } = useOutletContext();
  const { user } = useAuthStore();
  const isAdmin = user?.role === "admin";

  const [documents, setDocuments] = useState([]);
  const [filteredDocuments, setFilteredDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [selectedDoc, setSelectedDoc] = useState(null);

  useEffect(() => {
    setPageTitle("Daftar Dokumen");
    loadDocuments();
  }, [setPageTitle]);

  const loadDocuments = async () => {
    try {
      setIsLoading(true);
      const response = await documentService.getDocuments();
      if (response.success) {
        setDocuments(response.data);
        setFilteredDocuments(response.data);
      }
    } catch (error) {
      console.error("Error loading documents:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    filterDocuments(term, categoryFilter);
  };

  const handleFilterChange = (category) => {
    setCategoryFilter(category);
    filterDocuments(searchTerm, category);
  };

  const filterDocuments = (search, category) => {
    let filtered = [...documents];

    // Filter by category
    if (category !== "all") {
      filtered = filtered.filter((doc) => doc.category === category);
    }

    // Filter by search term
    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(
        (doc) =>
          doc.title.toLowerCase().includes(searchLower) ||
          (doc.description &&
            doc.description.toLowerCase().includes(searchLower))
      );
    }

    setFilteredDocuments(filtered);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Apakah Anda yakin ingin menghapus dokumen ini?")) {
      return;
    }

    try {
      const response = await documentService.deleteDocument(id);
      if (response.success) {
        alert("Dokumen berhasil dihapus");
        loadDocuments();
      }
    } catch (error) {
      alert("Gagal menghapus dokumen: " + error.message);
    }
  };

  const handleView = (doc) => {
    setSelectedDoc(doc);
  };

  const closeModal = () => {
    setSelectedDoc(null);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat dokumen...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Daftar Dokumen</h2>
          <p className="text-gray-600 mt-1">
            Menampilkan {filteredDocuments.length} dari {documents.length}{" "}
            dokumen
          </p>
        </div>
      </div>

      {/* Search & Filter */}
      <SearchBar
        onSearch={handleSearch}
        onFilterChange={handleFilterChange}
        currentFilter={categoryFilter}
      />

      {/* Document Table */}
      <DocumentTable
        documents={filteredDocuments}
        onDelete={handleDelete}
        onView={handleView}
        isAdmin={isAdmin}
      />

      {/* View Modal */}
      {selectedDoc && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="ocean-gradient p-6 text-white">
              <h3 className="text-2xl font-bold">{selectedDoc.title}</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-semibold text-gray-600">
                  Bidang
                </label>
                <p className="text-gray-800 mt-1">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      selectedDoc.category === "Budidaya"
                        ? "bg-green-100 text-green-700"
                        : selectedDoc.category === "Tangkap"
                        ? "bg-sky-100 text-sky-700"
                        : "bg-orange-100 text-orange-700"
                    }`}
                  >
                    {selectedDoc.category}
                  </span>
                </p>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-600">
                  Deskripsi
                </label>
                <p className="text-gray-800 mt-1">
                  {selectedDoc.description || "Tidak ada deskripsi"}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-600">
                    Tanggal Upload
                  </label>
                  <p className="text-gray-800 mt-1">
                    {new Date(selectedDoc.uploadedAt).toLocaleDateString(
                      "id-ID",
                      {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      }
                    )}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-600">
                    Diupload Oleh
                  </label>
                  <p className="text-gray-800 mt-1">
                    {selectedDoc.uploaderName || selectedDoc.uploadedBy}
                  </p>
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-600">
                  File
                </label>
                <p className="text-gray-800 mt-1">
                  <a
                    href={selectedDoc.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sky-600 hover:text-sky-700 underline"
                  >
                    {selectedDoc.fileUrl}
                  </a>
                </p>
              </div>
              <div className="flex space-x-3 pt-4">
                <button onClick={closeModal} className="flex-1 btn-secondary">
                  Tutup
                </button>
                <button
                  onClick={() => window.open(selectedDoc.fileUrl, "_blank")}
                  className="flex-1 btn-primary"
                >
                  Unduh File
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Documents;
