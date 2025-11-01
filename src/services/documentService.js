import axios from "axios";

const API_URL = "http://localhost:3000/api";

// Mock data untuk development
const MOCK_MODE = true;

let mockDocuments = [
  {
    id: "doc-01",
    title: "Laporan Hasil Panen Ikan Bandeng Q1 2025",
    category: "Budidaya",
    uploadedAt: "2025-09-02",
    fileUrl: "/uploads/laporan-panen-bandeng.pdf",
    uploadedBy: "admin",
    uploaderName: "Administrator",
    description: "Laporan hasil panen ikan bandeng kuartal pertama tahun 2025",
  },
  {
    id: "doc-02",
    title: "Data Tangkapan Nelayan Januari 2025",
    category: "Tangkap",
    uploadedAt: "2025-08-15",
    fileUrl: "/uploads/tangkapan-nelayan-jan.pdf",
    uploadedBy: "admin",
    uploaderName: "Administrator",
    description: "Rekapitulasi data tangkapan nelayan bulan Januari",
  },
  {
    id: "doc-03",
    title: "Laporan Ekspor Hasil Laut 2024",
    category: "Pengolahan",
    uploadedAt: "2025-07-20",
    fileUrl: "/uploads/ekspor-hasil-laut.pdf",
    uploadedBy: "karyawan",
    uploaderName: "Karyawan Dinas",
    description: "Laporan ekspor dan pemasaran hasil laut tahun 2024",
  },
  {
    id: "doc-04",
    title: "Panduan Budidaya Udang Vaname",
    category: "Budidaya",
    uploadedAt: "2025-06-10",
    fileUrl: "/uploads/panduan-udang-vaname.pdf",
    uploadedBy: "admin",
    uploaderName: "Administrator",
    description: "Panduan teknis budidaya udang vaname untuk pembudidaya",
  },
  {
    id: "doc-05",
    title: "Statistik Produksi Perikanan 2024",
    category: "Tangkap",
    uploadedAt: "2025-05-25",
    fileUrl: "/uploads/statistik-produksi.pdf",
    uploadedBy: "admin",
    uploaderName: "Administrator",
    description: "Data statistik produksi perikanan tangkap tahun 2024",
  },
  {
    id: "doc-06",
    title: "SOP Pengolahan Ikan Asap",
    category: "Pengolahan",
    uploadedAt: "2025-04-12",
    fileUrl: "/uploads/sop-ikan-asap.pdf",
    uploadedBy: "admin",
    uploaderName: "Administrator",
    description: "Standard Operating Procedure pengolahan ikan asap",
  },
];

let mockHistory = [
  {
    id: "hist-01",
    documentId: "doc-01",
    documentTitle: "Laporan Hasil Panen Ikan Bandeng Q1 2025",
    accessedBy: "karyawan",
    accessedAt: "2025-10-15 10:30:00",
    action: "view",
  },
  {
    id: "hist-02",
    documentId: "doc-02",
    documentTitle: "Data Tangkapan Nelayan Januari 2025",
    accessedBy: "admin",
    accessedAt: "2025-10-14 14:20:00",
    action: "download",
  },
  {
    id: "hist-03",
    documentId: "doc-03",
    documentTitle: "Laporan Ekspor Hasil Laut 2024",
    accessedBy: "karyawan",
    accessedAt: "2025-10-13 09:15:00",
    action: "view",
  },
];

export const documentService = {
  // Get all documents
  getDocuments: async (filters = {}) => {
    if (MOCK_MODE) {
      await new Promise((resolve) => setTimeout(resolve, 300));

      let filtered = [...mockDocuments];

      // Filter by category
      if (filters.category && filters.category !== "all") {
        filtered = filtered.filter((doc) => doc.category === filters.category);
      }

      // Search by title
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filtered = filtered.filter(
          (doc) =>
            doc.title.toLowerCase().includes(searchLower) ||
            doc.description.toLowerCase().includes(searchLower)
        );
      }

      return {
        success: true,
        data: filtered,
      };
    }

    const response = await axios.get(`${API_URL}/documents`, {
      params: filters,
    });
    return response.data;
  },

  // Get single document
  getDocumentById: async (id) => {
    if (MOCK_MODE) {
      await new Promise((resolve) => setTimeout(resolve, 200));

      const doc = mockDocuments.find((d) => d.id === id);
      if (!doc) {
        throw new Error("Dokumen tidak ditemukan");
      }

      // Add to history
      mockHistory.unshift({
        id: `hist-${Date.now()}`,
        documentId: id,
        documentTitle: doc.title,
        accessedBy: "current-user",
        accessedAt: new Date().toISOString(),
        action: "view",
      });

      return {
        success: true,
        data: doc,
      };
    }

    const response = await axios.get(`${API_URL}/documents/${id}`);
    return response.data;
  },

  // Create document
  createDocument: async (documentData) => {
    if (MOCK_MODE) {
      await new Promise((resolve) => setTimeout(resolve, 500));

      const newDoc = {
        id: `doc-${Date.now()}`,
        ...documentData,
        uploadedAt: new Date().toISOString().split("T")[0],
        uploadedBy: "admin",
        uploaderName: "Administrator",
      };

      mockDocuments.unshift(newDoc);

      return {
        success: true,
        data: newDoc,
        message: "Dokumen berhasil ditambahkan",
      };
    }

    const response = await axios.post(`${API_URL}/documents`, documentData);
    return response.data;
  },

  // Update document
  updateDocument: async (id, documentData) => {
    if (MOCK_MODE) {
      await new Promise((resolve) => setTimeout(resolve, 400));

      const index = mockDocuments.findIndex((d) => d.id === id);
      if (index === -1) {
        throw new Error("Dokumen tidak ditemukan");
      }

      mockDocuments[index] = {
        ...mockDocuments[index],
        ...documentData,
      };

      return {
        success: true,
        data: mockDocuments[index],
        message: "Dokumen berhasil diperbarui",
      };
    }

    const response = await axios.put(
      `${API_URL}/documents/${id}`,
      documentData
    );
    return response.data;
  },

  // Delete document
  deleteDocument: async (id) => {
    if (MOCK_MODE) {
      await new Promise((resolve) => setTimeout(resolve, 300));

      const index = mockDocuments.findIndex((d) => d.id === id);
      if (index === -1) {
        throw new Error("Dokumen tidak ditemukan");
      }

      mockDocuments.splice(index, 1);

      return {
        success: true,
        message: "Dokumen berhasil dihapus",
      };
    }

    const response = await axios.delete(`${API_URL}/documents/${id}`);
    return response.data;
  },

  // Get history
  getHistory: async () => {
    if (MOCK_MODE) {
      await new Promise((resolve) => setTimeout(resolve, 300));

      return {
        success: true,
        data: mockHistory,
      };
    }

    const response = await axios.get(`${API_URL}/history`);
    return response.data;
  },

  // Get statistics
  getStatistics: async () => {
    if (MOCK_MODE) {
      await new Promise((resolve) => setTimeout(resolve, 300));

      const stats = {
        total: mockDocuments.length,
        budidaya: mockDocuments.filter((d) => d.category === "Budidaya").length,
        tangkap: mockDocuments.filter((d) => d.category === "Tangkap").length,
        pengolahan: mockDocuments.filter((d) => d.category === "Pengolahan")
          .length,
      };

      return {
        success: true,
        data: stats,
      };
    }

    const response = await axios.get(`${API_URL}/statistics`);
    return response.data;
  },
};
