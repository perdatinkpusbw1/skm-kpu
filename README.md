# SKM KPU Kabupaten Sumbawa — Triwulan IV Tahun 2026

Repositori resmi proyek kerja untuk **website Survei Kepuasan Masyarakat** KPU Kabupaten Sumbawa. Total **enam layanan**, **16 pertanyaan / sembilan unsur SKM**, dan **PPID menggunakan pilihan offline/online/hybrid**. Nama responden wajib diisi.

## Status penerimaan jawaban
**BELUM AKTIF.** Website GitHub Pages masih pratinjau sampai Google Apps Script ditayangkan dan diuji. Jangan sebarkan halaman sebagai formulir resmi sebelum pengujian penyimpanan berhasil.

- Repository: https://github.com/perdatinkpusbw1/skm-kpu
- Situs setelah GitHub Pages diaktifkan: https://perdatinkpusbw1.github.io/skm-kpu/
- Google Sheets privat: https://docs.google.com/spreadsheets/d/1Aeoildt_P0VRyReZTSMJSp3MbQAbLvivHtzWu-Q-n4Q/edit
- Kode Apps Script siap tempel: [backend/Code.gs](backend/Code.gs)

### Aktifkan penyimpanan (cukup sekali)
1. Buka Google Sheets di atas menggunakan akun `perdatinkpusbw1@gmail.com`.
2. **Ekstensi → Apps Script**, buka `Code.gs`, hapus isi awal, lalu tempel **seluruh isi** [backend/Code.gs](backend/Code.gs) dari repository (pilih *Raw* untuk menyalin).
3. Klik **Save**; pilih fungsi `periksaKoneksi` dan tekan **Run**. Izinkan akses yang diminta. Pastikan log menampilkan **BERHASIL**.
4. **Deploy → New deployment → Web app**; **Execute as: Me** dan **Who has access: Anyone**; salin tautan `https://script.google.com/macros/s/.../exec`.
5. **Uji satu pengisian nyata** melalui tautan /exec. Pastikan mendapatkan nomor bukti dan baris baru muncul di tab `Jawaban`; periksa `Rekap`.
6. Setelah berhasil, edit `public/config.js`: ubah `webAppUrl: ""` menjadi `webAppUrl: "https://script.google.com/macros/s/.../exec"`. GitHub Pages akan otomatis membuka formulir web app yang benar-benar menyimpan data. **Jangan ubah `mode` menjadi `live` atau isi `endpoint`**; pengiriman langsung lintas-domain tidak dipakai.
7. Buka GitHub **Settings → Pages**, pilih sumber **GitHub Actions** jika belum otomatis aktif. Workflow [deploy.yml](.github/workflows/deploy.yml) menerbitkan perubahan tiap push ke `main`.

**Alasan pengalihan ke Web App:** GitHub Pages adalah hosting statis, tidak bisa menyimpan data tanpa backend. Formulir di Apps Script menggunakan `google.script.run`, sehingga nomor bukti hanya muncul setelah server mengonfirmasi penulisan ke Google Sheets. Tautan GitHub dipertahankan sebagai alamat masuk publik dan mengalihkan ke formulir aktif setelah URL /exec dikonfigurasi.

### Isi spreadsheet
- `Jawaban`: 26 kolom ringkas, mulai dari nama responden, layanan, profil, P1–P16, hingga saran.
- `Rekap`: hitungan responden, NRR tiap pertanyaan, 9 unsur, IKM dan SPKP/SPAK untuk enam layanan.
- `DataSistem`: 43 kolom mentah/teknis, **tersembunyi**. Jangan hapus atau mengubah headernya.
- Respons disimpan di akun Google, **bukan** di repo publik. Jangan memublikasikan spreadsheet respons.

### Pengujian
```bash
npm test
npm run build
```
Uji otomatis kode bukan pengganti uji penulisan langsung. Metode komposit PPID (rerata subbutir aktif) adalah keputusan implementasi yang perlu dipastikan pengelola sebelum pelaporan resmi.
