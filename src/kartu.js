import { pangkat, rating } from './logic.js';
import { svg, pembeliSvg, IKAT, dataUri } from './art.js';

// Kartu hasil 1080x1350 (rasio feed Instagram), digambar di canvas.
const muatGambar = s => new Promise((ok, gagal) => {
  const im = new Image(); im.onload = () => ok(im); im.onerror = gagal;
  im.src = dataUri(s.replace('<svg ', '<svg width="480" height="480" '));
});
export const angka = n => Math.round(n).toLocaleString('id-ID');
export const koma = n => n.toFixed(1).replace('.', ',');
export const ringkas = n => 'Rp ' + (n >= 1e6 ? (n / 1e6).toFixed(2).replace('.', ',') + ' jt' : Math.floor(n / 1000) + ' rb');

// Alamat game untuk dibagikan, diatur lewat env VITE_PUBLIC_URL.
export const ALAMAT = (import.meta.env.VITE_PUBLIC_URL || '').replace(/\/$/, '');

export async function buatKartu(g) {
  const W = 1080, H = 1350, c = Object.assign(document.createElement('canvas'), { width: W, height: H }), x = c.getContext('2d');
  await Promise.all([document.fonts.load('80px "Lilita One"'), document.fonts.load('700 34px Figtree')]).catch(() => {});
  const jagoan = Object.entries(g.perPembeli).sort((a, b) => b[1] - a[1]).map(e => e[0]);
  const wajah = [...jagoan, 'NgojekFood', 'GrepFood', 'SopoFood'].filter((n, i, a) => a.indexOf(n) === i).slice(0, 3);
  const mood = rating(g) >= 4 ? 0 : rating(g) >= 2.8 ? 1 : 2;
  const [ikat, ...orang] = await Promise.all([
    muatGambar(IKAT.replace('<svg ', '<svg preserveAspectRatio="none" ')),
    ...wajah.map((n, i) => muatGambar(pembeliSvg(n, i, mood)))]);
  const tulis = (s, px, y, ukuran, warna, font = '"Lilita One", Impact', rata = 'center', maks = 960) => {
    x.font = `${font.startsWith('"L') ? '' : '700 '}${ukuran}px ${font}`; x.fillStyle = warna; x.textAlign = rata; x.fillText(s, px, y, maks);
  };
  const FIG = 'Figtree, sans-serif';

  x.fillStyle = '#5c0f1a'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#ffc53d'; x.fillRect(0, 0, W, 620);
  for (let i = 0; i < 9; i++) {
    x.fillStyle = i % 2 ? '#fff3dc' : '#e8481f';
    x.fillRect(i * 120, 0, 120, 50); x.beginPath(); x.arc(i * 120 + 60, 50, 60, 0, Math.PI); x.fill();
  }
  tulis('Seilakan Menikmati', 540, 218, 98, '#5c0f1a');
  orang.forEach((im, i) => { const s = i === 0 ? 400 : 330; x.drawImage(im, [540, 235, 845][i] - s / 2, 626 - s, s, s); });
  if (orang[0]) x.drawImage(orang[0], 340, 226, 400, 400);
  for (let i = 0; i < 12; i++) { x.drawImage(ikat, i * 90, 620, 90, 60); x.drawImage(ikat, i * 90, H - 60, 90, 60); }

  tulis('Omzet 24 jam', 540, 742, 38, '#fff3dc', FIG);
  tulis('Rp ' + angka(g.omzet), 540, 872, 136, '#ffc53d');
  // Lima bintang, terisi sesuai rating.
  const bintang = (cx, cy, r) => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, d = i % 2 ? r * .48 : r; x.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d); } x.closePath(); };
  const nilai = rating(g);
  for (let i = 0; i < 5; i++) {
    const cx = 270 + i * 94, isi = Math.min(1, Math.max(0, nilai - i));
    bintang(cx, 952, 44); x.fillStyle = '#8d2a35'; x.fill();
    x.save(); x.clip(); x.fillStyle = '#ffc53d'; x.fillRect(cx - 44, 900, 88 * isi, 100); x.restore();
  }
  tulis(koma(nilai), 780, 980, 84, '#ffc53d');
  tulis(pangkat(g).nama, 540, 1074, 72, '#fff3dc');
  [[g.dilayani, 'pesanan'], [g.kabur, 'pembeli batal'], [g.komboMaks, 'kombo terbaik']].forEach(([n, l], i) => {
    const cx = 200 + i * 340;
    x.fillStyle = '#3a0810'; x.fillRect(cx - 155, 1102, 310, 122);
    tulis(String(n), cx, 1168, 64, '#ffc53d'); tulis(l, cx, 1207, 30, '#fff3dc', FIG);
  });
  if (ALAMAT) tulis('Main di ' + ALAMAT.replace(/^https?:\/\//, ''), 540, 1270, 36, '#ffc53d', FIG);
  return new Promise(ok => c.toBlob(b => ok({ blob: b, url: c.toDataURL('image/png') }), 'image/png'));
}
