# 🌊 Sistem Informasi Arsip Dokumen - Dinas Perikanan

Aplikasi web modern untuk pengelolaan arsip dokumen digital dengan tema Ocean (nuansa biru laut, cyan, dan teal).

## 📖 Deskripsi

Sistem ini dikembangkan berdasarkan jurnal **"Perancangan Sistem Informasi Arsip Dokumen Berbasis Web pada Dinas Perikanan Banyuwangi"** (2025). Aplikasi ini mengatasi masalah pencatatan arsip manual (tulisan tangan/Excel) yang belum terintegrasi antar bidang, dengan menyediakan sistem digital untuk:

- ✅ Menyimpan dokumen secara terstruktur
- ✅ Mengelompokkan dokumen berdasarkan bidang
- ✅ Mencari dokumen dengan cepat
- ✅ Monitoring riwayat akses dokumen

## 🎨 Tema Ocean

Desain antarmuka menggunakan palet warna:

- **Sky Blue** (sky-500, sky-600) - Warna utama
- **Cyan** (cyan-400, cyan-500) - Aksen
- **Teal** (teal-700) - Aksen gelap
- **Coral** (#F97316) - Highlight

## ⚙️ Teknologi

- **React 18** + **Vite** (JavaScript)
- **React Router DOM** - Routing
- **Tailwind CSS** - Styling
- **Zustand** - State Management
- **React Hook Form** - Form Handling
- **React Icons** - Icon Library
- **Axios** - HTTP Client

## 📁 Struktur Folder

```
src/
├── layouts/          # Layout komponen (DashboardLayout)
├── pages/           # Halaman aplikasi
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── Documents.jsx
│   ├── DocumentForm.jsx
│   ├── History.jsx
│   └── Users.jsx
├── components/      # Komponen reusable
│   ├── Sidebar.jsx
│   ├── Topbar.jsx
│   ├── SearchBar.jsx
│   └── DocumentTable.jsx
├── services/        # API services
│   ├── authService.js
│   └── documentService.js
├── store/           # Zustand store
│   └── useAuthStore.js
├── App.jsx
├── main.jsx
└── index.css
```

## 📜 Fitur & Halaman

### 1. 🔐 Login

- Autentikasi untuk Admin & Karyawan
- Credentials demo:
  - Admin: `admin / admin123`
  - Karyawan: `karyawan / karyawan123`

### 2. 📊 Dashboard

- Kartu statistik untuk 3 bidang:
  - 🐟 **Budidaya** (green-500)
  - 🚤 **Tangkap** (sky-600)
  - 🍤 **Pengolahan & Pemasaran** (orange-500)
- Total dokumen
- Informasi sistem

### 3. 📂 Dokumen

- Tabel dokumen dengan fitur:
  - Search by judul/deskripsi
  - Filter berdasarkan bidang
  - Sort (judul, bidang, tanggal)
  - Lihat detail
  - Download file
  - Edit & Hapus (admin only)

### 4. ➕ Tambah Dokumen (Admin Only)

- Form input:
  - Judul dokumen
  - Bidang (kategori)
  - Deskripsi
  - Upload file (PDF, DOC, XLS)
- Validasi input

### 5. 🕒 Riwayat Akses (Admin Only)

- Log aktivitas pengguna:
  - View dokumen
  - Download dokumen
- Statistik akses (hari ini, minggu ini)

### 6. 👥 Kelola User (Admin Only)

- Daftar pengguna
- CRUD user (dalam mode demo)
- Role management

## 👥 Role & Hak Akses

### Admin

- ✅ Login
- ✅ Lihat & download dokumen
- ✅ Tambah, edit, hapus dokumen
- ✅ Lihat riwayat akses
- ✅ Kelola user

### Karyawan

- ✅ Login
- ✅ Lihat & download dokumen
- ❌ Tidak dapat menambah/edit/hapus
- ❌ Tidak dapat melihat riwayat
- ❌ Tidak dapat kelola user

## 🚀 Instalasi & Menjalankan

### Prerequisites

- Node.js (v16 atau lebih baru)
- npm atau yarn

### Langkah Instalasi

1. Clone repository atau ekstrak file

2. Install dependencies:

```bash
npm install
```

3. Jalankan development server:

```bash
npm run dev
```

4. Buka browser di: `http://localhost:5173`

## 📡 Mock API

Aplikasi saat ini menggunakan **Mock API** (data dummy) untuk development. Mode ini diatur dalam:

- `src/services/authService.js` → `MOCK_MODE = true`
- `src/services/documentService.js` → `MOCK_MODE = true`

### Endpoint yang di-mock:

```javascript
POST /api/login
GET  /api/documents
POST /api/documents
PUT  /api/documents/:id
DELETE /api/documents/:id
GET  /api/history
GET  /api/statistics
```

### Data Model Contoh

```javascript
{
  "id": "doc-01",
  "title": "Laporan Hasil Panen",
  "category": "Budidaya",
  "uploadedAt": "2025-09-02",
  "fileUrl": "/uploads/laporan.pdf",
  "uploadedBy": "admin",
  "uploaderName": "Administrator",
  "description": "Deskripsi dokumen"
}
```

## 🔧 Konfigurasi Backend (Opsional)

Untuk menghubungkan ke backend real:

1. Ubah `MOCK_MODE = false` di file service
2. Update `API_URL` di:
   - `src/services/authService.js`
   - `src/services/documentService.js`
3. Pastikan backend mengirim response dengan format:

```javascript
{
  "success": true,
  "data": { /* data */ },
  "message": "Success message"
}
```

## 🎯 Komponen Utama

### Sidebar

- Navigasi menu dengan highlight active
- User info & role badge
- Logout button

### Topbar

- Page title
- Search bar
- Notification badge
- User avatar

### DocumentTable

- Sortable columns
- Action buttons (view, download, edit, delete)
- Category badges dengan warna berbeda
- Empty state

### SearchBar

- Real-time search
- Category filter dropdown

## 🎨 Custom Tailwind Classes

```css
.ocean-gradient          /* Gradient biru-cyan */
/* Gradient biru-cyan */
.btn-primary            /* Button utama */
.btn-secondary          /* Button sekunder */
.btn-danger             /* Button hapus */
.card                   /* Card container */
.input-field; /* Input field styled */
```

## 📦 Build untuk Production

```bash
npm run build
```

File hasil build akan ada di folder `dist/`

## 📝 Referensi

Jurnal: **"Perancangan Sistem Informasi Arsip Dokumen Berbasis Web pada Dinas Perikanan Banyuwangi"** (2025)

---

**Dibuat dengan ❤️ menggunakan React + Vite**
🌊 Tema Ocean - Dinas Perikanan Banyuwangi

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
