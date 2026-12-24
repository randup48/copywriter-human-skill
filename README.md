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

## Referensi & kredit

Skill ini berdiri di atas karya orang lain. Terima kasih untuk:

- **GOV.UK**: [Clear Language](https://guidance.publishing.service.gov.uk/writing-to-gov-uk-standards/writing-guidelines/clear-language/)
- **Nielsen Norman Group**: [How Users Read on the Web](https://www.nngroup.com/articles/how-users-read-on-the-web/) · [Confirmation Dialogs](https://www.nngroup.com/articles/confirmation-dialog/)
- **Wikipedia**: [Signs of AI Writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)
- **Mailchimp Content Style Guide**: [Voice and Tone](https://styleguide.mailchimp.com/voice-and-tone/)
- **Stripe**: [Landing Page Copy](https://stripe.com/guides/atlas/landing-page-copy)
- **EYD V, Badan Bahasa**: [Ejaan](https://ejaan.kemendikbud.go.id)

Bacaan, contoh, dan alat lain yang ikut membentuk isinya: [Built In](https://builtin.com/design-ux/effective-ux-writing) · [UK Civil Service](https://civilservice.blog.gov.uk/2022/08/16/a-simple-guide-on-words-to-avoid-in-government/) · [Copyhackers](https://copyhackers.com/how-to-be-specific/) · [CXL](https://cxl.com/conversion-rate-optimization/how-to-write-copy-that-sells-like-a-mofo-by-joanna-wiebe/) · [KBBI](https://kbbi.kemdikbud.go.id) · [Blibli Product](https://medium.com/blibli-product-group/breaking-the-rules-of-ux-writing-b504406cf495) · [TechCrunch](https://techcrunch.com/2025/11/20/the-best-guide-to-spotting-ai-writing-comes-from-wikipedia/) · [Tirto](https://tirto.id/apa-itu-eyd-edisi-v-dan-perbedaannya-dengan-puebi-gvs9) · [Ruangguru](https://www.ruangguru.com/blog/penulisan-bahasa-indonesia-yang-salah) · [Adobe](https://xd.adobe.com/ideas/principles/app-design/ux-writing-guidelines).

Aturannya ditulis ulang dengan kata sendiri; kesalahan tafsir tanggung jawab skill ini. Hak cipta dan merek milik pemiliknya masing-masing, dan pencantuman
di sini bukan berarti mereka mendukung atau terkait dengan skill ini. Kekuatan bukti dan batas tiap aturan ada di [reference/dasar.md](reference/dasar.md).
