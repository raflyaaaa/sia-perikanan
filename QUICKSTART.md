# ⚡ Quick Start Guide

## 🚀 Mulai dalam 3 Langkah

### 1️⃣ Install Dependencies

```bash
npm install
```

### 2️⃣ Run Development Server

```bash
npm run dev
```

### 3️⃣ Login

Buka `http://localhost:5173` (atau port lain yang ditampilkan)

**Admin:**

- Username: `admin`
- Password: `admin123`

**Karyawan:**

- Username: `karyawan`
- Password: `karyawan123`

---

## 📋 Command Cheat Sheet

```bash
# Development
npm run dev          # Start dev server dengan hot reload

# Build
npm run build        # Build untuk production (folder: dist/)
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint

# Clean Install
rm -rf node_modules package-lock.json
npm install         # Fresh install semua dependencies
```

---

## 🎯 Fitur Per Role

### 👨‍💼 Admin (admin/admin123)

✅ Lihat & download dokumen  
✅ Tambah dokumen baru  
✅ Edit dokumen  
✅ Hapus dokumen  
✅ Lihat riwayat akses  
✅ Kelola user

### 👷 Karyawan (karyawan/karyawan123)

✅ Lihat dokumen  
✅ Download dokumen  
❌ Tidak bisa CRUD dokumen  
❌ Tidak bisa lihat riwayat  
❌ Tidak bisa kelola user

---

## 🧭 Navigasi Cepat

### Halaman Utama

| Menu               | URL              | Deskripsi            |
| ------------------ | ---------------- | -------------------- |
| **Dashboard**      | `/dashboard`     | Statistik & overview |
| **Dokumen**        | `/documents`     | Daftar semua dokumen |
| **Tambah Dokumen** | `/documents/new` | Form upload (Admin)  |
| **Riwayat**        | `/history`       | Log akses (Admin)    |
| **Users**          | `/users`         | Kelola user (Admin)  |

### Actions pada Dokumen

- **👁️ View** - Lihat detail dokumen
- **📥 Download** - Download file
- **✏️ Edit** - Edit dokumen (Admin)
- **🗑️ Delete** - Hapus dokumen (Admin)

---

## 🔍 Cara Menggunakan

### Mencari Dokumen

1. Ketik kata kunci di search bar
2. Pilih kategori dari dropdown (opsional)
3. Hasil filter otomatis

### Menambah Dokumen (Admin)

1. Klik menu "Tambah Dokumen"
2. Isi form:
   - Judul (wajib)
   - Bidang (wajib)
   - Deskripsi (opsional)
   - Upload file (wajib)
3. Klik "Simpan Dokumen"

### Melihat Riwayat (Admin)

1. Klik menu "Riwayat Akses"
2. Lihat statistik & log aktivitas

---

## 🎨 Kategori Dokumen

| Kategori          | Badge     | Contoh                            |
| ----------------- | --------- | --------------------------------- |
| **🐟 Budidaya**   | 🟢 Green  | Laporan panen, panduan budidaya   |
| **🚤 Tangkap**    | 🔵 Blue   | Data tangkapan, statistik nelayan |
| **🍤 Pengolahan** | 🟠 Orange | SOP pengolahan, laporan ekspor    |

---

## 🐛 Troubleshooting

### Port sudah digunakan?

```bash
# Vite otomatis mencari port lain (5174, 5175, dst)
# Atau kill proses di port 5173
```

### Tailwind tidak bekerja?

```bash
npm install -D tailwindcss@3.4.1 postcss autoprefixer
npm run dev
```

### Login tidak berhasil?

- Pastikan username & password exact match (case-sensitive)
- Coba clear localStorage: `localStorage.clear()` di browser console

### Halaman blank?

- Cek browser console untuk error
- Pastikan JavaScript enabled
- Clear cache dan refresh

---

## 📦 Struktur Folder Penting

```
kearsipan-rafly/
├── src/
│   ├── pages/          👉 Halaman-halaman utama
│   ├── components/     👉 Komponen reusable
│   ├── services/       👉 API calls (mock mode)
│   ├── store/          👉 State management (Zustand)
│   └── layouts/        👉 Layout wrapper
├── public/             👉 Static files
└── tailwind.config.js  👉 Tailwind configuration
```

---

## 🔧 Development Tips

### Hot Reload

- Setiap perubahan code otomatis reload
- Perubahan di `tailwind.config.js` butuh restart server

### Browser DevTools

- F12 untuk buka DevTools
- React DevTools extension recommended
- Network tab untuk cek API calls

### Mock Data

- Edit di `src/services/documentService.js`
- Tambah dokumen dummy di array `mockDocuments`
- Tambah user di `src/services/authService.js`

---

## 📱 Mobile View

Aplikasi sudah responsive! Test di:

- 📱 Mobile: 320px - 480px
- 📱 Tablet: 768px - 1024px
- 💻 Desktop: 1024px+

Cara test:

1. F12 di browser
2. Click icon device toolbar
3. Pilih device atau custom size

---

## ⌨️ Keyboard Shortcuts (Browser)

- `Ctrl + R` - Refresh page
- `Ctrl + Shift + R` - Hard refresh (clear cache)
- `F5` - Refresh
- `Ctrl + K` - Focus search (Chrome)
- `Esc` - Close modal

---

## 🎓 Learning Resources

### React

- [React Docs](https://react.dev)
- [React Router](https://reactrouter.com)

### Tailwind CSS

- [Tailwind Docs](https://tailwindcss.com/docs)
- [Tailwind Cheat Sheet](https://nerdcave.com/tailwind-cheat-sheet)

### Zustand

- [Zustand Docs](https://zustand-demo.pmnd.rs)

---

## 💡 Pro Tips

1. **Search cepat:** Gunakan search bar + filter untuk hasil akurat
2. **Sort data:** Klik header tabel untuk sort ascending/descending
3. **View detail:** Click icon mata untuk lihat detail lengkap
4. **Logout:** Jangan lupa logout jika menggunakan komputer publik
5. **Role switching:** Logout dan login dengan user berbeda untuk test

---

## 📞 Need Help?

Jika mengalami masalah:

1. ✅ Check dokumentasi lengkap di `README.md`
2. ✅ Lihat panduan visual di `VISUAL-GUIDE.md`
3. ✅ Check development notes di `DEVELOPMENT.md`
4. ✅ Review changelog di `CHANGELOG.md`

---

**🌊 Selamat mencoba! Happy coding!**

Made with ❤️ for Dinas Perikanan Banyuwangi
