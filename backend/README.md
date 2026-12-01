# Mengaktifkan SKM Google Sheets

Lihat [README utama](../README.md). **Hanya** isi file [Code.gs](Code.gs) yang perlu ditempel ke editor Google Apps Script pada spreadsheet tujuan. Jalankan fungsi `periksaKoneksi` lalu Deploy → Web app. Setelah uji pengiriman berhasil, isi `public/config.js` → `webAppUrl` dengan alamat `/exec` yang telah teruji.

Kode ini memuat formulir HTML sekaligus logika server. Spreadsheet ID sudah merujuk ke akun baru. Jangan menyalin jawaban ke GitHub atau membuka izin baca publik untuk Google Sheets.
