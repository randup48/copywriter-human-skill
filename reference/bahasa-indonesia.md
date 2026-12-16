# Bahasa Indonesia yang rapi di produk

Teks yang ejaannya salah atau terasa terjemahan mesin langsung menurunkan kepercayaan, walau isinya bagus. Patokan ejaan: **EYD Edisi V**
(Badan Bahasa, 2022; pengganti PUEBI) di [ejaan.kemendikbud.go.id](https://ejaan.kemendikbud.go.id). Kata baku: [KBBI](https://kbbi.kemdikbud.go.id).
Teks UI boleh santai, tapi santai bukan berarti salah eja.

## Register dan sapaan

| Pilihan | Cocok untuk | Catatan |
|---|---|---|
| **kamu** | app pribadi, santai, edukasi, komunitas | Hangat; jangan dicampur "Anda" di app yang sama |
| **Anda** | finansial, kesehatan, layanan publik, B2B | "Anda" selalu huruf kapital |
| **tanpa sapaan** | alat kerja, dasbor, teks yang pendek | Paling aman: "Simpan perubahan" alih-alih "Simpan perubahan Anda" |

- Tentukan sekali di kartu suara app, pakai konsisten. Kalimat yang bisa ditulis tanpa sapaan biasanya lebih ringkas.
- Bahasa gaul ringan (nih, yuk, kok) hanya kalau memang suara app-nya santai, dan tidak di pesan error atau hal yang menyangkut uang/data.

## Istilah Inggris atau Indonesia

- Pakai kata yang **dipakai pembacanya** (prinsip GOV.UK, dan penelitian istilah di situs Indonesia: istilah Inggris yang lazim seperti
  *login, link, cache, flash sale* lebih cepat dipahami daripada padanan baku yang jarang dipakai).
- Istilah asing yang dibiarkan: tulis miring di teks panjang (dokumen, artikel); di UI tidak perlu miring.
- Padanan Indonesia dipakai kalau sama lazimnya atau lebih jelas untuk pembaca awam: unduh, unggah, tautan, kata sandi, pengaturan.
- Istilah teknis yang wajib ada: jelaskan sekali saat pertama muncul ("memori cepat (cache)"), lalu pakai satu bentuk saja.

## Ejaan yang paling sering salah di UI

| Salah | Benar | Aturan |
|---|---|---|
| dimana, dirumah, kemana | di mana, di rumah, ke mana | *di/ke* kata depan dipisah dari tempat/arah |
| di pakai, di simpan | dipakai, disimpan | *di-* awalan kata kerja disambung |
| silahkan | silakan | kata baku |
| merubah | mengubah | dari kata dasar *ubah* |
| antri, resiko, ijin, praktek, aktifitas | antre, risiko, izin, praktik, aktivitas | kata baku KBBI |
| apapun, siapapun | apa pun, siapa pun | partikel *pun* dipisah (kecuali *walaupun, meskipun, adapun*, dst.) |
| Simpan Ke File | Simpan ke file | kapital hanya di awal (lihat di bawah) |
| 10 % · Rp.10.000 | 10% · Rp10.000 | persen dan Rp menempel pada angka |
| tgl. 5/12 | 5 Des 2026 | tanggal lewat helper format (ui-polish `konten.md`) |

**Huruf kapital di judul.** EYD mengatur judul buku/artikel dengan kapital di tiap kata, tapi untuk **judul layar, tombol, label, dan menu
di UI pakai kapital kalimat** (hanya huruf pertama dan nama diri). Lebih mudah dibaca dan konsisten dengan panduan UI pada umumnya.

## Terjemahan harfiah dan kata mubazir

Ciri tulisan yang "terasa diterjemahkan" (dari Inggris, atau dari model AI yang berpikir dalam bahasa Inggris):

| Kalimat | Masalah | Lebih baik |
|---|---|---|
| "Halaman di mana kamu bisa mengatur…" | *di mana* sebagai kata hubung (dari *where*) | "Halaman untuk mengatur…" |
| "…yang mana hasilnya disimpan" | *yang mana* sebagai kata hubung (dari *which*) | "…dan hasilnya disimpan" |
| "Anda dapat melakukan pengaturan" | nominalisasi + *dapat* | "Atur di sini" |
| "Data telah berhasil disimpan oleh sistem" | pasif berlapis | "Data tersimpan" |
| "adalah merupakan", "agar supaya", "demi untuk", "sangat … sekali", "para … -para" | pleonasme | pilih satu: "adalah", "agar", "untuk", "sangat" |
| "Dan lain sebagainya" di akhir daftar | menggantung, malas menyebut | sebut isinya, atau "dan lainnya" sekali saja |
| "Klik tombol di bawah ini untuk…" | menunjuk tata letak | tulis tombolnya dengan jelas, cukup |
| "Selamat datang di <nama app>!" sebagai judul | basa-basi, tidak memberi informasi | judul yang mengatakan apa yang bisa dilakukan |

## Angka dan satuan dalam kalimat

- Di UI: angka sebagai angka ("3 server", "2 salinan"). Di prosa panjang: satu sampai sembilan boleh ditulis huruf, asal konsisten.
- Ribuan pakai titik, desimal pakai koma: 2.083 · 0,6.
- Satuan disingkat konsisten (ms, GB, vCPU); jangan campur "detik" dan "s" di layar yang sama.
- Angka di awal kalimat: tulis ulang kalimatnya, atau tulis hurufnya.
