---
name: copywriter-human
description: Tulis dan sunting teks produk (halaman depan, judul, tombol, pesan error, toast, state kosong, onboarding, README, deskripsi app) supaya terdengar ditulis orang yang paham produknya, bukan AI asal jadi - spesifik, jujur, sesuai pembaca, tanpa kata hiasan. Mode - tulis, sunting, audit. Pakai saat user minta copywriting, "tulisan jangan kayak AI", "biar natural/manusiawi", bikin landing page/home/hero/tagline, rapikan teks UI/microcopy, cek nada bahasa, atau saat membuat halaman yang isinya banyak teks. Pasangan skill ui-polish (tulisan + desain sama-sama intentional).
argument-hint: "[tulis|sunting|audit] [path/halaman/teks]"
---

# Copywriter Human

Panduan pribadi untuk menulis teks app user. Tujuannya satu: **pembaca langsung paham dan percaya**, dan tulisannya terasa
dipilih kata per kata oleh orang yang kenal produknya. Disusun dari sumber yang dibaca langsung (daftar di
[reference/sumber.md](reference/sumber.md)), ditulis ulang untuk bahasa Indonesia.

Tulisan "AI asal jadi" bukan soal satu kata terlarang. Cirinya kumpulan kebiasaan: klaim besar tanpa bukti, kata sifat yang bisa
ditempel ke produk apa saja, kalimat bernada pamflet, pola tiga-serangkai, dan struktur yang sama di semua bagian.
Obatnya bukan mengganti sinonim, tapi **punya sesuatu yang spesifik untuk dikatakan**.

## Langkah 0: Kenali pembaca dan momennya (wajib sebelum menulis)

1. **Siapa yang baca, dan sedang di mana?** Orang yang baru dengar nama app (halaman depan), orang yang sedang mengerjakan sesuatu
   (tombol, label), orang yang sedang kesal (error), orang yang sedang menunggu (loading). Nada menyesuaikan momen; suara app tetap.
2. **Apa yang dia tahu?** Tingkat kesadaran (lihat [halaman-depan.md](reference/halaman-depan.md)): belum sadar masalahnya → mulai dari masalah;
   sudah tahu produknya → langsung ke apa yang bisa dilakukan.
3. **Satu pesan per layar/bagian.** Tulis dalam satu kalimat sebelum menulis apa pun. Tidak bisa → belum siap menulis.
4. **Kumpulkan bahan nyata dulu**: fitur yang benar-benar ada (baca kodenya), angka nyata, contoh kasus, kata yang dipakai pengguna sendiri
   (issue, chat, ulasan, cara user menjelaskan app-nya). Kalimat terbaik sering dicuri dari mulut pengguna.
5. **Kartu suara app** ([suara.md](reference/suara.md)): pembaca, tiga sifat dengan "tapi tidak", sapaan, istilah tetap, emoji, kata
   dilarang. Ambil dari `docs/design.md` (dibuat skill product-design) atau kartu arah desain ui-polish kalau ada; job story dan tugas utama
   di sana adalah bahan terbaik untuk "pembaca dan momennya". Belum ada → simpulkan dari teks yang sudah ada di app,
   tanya user kalau ragu, dan tawarkan untuk disimpan di repo.
6. **App pribadi tanpa pengguna untuk diwawancara?** Bahan "suara pengguna" diambil dari cara user sendiri menjelaskan app-nya di chat,
   dokumen spesifikasi, issue, dan komentar kode. Kata-kata itu lebih jujur daripada kosakata pemasaran.

## Aturan tetap

1. **Spesifik mengalahkan pendek dan mengalahkan indah.** Angka, nama, contoh, situasi nyata. "Server kewalahan di 1,3 juta pengguna"
   lebih kuat dari "Temukan batas sistem Anda".
2. **Tulis tentang pembaca, bukan tentang produk.** Kalimat dimulai dari apa yang dia lakukan/dapat ("Geser jumlah pengguna…"),
   bukan "Kami menghadirkan…".
3. **Jujur.** Tidak ada klaim yang tidak bisa ditunjukkan di app. Batasan disebut terang (mis. "angka ilustratif"). Jujur = dipercaya.
   Jangan pernah mengarang angka, testimoni, logo klien, jumlah pengguna, atau rating. Angka di halaman sebaiknya **dihitung dari sumber
   yang sama dengan app** (engine, database, konfigurasi), bukan diketik tangan, supaya tidak basi saat app berubah.
4. **Bahasa sehari-hari yang tepat.** Kata pendek yang biasa dipakai orang; istilah teknis boleh kalau pembacanya memakai istilah itu,
   dijelaskan sekali saat pertama muncul. Satu istilah untuk satu konsep di seluruh app.
5. **Kalimat aktif, ≤ 25 kata, satu gagasan per kalimat.** Paragraf ≤ 3 kalimat di layar. Variasikan panjang: kalimat pendek untuk
   tekanan, sedang untuk menjelaskan.
6. **Hal penting di depan** (piramida terbalik): judul dan kalimat pertama sudah membawa intinya; orang memindai, bukan membaca.
7. **Kata kerja yang jelas di tombol**: apa yang terjadi kalau diklik ("Simpan susunan", "Coba lonjakan 10×"), bukan "Klik di sini",
   "Submit", "Pelajari lebih lanjut" tanpa konteks.
8. **Tanpa ciri tulisan AI**: daftar lengkap & penggantinya di [tanda-ai.md](reference/tanda-ai.md). Ringkasnya: tanpa "Di era digital",
   "solusi inovatif", "tidak hanya… tetapi juga…", tiga kata sifat berderet, pertanyaan retoris pembuka, emoji sebagai bullet,
   tanda pisah panjang di mana-mana, Judul Bergaya Huruf Besar, dan penutup "Kesimpulannya".
9. **Tulisan dan desain satu keputusan.** Panjang teks menentukan tata letak, dan sebaliknya. Jangan menulis untuk mengisi ruang kosong;
   jangan menambah bagian halaman hanya karena template landing page punya bagian itu. Pasangkan dengan skill **ui-polish**.
10. **Sedikit lebih baik.** Halaman yang dipotong separuh kata-katanya hampir selalu lebih mudah dipakai. Setiap kalimat harus menjawab
    "kalau dihapus, apa yang hilang?".
11. **Bahasa Indonesia yang rapi** ([bahasa-indonesia.md](reference/bahasa-indonesia.md)): ejaan EYD V, kata baku, kapital kalimat di UI,
    tanpa terjemahan harfiah ("di mana" sebagai kata hubung, "yang mana", "Anda dapat melakukan…") dan tanpa kata mubazir.
12. **Ramah pembaca layar.** Teks link menjelaskan tujuannya sendiri ("Lihat cara hitungnya", bukan "di sini"); `alt` gambar menyebut isi atau
    fungsinya; `aria-label` memakai kata yang sama dengan label yang terlihat; jangan merujuk warna atau posisi saja ("tombol hijau di kanan").

### Panjang mengikuti tempatnya

| Tempat | Patokan |
|---|---|
| Judul halaman depan | 8–14 kata, muat 2–3 baris di desktop |
| Kalimat penjelas di bawah judul | 1–2 kalimat, ≤ 45 kata total |
| Judul bagian | ≤ 8 kata |
| Tombol | 1–4 kata, satu baris, diawali kata kerja |
| Label field / menu | 1–3 kata |
| Toast | satu kalimat + aksi (Urungkan) |
| Pesan error | apa yang terjadi + cara memperbaiki, ≤ 2 kalimat |
| Meta description | 120–160 karakter, kalimat lengkap |
| Judul tab (`<title>`) | nama halaman lalu nama app, ≤ 60 karakter |

Kalau teks harus lebih panjang dari patokan, ubah tata letaknya (atau isinya), jangan mengecilkan huruf.

## Mode

### tulis: dari nol
1. Langkah 0 → tulis *brief* 5 baris (pembaca, momen, satu pesan, bukti yang dimiliki, aksi yang diharapkan), untuk diri sendiri, bukan ke halaman.
2. Kerangka dulu: urutan bagian mengikuti pertanyaan di kepala pembaca (*ini apa → buat saya? → kenapa percaya → apa yang harus saya lakukan*),
   bukan template. Halaman depan → [halaman-depan.md](reference/halaman-depan.md). Teks UI kecil → [microcopy.md](reference/microcopy.md).
3. Draf pertama boleh panjang. Lalu jalankan **mode sunting** atas draf itu.
4. Sajikan teks final + 1 kalimat alasan untuk keputusan yang tidak jelas (mis. kenapa judul memakai angka).
   Untuk judul, tagline, dan nama: beri **2–3 pilihan yang benar-benar berbeda arahnya** (mis. aksi, angka, masalah) + rekomendasi,
   bukan tiga variasi kata dari kalimat yang sama. Contoh lengkap di [contoh.md](reference/contoh.md).

### sunting: perbaiki teks yang ada (tujuh sapuan)
Baca ulang beberapa kali, tiap kali dengan satu pertanyaan. Diadaptasi dari *Seven Sweeps* (Copyhackers):
1. **Jelas**: dibaca sekali langsung paham? Ganti kata abstrak dengan yang konkret, pecah kalimat panjang.
2. **Suara & nada**: terdengar seperti app ini, cocok dengan momen pembacanya?
3. **Jadi apa buat saya**: tiap fitur sudah diterjemahkan ke hasil untuk pembaca?
4. **Buktikan**: tiap klaim ditopang angka, contoh, demo, atau dihapus.
5. **Spesifik**: ada kata yang bisa ditempel ke produk lain? Ganti dengan detail milik produk ini.
6. **Emosi**: terasa ada manusia yang peduli, tanpa jadi lebay?
7. **Nol risiko**: pembaca tahu persis apa yang terjadi kalau dia klik (gratis? perlu akun? bisa dibatalkan?).
Terakhir: cek ejaan & terjemahan harfiah ([bahasa-indonesia.md](reference/bahasa-indonesia.md)), jalankan
`node scripts/cek-tulisan.mjs <file|folder>`, dan bereskan temuannya (lihat *Alat*). Laporkan dalam tabel sebelum → sesudah → alasan
untuk perubahan penting.

### audit: cek teks app (tidak mengubah)
1. Kumpulkan semua teks yang dilihat pengguna: template HTML, string di komponen, konten engine/data, README, meta description.
2. Jalankan `cek-tulisan.mjs` di folder sumber; baca hasilnya bersama layar aslinya (screenshot), karena konteks menentukan.
3. Skor 0–4 per dimensi, total /20: **Jelas** · **Spesifik** · **Berpusat pada pembaca** · **Konsisten** (istilah, sapaan, kapitalisasi,
   suara) · **Bebas ciri AI**.
4. Temuan **P1** (menyesatkan / tidak jujur / membuat pengguna gagal) · **P2** (membingungkan, generik) · **P3** (kosmetik), masing-masing
   `file:baris`, teks sekarang → usulan. Sebutkan juga yang sudah bagus.

## Alat

`node scripts/cek-tulisan.mjs <file|folder> [...] [--ext .html,.ts,.md] [--max-words 25]` (Node ≥ 18, tanpa dependency)
- Menandai frasa ciri tulisan AI (Indonesia & Inggris) beserta saran pengganti, tanda pisah panjang, tanda seru beruntun, emoji di awal
  baris daftar, Judul Bergaya Huruf Besar di heading Markdown, dan kalimat lebih dari `--max-words` kata (hanya di teks prosa: .md, .txt, .html).
- Hasilnya **kandidat**, bukan vonis: sebuah kata bisa saja tepat di konteksnya. Putuskan dengan membaca kalimatnya.
  Dokumen yang mengutip contoh kalimat buruk (seperti file di skill ini) memang akan ikut ditandai.
- Juga menandai ejaan yang sering salah (dimana, silahkan, merubah, apapun) dan pleonasme (adalah merupakan, agar supaya, demi untuk).
- Baris yang sengaja dibiarkan: tambahkan komentar `cek-tulisan: abaikan` di baris itu.
- Default melewati `node_modules`, `dist`, `.git`, `.angular`, file `*.test.*`/`*.spec.*`.
- `node scripts/selftest.mjs`: memastikan tiap aturan menangkap contoh salah di `scripts/fixtures/salah.md` dan bersih di `fixtures/ok.md`.
  **Wajib lulus setelah mengubah script.** Temuan baru (salah tangkap atau yang lolos) → tambahkan ke fixture dulu, baru ubah aturannya.

## Dasar keputusan
[dasar.md](reference/dasar.md) mencatat sumber tiap aturan, kekuatan buktinya (**A** standar · **B** riset · **C** panduan ahli · **D** pendapat), dan batasnya.
- Mengusulkan sesuatu yang mengubah hasil → sebut dasarnya dan tingkatnya. Tingkat D ditawarkan sebagai pilihan, tidak disebut aturan.
- Keputusan baru yang belum ada di sana → cari sumbernya dulu, termasuk yang membantah. Tidak ketemu → bilang terus terang bahwa itu pendapat.
- Jangan pernah mengarang sumber, angka, atau kutipan.

## Referensi

| File | Isi | Baca saat |
|---|---|---|
| [tanda-ai.md](reference/tanda-ai.md) | ciri tulisan AI (isi, kalimat, format, kosakata promosi) + pengganti + lima tes cepat | menulis atau menyunting apa pun |
| [halaman-depan.md](reference/halaman-depan.md) | tingkat kesadaran pembaca, urutan halaman depan, judul, kalimat fitur, bukti | beranda, landing, README bagian atas |
| [microcopy.md](reference/microcopy.md) | tombol, label, petunjuk, error, state kosong, toast, konfirmasi | teks di dalam app |
| [suara.md](reference/suara.md) | format kartu suara, sifat "tapi tidak", nada per momen, contoh | Langkah 0, app baru, teks terasa tidak konsisten |
| [bahasa-indonesia.md](reference/bahasa-indonesia.md) | sapaan, istilah Inggris vs Indonesia, ejaan EYD V, terjemahan harfiah, angka | semua teks berbahasa Indonesia |
| [contoh.md](reference/contoh.md) | sebelum → sesudah dari proyek nyata, dengan alasan | butuh contoh pola |
| [sumber.md](reference/sumber.md) | sumber yang dibaca dan apa yang diambil | menambah atau memeriksa aturan |

## Selesai berarti
- Teks dibaca keras-keras dan terdengar seperti orang bicara.
- Sesuai kartu suara: sapaan, istilah, dan kapitalisasi sama di semua layar.
- Tidak ada klaim yang tidak bisa ditunjukkan di app.
- `cek-tulisan.mjs` bersih atau sisa temuannya disengaja (sebut alasannya).
- Layarnya difoto dan dicek bareng ui-polish: teks tidak terpotong, panjang judul cocok dengan tata letak, hierarki jelas.
