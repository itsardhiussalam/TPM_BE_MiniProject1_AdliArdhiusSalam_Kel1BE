# Asset Tracker Journal

Aplikasi web modular berbasis Vanilla JavaScript (ES Modules) untuk mencatat, memantau, dan mengelola jurnal transaksi aset secara terstruktur dengan penyimpanan lokal (`localStorage`) serta pemrosesan asinkron (*Optimistic UI* & *Async Queue Progress Tracker*).

## Fitur Utama

- **Manajemen Jurnal (CRUD):**
  - **Create (Instan):** Penambahan entri aset baru langsung diproses ke penyimpanan lokal dan ditampilkan ke tabel secara langsung.
  - **Update / Edit (*Optimistic UI* & *Async*):** Pembaruan entri langsung merefleksikan perubahan pada antarmuka tabel seketika, sementara sinkronisasi ke penyimpanan berjalan di latar belakang dengan simulasi jeda asinkron (5 detik).
  - **Delete (*Optimistic UI* & *Async*):** Penghapusan baris langsung menghilangkan komponen dari antarmuka seketika, sementara penghapusan permanen pada penyimpanan lokal berjalan di latar belakang dengan jeda 5 detik.
- **Async Progress Tracker:** Jendela notifikasi melayang (*floating toast*) di pojok kanan bawah yang melacak antrean proses latar belakang (*Edit* dan *Delete*) lengkap dengan rasio progres (`selesai/total`), *progress bar*, dan status aksi yang sedang berjalan secara dinamis.
- **Ringkasan Portofolio Real-Time:** Kartu statistik otomatis menghitung dan memperbarui total entri serta distribusi tipe posisi (`SPOT BUY`, `LONG`, dan `SHORT`).
- **Validasi Input Terstruktur:** Pengecekan aturan validasi di sisi klien (ticker wajib diisi, kategori dipilih, harga positif, dan skor keyakinan 1–100) dengan pesan kesalahan spesifik per kolom.
- **Persistensi Data (`localStorage`):** Seluruh data jurnal tersimpan otomatis di browser sehingga tetap bertahan saat halaman dimuat ulang.
- **Keamanan DOM (Anti-XSS):** Seluruh elemen tabel dan kartu notifikasi dibangun secara aman menggunakan DOM API (`document.createElement`, `textContent`) tanpa penggunaan `innerHTML`.

## Struktur Proyek

```text
TPM_BE_MiniProject1_AdliArdhiusSalam_/
├── index.html                   # Struktur utama antarmuka pengguna
├── css/
│   └── style.css                # Styling komponen, layout responsif, & floating progress toast
├── src/
│   ├── main.js                  # Entry point & orkestrasi alur aplikasi (Event Delegation & Optimistic UI)
│   ├── data/
│   │   └── data.js              # Pengelolaan state array & sinkronisasi localStorage
│   ├── ui/
│   │   ├── inputHandler.js      # Penanganan form, mode edit, pembaruan statistik, & render tabel
│   │   └── errorNotification.js # Pengelolaan tampilan pesan validasi form
│   └── utils/
│       ├── validator.js         # Aturan validasi data transaksi
│       └── asyncQueue.js        # Simulasi latency async & floating progress card
└── README.md                    # Dokumentasi proyek
```

## Cara Menjalankan

Karena proyek ini menggunakan **ES Modules** (`type="module"`), jalankan melalui server lokal (*local development server*) agar tidak terblokir kebijakan CORS browser:

1. Buka folder proyek di editor kode (VS Code / Kiro IDE).
2. Jalankan ekstensi **Live Server** (atau gunakan perintah terminal seperti `npx serve .` atau `python -m http.server`).
3. Buka alamat server lokal di browser (contoh: `http://127.0.0.1:5500`).

## Teknologi yang Digunakan

- **HTML5 & CSS3** (Glassmorphism UI, Flexbox/Grid, CSS Custom Properties)
- **JavaScript (ES6+ Modules)** (`async/await`, `Promise`, DOM API, Event Delegation, `localStorage`)