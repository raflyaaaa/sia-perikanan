# 📦 Struktur Lengkap Aplikasi

## 🗂️ File Structure

```
kearsipan-rafly/
├── 📁 public/
│   └── 📁 uploads/              # Folder untuk file upload
│
├── 📁 src/
│   ├── 📁 assets/               # Asset gambar, icon
│   │
│   ├── 📁 components/           # Komponen Reusable
│   │   ├── Sidebar.jsx          # Navigasi sidebar
│   │   ├── Topbar.jsx           # Header bar
│   │   ├── SearchBar.jsx        # Search & filter
│   │   └── DocumentTable.jsx    # Tabel dokumen
│   │
│   ├── 📁 layouts/              # Layout wrapper
│   │   └── DashboardLayout.jsx  # Main dashboard layout
│   │
│   ├── 📁 pages/                # Halaman utama
│   │   ├── Login.jsx            # Halaman login
│   │   ├── Dashboard.jsx        # Dashboard dengan statistik
│   │   ├── Documents.jsx        # Daftar dokumen
│   │   ├── DocumentForm.jsx     # Form tambah dokumen
│   │   ├── History.jsx          # Riwayat akses
│   │   └── Users.jsx            # Kelola user
│   │
│   ├── 📁 services/             # API Services
│   │   ├── authService.js       # Service autentikasi
│   │   └── documentService.js   # Service dokumen
│   │
│   ├── 📁 store/                # State Management
│   │   └── useAuthStore.js      # Zustand store untuk auth
│   │
│   ├── App.css                  # Global app styles
│   ├── App.jsx                  # Root component dengan routing
│   ├── index.css                # Tailwind CSS imports
│   └── main.jsx                 # Entry point
│
├── .gitignore
├── eslint.config.js             # ESLint configuration
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── postcss.config.js            # PostCSS config
├── README.md                    # Dokumentasi utama
├── PANDUAN.md                   # Panduan penggunaan
├── tailwind.config.js           # Tailwind configuration
└── vite.config.js               # Vite configuration
```

## 📋 Komponen Details

### 🎨 Components

#### Sidebar.jsx

- **Props:** None (menggunakan auth store)
- **State:** -
- **Features:**
  - Logo & branding
  - User info dengan role badge
  - Dynamic menu berdasarkan role
  - Active route highlighting
  - Logout button

#### Topbar.jsx

- **Props:** `title` (string)
- **State:** -
- **Features:**
  - Page title display
  - Global search bar
  - Notification bell dengan badge
  - User avatar

#### SearchBar.jsx

- **Props:**
  - `onSearch` (function)
  - `onFilterChange` (function)
  - `currentFilter` (string)
- **State:** -
- **Features:**
  - Real-time search input
  - Category filter dropdown
  - Icon indicators

#### DocumentTable.jsx

- **Props:**
  - `documents` (array)
  - `onDelete` (function)
  - `onView` (function)
  - `isAdmin` (boolean)
- **State:**
  - `sortField` - Field untuk sorting
  - `sortDirection` - Arah sorting (asc/desc)
- **Features:**
  - Sortable columns
  - Category badges dengan warna
  - Action buttons (view, download, edit, delete)
  - Empty state
  - Responsive design

### 📄 Pages

#### Login.jsx

- **Route:** `/login`
- **Access:** Public
- **Features:**
  - Username/password form
  - React Hook Form validation
  - Demo credentials info
  - Ocean gradient background
  - Loading state

#### Dashboard.jsx

- **Route:** `/dashboard`
- **Access:** Authenticated users
- **Data:**
  - Statistics (total, per bidang)
- **Features:**
  - Gradient banner
  - Total documents card
  - 3 category cards dengan icon
  - Info sections

#### Documents.jsx

- **Route:** `/documents`
- **Access:** Authenticated users
- **State:**
  - `documents` - All documents
  - `filteredDocuments` - Filtered results
  - `searchTerm` - Search query
  - `categoryFilter` - Selected category
  - `selectedDoc` - Document untuk modal
- **Features:**
  - Search & filter
  - Document table
  - View modal
  - Delete confirmation
  - Real-time filtering

#### DocumentForm.jsx

- **Route:** `/documents/new`
- **Access:** Admin only
- **Features:**
  - Form validation dengan React Hook Form
  - File upload dengan preview
  - Category selection
  - Back button
  - Success message

#### History.jsx

- **Route:** `/history`
- **Access:** Admin only
- **Data:**
  - Access history logs
- **Features:**
  - Activity statistics (total, today, week)
  - Activity log list
  - Action icons
  - Date formatting

#### Users.jsx

- **Route:** `/users`
- **Access:** Admin only
- **Features:**
  - User list table
  - User statistics
  - Role badges
  - CRUD buttons (demo mode)

### 🔧 Services

#### authService.js

**Mode:** Mock API
**Functions:**

- `login(username, password)` - Autentikasi user
- `logout()` - Logout user
- `getCurrentUser()` - Get user info

**Mock Users:**

```javascript
admin / admin123       (role: admin)
karyawan / karyawan123 (role: karyawan)
```

#### documentService.js

**Mode:** Mock API
**Functions:**

- `getDocuments(filters)` - Get all documents
- `getDocumentById(id)` - Get single document
- `createDocument(data)` - Create new document
- `updateDocument(id, data)` - Update document
- `deleteDocument(id)` - Delete document
- `getHistory()` - Get access history
- `getStatistics()` - Get document statistics

**Mock Data:** 6 sample documents dengan 3 kategori

### 🏪 Store

#### useAuthStore.js

**Technology:** Zustand + Persist
**State:**

- `user` - User data object
- `token` - JWT token
- `isAuthenticated` - Boolean status

**Actions:**

- `login(userData, token)` - Set user & token
- `logout()` - Clear state
- `updateUser(userData)` - Update user info

**Persistence:** localStorage dengan key `auth-storage`

## 🎨 Tailwind Custom Classes

Defined di `src/index.css`:

```css
.ocean-gradient         /* bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-400 */
/* bg-gradient-to-r from-sky-600 via-sky-500 to-cyan-400 */
.btn-primary           /* Sky button dengan hover effect */
.btn-secondary         /* Cyan button dengan hover effect */
.btn-danger            /* Red button untuk delete */
.card                  /* White card dengan shadow & border */
.input-field; /* Styled input dengan focus ring */
```

## 🎯 Color Scheme

### Primary Colors

```javascript
Sky: 50, 100, 500, 600, 700, 800, 900, 950;
Cyan: 100, 200, 400, 500, 600;
Teal: 500, 600, 700;
```

### Category Colors

```javascript
Budidaya:   green-500  (#22c55e)
Tangkap:    sky-600    (#0284c7)
Pengolahan: orange-500 (#f97316)
```

### Role Colors

```javascript
Admin:     cyan-500   (#06b6d4)
Karyawan:  teal-500   (#14b8a6)
```

## 🔐 Route Protection

### Public Routes

- `/login` - Redirect ke dashboard jika sudah login

### Protected Routes

- `/dashboard` - Semua role
- `/documents` - Semua role
- `/documents/new` - Admin only (programmatic check)
- `/history` - Admin only (programmatic check)
- `/users` - Admin only (programmatic check)

### Implementation

```javascript
<ProtectedRoute> - Check isAuthenticated
<PublicRoute> - Redirect jika authenticated
Role check - Di dalam component
```

## 📦 Dependencies

### Production

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "react-router-dom": "^7.1.3",
  "axios": "^1.7.9",
  "zustand": "^5.0.2",
  "react-hook-form": "^7.54.2",
  "react-icons": "^5.4.0"
}
```

### Development

```json
{
  "vite": "^7.1.12",
  "tailwindcss": "^3.4.17",
  "postcss": "^8.4.49",
  "autoprefixer": "^10.4.20",
  "eslint": "^9.18.0"
}
```

## 🚀 Build & Deploy

### Development

```bash
npm run dev      # Start dev server
```

### Production

```bash
npm run build    # Build untuk production
npm run preview  # Preview build hasil
```

### Environment Variables (jika perlu)

```env
VITE_API_URL=http://localhost:3000/api
VITE_MOCK_MODE=true
```

## 📱 Responsive Breakpoints

```javascript
sm: 640px   // Mobile landscape
md: 768px   // Tablet
lg: 1024px  // Desktop
xl: 1280px  // Large desktop
```

## ✅ Best Practices

1. **Component Structure:** Functional components dengan hooks
2. **State Management:** Zustand untuk global state, useState untuk local
3. **Styling:** Tailwind utility classes
4. **Forms:** React Hook Form untuk validation
5. **Routing:** React Router v7
6. **API:** Axios dengan centralized services
7. **Icons:** React Icons (Feather + Game Icons)

---

**📝 Note:** Struktur ini dapat dikembangkan lebih lanjut sesuai kebutuhan proyek.
