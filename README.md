# copywriter-human

Skill pribadi Claude Code untuk menulis dan menyunting teks produk (halaman depan, teks UI, pesan error, README) supaya terbaca
ditulis orang yang paham produknya: spesifik, jujur, sesuai pembaca, dan tanpa ciri tulisan AI asal jadi.

Dipakai bersama [product-design](https://github.com/randup48/product-design-skill) (fondasi & alasan desain) dan [ui-polish](https://github.com/randup48/ui-polish-skill) (tampilan): desain dan tulisan sama-sama dipilih dengan sengaja.

Mode: `tulis` · `sunting` · `audit`

## Pasang

```bash
git clone https://github.com/randup48/copywriter-human-skill ~/.claude/skills/copywriter-human
```

Lalu di Claude Code: `/copywriter-human tulis halaman depan`, `/copywriter-human audit src/`, dst.

## Isi

- `SKILL.md`: aturan inti, langkah kenali pembaca, tiga mode, dan alat
- `reference/tanda-ai.md`: ciri tulisan AI (isi, kalimat, format, kosakata promosi Indonesia) beserta penggantinya, plus lima tes cepat
- `reference/halaman-depan.md`: tingkat kesadaran pembaca, urutan halaman depan, judul, kalimat fitur, bukti, kesalahan umum
- `reference/microcopy.md`: tombol, label, error, state kosong, toast, konfirmasi
- `reference/suara.md`: kartu suara app (sifat "tapi tidak", sapaan, istilah, kata dilarang) dan nada per momen
- `reference/bahasa-indonesia.md`: sapaan kamu/Anda, istilah Inggris vs Indonesia, ejaan EYD V yang sering salah, terjemahan harfiah, angka
- `reference/contoh.md`: sebelum → sesudah dari proyek nyata, dengan alasan
- `reference/sumber.md`: sumber yang dibaca dan apa yang diambil dari masing-masing
- `scripts/cek-tulisan.mjs`: penanda frasa ciri AI, ejaan yang sering salah, kata mubazir, tanda pisah, tanda seru, emoji bullet, Title Case, dan kalimat terlalu panjang (Node ≥ 18, tanpa dependency). Abaikan satu baris dengan komentar `cek-tulisan: abaikan`.
- `scripts/selftest.mjs` + `scripts/fixtures/`: uji mandiri, tiap pola harus tertangkap di contoh salah dan bersih di contoh benar

```bash
node scripts/cek-tulisan.mjs src/ --max-words 25
```

Sumber utama: panduan *Signs of AI writing* Wikipedia, riset membaca di web Nielsen Norman Group, Copyhackers, Stripe Atlas,
GOV.UK, dan Mailchimp Content Style Guide. Daftar lengkap di `reference/sumber.md`.

Sumber tiap aturan dan kekuatan buktinya ada di [reference/dasar.md](reference/dasar.md).
