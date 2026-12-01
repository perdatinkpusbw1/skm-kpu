# Mengaktifkan SKM Google Sheets

Lihat [README utama](../README.md). **Hanya** isi file [Code.gs](Code.gs) yang perlu ditempel ke editor Google Apps Script pada spreadsheet tujuan. Jalankan fungsi `periksaKoneksi` lalu Deploy → Web app. Setelah uji pengiriman berhasil, isi `public/config.js` → `webAppUrl` dengan alamat `/exec` yang telah teruji.

Kode ini memuat formulir HTML sekaligus logika server. Spreadsheet ID sudah merujuk ke akun baru. Jangan menyalin jawaban ke GitHub atau membuka izin baca publik untuk Google Sheets.


## Jika Google Sheets atau menu Extensions > Apps Script menampilkan pesan gagal dibuka

Google Sheets tujuan masih ada dan privat milik `perdatinkpusbw1@gmail.com`. Pastikan browser menggunakan akun tersebut, bukan akun lain.

Kode ini **tidak membutuhkan Apps Script yang terikat langsung ke spreadsheet**, karena membaca spreadsheet melalui `SpreadsheetApp.openById(SKM.spreadsheetId)`. Jadi pengelola dapat membuat proyek **standalone**:

1. Buka https://script.google.com/home menggunakan akun `perdatinkpusbw1@gmail.com`, lalu pilih **New project**.
2. Salin semua isi file `backend/Code.gs` repo ini ke editor `Code.gs`; simpan.
3. Jalankan fungsi `periksaKoneksi`, beri izin, pastikan log mengandung **BERHASIL**.
4. Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone.
5. Buka URL `/exec`, isi satu jawaban uji, cek di tab `Jawaban`.
6. Tempel URL `/exec` ke `public/config.js` → `webAppUrl`, lalu cek GitHub Pages.

**Jangan menjadikan Google Sheets jawaban publik**. Akses publik hanya untuk Web App; spreadsheet tetap privat.
