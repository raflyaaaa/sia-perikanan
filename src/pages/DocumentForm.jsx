import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { useForm } from "react-hook-form";
import { FiUpload, FiArrowLeft } from "react-icons/fi";
import { documentService } from "../services/documentService";
import useAuthStore from "../store/useAuthStore";

const DocumentForm = () => {
  const { setPageTitle } = useOutletContext();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  useEffect(() => {
    setPageTitle("Tambah Dokumen Baru");

    // Check if user is admin
    if (user?.role !== "admin") {
      alert("Hanya admin yang dapat menambah dokumen");
      navigate("/documents");
    }
  }, [setPageTitle, user, navigate]);

  const onSubmit = async (data) => {
    setIsLoading(true);

    try {
      // In real implementation, you would upload the file to server first
      // For now, we'll just use a placeholder URL
      const documentData = {
        title: data.title,
        category: data.category,
        description: data.description,
        fileUrl: `/uploads/${fileName || "document.pdf"}`,
      };

      const response = await documentService.createDocument(documentData);

      if (response.success) {
        alert("Dokumen berhasil ditambahkan!");
        reset();
        setFileName("");
        navigate("/documents");
      }
    } catch (error) {
      alert("Gagal menambahkan dokumen: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate("/documents")}
        className="flex items-center space-x-2 text-sky-600 hover:text-sky-700 mb-6 font-medium"
      >
        <FiArrowLeft />
        <span>Kembali ke Daftar Dokumen</span>
      </button>

      <div className="card">
        <div className="border-b border-gray-200 pb-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            Tambah Dokumen Baru
          </h2>
          <p className="text-gray-600 mt-2">
            Isi formulir di bawah ini untuk menambahkan dokumen baru ke sistem
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Judul Dokumen <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register("title", { required: "Judul dokumen wajib diisi" })}
              className="input-field"
              placeholder="Contoh: Laporan Hasil Panen Ikan Bandeng Q1 2025"
            />
            {errors.title && (
              <p className="text-red-500 text-xs mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Bidang <span className="text-red-500">*</span>
            </label>
            <select
              {...register("category", { required: "Bidang wajib dipilih" })}
              className="input-field"
            >
              <option value="">Pilih Bidang</option>
              <option value="Budidaya">Budidaya</option>
              <option value="Tangkap">Tangkap</option>
              <option value="Pengolahan">Pengolahan & Pemasaran</option>
            </select>
            {errors.category && (
              <p className="text-red-500 text-xs mt-1">
                {errors.category.message}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Deskripsi
            </label>
            <textarea
              {...register("description")}
              className="input-field"
              rows="4"
              placeholder="Deskripsi singkat tentang dokumen ini..."
            ></textarea>
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Upload File <span className="text-red-500">*</span>
            </label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-sky-400 transition">
              <div className="space-y-1 text-center">
                <FiUpload className="mx-auto h-12 w-12 text-gray-400" />
                <div className="flex text-sm text-gray-600">
                  <label
                    htmlFor="file-upload"
                    className="relative cursor-pointer bg-white rounded-md font-medium text-sky-600 hover:text-sky-500 focus-within:outline-none"
                  >
                    <span>Upload file</span>
                    <input
                      id="file-upload"
                      type="file"
                      className="sr-only"
                      accept=".pdf,.doc,.docx,.xls,.xlsx"
                      {...register("file", { required: "File wajib diupload" })}
                      onChange={handleFileChange}
                    />
                  </label>
                  <p className="pl-1">atau drag and drop</p>
                </div>
                <p className="text-xs text-gray-500">
                  PDF, DOC, DOCX, XLS, XLSX hingga 10MB
                </p>
                {fileName && (
                  <p className="text-sm text-sky-600 font-medium mt-2">
                    File dipilih: {fileName}
                  </p>
                )}
              </div>
            </div>
            {errors.file && (
              <p className="text-red-500 text-xs mt-1">{errors.file.message}</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={() => navigate("/documents")}
              className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 btn-primary disabled:opacity-50"
            >
              {isLoading ? "Menyimpan..." : "Simpan Dokumen"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DocumentForm;
