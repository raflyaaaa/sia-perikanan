import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { FiUser, FiLock, FiLogIn } from "react-icons/fi";
import { GiWaveCrest } from "react-icons/gi";
import useAuthStore from "../store/useAuthStore";
import { authService } from "../services/authService";

const Login = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    setError("");

    try {
      const response = await authService.login(data.username, data.password);

      if (response.success) {
        login(response.data.user, response.data.token);
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.message || "Terjadi kesalahan saat login");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-600 via-sky-500 to-cyan-400 p-4">
      {/* Ocean Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-cyan-400/20 to-transparent rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-sky-700/20 to-transparent rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="ocean-gradient p-8 text-center text-white">
            <GiWaveCrest className="text-6xl mx-auto mb-4 animate-bounce" />
            <h1 className="text-3xl font-bold mb-2">Selamat Datang</h1>
            <p className="text-sky-100">Sistem Informasi Arsip Dokumen</p>
            <p className="text-sm text-sky-200 mt-1">
              Dinas Perikanan Banyuwangi
            </p>
          </div>

          {/* Form */}
          <div className="p-8">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              {/* Info */}
              <div className="bg-sky-50 border border-sky-200 text-sky-700 px-4 py-3 rounded-lg text-sm">
                <p className="font-semibold mb-2">Demo Credentials:</p>
                <p>
                  Admin:{" "}
                  <code className="bg-white px-2 py-1 rounded">
                    admin / admin123
                  </code>
                </p>
                <p className="mt-1">
                  Karyawan:{" "}
                  <code className="bg-white px-2 py-1 rounded">
                    karyawan / karyawan123
                  </code>
                </p>
              </div>

              {/* Username */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <div className="relative">
                  <FiUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    {...register("username", {
                      required: "Username wajib diisi",
                    })}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition"
                    placeholder="Masukkan username"
                  />
                </div>
                {errors.username && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.username.message}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <div className="relative">
                  <FiLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="password"
                    {...register("password", {
                      required: "Password wajib diisi",
                    })}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent outline-none transition"
                    placeholder="Masukkan password"
                  />
                </div>
                {errors.password && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.password.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full ocean-gradient text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                {isLoading ? (
                  <span>Loading...</span>
                ) : (
                  <>
                    <FiLogIn />
                    <span>Masuk</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Footer Text */}
        <p className="text-center text-white text-sm mt-6">
          Berdasarkan jurnal: Perancangan Sistem Informasi Arsip Dokumen
          Berbasis Web (2025)
        </p>
      </div>
    </div>
  );
};

export default Login;
