// Aturan main. Tidak menyentuh DOM, jadi bisa disimulasikan di Node.
export const HARI = 120;        // detik nyata untuk 24 jam game (1 jam = 5 detik)
const JAM_BUKA = 0;      // hari dimulai jam 00.00
export const SLOT = 4;          // jumlah pembeli yang muat di depan warung
export const STOK_MAKS = 10;
export const PANGGANG = { lama: 4, porsi: 5 };

// Urutan ini sama dengan urutan tombol (4 kolom x 3 baris) dan urutan di struk.
// `daging` + `porsi`: reguler memakai 1 porsi stok, jumbo memakai 2.
export const BAHAN = {
  putih:  { nama: 'Nasi Putih', pendek: 'Nasi Putih' },
  jeruk:  { nama: 'Nasi Daun Jeruk', pendek: 'Daun Jeruk' },
  luat:   { nama: 'Sambal Luat', pendek: 'Sambal Luat' },
  matah:  { nama: 'Sambal Matah', pendek: 'Sambal Matah' },
  sapi:   { nama: 'Sapi Reguler', pendek: 'Sapi', daging: 'sapi', porsi: 1 },
  sapiJ:  { nama: 'Sapi Jumbo', pendek: 'Sapi Jumbo', daging: 'sapi', porsi: 2 },
  ayam:   { nama: 'Ayam Reguler', pendek: 'Ayam', daging: 'ayam', porsi: 1 },
  ayamJ:  { nama: 'Ayam Jumbo', pendek: 'Ayam Jumbo', daging: 'ayam', porsi: 2 },
  telur:  { nama: 'Telur Mata Sapi', pendek: 'Telur', harga: 6000 },
  roll:   { nama: 'Egg Roll', pendek: 'Egg Roll', harga: 5000 },
  teh:    { nama: 'Es Teh Sereh', pendek: 'Es Teh', harga: 8000 },
};
export const DAGING = { sapi: 'Sapi', ayam: 'Ayam' };

// 'nasi' dan 'sambal' diundi jadi salah satu variasinya saat pesanan dibuat.
// `mulai` = detik ke berapa menu ini mulai muncul, supaya awal game lebih ringan.
const MENU = [
  { nama: 'Ricebox Sapi Reguler',  harga: 51400, isi: ['nasi', 'sapi', 'sambal'], bobot: 3 },
  { nama: 'Ricebox Ayam Reguler',  harga: 38000, isi: ['nasi', 'ayam', 'sambal'], bobot: 2 },
  { nama: 'Paket Hemat Anak Kos',      harga: 22000, isi: ['nasi', 'telur', 'sambal'], bobot: 1 },
  { nama: 'Paket Ngemil Berdua',       harga: 26000, isi: ['roll', 'roll', 'teh', 'teh'], bobot: 1 },
  { nama: 'Ricebox Sapi Jumbo',    harga: 69000, isi: ['nasi', 'sapiJ', 'sambal'], bobot: 2, mulai: 10 },
  { nama: 'Ricebox Ayam Jumbo',    harga: 52000, isi: ['nasi', 'ayamJ', 'sambal'], bobot: 1, mulai: 10 },
  { nama: 'B1G1 Sapi x Sapi',  harga: 70000, isi: ['nasi', 'nasi', 'sapi', 'sapi', 'sambal', 'sambal'], bobot: 3, mulai: 15 },
  { nama: 'B1G1 Sapi x Ayam',  harga: 66000, isi: ['nasi', 'nasi', 'sapi', 'ayam', 'sambal', 'sambal'], bobot: 2, mulai: 25 },
  { nama: 'Superbox Sapi',         harga: 64000, isi: ['nasi', 'sapi', 'telur', 'sambal', 'teh'], bobot: 2, mulai: 15 },
  { nama: 'Superbox Ayam',         harga: 45000, isi: ['nasi', 'ayam', 'telur', 'sambal', 'teh', 'roll', 'roll'], bobot: 2, mulai: 25 },
];

// Stat 0..1: sabar (rela nunggu), ribet (ganti pesanan), cerewet (ngajak ngobrol), dermawan (tip).
const PEMBELI = [
  { nama: 'NgojekFood', ojol: true, bobot: 26, sabar: .45, ribet: .25, cerewet: .35, dermawan: .2 },
  { nama: 'GrepFood',   ojol: true, bobot: 24, sabar: .35, ribet: .3,  cerewet: .3,  dermawan: .25 },
  { nama: 'SopoFood',   ojol: true, bobot: 18, sabar: .6,  ribet: .35, cerewet: .25, dermawan: .1 },
  { nama: 'Maksimal',   ojol: true, bobot: 8,  sabar: .2,  ribet: .15, cerewet: .5,  dermawan: .15 },
  { nama: 'Anak kantor', bobot: 7, sabar: .15, ribet: .35, cerewet: .2,  dermawan: .5 },
  { nama: 'Ibu kos',     bobot: 6, sabar: .7,  ribet: .8,  cerewet: .8,  dermawan: .3 },
  { nama: 'Mahasiswa',   bobot: 6, sabar: .9,  ribet: .4,  cerewet: .4,  dermawan: .05 },
  { nama: 'Pak RT',      bobot: 5, sabar: .5,  ribet: .5,  cerewet: .95, dermawan: .9 },
];

const OBROLAN_OJOL = ['Masih lama, Bang?', 'Rame ya hari ini?', 'Customer udah nanya nih', 'Wangi banget asapnya'];
const OBROLAN_BIASA = ['Ini pedes nggak?', 'Buka sampai jam berapa?', 'Resep dari Kupang ya?', 'Wah, wangi banget!'];

// Naik pangkat butuh omzet DAN rating.
export const PANGKAT = [
  { omzet: 1200000, rating: 4.5, nama: 'Sultan Warung Nusantara', kata: 'Cabang ke-100 tinggal tunggu waktu.' },
  { omzet: 900000,  rating: 4,   nama: 'Juragan Warung',          kata: 'Driver ojol hafal nama kamu.' },
  { omzet: 550000,  rating: 3.3, nama: 'Kepala Dapur',         kata: 'Asap ngebul, pesanan jalan terus.' },
  { omzet: 250000,  rating: 2.3, nama: 'Asisten Lapak',        kata: 'Sudah bisa dilepas jaga warung sendiri.' },
  { omzet: 0,       rating: 0,   nama: 'Tukang Kipas Arang',   kata: 'Semua juragan mulai dari sini.' },
];
// Tiga kejadian acak per hari, masing-masing 12 detik. Flash sale selalu muncul sekali.
export const KEJADIAN = {
  flash:   { nama: 'Flash sale! Omzet ×1,5' },
  hujan:   { nama: 'Hujan! Tip ×3, pembeli cepat bete' },
  vlogger: { nama: 'Ada food vlogger! Bonus kombo ×2' },
  arang:   { nama: 'Arang membara! Panggang ×2' },
};
export const LAMA_KEJADIAN = 12;
function jadwalKejadian(acak) {
  const lain = ['hujan', 'vlogger', 'arang'];
  lain.splice(Math.floor(acak() * 3), 1);
  if (acak() < .5) lain.reverse();
  lain.splice(Math.floor(acak() * 3), 0, 'flash');
  return lain.map((jenis, i) => ({ jenis, t: [18, 50, 84][i] + acak() * 14 }));
}

export const pangkat = g => PANGKAT.find(p => g.omzet >= p.omzet && +rating(g).toFixed(1) >= p.rating);

export const jamGame = t => (JAM_BUKA + t / HARI * 24) % 24;
const jeda = jam =>            // rata-rata detik antar pembeli
  jam >= 11 && jam < 14 ? 3.1 :
  jam >= 17 && jam < 21 ? 2.7 :
  jam < 6 ? 6.5 : 4.8;

export const hitung = arr => arr.reduce((o, k) => (o[k] = (o[k] || 0) + 1, o), {});
export function selisih(pesanan, kotak) {   // jumlah item yang kurang + yang kelebihan
  const a = hitung(pesanan), b = hitung(kotak);
  return Object.keys(BAHAN).reduce((n, k) => n + Math.abs((a[k] || 0) - (b[k] || 0)), 0);
}

export function buatGame(acak = Math.random) {
  return {
    acak, t: 0, berikut: .6, no: 0, slot: Array(SLOT).fill(null), aktif: null,
    stok: { sapi: 6, ayam: 5 }, panggang: null, jadwal: jadwalKejadian(acak), kejadian: null,
    omzet: 0, tip: 0,   // omzet sudah termasuk tip
    kombo: 0, komboMaks: 0,
    dilayani: 0, kabur: 0, sempurna: 0, bintang: [], perMenu: {}, perPembeli: {}, ulasan: [],
    kabar: [], selesai: false,
  };
}

const undi = (g, arr) => arr[Math.floor(g.acak() * arr.length)];
function undiBobot(g, arr) {
  let r = g.acak() * arr.reduce((n, x) => n + x.bobot, 0);
  return arr.find(x => (r -= x.bobot) < 0) || arr[0];
}
const cari = (g, id) => g.slot.find(p => p && p.id === id);
export const aktif = g => cari(g, g.aktif);

function datang(g) {
  const i = undi(g, g.slot.flatMap((p, i) => p ? [] : [i]));
  if (i === undefined) return;
  const tipe = undiBobot(g, PEMBELI);
  const menu = undiBobot(g, MENU.filter(m => g.t >= (m.mulai || 0)));
  const isi = menu.isi.map(k =>
    k === 'nasi' ? undi(g, ['putih', 'jeruk']) : k === 'sambal' ? undi(g, ['luat', 'matah']) : k);
  const goyang = v => Math.min(1, Math.max(0, v + (g.acak() - .5) * .3));
  const sabar = 19 + goyang(tipe.sabar) * 13 + isi.length * .8;
  g.slot[i] = {
    flash: g.kejadian?.jenis === 'flash',
    id: ++g.no, tipe, menu, isi, harga: menu.harga, kotak: [],
    sabar, sisa: sabar, umur: 0, diterima: false, ramah: 0,
    dermawan: goyang(tipe.dermawan),
    // Momen kejadian ditentukan di awal, dihitung dari detik sejak pesanan diterima.
    ubahDi: g.acak() < tipe.ribet ? 1.5 + g.acak() * 3 : null, ubahan: null,
    ngobrolDi: g.acak() < tipe.cerewet ? 1 + g.acak() * 6 : null, ngobrol: null,
    sejak: 0,
  };
  g.kabar.push({ jenis: 'datang' });
}

function ubahPesanan(g, p) {
  const opsi = [];
  const tukar = (a, b, kata, tambah = 0) => p.isi.includes(a) && opsi.push(() => {
    p.isi[p.isi.indexOf(a)] = b; p.harga += tambah; p.baru = b; return kata;
  });
  tukar('putih', 'jeruk', 'Eh, ganti 1 nasi daun jeruk dong'); tukar('jeruk', 'putih', 'Eh, ganti 1 nasi putih dong');
  tukar('luat', 'matah', 'Eh, ganti 1 sambal matah dong');     tukar('matah', 'luat', 'Eh, ganti 1 sambal luat dong');
  tukar('sapi', 'sapiJ', 'Sapinya jadi jumbo ya', 17600); tukar('ayam', 'ayamJ', 'Ayamnya jadi jumbo ya', 14000);
  for (const k of ['telur', 'roll', 'teh']) opsi.push(() => {
    p.isi.push(k); p.harga += BAHAN[k].harga; p.baru = k; return `Tambah 1 ${BAHAN[k].nama.toLowerCase()} ya`;
  });
  p.ubahan = undi(g, opsi)(); p.ubahPada = p.sejak;
  p.sisa = Math.min(p.sabar, p.sisa + 3);   // sudah bikin repot, jadi nambah sabar sedikit
  g.kabar.push({ jenis: 'ubah', id: p.id });
}

function pergi(g, p) {
  g.slot[g.slot.indexOf(p)] = null;
  if (g.aktif === p.id) g.aktif = (g.slot.find(q => q && q.diterima) || {}).id ?? null;
}

export function maju(g, dt) {
  if (g.selesai) return;
  g.t += dt;
  if (g.t >= HARI) { g.t = HARI; g.selesai = true; return; }

  if (g.kejadian && (g.kejadian.sisa -= dt) <= 0) g.kejadian = null;
  if (g.jadwal.length && g.t >= g.jadwal[0].t) {
    const { jenis } = g.jadwal.shift();
    g.kejadian = { jenis, sisa: LAMA_KEJADIAN };
    if (jenis === 'flash') g.berikut = Math.min(g.berikut, .5);
    g.kabar.push({ jenis: 'kejadian', apa: jenis });
  }
  const kini = g.kejadian?.jenis;

  if ((g.berikut -= dt) <= 0) {
    if (g.slot.includes(null)) datang(g);
    g.berikut = jeda(jamGame(g.t)) * (.7 + g.acak() * .6) * (kini === 'flash' ? .5 : kini === 'hujan' ? 1.3 : 1);
  }

  if (g.panggang && (g.panggang.sisa -= kini === 'arang' ? dt * 2 : dt) <= 0) {
    const k = g.panggang.bahan;
    g.stok[k] = Math.min(STOK_MAKS, g.stok[k] + PANGGANG.porsi);
    g.panggang = null;
    g.kabar.push({ jenis: 'matang', bahan: k });
  }

  for (const p of [...g.slot]) {
    if (!p) continue;
    p.umur += dt; p.sisa -= kini === 'hujan' ? dt * 1.2 : dt;
    if (p.sisa <= 0) {
      g.kabur++; g.kombo = 0; g.bintang.push(1);
      catatUlasan(g, p, 1, p.diterima ? 'batal' : 'dicuekin');
      g.kabar.push({ jenis: 'kabur', slot: g.slot.indexOf(p) });
      pergi(g, p);
      continue;
    }
    if (!p.diterima) continue;
    p.sejak += dt;
    if (p.ubahDi && p.sejak >= p.ubahDi) { p.ubahDi = null; ubahPesanan(g, p); }
    if (p.ngobrol && (p.ngobrol.sisa -= dt) <= 0) { p.ngobrol = null; p.ramah -= .1; g.kabar.push({ jenis: 'dicuekin', id: p.id }); }
    if (p.ngobrolDi && p.sejak >= p.ngobrolDi) {
      p.ngobrolDi = null;
      p.ngobrol = { kata: undi(g, p.tipe.ojol ? OBROLAN_OJOL : OBROLAN_BIASA), sisa: 5 };
      g.kabar.push({ jenis: 'ngobrol', id: p.id });
    }
  }
}

// Satu tap pada pembeli: terima pesanan, balas obrolan, lalu jadikan aktif.
export function tapPembeli(g, id) {
  const p = cari(g, id);
  if (!p) return;
  if (!p.diterima) {
    p.diterima = true;
    if (p.umur < 3) p.ramah += .1;
    g.kabar.push({ jenis: 'terima', id });
  } else if (p.ngobrol) {
    p.ngobrol = null; p.ramah += .15;
    p.sisa = Math.min(p.sabar, p.sisa + 2);
    g.kabar.push({ jenis: 'balas', id });
  }
  g.aktif = id;
}

export function tambah(g, k) {           // mengembalikan alasan kalau gagal
  const p = aktif(g);
  if (!p) return 'Terima pesanan dulu';
  if (p.kotak.length >= 10) return 'Sudah penuh';
  const { daging, porsi } = BAHAN[k];
  if (daging) {
    if (g.stok[daging] < porsi) return `${DAGING[daging]} kurang, panggang dulu`;
    g.stok[daging] -= porsi;
  }
  p.kotak.push(k);
}
export function buang(g, i) {
  const p = aktif(g);
  if (!p || i >= p.kotak.length) return;
  const [k] = p.kotak.splice(i, 1);
  const { daging, porsi } = BAHAN[k];
  if (daging) g.stok[daging] = Math.min(STOK_MAKS, g.stok[daging] + porsi);
}
export function panggang(g, k) {
  if (g.panggang) return 'Panggangan masih dipakai';
  if (g.stok[k] >= STOK_MAKS) return 'Stok masih penuh';
  g.panggang = { bahan: k, sisa: PANGGANG.lama };
}

// Omzet = harga x ketepatan (x1,5 kalau pesanan flash sale) + tip.
// Rating = rata-rata bintang: kecepatan, keramahan, ketepatan. Pembeli yang batal memberi 1 bintang.
function hitungHasil(g, p) {
  const waktu = p.sisa / p.sabar, kini = g.kejadian?.jenis;
  const salah = selisih(p.isi, p.kotak);
  const bayar = Math.round(p.harga * Math.max(0, 1 - .45 * salah) * (p.flash ? 1.5 : 1) / 100) * 100;
  // Kombo menaikkan tip: +10% per pesanan pas beruntun, maks 2x (3x saat ada vlogger).
  const kombo = 1 + Math.min(g.kombo, 10) * (kini === 'vlogger' ? .2 : .1);
  const tip = !salah && waktu > .4 ? Math.round(p.harga * p.dermawan * .2 * kombo * (kini === 'hujan' ? 3 : 1) / 500) * 500 : 0;
  const bintang = Math.min(5, Math.max(1, 3.5 + Math.min(1, waktu * 1.7) * 1.5 + p.ramah * 2 - salah * 1.2));
  return { bayar, tip, bintang, salah, flash: p.flash, waktu };
}

export function serahkan(g) {
  const p = aktif(g);
  if (!p || !p.kotak.length) return;
  const h = hitungHasil(g, p);
  g.omzet += h.bayar + h.tip; g.tip += h.tip;
  g.bintang.push(h.bintang);
  g.dilayani++;
  catatUlasan(g, p, h.bintang, h.salah ? 'salah' : p.ramah < 0 ? 'jutek' : h.waktu < .35 ? 'lama' : h.flash ? 'flash' : p.ubahan ? 'ribet' : p.ramah > .2 ? 'ramah' : 'cepat');
  if (h.salah) g.kombo = 0;
  else { g.sempurna++; g.kombo++; g.komboMaks = Math.max(g.komboMaks, g.kombo); }
  g.perMenu[p.menu.nama] = (g.perMenu[p.menu.nama] || 0) + 1;
  g.perPembeli[p.tipe.nama] = (g.perPembeli[p.tipe.nama] || 0) + 1;
  g.kabar.push({ jenis: 'serah', slot: g.slot.indexOf(p), ...h });
  pergi(g, p);
  return h;
}

// Komentar pembeli di halaman hasil. Alasannya diambil dari kejadian asli saat melayani.
const KOMENTAR = {
  dicuekin: ['Udah berdiri lama, disapa aja nggak.', 'Kirain warungnya tutup, nggak ada yang nengok.', 'Aku lambai-lambai dari depan, Abangnya sibuk sendiri.'],
  batal: ['Pesanan udah diterima tapi nggak jadi-jadi. Aku tinggal.', 'Nunggu sampai lapar lagi, akhirnya batal.'],
  salah: ['Isinya beda sama pesanan. Cek struk dulu, Bang.', 'Niatnya {menu}, yang datang malah kejutan.'],
  jutek: ['Makanannya oke, tapi diajak ngobrol diem aja.', 'Abangnya fokus banget sampai lupa senyum.'],
  lama: ['Enak sih, tapi nunggunya bikin deg-degan.', 'Pesanan bener, cuma agak lama ya.'],
  flash: ['Dapat flash sale, pesanannya pas pula. Mantap!', 'Rebutan flash sale nggak sia-sia.'],
  ribet: ['Aku ganti pesanan mendadak, tetap dibikinin. Sabar banget!', 'Maaf ya tadi berubah pikiran. Hasilnya pas kok!'],
  ramah: ['Abangnya asyik diajak ngobrol, makanannya juga pas.', 'Datang buat makan, pulang nambah teman.'],
  cepat: ['Baru pesan, eh udah jadi. Cepat banget!', '{menu} pas semua isinya. Besok pesan lagi!'],
};
function catatUlasan(g, p, bintang, alasan) {
  g.ulasan.push({ nama: p.tipe.nama, id: p.id, bintang: Math.round(bintang), alasan, menu: p.menu.nama });
}
// Tiga ulasan: terbaik, tengah, dan terburuk hari itu, sebisa mungkin dengan pembeli dan alasan berbeda.
export function pilihUlasan(g) {
  const urut = [...g.ulasan].sort((a, b) => b.bintang - a.bintang), n = urut.length, pilih = [], kata = [];
  for (const i of [0, n - 1, n >> 1]) {
    const sisa = urut.filter(u => !pilih.includes(u));
    if (!sisa.length) break;
    const beda = (u, k) => pilih.every(q => q[k] !== u[k]);
    const nilai = u => Math.abs(u.bintang - urut[i].bintang) * 4 + (beda(u, 'alasan') ? 0 : 2) + (beda(u, 'nama') ? 0 : 1);
    const u = sisa.reduce((a, b) => nilai(b) < nilai(a) ? b : a);
    const teks = undi(g, KOMENTAR[u.alasan].filter(k => !kata.includes(k)));
    if (!teks) continue;
    pilih.push(u); kata.push(teks);
  }
  return pilih.map((u, i) => ({ ...u, kata: kata[i].replace('{menu}', u.menu) })).sort((a, b) => b.bintang - a.bintang);
}

export const rating = g => g.bintang.length ? g.bintang.reduce((a, b) => a + b, 0) / g.bintang.length : 0;
export const terbanyak = o => (Object.entries(o).sort((a, b) => b[1] - a[1])[0] || ['-'])[0];
