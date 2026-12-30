import { BAHAN } from './logic.js';

// Semua gambar berupa SVG yang digambar dari kode. Cahaya datang dari kiri atas.
export const svg = (box, isi) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" aria-hidden="true">${isi}</svg>`;

const mangkuk = (isi, warna) => `
  <ellipse cx="32" cy="54" rx="21" ry="4" fill="#0002"/>
  <path d="M9 30h46c0 14-9 24-23 24S9 44 9 30z" fill="${warna}"/>
  <path d="M38 53c10-3 17-12 17-23h-9c0 11-3 18-8 23z" fill="#0002"/>
  <ellipse cx="32" cy="30" rx="23" ry="9" fill="#fff3dc"/>${isi}`;
const nasi = daun => `
  <ellipse cx="32" cy="53" rx="26" ry="5" fill="#0002"/>
  <path d="M7 50c0-20 11-34 25-34s25 14 25 34c-8 5-42 5-50 0z" fill="#fffdf4"/>
  <path d="M40 17c10 4 17 16 17 33-5 3-14 4-22 4 9-8 12-22 5-37z" fill="#e6dcc0"/>
  <g stroke="#d8cba6" stroke-width="2" stroke-linecap="round"><path d="M20 34l4-2M29 26l4 1M27 42l4-2M16 45l4 1M38 36l4 1M44 46l4-2"/></g>${daun}`;
// Irisan sei: sapi merah tua, ayam cokelat keemasan.
const SEI = { sapi: ['#6d1620', '#b3343a', '#f0a08a'], ayam: ['#9a5a1e', '#e3a857', '#fff0cc'] };
const irisan = (d, x, y, putar = -16, skala = 1) => `<g transform="translate(${x} ${y}) rotate(${putar}) scale(${skala})">
  <rect width="34" height="14" rx="7" fill="${SEI[d][0]}"/><rect x="2" y="2" width="30" height="9" rx="4.5" fill="${SEI[d][1]}"/>
  <path d="M7 5c6-2 9 3 19 0" stroke="${SEI[d][2]}" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
const daun = '<ellipse cx="32" cy="55" rx="27" ry="5" fill="#0002"/><path d="M3 45c8-10 50-12 58 0-6 12-52 13-58 0z" fill="#4f9440"/>';
const reguler = d => `${daun}${irisan(d, 10, 41)}${irisan(d, 21, 29)}`;
const jumbo = d => `${daun}${irisan(d, 2, 44, -16, 1.05)}${irisan(d, 26, 45, -16, 1.05)}${irisan(d, 5, 32, -16, 1.05)}${irisan(d, 27, 32, -16, 1.05)}${irisan(d, 8, 20, -16, 1.05)}${irisan(d, 24, 14, -16, 1.05)}`;

const GAMBAR = {
  putih: nasi(''),
  jeruk: nasi(`<g stroke="#3f8a2e" stroke-width="3" stroke-linecap="round"><path d="M19 39l6-4M31 22l5 3M33 38l6-3M24 48l6-1M44 42l5 3M25 28l3-4"/></g>
    <path d="M33 17c1-9 9-12 16-11-1 8-7 13-16 11z" fill="#4fa038"/><path d="M34 16l11-8" stroke="#2f6f22" stroke-width="1.5"/>`),
  sapi: reguler('sapi'), sapiJ: jumbo('sapi'), ayam: reguler('ayam'), ayamJ: jumbo('ayam'),
  telur: `<ellipse cx="32" cy="52" rx="26" ry="5" fill="#0002"/><path d="M10 40C2 28 14 16 25 18c6-9 24-6 24 6 12 3 11 20-1 23-8 9-30 7-38-7z" fill="#fffefa"/>
    <path d="M10 40c8 10 26 8 38 3 6-3 9-8 9-12 3 7-1 14-9 16-8 9-30 7-38-7z" fill="#e8d9b8"/><circle cx="32" cy="32" r="11" fill="#ffb31a"/><path d="M25 30c1-4 4-5 7-5" stroke="#fff0b8" stroke-width="3" stroke-linecap="round" fill="none"/>`,
  luat: mangkuk(`<ellipse cx="32" cy="30" rx="19" ry="6.5" fill="#d42a1c"/><g fill="#ffcf5a"><circle cx="24" cy="29" r="1.6"/><circle cx="38" cy="32" r="1.6"/><circle cx="33" cy="27" r="1.6"/></g>
    <path d="M27 32l5 1M39 28l4 1M19 31l3-1" stroke="#3f8a2e" stroke-width="2.4" stroke-linecap="round"/><path d="M44 27c4-8 10-9 13-13" stroke="#e23a22" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M57 14l3-4" stroke="#3f8a2e" stroke-width="3" stroke-linecap="round"/>`, '#7a1420'),
  matah: mangkuk(`<ellipse cx="32" cy="30" rx="19" ry="6.5" fill="#f1e3a2"/><g fill="none" stroke="#b8478a" stroke-width="2.4"><ellipse cx="24" cy="28" rx="5" ry="3"/><ellipse cx="38" cy="30" rx="5" ry="3"/><ellipse cx="31" cy="33" rx="4" ry="2"/></g>
    <path d="M30 26l5 1M43 28l3 2M19 32l3 1" stroke="#e23a22" stroke-width="2.6" stroke-linecap="round"/><path d="M40 27l11-17M36 26l9-18" stroke="#9cb84a" stroke-width="3.4" stroke-linecap="round"/>`, '#21684f'),
  roll: `<ellipse cx="32" cy="53" rx="26" ry="5" fill="#0002"/>${[[8, 30], [16, 14]].map(([x, y]) => `<g transform="translate(${x} ${y})">
    <rect x="6" width="36" height="20" rx="10" fill="#f0b03c"/><path d="M16 14h26a10 10 0 01-6 6H16z" fill="#c67d1c"/><ellipse cx="10" cy="10" rx="9" ry="10" fill="#ffe3a0"/>
    <path d="M10 10c0-3 4-2 4 1s-7 4-7-1 9-7 10-1" stroke="#c67d1c" stroke-width="2" fill="none"/></g>`).join('')}`,
  teh: `<ellipse cx="32" cy="59" rx="16" ry="3" fill="#0002"/><path d="M37 26L46 3" stroke="#9cb84a" stroke-width="5" stroke-linecap="round"/><path d="M27 20L23 4" stroke="#e23a22" stroke-width="4" stroke-linecap="round"/>
    <path d="M15 14h34l-5 45H20z" fill="#ffffff88"/><path d="M17 23h30l-4 34H21z" fill="#b8570f"/><path d="M39 23h8l-4 34h-8z" fill="#8a3b06"/>
    <g fill="#ffe9c9cc"><rect x="22" y="26" width="9" height="9" rx="2" transform="rotate(12 26 30)"/><rect x="33" y="30" width="9" height="9" rx="2" transform="rotate(-14 37 34)"/></g><path d="M20 18l4 36" stroke="#fff9" stroke-width="2.5" stroke-linecap="round"/>`,
};
export const ikon = k => svg('0 0 64 64', GAMBAR[k]);

// Mangkuk nasi yang tersusun: nasi di bawah, lalu sei, telur, dan sambal di atasnya.
export const DI_MANGKUK = ['putih', 'jeruk', 'sapi', 'sapiJ', 'ayam', 'ayamJ', 'telur', 'luat', 'matah'];
export function mangkukSvg(isi) {
  const ada = k => isi.includes(k), nasi = isi.filter(k => k === 'putih' || k === 'jeruk');
  const lauk = isi.filter(k => BAHAN[k].daging), sambal = isi.filter(k => k === 'luat' || k === 'matah');
  const butir = [[30, 36], [44, 22], [60, 15], [84, 16], [104, 26], [114, 40], [22, 46], [70, 26], [94, 48], [50, 48]];
  const sei = lauk.map((k, n) => {
    const { daging: d, porsi } = BAHAN[k], y = n * -9;
    return (porsi === 2
      ? [[20, 42, -30], [34, 46, -24], [49, 49, -18], [22, 28, -30], [37, 31, -24], [52, 33, -18]].map(([a, b, r]) => irisan(d, a, b + y, r, 1.12))
      : [[25, 41, -30], [39, 43, -24], [53, 45, -18]].map(([a, b, r]) => irisan(d, a, b + y, r, .95))).join('');
  }).join('');
  return svg('0 0 140 112', `<ellipse cx="70" cy="105" rx="48" ry="6" fill="#0003"/>
    <ellipse cx="70" cy="50" rx="64" ry="25" fill="#fff3dc"/><ellipse cx="70" cy="51" rx="58" ry="21" fill="#3a0810"/>
    ${nasi.length ? `<path d="M13 51C13 24 40 8 70 8s57 16 57 43a57 21 0 01-114 0z" fill="#fffdf4"/><path d="M96 13c19 7 31 20 31 38a57 21 0 01-38 20c18-14 22-38 7-58z" fill="#e6dcc0"/>
      <g stroke="${ada('jeruk') ? '#3f8a2e' : '#d8cba6'}" stroke-width="${ada('jeruk') ? 3 : 2}" stroke-linecap="round">${butir.map(([a, b], i) => `<path d="M${a} ${b}l5 ${i % 2 ? 2 : -3}"/>`).join('')}</g>` : ''}
    <g transform="translate(0 ${nasi.length ? 0 : 8})">${sei}
    ${ada('telur') ? '<g transform="translate(74 12) scale(.8)"><path d="M10 40C2 28 14 16 25 18c6-9 24-6 24 6 12 3 11 20-1 23-8 9-30 7-38-7z" fill="#d9c9a2" transform="translate(0 3)"/><path d="M10 40C2 28 14 16 25 18c6-9 24-6 24 6 12 3 11 20-1 23-8 9-30 7-38-7z" fill="#fff"/><circle cx="32" cy="32" r="11" fill="#ffb31a"/><path d="M25 30c1-4 4-5 7-5" stroke="#fff0b8" stroke-width="3" stroke-linecap="round" fill="none"/></g>' : ''}
    ${sambal.map((k, n) => `<g transform="translate(${84 - n * 38} 54)">` + (k === 'luat'
      ? '<path d="M-17 2c0-10 9-14 18-13s17 5 16 13-8 11-17 11-17-3-17-11z" fill="#8f150c"/><path d="M-15 0c0-8 8-11 16-10s15 4 14 10-7 8-15 8-15-2-15-8z" fill="#e03020"/><g fill="#ffcf5a"><circle cx="-6" cy="-3" r="1.8"/><circle cx="6" cy="-4" r="1.8"/><circle cx="1" cy="3" r="1.8"/></g><path d="M-10 2l4 2M8 2l4-2" stroke="#6cc04a" stroke-width="2.6" stroke-linecap="round"/>'
      : '<path d="M-17 2c0-10 9-14 18-13s17 5 16 13-8 11-17 11-17-3-17-11z" fill="#8fae3e"/><path d="M-15 0c0-8 8-11 16-10s15 4 14 10-7 8-15 8-15-2-15-8z" fill="#e4eda0"/><g fill="none" stroke="#b8478a" stroke-width="2.6"><ellipse cx="-6" cy="-3" rx="5" ry="3"/><ellipse cx="6" cy="1" rx="5" ry="3"/></g><path d="M1 -6l5 1M-6 4l4 1" stroke="#e23a22" stroke-width="2.8" stroke-linecap="round"/>') + '</g>').join('')}</g>
    <path d="M6 50a64 25 0 00128 0c0 34-26 55-64 55S6 84 6 50z" fill="#a51c26"/><path d="M134 50c0 34-26 55-64 55 30-8 44-20 48-39 10-4 16-10 16-16z" fill="#76101a"/>
    <path d="M6 50a64 25 0 00128 0" fill="none" stroke="#fff3dc" stroke-width="4"/><g fill="#ffc53d"><path d="M70 80l7 7-7 7-7-7zM42 76l6 6-6 6-6-6zM98 76l6 6-6 6-6-6z"/></g>`);
}
export const piringSvg = n => svg('0 0 90 80', `<ellipse cx="45" cy="70" rx="38" ry="7" fill="#0003"/><ellipse cx="45" cy="61" rx="43" ry="13" fill="#fff3dc"/><ellipse cx="45" cy="59" rx="33" ry="8" fill="#e6d3b0"/>
  ${Array.from({ length: Math.min(n, 5) }, (_, i) => `<g transform="translate(${[10, 36, 23, 8, 38][i]} ${[41, 42, 25, 12, 10][i]})"><rect x="6" width="36" height="20" rx="10" fill="#f0b03c"/><path d="M16 14h26a10 10 0 01-6 6H16z" fill="#c67d1c"/><ellipse cx="10" cy="10" rx="9" ry="10" fill="#ffe3a0"/><path d="M10 10c0-3 4-2 4 1s-7 4-7-1 9-7 10-1" stroke="#c67d1c" stroke-width="2" fill="none"/></g>`).join('')}`);

// Pembeli: suasana hati 0 = senang, 1 = biasa, 2 = kesal.
const OJOL = {
  NgojekFood: ['#1f9e4a', '#14692f', '#ffffff'],
  GrepFood:   ['#0c6b4f', '#07432f', '#c9f26b'],
  SopoFood:   ['#f0592a', '#a93511', '#ffffff'],
  Maksimal:   ['#ffcf24', '#c48f00', '#1d1a18'],
};
const KULIT = ['#c98a5b', '#a86a3f', '#dba577'];
const BAJU = { 'Anak kantor': ['#dfe9f5', '#a9bdd4'], 'Ibu kos': ['#c2468a', '#8b2a60'], 'Mahasiswa': ['#7a57b8', '#523685'], 'Pak RT': ['#a8662c', '#70400f'] };

export function pembeliSvg(tipe, id, mood) {
  const kulit = KULIT[id % 3], [baju, gelap, aksen] = OJOL[tipe] || [...BAJU[tipe], '#fff'];
  const mata = mood === 2
    ? '<path d="M38 43l8 4M62 43l-8 4" stroke="#2a1512" stroke-width="3" stroke-linecap="round"/><circle cx="43" cy="50" r="2.6"/><circle cx="57" cy="50" r="2.6"/>'
    : '<circle cx="42" cy="48" r="3"/><circle cx="58" cy="48" r="3"/>';
  const mulut = ['<path d="M41 57c3 8 15 8 18 0z" fill="#7a1420"/>', '<path d="M44 60h12" stroke="#5a2418" stroke-width="3" stroke-linecap="round"/>',
    '<path d="M42 63c4-7 12-7 16 0" stroke="#5a2418" stroke-width="3" stroke-linecap="round" fill="none"/>'][mood];
  const kepala = {
    'Anak kantor': '<path d="M27 46c-3-24 10-32 24-32s26 9 22 32c-3-11-8-15-14-17-10 5-24 3-32 17z" fill="#2a1a16"/>',
    'Ibu kos': '<path d="M50 9c-20 0-29 15-28 35 1 18 6 30 28 34 22-4 27-16 28-34C79 24 70 9 50 9zm0 18c13 0 19 9 19 22S62 71 50 71 31 62 31 49s6-22 19-22z" fill="#f2b8cf"/><path d="M70 18c6 6 9 15 8 26-1 18-6 30-28 34 16-9 26-30 20-60z" fill="#d98bab"/>',
    'Mahasiswa': '<path d="M25 50c-6-26 6-39 25-39s31 13 25 39c-3-6-3-12-7-19-9 2-14-2-18-5-5 6-13 6-18 6-4 5-4 12-7 18z" fill="#3b221a"/><path d="M34 48a8 8 0 1016 0 8 8 0 10-16 0zm16 0a8 8 0 1016 0 8 8 0 10-16 0z" fill="none" stroke="#1d1a18" stroke-width="2.4"/>',
    'Pak RT': '<path d="M27 32l4-20c12-4 26-4 38 0l4 20c-14-5-32-5-46 0z" fill="#1d1a18"/><path d="M60 10l9 2 4 20-11-3z" fill="#000"/><path d="M40 56c4-4 16-4 20 0-5 0-15 0-20 0z" fill="#4a3a34"/>',
  }[tipe];
  const helm = `<path d="M22 46C20 22 32 8 50 8s30 14 28 38l-6 4c0-10-1-14-4-18H32c-3 4-4 8-4 18z" fill="${baju}"/>
    <path d="M60 9c14 5 20 19 18 37l-6 4c0-10-1-14-4-18h-4c2-9 0-17-4-23z" fill="${gelap}"/><path d="M29 32h42l3 6H26z" fill="#1d1a18"/>
    <path d="M44 9h12v20H44z" fill="${aksen}"/><path d="M31 20c3-5 6-7 10-8" stroke="#fff9" stroke-width="3" stroke-linecap="round" fill="none"/>`;
  return svg('0 0 100 120" preserveAspectRatio="xMidYMax', `
    <path d="M8 120c0-26 12-39 42-39s42 13 42 39z" fill="${baju}"/><path d="M62 82c20 3 30 16 30 38H70c2-14 0-28-8-38z" fill="${gelap}"/>
    ${OJOL[tipe] ? `<path d="M10 106h80l2 8H8z" fill="${aksen}"/><path d="M50 84v36" stroke="${gelap}" stroke-width="3"/>` : '<path d="M40 82l10 14 10-14z" fill="#fff"/>'}
    <path d="M41 68h18v14c-4 7-14 7-18 0z" fill="${kulit}"/><path d="M41 74c6 4 12 4 18 0v5c-6 4-12 4-18 0z" fill="#0003"/>
    <path d="M28 44c0-17 9-26 22-26s22 9 22 26c0 18-9 29-22 29S28 62 28 44z" fill="${kulit}"/><g fill="#2a1512">${mata}</g>${mulut}
    ${mood === 0 ? '<g fill="#e2574a55"><circle cx="35" cy="56" r="4.5"/><circle cx="65" cy="56" r="4.5"/></g>' : ''}${kepala || helm}`);
}

// Motif tenun ikat, dipakai di meja warung, layar judul, dan kartu hasil.
export const IKAT = svg('0 0 60 40', `<rect width="60" height="40" fill="#5c0f1a"/><path d="M30 4l16 16-16 16L14 20z" fill="#ffc53d"/><path d="M30 11l9 9-9 9-9-9z" fill="#a51c26"/><path d="M30 16l4 4-4 4-4-4z" fill="#fff3dc"/>
  <path d="M0 8l12 12L0 32zM60 8L48 20l12 12z" fill="#e8481f"/><path d="M0 15l5 5-5 5zM60 15l-5 5 5 5z" fill="#fff3dc"/><path d="M0 1.5h60M0 38.5h60" stroke="#ffc53d" stroke-width="2" stroke-dasharray="4 4"/>`);
export const dataUri = s => 'data:image/svg+xml,' + encodeURIComponent(s);
