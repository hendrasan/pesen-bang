import './style.css';
import { HARI, SLOT, STOK_MAKS, PANGGANG, BAHAN, DAGING, PANGKAT, KEJADIAN, LAMA_KEJADIAN, pangkat, jamGame, hitung, selisih, buatGame, aktif, maju, tapPembeli, tambah, buang, panggang, serahkan, rating, terbanyak, pilihUlasan } from './logic.js';
import { svg, ikon, DI_MANGKUK, mangkukSvg, piringSvg, pembeliSvg, IKAT, dataUri } from './art.js';
import { angka, koma, ringkas, ALAMAT, buatKartu } from './kartu.js';

const $ = id => document.getElementById(id);
const rp = n => 'Rp ' + angka(n);
const simpan = { baca(k) { try { return localStorage.getItem(k); } catch { return null; } }, tulis(k, v) { try { localStorage.setItem(k, v); } catch {} } };
const URUT = Object.keys(BAHAN), TOMBOL = 'QWERASDFZXCV';
const PAUSE = svg('0 0 20 20', '<path d="M4 2h4v16H4zM12 2h4v16h-4z" fill="currentColor"/>');
const SPEAKER = on => svg('0 0 20 20', `<path d="M2 7h4l5-5v16l-5-5H2z" fill="currentColor"/>${on ? '<path d="M14 6c2 2 2 6 0 8" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>' : '<path d="M14 7l5 6m0-6l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>'}`);
let g = null, main = false, akhir = 0, ramai = '', kabarTimer;

/* ---------- suara ---------- */
let ac, bunyi = simpan.baca('sei-suara') !== '0';
function nada(nn, lama = .09, tipe = 'triangle') {
  if (!bunyi) return;
  try {
    ac = ac || new AudioContext(); if (ac.state === 'suspended') ac.resume().catch(() => {});
    nn.forEach((f, i) => {
      const o = ac.createOscillator(), v = ac.createGain(), t = ac.currentTime + i * lama;
      o.type = tipe; o.frequency.value = f; v.gain.setValueAtTime(.12, t); v.gain.exponentialRampToValueAtTime(.001, t + lama * 1.6);
      o.connect(v).connect(ac.destination); o.start(t); o.stop(t + lama * 1.7);
    });
  } catch {}
}

/* ---------- elemen tetap ---------- */
document.documentElement.style.setProperty('--ikat', `url("${dataUri(IKAT.replace('<svg ', '<svg width="60" height="40" '))}")`);
$('meja').style.backgroundImage = 'var(--ikat)';
$('kota').style.backgroundImage = `url("${dataUri(svg('0 0 600 160', `<g fill="#5b2a4a"><path d="M0 160V96h60V70h50v34h40V56h16V40h8v16h16v104zM230 160V84h70v20h50V62h60v98zM440 160v-54h54V78h40v30h66v52z"/>
  <path d="M212 160c4-40 2-70-4-96 12-14 30-12 38 0-14-6-24-4-32 2 16 0 26 8 26 20-8-10-18-14-26-16 6 30 8 60 6 90zM206 64c-14-12-30-8-36 6 12-8 24-8 34-2-14 4-20 14-18 24 4-12 12-20 20-24z"/></g><g fill="#ffd98a"><path d="M70 84h8v8h-8zM88 84h8v8h-8zM70 104h8v8h-8zM250 100h8v8h-8zM272 100h8v8h-8zM366 78h8v8h-8zM386 78h8v8h-8zM366 100h8v8h-8zM505 92h8v8h-8zM456 120h8v8h-8z"/></g>`).replace('<svg ', '<svg width="600" height="160" '))}")`;
$('antre').innerHTML = Array.from({ length: SLOT }, (_, i) => `<button class="slot" data-i="${i}"></button>`).join('');
$('bahan').innerHTML = URUT.map((k, i) => `<button data-k="${k}" aria-label="${BAHAN[k].nama}">${ikon(k)}<b>${BAHAN[k].pendek}</b><kbd>${TOMBOL[i]}</kbd>${BAHAN[k].daging ? '<em></em>' : ''}</button>`).join('')
  + '<button data-k="kosong" aria-label="Buang semua isi">' + svg('0 0 64 64', '<path d="M14 20h36l-4 38H18z" fill="#8a7a6c"/><path d="M38 20h12l-4 38h-9z" fill="#65574b"/><path d="M10 12h44v7H10zM25 6h14v6H25z" fill="#65574b"/><path d="M25 28l1 22M39 28l-1 22" stroke="#fff6" stroke-width="3"/>') + '<b>Buang</b><kbd>V</kbd></button>';
$('arang').innerHTML = [['sapi', 'G'], ['ayam', 'H']].map(([k, h]) => `<button data-p="${k}"><s></s><span>Panggang ${k} <kbd>${h}</kbd></span></button>`).join('');
const slotEl = [...$('antre').children], arangEl = [...$('arang').children];
$('jeda').innerHTML = PAUSE;
const gambarSuara = () => { $('suara').innerHTML = SPEAKER(bunyi); $('suara').setAttribute('aria-pressed', bunyi); };
gambarSuara();

/* ---------- gambar ulang ---------- */
const mood = p => { const f = p.sisa / p.sabar; return f > .55 ? 0 : f > .25 ? 1 : 2; };
const baruUbah = p => p.ubahan && p.sejak - p.ubahPada < 4;
function balon(p) {
  if (!p.diterima) return '<div class="balon terima">Terima!</div>';
  if (p.ngobrol) return `<div class="balon">${p.ngobrol.kata}<u>Tap: balas</u></div>`;
  if (baruUbah(p)) return `<div class="balon ubah">${p.ubahan}</div>`;
  return '';
}
function gambarAntrean() {
  slotEl.forEach((el, i) => {
    const p = g.slot[i], kunci = p ? [p.id, mood(p), p.diterima, p.ngobrol?.kata, baruUbah(p)].join() : '';
    el.className = 'slot' + (p ? ' ada' : '') + (p && p.id === g.aktif ? ' pilih' : '') + (p && mood(p) === 2 ? ' marah' : '');
    if (el.dataset.kunci === kunci) return;
    const baru = p && el.dataset.id !== String(p.id);
    el.dataset.kunci = kunci; el.dataset.id = p ? p.id : '';
    if (!p) return el.innerHTML = '';
    if (baru) el.innerHTML = `<div class="orang"></div><div class="atas"></div><div class="plat${p.flash ? ' flash' : ''}"><span>${p.tipe.nama}</span><i><s></s></i></div>`;
    el.querySelector('.orang').innerHTML = pembeliSvg(p.tipe.nama, p.id, mood(p));
    el.querySelector('.atas').innerHTML = balon(p);
    el.setAttribute('aria-label', `${p.tipe.nama}, ${p.menu.nama}${p.diterima ? '' : ', terima pesanan'}${p.ngobrol ? ', balas obrolan' : ''}`);
  });
}
// Menata isi pesanan jadi mangkuk, piring egg roll, dan gelas. Tiap wadah tahu item mana saja di dalamnya.
function tata(p) {
  const mau = hitung(p.isi), lihat = {}, urutan = {};
  const item = p.kotak.map((k, i) => ({ k, i, lebih: (lihat[k] = (lihat[k] || 0) + 1) > (mau[k] || 0) }));
  const n = Math.max((mau.putih || 0) + (mau.jeruk || 0), item.some(x => DI_MANGKUK.includes(x.k)) ? 1 : 0);
  const mangkuk = Array.from({ length: n }, () => []);
  for (const x of item.filter(x => DI_MANGKUK.includes(x.k))) {
    const jenis = BAHAN[x.k].daging ? 'lauk' : { putih: 'nasi', jeruk: 'nasi', telur: 'telur' }[x.k] || 'sambal';
    urutan[jenis] = (urutan[jenis] ?? -1) + 1;
    mangkuk[urutan[jenis] % n].push(x);
  }
  return [
    ...mangkuk.map(isi => ({ kelas: 'mangkuk', isi, gambar: mangkukSvg(isi.map(x => x.k)) })),
    ...[item.filter(x => x.k === 'roll')].filter(a => a.length).map(isi => ({ kelas: 'piring', isi, gambar: piringSvg(isi.length) })),
    ...item.filter(x => x.k === 'teh').map(x => ({ kelas: 'gelas', isi: [x], gambar: ikon('teh') })),
  ];
}
let sajiKunci;
function gambarDapur() {
  const p = aktif(g);
  if (p) {
    const mau = hitung(p.isi), ada = hitung(p.kotak);
    $('struk').innerHTML = `<h2>${p.menu.nama}<small>${p.flash ? 'Flash ×1,5 · ' : ''}${rp(p.harga)}</small></h2><div>` + URUT.filter(k => mau[k] || ada[k]).map(k => {
      const m = mau[k] || 0, a = ada[k] || 0, lebih = a > m;
      return `<button data-b="${k}" class="${lebih ? 'lebih' : a === m ? 'ok' : ''}${p.baru === k ? ' baru' : ''}" ${lebih ? '' : 'tabindex="-1"'} aria-label="${BAHAN[k].nama}, ${a} dari ${m}${lebih ? ', keluarkan satu' : ''}">${ikon(k)}<em>${lebih ? 'Buang' : a === m ? 'Pas' : '×' + (m - a)}</em><b>${BAHAN[k].pendek}</b></button>`;
    }).join('') + '</div>';
    const kunci = p.id + p.isi.join() + '|' + p.kotak.join();
    if (kunci !== sajiKunci) $('saji').innerHTML = tata(p).map(w => {
      const buangI = (w.isi.findLast(x => x.lebih) || w.isi.at(-1))?.i ?? '';
      return `<button class="${w.kelas}${w.isi.some(x => x.lebih) ? ' lebih' : ''}${w.isi.some(x => x.i === p.kotak.length - 1) ? ' masuk' : ''}" data-i="${buangI}" aria-label="${w.isi.map(x => BAHAN[x.k].nama).join(', ') || 'Mangkuk kosong'}">${w.gambar}</button>`;
    }).join('') || '<p>Pesanan ini tanpa nasi</p>';
    sajiKunci = kunci;
    $('serah').classList.toggle('siap', !selisih(p.isi, p.kotak));
  } else {
    sajiKunci = '';
    $('struk').innerHTML = '<h2>Belum ada pesanan</h2><p>Tap pembeli untuk menerima pesanannya.</p>';
    $('saji').innerHTML = `<div class="mangkuk">${mangkukSvg([])}</div>`;
    $('serah').classList.remove('siap');
  }
  for (const b of $('bahan').querySelectorAll('button')) {
    const { daging, porsi } = BAHAN[b.dataset.k] || {}; if (!daging) continue;
    const n = Math.floor(g.stok[daging] / porsi);
    b.classList.toggle('habis', n === 0); b.classList.toggle('tipis', n === 1 || n === 2);
    b.querySelector('em').textContent = n;
  }
  arangEl.forEach(b => { const nyala = g.panggang?.bahan === b.dataset.p; b.classList.toggle('nyala', nyala); b.disabled = !!g.panggang || g.stok[b.dataset.p] >= STOK_MAKS; });
  $('omzet').textContent = ringkas(g.omzet); $('rating').textContent = g.bintang.length ? '★ ' + koma(rating(g)) : '★ -'; $('kombo').textContent = g.kombo;
}

const LANGIT = [[0, '#0d1030', '#3b2358'], [4.5, '#171a4a', '#6b3560'], [6, '#f08a5a', '#ffdf9e'], [9, '#58b7e6', '#d6f1f5'], [15, '#4aa9e0', '#ffeec2'], [17.7, '#e8582f', '#ffc161'], [19.5, '#2b1a52', '#a43d5c'], [22, '#0d1030', '#3b2358'], [24, '#0d1030', '#3b2358']];
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const campur = (a, b, f) => `rgb(${rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * f))})`;
function gambarWaktu() {
  const jam = jamGame(g.t), i = LANGIT.findIndex((l, i) => jam >= l[0] && jam < LANGIT[i + 1]?.[0]), a = LANGIT[i], b = LANGIT[i + 1], f = (jam - a[0]) / (b[0] - a[0]);
  $('jam').textContent = `${String(Math.floor(jam)).padStart(2, '0')}.${String(Math.floor(jam % 1 * 6) * 10).padStart(2, '0')}`;
  $('hari').style.transform = `scaleX(${g.t / HARI})`;
  const s = $('langit').style; s.setProperty('--a', campur(a[1], b[1], f)); s.setProperty('--b', campur(a[2], b[2], f));
  const busur = (jam + 18) % 12 / 12, su = $('surya').style;      // matahari 06-18, bulan 18-06
  su.left = busur * 100 + '%'; su.top = 78 - Math.sin(busur * Math.PI) * 52 + '%';
  g.slot.forEach((p, i) => {
    const el = p && slotEl[i].querySelector('.plat s'); if (!el) return;
    el.style.transform = `scaleX(${p.sisa / p.sabar})`; el.className = ['', 'k', 'm'][mood(p)];
  });
  arangEl.forEach(b => b.firstChild.style.transform = `scaleX(${g.panggang?.bahan === b.dataset.p ? 1 - g.panggang.sisa / PANGGANG.lama : 0})`);
  const ev = g.kejadian;
  $('warung').className = ev ? 'ada-' + ev.jenis + ' event' : '';
  if (ev) {
    $('kejadian').lastChild.textContent = KEJADIAN[ev.jenis].nama;
    $('kejadian').firstChild.style.transform = `scaleX(${ev.sisa / LAMA_KEJADIAN})`;
  }
  const r = jam >= 11 && jam < 14 ? 'Jam makan siang, siap-siap ramai!' : jam >= 17 && jam < 21 ? 'Jam makan malam, paling ramai!' : '';
  if (r && r !== ramai) kabari(r, 2200);
  ramai = r;
}
function kabari(s, ms = 1400) {
  $('kabar').textContent = s; $('kabar').classList.add('on');
  clearTimeout(kabarTimer); kabarTimer = setTimeout(() => $('kabar').classList.remove('on'), ms);
}
function terbang(slot, html, warna) {
  const e = document.createElement('div'); e.className = 'terbang'; e.style.left = `clamp(88px, ${(slot + .5) * 25}%, 100% - 88px)`; e.style.color = warna; e.innerHTML = html;
  $('warung').append(e); setTimeout(() => e.remove(), 1100);
}
function tangani() {
  const ada = g.kabar.length;
  for (const k of g.kabar.splice(0)) {
    if (k.jenis === 'datang') nada([660, 880]);
    if (k.jenis === 'terima') nada([520]);
    if (k.jenis === 'ngobrol') nada([740, 700], .07);
    if (k.jenis === 'balas') nada([700, 940], .06);
    if (k.jenis === 'ubah') { nada([420, 360, 420], .08, 'square'); }
    if (k.jenis === 'matang') { nada([300, 400, 500], .07); kabari(`${DAGING[k.bahan]} matang`, 1000); }
    if (k.jenis === 'kejadian') { nada([523, 659, 784, 1046], .08, 'square'); }
    if (k.jenis === 'kabur') { nada([240, 170], .16, 'sawtooth'); terbang(k.slot, '★ 1,0<small>Batal!</small>', '#ff7a66'); }
    if (k.jenis === 'serah') {
      nada(k.salah ? [330, 260] : [660, 830, 990], .08);
      terbang(k.slot, `+${rp(k.bayar + k.tip)}<small>★ ${koma(k.bintang)} ${k.salah ? `${k.salah} item salah` : k.tip ? `Tip ${rp(k.tip)}` : k.flash ? 'Flash ×1,5' : k.waktu > .7 ? 'Kilat!' : 'Pas!'}</small>`, k.salah ? '#ffb27a' : '#ffe08a');
    }
  }
  return ada;
}
function segarkan() { tangani(); gambarAntrean(); gambarDapur(); gambarWaktu(); }

function bingkai(now) {
  if (!main) return;
  // Waktu frame pertama bisa sedikit lebih awal dari saat tombol ditekan, jadi jangan sampai minus.
  const dt = Math.min(.1, Math.max(0, (now - akhir) / 1000)); akhir = now;
  maju(g, dt);
  if (tangani()) gambarDapur();
  gambarAntrean(); gambarWaktu();
  if (g.selesai) return tutup();
  requestAnimationFrame(bingkai);
}

/* ---------- aksi ---------- */
const jalan = () => { main = true; akhir = performance.now(); $('layar').className = 'layar'; $('game').inert = false; requestAnimationFrame(bingkai); };
function mulai() { g = buatGame(); ramai = ''; slotEl.forEach(e => { e.innerHTML = ''; e.dataset.kunci = e.dataset.id = ''; }); segarkan(); nada([523, 659, 784]); jalan(); }
function aksi(fn, el) {
  if (!main) return;
  const gagal = fn();
  if (typeof gagal === 'string') {
    kabari(gagal); nada([200], .08, 'square');
    if (el) { el.classList.remove('goyang'); void el.offsetWidth; el.classList.add('goyang'); }
  }
  segarkan();
}
const tapSlot = i => aksi(() => { if (g.slot[i]) tapPembeli(g, g.slot[i].id); });
const tapBahan = k => aksi(() => {
  if (k === 'kosong') { const p = aktif(g); while (p && p.kotak.length) buang(g, 0); return; }
  const gagal = tambah(g, k); if (!gagal) nada([440 + URUT.indexOf(k) * 30], .05); return gagal;
}, $('bahan').querySelector(`[data-k=${k}]`));
const tapArang = k => aksi(() => { const s = panggang(g, k); if (!s) nada([180, 220], .06, 'sawtooth'); return s; });
const tapSerah = () => aksi(() => { if (!serahkan(g)) return aktif(g) ? 'Mangkuknya masih kosong' : 'Terima pesanan dulu'; }, $('serah'));

// Pakai pointerdown supaya respons cepat dan bisa main dua jempol. Klik dari keyboard punya detail 0.
function tekan(id, fn) {
  $(id).addEventListener('pointerdown', e => { if (e.button === 0) fn(e.target.dataset); });
  $(id).addEventListener('click', e => { if (e.detail === 0) fn(e.target.dataset); });
}
tekan('antre', d => d.i && tapSlot(+d.i));
tekan('bahan', d => d.k && tapBahan(d.k));
tekan('arang', d => d.p && tapArang(d.p));
tekan('saji', d => d.i && aksi(() => buang(g, +d.i)));
tekan('struk', d => d.b && aksi(() => { const p = aktif(g); if (hitung(p.kotak)[d.b] > (hitung(p.isi)[d.b] || 0)) buang(g, p.kotak.lastIndexOf(d.b)); }));
tekan('serah', tapSerah);
$('jeda').onclick = () => jedakan();
$('suara').onclick = () => { bunyi = !bunyi; simpan.tulis('sei-suara', bunyi ? '1' : '0'); gambarSuara(); nada([600]); };
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toUpperCase();
  if (!main) { if (k === 'ESCAPE' && $('lanjut')) { e.preventDefault(); jalan(); } return; }
  if (k === ' ') e.preventDefault();
  if (e.repeat) return;
  if (k === ' ') tapSerah();
  else if (k >= '1' && k <= String(SLOT)) tapSlot(k - 1);
  else if (k === 'V') tapBahan('kosong');
  else if (k.length === 1 && URUT[TOMBOL.indexOf(k)]) tapBahan(URUT[TOMBOL.indexOf(k)]);
  else if (k === 'G') tapArang('sapi');
  else if (k === 'H') tapArang('ayam');
  else if (k === 'ESCAPE' || k === 'P') jedakan();
});
document.addEventListener('visibilitychange', () => document.hidden && jedakan());

/* ---------- layar ---------- */
function layar(html, kelas = '') { main = false; $('game').inert = true; $('layar').innerHTML = `<div class="isi">${html}</div>`; $('layar').className = 'layar on ' + kelas; $('layar').scrollTop = 0; }
function jedakan() {
  if (!main) return;
  layar('<h2>Warung istirahat sebentar</h2><p>Waktu berhenti. Pembeli juga ikut sabar.</p><div class="baris"><button class="utama" id="lanjut">Lanjut jualan</button><button class="kedua" id="ulang">Mulai ulang</button></div>', 'tipis');
  $('lanjut').onclick = jalan; $('ulang').onclick = mulai; $('lanjut').focus();
}
function beranda() {
  const rekor = simpan.baca('sei-rekor-omzet');
  layar(`<div class="judul"><div><h1>Pesen Bang</h1><p>Jaga warung selama 24 jam. Satu hari di game cuma dua menit, dan driver ojol nggak suka menunggu. Awas flash sale dan kejutan lainnya.</p>
    <div class="baris"><button class="utama" id="mulai">Buka warung</button>${rekor ? `<b>Rekor omzet: ${rp(+rekor)}</b>` : ''}</div></div>
    <div class="rombongan">${pembeliSvg('NgojekFood', 0, 0)}${pembeliSvg('Ibu kos', 2, 0)}${pembeliSvg('SopoFood', 1, 1)}</div></div>
    <ul class="cara">
      <li>${pembeliSvg('GrepFood', 1, 0)}<b>Terima</b><span>Tap pembeli. Makin cepat disapa, makin tinggi nilai ramahnya.</span></li>
      <li>${ikon('jeruk')}<b>Susun</b><span>Tap bahan sesuai gambar di struk. Salah ambil? Tap mangkuknya.</span></li>
      <li>${ikon('sapi')}<b>Panggang</b><span>Stok daging terbatas, dan jumbo makan dua porsi. Panggang sebelum habis.</span></li>
      <li>${ikon('teh')}<b>Serahkan</b><span>Pesanan bisa berubah mendadak, tandanya struk berkedip oranye.</span></li>
    </ul>`);
  $('mulai').onclick = mulai;
}
async function tutup() {
  main = false; nada([784, 659, 523, 784], .14);
  const lama = +(simpan.baca('sei-rekor-omzet') || 0), rekor = g.omzet > lama, pk = pangkat(g), ini = g;
  if (rekor) simpan.tulis('sei-rekor-omzet', g.omzet);
  const naik = PANGKAT[PANGKAT.indexOf(pk) - 1];
  const target = naik ? `Untuk jadi ${naik.nama}: omzet ${ringkas(naik.omzet)} dan rating ${koma(naik.rating)}.` : 'Ini pangkat tertinggi!';
  const ulasan = pilihUlasan(g);
  const teks = `Aku ${pk.nama} di Pesen Bang! Omzet ${rp(g.omzet)} sehari, rating ${koma(rating(g))}/5 dari ${g.dilayani} pesanan. Berani lawan?${ALAMAT ? ' ' + ALAMAT : ''}`;
  layar(`<div class="hasil"><img id="kartu" alt="Kartu hasil: ${teks}"><div>
    <div><h2>${pk.nama}</h2><p>${pk.kata}${rekor ? ' Ini rekor omzet baru kamu!' : lama ? ` Rekor omzet kamu ${rp(lama)}.` : ''}</p><p class="target">${target}</p></div>
    <div class="baris"><button class="utama" id="bagi" hidden>Bagikan</button><button class="kedua" id="unduh" hidden>Simpan gambar</button><button class="kedua" id="salin">Salin teks</button><button class="kedua" id="lagi">Main lagi</button></div>
    <p id="info" role="status">Tekan lama atau klik kanan kartu untuk menyimpannya.</p>
    <dl>${[['Omzet', rp(g.omzet)], ['Rating', `★ ${koma(rating(g))} dari 5`], ['Tip', rp(g.tip)], ['Pesanan pas', `${g.sempurna} dari ${g.dilayani}`], ['Pembeli batal', g.kabur], ['Menu terlaris', terbanyak(g.perMenu)], ['Pelanggan setia', terbanyak(g.perPembeli)]].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></div>
    ${ulasan.length ? `<section class="ulasan"><h3>Kata pembeli hari ini</h3><ul>${ulasan.map(u => `<li>${pembeliSvg(u.nama, u.id, u.bintang >= 4 ? 0 : u.bintang === 3 ? 1 : 2)}<div><b>${u.nama}</b> <i role="img" aria-label="${u.bintang} dari 5 bintang">${'★'.repeat(u.bintang)}<s>${'★'.repeat(5 - u.bintang)}</s></i><p>${u.kata}</p></div></li>`).join('')}</ul></section>` : ''}`);
  $('lagi').onclick = mulai;
  $('layar').inert = true; setTimeout(() => $('layar').inert = false, 600);   // cegah salah tap saat waktu habis
  const info = s => { if ($('info')) $('info').textContent = s; };
  $('salin').onclick = async () => {
    try { await navigator.clipboard.writeText(teks); info('Teks tersalin. Tinggal tempel di sosmed.'); }
    catch { info(teks); }
  };
  let kartu;
  try { kartu = await buatKartu(ini); } catch { return info('Kartu gagal dibuat. Kamu masih bisa menyalin teksnya.'); }
  if (g !== ini || !$('kartu')) return;
  $('kartu').src = kartu.url;
  const nama = 'pesen-bang.png', file = new File([kartu.blob], nama, { type: 'image/png' });
  // Di dalam claude.ai, share dan unduh bawaan browser diblokir, jadi pakai fitur unduh dari sana.
  const claudeDl = window.claude?.use ? await window.claude.use('downloads').catch(() => null) : undefined;
  if (g !== ini || !$('unduh')) return;
  if (claudeDl !== null) {
    $('unduh').hidden = false;
    $('unduh').onclick = async () => {
      if (claudeDl) { try { await claudeDl.save({ filename: nama, data: kartu.blob }); info('Gambar tersimpan.'); } catch { info('Gambar tidak jadi disimpan.'); } return; }
      Object.assign(document.createElement('a'), { href: kartu.url, download: nama }).click();
    };
  }
  if (claudeDl === undefined && navigator.canShare?.({ files: [file] })) {
    $('bagi').hidden = false;
    $('bagi').onclick = () => navigator.share({ files: [file], text: teks }).catch(e => { if (e.name !== 'AbortError') info('Gagal membagikan. Simpan gambarnya saja.'); });
  }
}

beranda();
