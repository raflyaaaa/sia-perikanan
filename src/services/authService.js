import axios from "axios";

const API_URL = "http://localhost:3000/api";

// Mock data untuk development
const MOCK_MODE = true;

const mockUsers = [
  {
    id: "1",
    username: "admin",
    password: "admin123",
    role: "admin",
    name: "Administrator",
    email: "admin@dinas.go.id",
  },
  {
    id: "2",
    username: "karyawan",
    password: "karyawan123",
    role: "karyawan",
    name: "Karyawan Dinas",
    email: "karyawan@dinas.go.id",
  },
];

export const authService = {
  login: async (username, password) => {
    if (MOCK_MODE) {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 500));

      const user = mockUsers.find(
        (u) => u.username === username && u.password === password
      );

      if (user) {
        const { password, ...userData } = user;
        return {
          success: true,
          data: {
            user: userData,
            token: "mock-jwt-token-" + Date.now(),
          },
        };
      } else {
        throw new Error("Username atau password salah");
      }
    }

    const response = await axios.post(`${API_URL}/login`, {
      username,
      password,
    });
    return response.data;
  },

  logout: async () => {
    if (MOCK_MODE) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      return { success: true };
    }

    const response = await axios.post(`${API_URL}/logout`);
    return response.data;
  },

  getCurrentUser: async () => {
    if (MOCK_MODE) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      return mockUsers[0];
    }

    const response = await axios.get(`${API_URL}/me`);
    return response.data;
  },
};
