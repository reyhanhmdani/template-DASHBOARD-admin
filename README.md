# Template Admin Dashboard - Ayobuatbaik

Project template admin dashboard berbasis HTML5 dan Tailwind CSS yang dirancang untuk kebutuhan manajemen konten (CMS) Ayobuatbaik. Template ini mencakup halaman login, dashboard utama, dan berbagai halaman manajemen data.

## 🛠 Teknologi yang Digunakan

*   **HTML5**: Struktur halaman semantik.
*   **Tailwind CSS (v3.x)**: Framework CSS utility-first untuk styling yang cepat dan responsif.
*   **JavaScript (Vanilla)**: Logika interaksi sederhana (Sidebar, Modal, dll).
*   **SweetAlert2**: Plugin popup/alert yang estetik.
*   **FontAwesome 6**: Ikon vektor.
*   **Google Fonts**: Menggunakan font "Poppins".

## 🚀 Cara Menjalankan Project

Ikuti langkah-langkah berikut untuk menjalankan project ini di komputer lokal Anda:

### 1. Prasyarat
Pastikan Anda sudah menginstall [Node.js](https://nodejs.org/) di komputer Anda.

### 2. Install Dependencies
Buka terminal di folder project dan jalankan perintah:
```bash
npm install
```

### 3. Masuk ke Mode Development (Watch Mode)
Untuk mengedit file HTML atau CSS dan melihat hasilnya secara langsung (hot-reload style generation):
```bash
npm run dev
```
*Perintah ini akan memantau perubahan file dan melakukan compile ulang Tailwind CSS secara otomatis.*

### 4. Build untuk Production
Jika ingin men-generate file CSS yang sudah di-minify (siap deploy):
```bash
npm run build
```
*Output file akan berada di folder project sebagai `main.css`.*

## 📂 Struktur Folder & File

Berikut adalah struktur utama dari template ini:

*   **`login.html`** : Halaman Login dengan desain modern (Google Login & Floating WA).
*   **`Main.html`** : Halaman Dashboard Utama (Ringkasan Statistik).
*   **`main.css`** : File output CSS utama (hasil compile Tailwind).
*   **`input.css`** : Source file CSS Tailwind (@tailwind directives).
*   **`programs/`** : Modul kelola Program Donasi.
*   **`kategori/`** : Modul kelola Kategori Donasi.
*   **`kitab-chapter/`** : Modul kelola Bab Kitab.
*   **`kitab-maqolah/`** : Modul kelola Maqolah Kitab.
*   **`penggalang-dana/`** : Modul kelola Penggalang Dana.
*   **`transactions/`** : Modul kelola Transaksi Donasi.
*   **`sliders/`** : Modul kelola Slider Banner.
*   **`berita/`** : Modul kelola Berita/Artikel.
*   **`users/`** : Modul kelola Daftar Pengguna.

## 🎨 Fitur Unggulan

1.  **Responsive Sidebar**: Sidebar menu yang otomatis menyesuaikan untuk Mobile dan Desktop.
2.  **Modern Login Page**: Halaman login yang bersih dengan kartu terpusat dan navigasi bawah.
3.  **SweetAlert Integration**: Konfirmasi aksi (seperti Delete) menggunakan popup yang ramah pengguna.
4.  **Data Table**: Desain tabel yang rapi dan responsif.

## 📝 Catatan Penting

*   **Tailwind Config**: Konfigurasi tema (warna primary, font, dll) ada di `tailwind.config.js`.
*   **Git Ignore**: Folder `node_modules` dan `dist` sudah di-ignore agar repository tetap ringan.

---
&copy; 2026 Ayobuatbaik Template. All rights reserved.
