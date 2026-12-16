# Kartu suara app

Suara = kepribadian tulisan, **tetap** di semua layar. Nada = penyesuaian per momen (senang, menunggu, gagal). Tanpa kartu ini, tiap
layar ditulis dengan suara berbeda dan app terasa dirakit dari potongan. Simpan bersama kartu arah desain ui-polish (mis. `docs/design.md`),
tulis ke repo hanya kalau user setuju.

## Format

```
Suara <nama app>
Pembaca utama : <siapa, tahu apa, dipakai dalam situasi apa>
Tiga sifat    : <sifat> tapi tidak <kebablasan>
                <sifat> tapi tidak <kebablasan>
                <sifat> tapi tidak <kebablasan>
Sapaan        : kamu | Anda | tanpa sapaan
Istilah       : <istilah tetap> (bukan <sinonim yang dilarang>), ...
Emoji         : ya (peran: ...) | tidak
Kata dilarang : <kata yang tidak cocok untuk app ini>
Contoh kalimat: <satu kalimat yang terdengar paling "app ini">
```

## Sifat dengan "tapi tidak"

Sifat saja terlalu kabur ("ramah" bisa berarti apa saja). Pasangan "tapi tidak" menunjukkan batasnya (pola Mailchimp):

| Sifat | tapi tidak |
|---|---|
| lugas | dingin atau ketus |
| santai | sok akrab, banyak gaul |
| percaya diri | sombong, mengklaim tanpa bukti |
| teknis | penuh singkatan yang tidak dijelaskan |
| hangat | lebay, banyak tanda seru |
| jenaka (kering) | melawak di saat pengguna sedang kesal |

## Nada per momen

| Momen pembaca | Nada | Contoh |
|---|---|---|
| Baru datang, belum kenal | jelas, meyakinkan dengan bukti | judul + contoh nyata |
| Sedang bekerja | ringkas, tidak mengganggu | label, petunjuk pendek |
| Berhasil | singkat, sebut hasilnya | "Tersimpan. Urungkan" |
| Menunggu | jujur soal apa yang terjadi | "Menghitung ulang 18 komponen…" |
| Gagal / kesal | tenang, bertanggung jawab, beri jalan keluar | "Gagal menyimpan karena koneksi putus. Perubahanmu masih di sini, coba lagi." |
| Mau melakukan hal berbahaya | serius, sebut akibatnya | "Hapus 12 link? Tidak bisa dikembalikan." |

Humor hanya di momen netral atau senang, tidak pernah di error, uang, atau data hilang.

## Contoh: simulator arsitektur (fiktif)

```
Suara <simulator arsitektur>
Pembaca utama : developer yang mulai memikirkan skala, tech lead, mahasiswa; belajar sendiri, tidak terburu-buru
Tiga sifat    : lugas tapi tidak dingin
                teknis tapi tidak penuh singkatan (istilah dijelaskan sekali)
                jujur tapi tidak menakut-nakuti (angka contoh disebut contoh)
Sapaan        : kamu, seperlunya; banyak kalimat tanpa sapaan
Istilah       : server aplikasi, database utama, database salinan, memori cepat (cache), antrean tugas, kewalahan (bukan "overload")
Emoji         : tidak
Kata dilarang : canggih, inovatif, solusi, revolusioner, mudah dan cepat
Contoh kalimat: "Susunan ini kuat sampai sekitar 2,2 juta pengguna, dan yang pertama kewalahan adalah database utama."
```
