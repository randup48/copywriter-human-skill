#!/usr/bin/env node
// Uji mandiri cek-tulisan.mjs: tiap pola harus tertangkap di fixtures/salah.md, dan fixtures/ok.md harus bersih.
import { execFileSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const run = (file) => {
  try {
    return JSON.parse(execFileSync(process.execPath, [join(here, 'cek-tulisan.mjs'), join(here, 'fixtures', file), '--json'], { encoding: 'utf8' }));
  } catch (e) {
    return JSON.parse(e.stdout);
  }
};

/** Potongan teks yang wajib muncul di temuan salah.md (jenis + kata kunci). */
const EXPECT = [
  ['Title Case', 'Fitur Utama'],
  ['frasa', 'di era digital'],
  ['frasa', 'menghadirkan'],
  ['frasa', 'inovatif'],
  ['frasa', 'tidak hanya cepat, tetapi juga'],
  ['frasa', 'bukan sekadar'],
  ['frasa', 'merupakan'],
  ['frasa', 'mulus'],
  ['frasa', 'mudah dan cepat'],
  ['frasa', 'banyak ahli'],
  ['frasa', 'berperan penting'],
  ['frasa', 'memberdayakan'],
  ['frasa', 'pernahkah anda bertanya'],
  ['frasa', 'tunggu apa lagi'],
  ['frasa', 'mari kita'],
  ['frasa', 'kesimpulannya'],
  ['tanda seru', 'Gratis!!'],
  ['emoji bullet', '🚀'],
  ['frasa', '"dimana"'],
  ['frasa', '"apapun"'],
  ['frasa', '"silahkan"'],
  ['frasa', '"merubah"'],
  ['frasa', '"resiko"'],
  ['frasa', 'adalah merupakan'],
  ['frasa', 'sangat cepat sekali'],
  ['frasa', 'yang mana'],
  ['frasa', 'anda dapat melakukan'],
  ['tanda pisah', 'menghadirkan perubahan'],
  ['kalimat panjang', 'sangat panjang'],
];

let fail = 0;
const bad = run('salah.md');
for (const [kind, text] of EXPECT) {
  const hit = bad.some((f) => f.kind === kind && f.text.includes(text));
  if (!hit) {
    fail++;
    console.log(`GAGAL tidak tertangkap: [${kind}] ${text}`);
  }
}
const ok = run('ok.md');
for (const f of ok) {
  fail++;
  console.log(`GAGAL salah tangkap di ok.md:${f.line} [${f.kind}] ${f.text}`);
}
console.log(fail ? `\n${fail} gagal` : `lulus · ${EXPECT.length} pola tertangkap, ok.md bersih`);
process.exitCode = fail ? 1 : 0;
