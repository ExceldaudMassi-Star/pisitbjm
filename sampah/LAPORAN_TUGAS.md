# Laporan Pengembangan Website "Visit Banjarmasin"

## 1. Pendahuluan
Website **Visit Banjarmasin** dikembangkan sebagai portal informasi pariwisata digital untuk kota Banjarmasin, Kalimantan Selatan. Tujuan utama dari website ini adalah untuk memperkenalkan potensi wisata alam, kuliner, dan budaya Banjarmasin kepada wisatawan lokal maupun mancanegara, serta memberikan informasi terkini mengenai agenda atau event yang sedang berlangsung.

## 2. Fitur Utama Website

### A. Informasi Wisata & Kuliner Lengkap
Website ini memiliki halaman khusus yang menampilkan:
*   **Objek Wisata**: Seperti Pasar Terapung Lok Baintan, Menara Pandang, Pulau Kembang, dan lainnya.
*   **Kuliner Khas**: Soto Banjar, Ikan Patin Kuah Kuning, Ketupat Kandangan, dll.
*   **Olahraga & Aktivitas**: Informasi venue olahraga seperti futsal dan badminton.
*   Setiap halaman detail dilengkapi dengan **deskripsi**, **foto**, **jam operasional**, dan **tombol navigasi** langsung ke Google Maps.

### B. Agenda & Kalender Event Dinamis
Salah satu fitur unggulan website ini adalah halaman **Agenda**, yang memiliki:
*   **Kalender Interaktif**: Menampilkan tanggal-tanggal yang memiliki event.
*   **Data Real-time**: Data event diambil langsung dari database (Cloud Firestore), sehingga pengunjung selalu melihat jadwal terbaru.
*   **Detail Popup**: Pengunjung dapat mengklik tanggal atau event untuk melihat detail lengkap (Poster, Deskripsi, Lokasi) tanpa berpindah halaman.

### C. Sistem Manajemen Konten (Panel Admin)
Website dilengkapi dengan halaman **Admin** (`admin-agenda.html`) yang berfungsi untuk mengelola data event tanpa perlu menyentuh kodingan:
*   **Autentikasi Keamanan**: Halaman admin dilindungi sistem Login (Email & Password) menggunakan **Firebase Authentication**.
*   **CRUD Event**: Admin dapat **Menambah (Create)** event baru (Judul, Tanggal, Foto, Lokasi, Link Tiket) dan **Menghapus (Delete)** event yang sudah selesai.
*   **Multi-Admin**: Mendukung banyak akun admin, dengan fitur keamanan di mana admin hanya dapat menghapus event yang mereka buat sendiri.

### D. Peta Interaktif
Integrasi peta (Google Maps Embed & Leaflet JS) memudahkan pengguna untuk memvisualisasikan lokasi-lokasi wisata yang tersebar di Banjarmasin.

---

## 3. Teknologi yang Digunakan

| Komponen | Teknologi | Fungsinya |
| :--- | :--- | :--- |
| **Frontend** | HTML5 | Struktur halaman website. |
| | CSS3 | Desain tampilan (styling), layout responsif, dan animasi. |
| | JavaScript (ES6) | Logika interaktif, manipulasi DOM, dan koneksi ke database. |
| **Backend** | Firebase Firestore | Database NoSQL berbasis cloud untuk menyimpan data event. |
| **Auth** | Firebase Authentication | Sistem keamanan untuk login/register halaman admin. |
| **Aset** | Google Fonts | Tipografi (Font: Poppins). |
| | FontAwesome | Ikon-ikon antarmuka. |

---

## 4. Struktur File Proyek

Berikut adalah struktur file utama dalam pengembangan website ini:

*   **index.html**: Halaman utama (Landing Page).
*   **attractions.html & attraction-details.html**: Halaman daftar dan detail objek wisata.
*   **culinary.html & culinary-details.html**: Halaman daftar dan detail kuliner.
*   **agenda.html**: Halaman kalender event bagi pengunjung.
*   **admin-agenda.html**: Halaman khusus admin (terproteksi login) untuk input data.
*   **assets/**: Folder penyimpanan gambar (`images/`), style (`css/`), dan script (`js/`).
*   **assets/js/firebase-config.js**: File konfigurasi untuk menghubungkan website dengan server Firebase.

---

## 5. Dokumentasi Teknis

### Cara Kerja Sistem Agenda (Firebase Integration)
1.  **Pengambilan Data (Read)**: Saat pengunjung membuka halaman `agenda.html`, JavaScript akan me-request data dari koleksi `events` di Firebase Firestore. Data ini kemudian di-render menjadi kotak-kotak event di dalam kalender.
2.  **Penambahan Data (Create)**: Di halaman Admin, saat form disubmit, data dikirim ke Firebase dan disimpan sebagai dokumen baru dengan ID unik.
3.  **Penghapusan Data (Delete)**: Admin dapat menekan tombol "Delete" pada list event. Sistem akan memverifikasi apakah user adalah pembuat event tersebut sebelum menghapusnya dari database.

---

## 6. Kesimpulan
Proyek website "Visit Banjarmasin" telah berhasil mengimplementasikan fitur-fitur modern web development seperti **Single Page Application feel** (pada popup dan kalender), **Database Real-time**, dan **Manajemen User**. Website ini siap digunakan sebagai media promosi digital yang efektif, informatif, dan mudah dikelola.
