# SKM KPU Kabupaten Sumbawa — Triwulan IV Tahun 2026

**Website formulir berada di GitHub Pages**: https://perdatinkpusbw1.github.io/skm-kpu/

Website menampilkan sendiri 6 layanan, 16 pertanyaan / 9 unsur SKM, identitas responden, dan PPID hybrid. **Tidak ada redirect ke Apps Script**. Jawaban dikirim ke Apps Script sebagai backend, lalu statusnya diperiksa melalui bukti simpan read-only sebelum situs menampilkan pesan sukses.

## Status

- **Kode situs GitHub sudah diubah** untuk menampilkan formulir langsung, tanpa redirect.
- **Backend Google Apps Script harus diperbarui dan diterbitkan sebagai versi baru** sebelum jawaban aktif. Saat belum cocok, formulir menampilkan peringatan dan menolak pengiriman.
- **Belum ada konfirmasi penyimpanan end-to-end** sampai satu jawaban uji betul-betul masuk ke Sheets.

## Aktifkan backend (langkah terakhir yang memerlukan akun Google)
1. Buka https://script.google.com/home dengan akun `perdatinkpusbw1@gmail.com`, lalu proyek Apps Script yang saat ini dipakai untuk SKM.
2. Ganti isi seluruh `Code.gs` dengan **versi terbaru** [backend/Code.gs](backend/Code.gs) dalam repo ini. Kode lama (sebelum tanggal 1 Desember 2026) **tidak memiliki doPost/JSONP status**.
3. Simpan, lalu jalankan `periksaKoneksi`; izinkan akses jika diminta.
4. Klik **Deploy → Manage deployments → Edit** pada Web App lama → pilih **New version** → **Deploy**. Pertahankan **Execute as: Me**, **Who has access: Anyone**, agar URL `/exec` lama tidak perlu diganti.
5. Buka situs GitHub https://perdatinkpusbw1.github.io/skm-kpu/ dan muat ulang (Ctrl+F5). Banner peringatan koneksi akan hilang jika server cocok.
6. Kirim satu jawaban uji dan cocokkan nomor bukti dengan baris di [Google Sheets](https://docs.google.com/spreadsheets/d/1Aeoildt_P0VRyReZTSMJSp3MbQAbLvivHtzWu-Q-n4Q/edit) → tab `Jawaban` dan `Rekap`. Jangan membagikan ke masyarakat sebelum verifikasi ini berhasil.

## Cara penyimpanan aman dari halaman GitHub
- Pengiriman `POST` menggunakan `mode:no-cors`; responsnya **tidak dapat dibaca** oleh browser. Respons opaque **tidak pernah dianggap sukses**.
- Backend `doPost` menjalankan validasi SKM dan menyimpan 43 kolom mentah ke tab tersembunyi `DataSistem`.
- Setelah pengiriman, browser memanggil pemeriksaan `doGet` memakai JSONP **read-only** dengan UUID kiriman acak, mencari nomor bukti dari data tersimpan. JSONP **tidak pernah mengembalikan identitas, profil, jawaban, atau daftar responden**.
- Jika konfirmasi tidak diperoleh, UI mempertahankan ID kiriman untuk dicoba kembali; server mengenali dan tidak menggandakan kiriman.
- Rekap memakai 16 pertanyaan, 9 unsur; rerata pasangan subbutir PPID aktif mengikuti keputusan implementasi sebelumnya.
- Google Sheets tetap privat, tidak ada data pribadi di repository.

Google Sheet: https://docs.google.com/spreadsheets/d/1Aeoildt_P0VRyReZTSMJSp3MbQAbLvivHtzWu-Q-n4Q/edit

## Uji kode
```sh
npm test
npm run build
```
Ini hanya tes kode; untuk menyatakan jawaban benar-benar tersimpan harus diuji dari halaman publik sesudah Apps Script versi baru diterbitkan.
