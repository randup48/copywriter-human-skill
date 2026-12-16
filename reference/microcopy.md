# Teks UI (microcopy)

Teks di dalam app tidak membujuk; dia **melayani**: membantu orang menyelesaikan tugasnya dengan sesedikit mungkin bingung.
Tiga syarat: jelas, ringkas (bukan berarti pendek, tapi efisien), berguna. Format angka/tanggal, istilah, dan emoji ikut aturan
skill ui-polish `reference/konten.md`.

| Tempat | Aturan | Contoh |
|---|---|---|
| Tombol | Kata kerja + objek bila perlu; sesuai hasil klik | "Simpan susunan", "Hapus 3 file", bukan "OK", "Submit" |
| Judul layar/panel | Kata benda yang dipakai pengguna, atau pertanyaan yang dijawab layar itu | "Kondisi sekarang" |
| Label field | Kata benda singkat; satuan di samping input, bukan di label | "Jumlah server" + "server" |
| Petunjuk (hint) | Hanya kalau ada yang tidak jelas dari label; contoh nyata lebih baik dari aturan | "Contoh: war tiket, ribuan orang menyimpan ke kursi yang sama." |
| Error | Apa yang terjadi + cara memperbaiki, tanpa menyalahkan, tanpa kode teknis mentah | "Isi dengan angka 1 sampai 500.", bukan "Input tidak valid" |
| State kosong | Kenapa kosong + satu aksi untuk mengisinya | "Belum ada pembanding. Simpan susunan ini sebagai pembanding." |
| Toast | Apa yang baru terjadi, spesifik, + "Urungkan" kalau bisa | "Database utama diganti dengan rancangan ini. Urungkan" |
| Loading | Apa yang sedang disiapkan, kalau lebih dari sekejap | "Menyiapkan simulasi…" |
| Konfirmasi berbahaya | Sebut akibatnya dan bendanya | "Hapus 12 link? Tidak bisa dikembalikan." + tombol "Hapus 12 link" |

## Aturan

- **Satu istilah satu konsep.** Tulis daftar istilah app (bagian dari kartu arah desain). Istilah teknis yang lazim di kalangan pembaca
  (CPU, cache, CDN) boleh, tapi jelaskan sekali dengan bahasa sehari-hari di tempat pertama dia muncul.
- **Sapaan konsisten**: kamu (santai) atau Anda (formal), atau tanpa sapaan sama sekali. Jangan campur.
- **Kapitalisasi kalimat biasa** di semua label, tombol, judul. Tanpa titik di label dan tombol; pakai titik di kalimat lengkap.
- **Angka lebih jelas dari kata**: "3 file" bukan "tiga file" di UI.
- **Positif dan langsung**: katakan apa yang bisa dilakukan, bukan hanya yang tidak boleh.
- **Sesuaikan dengan perangkat**: "ketuk" di HP, "klik" di desktop, atau kata netral ("pilih", "buka").
- **Pendek bukan tujuan**: "Simpan perubahan?" lebih baik dari "Apakah Anda ingin menyimpan perubahan yang telah dibuat?", tapi
  "Gagal" saja lebih buruk dari "Gagal menyimpan. Periksa koneksi lalu coba lagi."
