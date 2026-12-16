#!/usr/bin/env node
// Cek ciri tulisan AI asal jadi di file teks/kode. Hasilnya kandidat, bukan vonis: baca kalimatnya sebelum mengubah.
// Pakai: node cek-tulisan.mjs <file|folder> [...] [--ext .html,.ts,.md] [--max-words 25] [--json]
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { extname, join, relative } from 'node:path';

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(name);
  if (i < 0) return def;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
};
const flag = (name) => {
  const i = args.indexOf(name);
  if (i < 0) return false;
  args.splice(i, 1);
  return true;
};
const exts = opt('--ext', '.html,.ts,.tsx,.js,.jsx,.vue,.svelte,.md,.txt,.json').split(',');
const maxWords = Number(opt('--max-words', '25'));
const asJson = flag('--json');
const targets = args.length ? args : ['.'];
const SKIP = /(^|[\\/])(node_modules|dist|build|\.git|\.angular|\.next|coverage)([\\/]|$)|\.(test|spec)\.[a-z]+$|package-lock\.json$/;
const PROSE = new Set(['.md', '.txt', '.html']);

/** [pola, saran]. Pola dicocokkan tanpa membedakan huruf besar/kecil. */
const RULES = [
  // Pembuka & penutup bergaya pamflet
  [/\bdi era (digital|modern|teknologi|serba)\b/, 'Mulai dari pembaca atau masalahnya'],
  [/\bdalam dunia yang (serba|terus)\b/, 'Mulai dari pembaca atau masalahnya'],
  [/\bdi tengah (persaingan|perkembangan|pesatnya)\b/, 'Mulai dari pembaca atau masalahnya'],
  [/\b(kesimpulannya|singkatnya|pada akhirnya|in summary|in conclusion)\b/, 'Akhiri dengan langkah berikutnya, atau berhenti saja'],
  [/\bmari kita\b|\byuk,? simak\b|\blet'?s dive\b/, 'Langsung ke isi'],
  [/\b(tunggu apa lagi|siap (untuk )?membawa|pernahkah (anda|kamu) (bertanya|membayangkan))\b/, 'Pernyataan langsung, bukan pertanyaan retoris'],
  // Paralel negatif
  [/\b(tidak|bukan) (hanya|sekadar|cuma)\b[^.]{0,80}\b(tetapi|tapi|melainkan|namun) juga\b/, 'Langsung katakan bagian keduanya'],
  [/\bbukan sekadar\b|\blebih dari sekadar\b/, 'Langsung katakan apa adanya'],
  [/\bnot (just|only)\b[^.]{0,60}\bbut\b/, 'Say the second part directly'],
  // Menghindari "adalah/punya"
  [/\b(merupakan|berfungsi sebagai|hadir sebagai|bertindak sebagai)\b/, 'Pakai "adalah" atau kata kerja langsung'],
  [/\bmenghadirkan\b/, 'Pakai kata kerja yang lebih konkret (menampilkan, membuat, memberi)'],
  [/\b(serves as|stands as|boasts)\b/, 'Use "is" or "has"'],
  // Klaim & promosi
  [/\b(inovatif|revolusioner|canggih|mutakhir|terdepan|kelas dunia|tak tertandingi)\b/, 'Tunjukkan dengan angka/contoh, atau hapus'],
  [/\b(innovative|revolutionary|cutting-edge|state-of-the-art|world-class|game[- ]changer|seamless(ly)?)\b/, 'Show with a number or example, or cut'],
  [/\b(secara )?mulus\b|\bseamless\b/, 'Sebut apa yang terjadi, mis. "tanpa pindah halaman"'],
  [/\bsolusi (yang )?(terbaik|lengkap|inovatif|terintegrasi|tepat|cerdas)\b/, 'Sebut apa yang dikerjakan, bukan "solusi"'],
  [/\b(komprehensif|holistik|sinergi|ekosistem)\b/, 'Kata abstrak: ganti dengan hal konkret'],
  [/\b(berperan penting|peran (yang )?krusial|sangat krusial|tonggak penting|tidak dapat dipungkiri)\b/, 'Sebut akibat nyatanya'],
  [/\b(pivotal|crucial|testament|tapestry|vibrant|intricate|delve|realm|landscape of)\b/, 'Plain word, or cut'],
  [/\bpengalaman (yang )?(tak terlupakan|luar biasa|terbaik|tanpa batas)\b/, 'Sebut pengalamannya secara spesifik'],
  [/\b(mudah dan cepat|cepat dan mudah|efektif dan efisien|efisien dan efektif)\b/, 'Pasangan kata tempelan: tunjukkan seberapa cepat/mudah'],
  [/\b(satu langkah lebih maju|level berikutnya|next level|kunci sukses|wujudkan impian)\b/, 'Klise: ganti dengan hasil konkret'],
  [/\b(banyak ahli|para ahli|studi menunjukkan|penelitian menunjukkan|experts (say|agree)|studies show)\b/, 'Sebut sumbernya atau hapus klaimnya'],
  // Kata kerja abstrak
  [/\b(memberdayakan|mengoptimalkan|memaksimalkan|memfasilitasi|mengakselerasi|mentransformasi)\b/, 'Kata kerja yang bisa dibayangkan (menambah, memotong, menampilkan)'],
  [/\b(leverage|empower|foster|elevate|unlock|supercharge|streamline)\b/, 'Concrete verb'],
  [/\b(moreover|furthermore|additionally)\b/, 'Reorder so no connector is needed'],
  [/^\s*(selain itu|lebih lanjut|oleh karena itu),/m, 'Susun ulang supaya tidak perlu kata sambung'],
  // Analisis dangkal di ujung kalimat
  [/,\s*(menegaskan|mencerminkan|menunjukkan komitmen|menandai|highlighting|underscoring|showcasing|reflecting)\b/, 'Hapus anak kalimat penilaian; tulis faktanya'],
  // Ejaan yang sering salah (EYD V / KBBI)
  [/\b(dimana|disini|disana|kemana|kesini|kesana)\b/, 'Kata depan di/ke dipisah: di mana, di sini, ke mana'],
  [/\b(apapun|siapapun|kapanpun|manapun|dimanapun)\b/, 'Partikel pun dipisah: apa pun, siapa pun'],
  [/\bsilahkan\b/, 'Baku: silakan'],
  [/\bmerubah\b/, 'Baku: mengubah'],
  [/\b(antri|resiko|ijin|praktek|aktifitas|efektifitas|kwalitas|sekedar|nasehat|jadual)\b/, 'Pakai kata baku KBBI (antre, risiko, izin, praktik, aktivitas, sekadar, …)'],
  // Pleonasme & terjemahan harfiah
  [/\b(adalah merupakan|agar supaya|demi untuk|dan lain sebagainya|seperti misalnya|sejak dari)\b/, 'Kata mubazir: pilih satu'],
  [/\bsangat \p{L}+ sekali\b/u, 'Pilih "sangat" atau "sekali", bukan dua-duanya'],
  [/\byang mana\b|,\s*di mana\b/, 'Kata hubung terjemahan (which/where): pecah kalimat atau pakai "dan", "tempat", "yang"'],
  [/\b(anda|kamu) dapat melakukan\b/, 'Nominalisasi: langsung pakai kata kerjanya'],
];
const IGNORE = /cek-tulisan:\s*abaikan/;

const EMOJI_BULLET = /^\s*([-*]\s*)?[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]️?\s/u;
const files = [];
const walk = (p) => {
  if (SKIP.test(p)) return;
  let st;
  try {
    st = statSync(p);
  } catch {
    console.error(`tidak ada: ${p}`);
    return;
  }
  if (st.isDirectory()) for (const f of readdirSync(p)) walk(join(p, f));
  else if (exts.includes(extname(p).toLowerCase())) files.push(p);
};
targets.forEach(walk);

const found = [];
const add = (file, line, kind, text, tip) => found.push({ file: relative(process.cwd(), file) || file, line, kind, text: text.trim().slice(0, 140), tip });

for (const file of files) {
  const ext = extname(file).toLowerCase();
  const src = readFileSync(file, 'utf8');
  const lines = src.split(/\r?\n/);
  lines.forEach((ln, i) => {
    if (IGNORE.test(ln)) return;
    const low = ln.toLowerCase();
    for (const [re, tip] of RULES) {
      // Semua kemunculan di satu baris, tiap frasa berbeda dilaporkan sekali.
      const seen = new Set();
      for (const m of low.matchAll(new RegExp(re.source, re.flags.replace('g', '') + 'g'))) {
        if (seen.has(m[0])) continue;
        seen.add(m[0]);
        add(file, i + 1, 'frasa', `"${m[0]}" · ${ln}`, tip);
      }
    }
    const dashes = (ln.match(/—/g) || []).length;
    if (dashes) add(file, i + 1, 'tanda pisah', ln, 'Pakai titik, koma, atau titik dua');
    // Tanda seru di teks: setelah huruf ("Gratis!!", "Mudah! Cepat!"), bukan operator kode (!!x, !==).
    const bangs = ln.match(/\p{L}!(?![=!\w])/gu) || [];
    if (/\p{L}!{2,}/u.test(ln) || bangs.length >= 2) add(file, i + 1, 'tanda seru', ln, 'Titik; antusiasme dibawa isi');
    if (EMOJI_BULLET.test(ln)) add(file, i + 1, 'emoji bullet', ln, 'Bullet biasa atau ikon app');
    if (ext === '.md' && /^#{1,4}\s/.test(ln)) {
      const words = ln.replace(/^#+\s*/, '').split(/\s+/).filter((w) => /^[A-Za-z]{4,}/.test(w));
      if (words.length >= 3 && words.every((w) => /^[A-Z]/.test(w))) add(file, i + 1, 'Title Case', ln, 'Huruf besar hanya di awal kalimat & nama diri');
    }
  });
  if (PROSE.has(ext)) {
    const text = (ext === '.html' ? src.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<\/?(p|div|li|h\d|td|th|dt|dd|section|header|footer|label|button|option|br)\b[^>]*>/gi, '\n\n').replace(/<[^>]+>|\{\{[^}]*\}\}|@\w+[^{]*\{|\}/g, ' ') : src)
      .replace(/^---\n[\s\S]*?\n---\n/, (m) => '\n'.repeat(m.split('\n').length - 1))
      .replace(/```[\s\S]*?```|`[^`]*`|\|[^\n]*\|/g, ' ');
    // Kalimat dipisah titik/tanya/seru, baris kosong, atau awal butir daftar/judul (butir tanpa titik tidak digabung).
    for (const sent of text.split(/(?<=[.!?])\s+|\n\s*\n|\n\s*(?=[-*+]\s|\d+\.\s|#)/)) {
      const words = sent.trim().split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
      if (words.length > maxWords) {
        const lineNo = src.slice(0, Math.max(0, src.indexOf(words.slice(0, 4).join(' ')))).split('\n').length;
        add(file, lineNo, 'kalimat panjang', `${words.length} kata · ${sent}`, `Pecah jadi kalimat ≤ ${maxWords} kata`);
      }
    }
  }
}

if (asJson) {
  console.log(JSON.stringify(found, null, 2));
} else if (!found.length) {
  console.log(`bersih · ${files.length} file dicek`);
} else {
  for (const f of found) console.log(`${f.file}:${f.line}  [${f.kind}] ${f.text}\n    → ${f.tip}`);
  const byKind = found.reduce((a, f) => ((a[f.kind] = (a[f.kind] || 0) + 1), a), {});
  console.log(`\n${found.length} temuan di ${files.length} file · ${Object.entries(byKind).map(([k, n]) => `${k} ${n}`).join(' · ')}`);
}
process.exitCode = found.length ? 1 : 0;
