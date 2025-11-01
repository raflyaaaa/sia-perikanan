# 📸 Panduan Visual & Screenshots

## 🎨 Tema Ocean - Preview

### Color Palette

```
🔵 Primary Sky:    #0284c7 (sky-600)
🔷 Secondary Cyan: #06b6d4 (cyan-500)
🌊 Accent Teal:    #0f766e (teal-700)
🔶 Coral Accent:   #f97316 (orange-500)
🤍 Background:     #f0f9ff (sky-50)
⚫ Sidebar:        #082f49 (sky-950)
```

## 📱 Halaman-halaman Aplikasi

### 1. 🔐 Halaman Login

**URL:** `/login`

**Elemen:**

- Background gradient ocean (biru → cyan)
- Card putih dengan shadow di tengah
- Logo wave icon beranimasi
- Form input username & password
- Info box dengan demo credentials
- Button gradient "Masuk"

**Animasi:**

- Wave icon: bounce animation
- Background bubbles: pulse animation
- Button: hover opacity effect

---

### 2. 📊 Dashboard

**URL:** `/dashboard`

**Layout:**

```
+-------------------------------------------+
| Sidebar | Topbar (Dashboard)              |
|---------|-----------------------------------|
| Menu    | 🌊 Banner Gradient                 |
| Items   |   Dashboard Arsip Dokumen         |
|         |-----------------------------------|
|         | 📄 Card Total: 6 dokumen           |
|         |-----------------------------------|
|         | [Budidaya] [Tangkap] [Pengolahan] |
|         | 🐟 2 dok   🚤 2 dok   🍤 2 dok     |
|         |-----------------------------------|
|         | 📋 Tentang  |  🎯 Fitur Utama      |
+-------------------------------------------+
```

**Cards:**

- Total Dokumen: Cyan background, besar
- Budidaya: Green badge & icon
- Tangkap: Sky blue badge & icon
- Pengolahan: Orange badge & icon

---

### 3. 📂 Daftar Dokumen

**URL:** `/documents`

**Layout:**

```
+-------------------------------------------+
| Sidebar | Topbar (Daftar Dokumen)         |
|---------|-----------------------------------|
|         | Header: Menampilkan X dari Y      |
|         |-----------------------------------|
|         | 🔍 [Search...] [Filter Kategori]  |
|         |-----------------------------------|
|         | Tabel Dokumen:                    |
|         | Judul | Bidang | Tanggal | Aksi  |
|         | ---------------------------------|
|         | Laporan... | 🟢 Budidaya | ... |
|         | Data...    | 🔵 Tangkap  | ... |
+-------------------------------------------+
```

**Features Visual:**

- Search bar dengan icon 🔍
- Filter dropdown dengan icon ⚙️
- Table header gradient (sky → cyan)
- Hover effect pada row
- Badge warna per kategori
- Action buttons: 👁️ 📥 ✏️ 🗑️

---

### 4. ➕ Tambah Dokumen

**URL:** `/documents/new` (Admin Only)

**Layout:**

```
+-------------------------------------------+
| Sidebar | Topbar (Tambah Dokumen Baru)    |
|---------|-----------------------------------|
|         | ← Kembali ke Daftar Dokumen       |
|         |-----------------------------------|
|         | Card Form:                        |
|         | Tambah Dokumen Baru               |
|         | --------------------------------- |
|         | Judul Dokumen *                   |
|         | [input................................] |
|         |                                   |
|         | Bidang *                          |
|         | [Select Bidang...........]        |
|         |                                   |
|         | Deskripsi                         |
|         | [textarea........................]|
|         |                                   |
|         | Upload File *                     |
|         | [📤 Drag & Drop Area]            |
|         |                                   |
|         | [Batal] [Simpan Dokumen]         |
+-------------------------------------------+
```

**Upload Area:**

- Border dashed abu-abu
- Icon upload di tengah
- Hover: border biru
- File selected: tampil nama file

---

### 5. 🕒 Riwayat Akses

**URL:** `/history` (Admin Only)

**Layout:**

```
+-------------------------------------------+
| Sidebar | Topbar (Riwayat Akses)          |
|---------|-----------------------------------|
|         | Info Card dengan clock icon       |
|         |-----------------------------------|
|         | [Total: 10] [Hari ini: 3] [Minggu: 7] |
|         |-----------------------------------|
|         | Log Aktivitas Card:               |
|         | 👁️ Laporan Panen...               |
|         |    admin - view - 15 Okt 10:30   |
|         |                                   |
|         | 📥 Data Tangkapan...              |
|         |    karyawan - download - ...     |
+-------------------------------------------+
```

**Activity Item:**

- Background sky-50
- Icon based on action (view/download)
- Username bold
- Timestamp di kanan

---

### 6. 👥 Kelola User

**URL:** `/users` (Admin Only)

**Layout:**

```
+-------------------------------------------+
| Sidebar | Topbar (Kelola User)            |
|---------|-----------------------------------|
|         | Info Card | [+ Tambah User]       |
|         |-----------------------------------|
|         | [Total: 3] [Admin: 1] [Karyawan: 2] |
|         |-----------------------------------|
|         | Tabel User:                       |
|         | Avatar | Nama | Role | Aksi      |
|         | -------------------------------|  |
|         | [A] Administrator | 🔵 Admin   |
|         | [K] Karyawan | 🟢 Karyawan      |
+-------------------------------------------+
```

**User Avatar:**

- Gradient circle (sky → cyan)
- Initial di tengah
- Bold white text

---

## 🎭 Component Showcase

### Sidebar

```
+------------------------+
| 🌊 SIA Dokumen         |
| Dinas Perikanan        |
|------------------------|
| Selamat datang,        |
| Administrator          |
| [🔵 Administrator]     |
|------------------------|
| 🏠 Dashboard           | ← Active (border kanan)
| 📄 Dokumen             |
| ➕ Tambah Dokumen      | (Admin only)
| 🕒 Riwayat Akses       | (Admin only)
| 👥 Kelola User         | (Admin only)
|------------------------|
| [🚪 Keluar]            |
+------------------------+
```

### Topbar

```
+------------------------------------------------------+
| Dashboard               |  [🔍 Search] [🔔3] [A]    |
| Sistem Informasi...     |                           |
+------------------------------------------------------+
```

### Modal View Document

```
+----------------------------------------+
| 🌊 Gradient Header                     |
| Laporan Hasil Panen...                 |
|----------------------------------------|
| Bidang: [🟢 Budidaya]                 |
|                                        |
| Deskripsi:                             |
| Laporan hasil panen...                 |
|                                        |
| Tanggal: 2 September 2025              |
| Oleh: Administrator                    |
|                                        |
| File: /uploads/laporan.pdf (link)      |
|                                        |
| [Tutup] [Unduh File]                  |
+----------------------------------------+
```

## 🎨 State & Interaction

### Hover Effects

- **Button:** Darken color + shadow
- **Card:** Slight lift (translate-y)
- **Table row:** Background sky-50
- **Link:** Underline + color change

### Active States

- **Sidebar menu:** Border kanan cyan + bg sky-700
- **Input focus:** Ring sky-500 (2px)
- **Tab/Filter active:** Bold + color

### Loading States

- **Spinner:** Rotating circle sky-600
- **Skeleton:** Animated pulse gray

### Empty States

- **No documents:** Large icon + message
- **No history:** Clock icon + "Belum ada riwayat"

## 📐 Spacing & Typography

### Font Sizes

```
- Page Title: 2xl (24px) - bold
- Section Title: xl (20px) - bold
- Card Title: lg (18px) - semibold
- Body: base (16px) - regular
- Small: sm (14px) - regular
- Extra Small: xs (12px) - medium
```

### Spacing

```
- Card padding: p-6 (24px)
- Section gap: space-y-6 (24px)
- Component gap: space-x-4 (16px)
- Item gap: space-y-2 (8px)
```

## 🌈 Badge Styles

```css
Budidaya:   bg-green-100 text-green-700 border-green-300
Tangkap:    bg-sky-100 text-sky-700 border-sky-300
Pengolahan: bg-orange-100 text-orange-700 border-orange-300

Admin:      bg-cyan-500 text-white
Karyawan:   bg-teal-500 text-white
```

## 💡 Accessibility

- ✅ Keyboard navigation
- ✅ Focus indicators (ring)
- ✅ Alt text for icons (via aria-label)
- ✅ Semantic HTML (nav, main, aside)
- ✅ Color contrast WCAG AA
- ✅ Responsive mobile view

---

**🎨 Design Principle:** Clean, professional, ocean-inspired interface dengan hierarki visual yang jelas.
