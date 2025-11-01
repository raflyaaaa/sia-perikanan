# 🚀 Panduan Penggunaan Sistem Informasi Arsip Dokumen

## 📝 Cara Login

1. Buka aplikasi di browser: `http://localhost:5173`
2. Anda akan melihat halaman login dengan tema Ocean (biru laut)
3. Gunakan kredensial berikut:

### Akun Admin

```
Username: admin
Password: admin123
```

**Akses:** Semua fitur (CRUD dokumen, lihat riwayat, kelola user)

### Akun Karyawan

```
Username: karyawan
Password: karyawan123
```

**Akses:** Hanya lihat dan download dokumen

## 📊 Menggunakan Dashboard

Setelah login, Anda akan melihat:

- **Total Dokumen** - Jumlah keseluruhan dokumen
- **3 Kartu Bidang:**
  - 🐟 Budidaya (hijau)
  - 🚤 Tangkap (biru)
  - 🍤 Pengolahan & Pemasaran (oranye)

## 📂 Mengelola Dokumen

### Melihat Daftar Dokumen

1. Klik menu **"Dokumen"** di sidebar
2. Gunakan **search bar** untuk mencari dokumen
3. Gunakan **filter dropdown** untuk filter berdasarkan bidang
4. Klik header kolom untuk **sorting**

### Melihat Detail Dokumen

- Klik icon **mata (👁️)** pada baris dokumen
- Modal akan muncul menampilkan detail lengkap

### Download Dokumen

- Klik icon **download (⬇️)** pada baris dokumen
- File akan dibuka di tab baru

### Menambah Dokumen (Admin Only)

1. Klik menu **"Tambah Dokumen"** di sidebar
2. Isi form:
   - **Judul Dokumen** (wajib)
   - **Bidang** - Pilih Budidaya/Tangkap/Pengolahan (wajib)
   - **Deskripsi** (opsional)
   - **Upload File** - PDF, DOC, XLS (wajib)
3. Klik **"Simpan Dokumen"**

### Edit Dokumen (Admin Only)

- Klik icon **edit (✏️)** pada baris dokumen
- Update informasi yang diperlukan
- Simpan perubahan

### Hapus Dokumen (Admin Only)

- Klik icon **hapus (🗑️)** pada baris dokumen
- Konfirmasi penghapusan
- Dokumen akan dihapus dari sistem

## 🕒 Melihat Riwayat Akses (Admin Only)

1. Klik menu **"Riwayat Akses"** di sidebar
2. Anda akan melihat:
   - **Total Aktivitas**
   - **Aktivitas Hari Ini**
   - **Aktivitas Minggu Ini**
3. Log aktivitas menampilkan:
   - Nama dokumen yang diakses
   - User yang mengakses
   - Aksi (view/download)
   - Waktu akses

## 👥 Mengelola User (Admin Only)

1. Klik menu **"Kelola User"** di sidebar
2. Lihat daftar semua user dengan role masing-masing
3. Statistik user (total, admin, karyawan)

**Catatan:** Fitur CRUD user dalam mode demo. Untuk implementasi penuh, perlu pengembangan lebih lanjut.

## 🎨 Fitur Antarmuka

### Sidebar

- **Logo & Nama Sistem** di header
- **User Info** dengan nama dan role badge
- **Menu navigasi** dengan highlight aktif
- **Logout button** di bagian bawah

### Topbar

- **Page Title** - Menampilkan nama halaman aktif
- **Search Bar** (global) - Untuk pencarian cepat
- **Notification Bell** - Dengan badge notifikasi
- **User Avatar** - Inisial user

### Tema Warna

- **Budidaya:** Badge hijau (green-500)
- **Tangkap:** Badge biru (sky-600)
- **Pengolahan:** Badge oranye (orange-500)
- **Background:** Sky-50 (biru muda)
- **Sidebar:** Sky-950 (biru tua)
- **Gradient:** Sky → Cyan

## ⌨️ Keyboard Shortcuts

- `Ctrl + K` - Quick search (dalam rencana)
- `Esc` - Tutup modal

## 🔒 Keamanan

- Autentikasi berbasis token (JWT)
- Role-based access control
- Protected routes
- Session management dengan Zustand + localStorage

## 💡 Tips

1. **Pencarian:** Cari berdasarkan judul atau deskripsi dokumen
2. **Filter:** Gunakan filter untuk mempersempit hasil
3. **Sorting:** Klik header tabel untuk mengurutkan data
4. **Mobile Friendly:** Aplikasi responsive untuk mobile

## 🐛 Troubleshooting

### Tidak bisa login?

- Pastikan username dan password benar (case-sensitive)
- Clear browser cache dan coba lagi

### Dokumen tidak muncul?

- Cek filter yang aktif
- Refresh halaman
- Logout dan login kembali

### Error saat upload?

- Pastikan file format yang didukung (PDF, DOC, XLS)
- Ukuran file maksimal 10MB

## 📞 Support

Untuk pertanyaan atau masalah, hubungi administrator sistem.

---

**Selamat menggunakan Sistem Informasi Arsip Dokumen! 🌊**
