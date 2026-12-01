# Apps Script Backend — Google Sheets KPU Kabupaten Sumbawa

**Website publik tetap di GitHub Pages.** Jangan mengalihkan pengunjung ke Apps Script.

Kode lengkap terbaru: [Code.gs](Code.gs).

Untuk mengaktifkan: salin seluruh kode `Code.gs` versi terbaru ke proyek Apps Script yang terhubung dengan URL `/exec` lama, simpan, jalankan `periksaKoneksi`, lalu **Deploy → Manage deployments → Edit → New version → Deploy**. Tidak cukup hanya menyimpan kode: URL `/exec` lama akan tetap menjalankan versi sebelumnya sampai deployment diperbarui.

Alur: GitHub browser mengirim `POST` no-cors ke Apps Script `doPost`. Server menyimpan dan `flush()`. GitHub memeriksa UUID dengan `doGet` JSONP read-only sampai mendapat bukti penerimaan. Status tidak mengungkap nama, penilaian, atau informasi pribadi.

Pastikan satu jawaban uji masuk ke [Google Sheets](https://docs.google.com/spreadsheets/d/1Aeoildt_P0VRyReZTSMJSp3MbQAbLvivHtzWu-Q-n4Q/edit) sebelum mendistribusikan website.
