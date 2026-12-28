# Konverter Mata Uang

Aplikasi web sederhana untuk mengonversi nilai antar mata uang, dibuat dengan HTML, CSS, dan JavaScript tanpa framework.

**Coba langsung:** https://konverter-mata-uang.static.hf.space

## Fitur

- 147 pilihan mata uang, lengkap dengan bendera
- Hasil dihitung ulang otomatis saat mata uang diganti
- Tombol tukar untuk membalik mata uang asal dan tujuan
- Jumlah bisa ditulis dengan format Indonesia (`1.000,5`) atau desimal bertitik (`1.5`)
- Kurs disimpan di browser selama halaman terbuka, sampai jadwal pembaruan berikutnya, supaya kuota API hemat

## Sumber Data

- Kurs: [ExchangeRate-API](https://www.exchangerate-api.com/) (diperbarui sekali sehari, jadi bukan kurs real-time)
- Bendera: [Flags API](https://flagsapi.com/)

## Menjalankan di Komputer Sendiri

1. Unduh atau clone repository ini:

   ```bash
   git clone https://github.com/HiDayatupolev/Konverter-Mata-Uang.git
   ```

2. Buka `index.html` di browser. Koneksi internet diperlukan untuk mengambil kurs.

Untuk memakai API key sendiri, ganti nilai `apiKey` di `script.js`. Karena aplikasi ini berjalan sepenuhnya di browser, key tersebut bisa dilihat oleh siapa pun yang membuka kode sumbernya.

## Struktur File

| File | Isi |
| --- | --- |
| `index.html` | Kerangka halaman |
| `style.css` | Tampilan |
| `script.js` | Logika konversi dan pengambilan kurs |
| `codes.js` | Daftar kode mata uang dan nama negara |

## Deploy

Versi utama dijalankan di Hugging Face Spaces (Static): [konverter-mata/uang](https://huggingface.co/spaces/konverter-mata/uang).

