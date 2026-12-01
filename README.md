# SKM KPU Kabupaten Sumbawa — Triwulan IV Tahun 2026

Website **Survei Kepuasan Masyarakat** untuk enam layanan KPU Kabupaten Sumbawa, 16 pertanyaan dalam sembilan unsur, dan varian hybrid PPID. Nama responden wajib diisi.

## Tautan formulir
- **Alamat GitHub Pages**: https://perdatinkpusbw1.github.io/skm-kpu/
- **Formulir penyimpanan (Google Apps Script)**: https://script.google.com/macros/s/AKfycbyDzFH0vQxm1jcuKdl_gBP-6kGwEViwN7RiPtOtNPlt2KwWcoYqfrMH6e2Nu-thwiUN-g/exec
- **Spreadsheet privat milik pengelola**: https://docs.google.com/spreadsheets/d/1Aeoildt_P0VRyReZTSMJSp3MbQAbLvivHtzWu-Q-n4Q/edit
- **Repository pengelola**: https://github.com/perdatinkpusbw1/skm-kpu

GitHub Pages sekarang diatur agar otomatis **membuka URL Google Apps Script Web App** di atas. Formulir Google menerima jawaban melalui `google.script.run` dan menyimpannya di Google Sheets. Respons **tidak disimpan ke repository**. Kode Apps Script berada di [backend/Code.gs](backend/Code.gs).

### Status dan pengujian

- **Tautan Web App sudah ditambahkan ke `public/config.js`.**
- **Penyimpanan jawaban nyata masih perlu diverifikasi.** Jangan menyatakan seluruh pengisian telah masuk atau membagikan tautan luas sebelum satu jawaban uji berhasil.
- Coba isi formulir Web App satu kali sampai mendapat **nomor bukti SKM-…**.
- Pastikan baris baru muncul di tab `Jawaban` dan angka responden pada tab `Rekap` bertambah.
- Jika gagal, jalankan `periksaKoneksi` pada proyek Apps Script, lihat catatan eksekusi, dan pastikan deployment memiliki **Execute as: Me** serta **Who has access: Anyone**. Bila kode Apps Script diubah, perbarui versi deployment (Deploy → Manage deployments → Edit → New version).
- Link `/exec` dikirim pengelola pada 1 Desember 2026 dan belum dapat dibuka secara independen dari koneksi asisten untuk memverifikasi status publiknya.

### Isi Google Sheets

- `Jawaban`: nama responden, jenis layanan, profil, P1–P16, dan saran.
- `Rekap`: 6 layanan, hitungan responden, NRR tiap pertanyaan, 9 unsur, IKM, SPKP, dan SPAK.
- `DataSistem`: 43 kolom mentah termasuk metadata, pengaman duplikasi, dan penilaian hybrid; **tab tersembunyi, jangan diubah**.
- Data responden bersifat privat. **Jangan mengatur spreadsheet menjadi publik**; hanya halaman Web App yang boleh diakses responden.

### Catatan arsitektur
`public/config.js` mempertahankan `mode: "preview"` dan `endpoint: ""` karena formulir GitHub Pages tidak digunakan untuk POST lintas-domain. Redirect ke Web App diprioritaskan saat `webAppUrl` valid; Web App ini yang menampilkan formulir dan mengonfirmasi penyimpanan. Jangan menghapus mekanisme redirect sebelum penerima jawaban alternatif siap.

### Pengujian otomatis
```sh
npm test
npm run build
```
Hasil tes kode tidak menggantikan pengujian pengiriman sungguhan. Untuk PPID hybrid, nilai komposit memakai rata-rata subbutir aktif per responden sesuai rancangan implementasi yang telah digunakan.
