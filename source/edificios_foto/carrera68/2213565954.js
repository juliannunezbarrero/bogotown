export const medidas = { ancho: 38.9, fondo: 12.3, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc6c4ba, NARANJA = 0xb87a3e, TEJA = 0x56707f, TEJA2 = 0x40545f;
  const NEGRO = 0x1f2123, LAMA = 0x303336, MARCO = 0x3a3029, REJA = 0xe2e2dc, ALERO = 0x23282b;
  const CLARO = 0x9aa19c, OSCURO = 0x39434a;
  const F = 0.15;            // front wall plane
  const YE = 10.0, YT = 12.6, INS = 0.9;
  const BASE = [0.45, 3.0, 5.55, 8.1], HV = 1.5;

  // helpers: d is the outward distance from wall plane p
  const sale = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;
  function bx(cara, a0, a1, y0, y1, p, d0, d1, mat, col){
    const q0 = sale(cara, p, d0), q1 = sale(cara, p, d1);
    const lo = Math.min(q0, q1), hi = Math.max(q0, q1);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, lo, hi, mat, col);
    else caja(lo, hi, y0, y1, a0, a1, mat, col);
  }

  // ---------- main volumes ----------
  caja(1.15, 8.9, 0, YE, F, 5.0, 'ladrillo', BLANCO);
  caja(11.6, 28.0, 0, YE, F, 5.0, 'ladrillo', BLANCO);
  caja(30.7, 38.4, 0, YE, F, 5.0, 'ladrillo', BLANCO);
  caja(8.9, 11.6, 0, YE, 1.8, 5.0, 'ladrillo', BLANCO);
  caja(28.0, 30.7, 0, YE, 1.8, 5.0, 'ladrillo', BLANCO);
  caja(0.95, 38.6, 0, YE, 5.0, 10.1, 'ladrillo', NARANJA);
  caja(5.65, 11.65, 0, YE, 10.1, 11.05, 'ladrillo', NARANJA);
  caja(25.05, 30.95, 0, YE, 10.1, 11.05, 'ladrillo', NARANJA);
  // vertical expansion joint in the central block
  pano('frente', 19.78, 19.82, 0, 9.88, F - 0.012, 'liso', 0x85847d);

  // ---------- mansard roofs ----------
  function mansarda(x0, x1, z0, z1, yt){
    caja(x0, x1, YE - 0.12, YE + 0.02, z0, z1, 'liso', ALERO);
    const pt = (sx, sz, t, o) => {
      const k = INS * t - o;
      return [sx ? x1 - k : x0 + k, YE + (yt - YE) * t, sz ? z1 - k : z0 + k];
    };
    const lados = [[0, 0, 1, 0], [1, 0, 1, 1], [1, 1, 0, 1], [0, 1, 0, 0]];
    for (const l of lados){
      cuad(pt(l[0], l[1], 0, 0), pt(l[2], l[3], 0, 0), pt(l[2], l[3], 1, 0), pt(l[0], l[1], 1, 0), 'liso', TEJA);
      for (let i = 1; i <= 10; i++){
        const t = i / 10 - 0.012, u = i / 10;
        cuad(pt(l[0], l[1], t, 0.015), pt(l[2], l[3], t, 0.015), pt(l[2], l[3], u, 0.015), pt(l[0], l[1], u, 0.015), 'liso', TEJA2);
      }
    }
    techo(x0 + INS, x1 - INS, z0 + INS, z1 - INS, yt, 'concreto', 0x74797a);
  }
  mansarda(0.9, 9.15, -0.15, 9.5, YT);
  mansarda(0.7, 9.1, 4.75, 10.4, YT - 0.03);
  mansarda(11.35, 28.25, -0.15, 10.4, YT);
  mansarda(30.45, 38.65, -0.15, 9.5, YT);
  mansarda(30.5, 38.85, 4.75, 10.4, YT - 0.03);
  mansarda(5.4, 11.9, 7.5, 11.3, YT - 0.06);
  mansarda(24.8, 31.2, 7.5, 11.3, YT - 0.06);
  // roof links above the recessed entrances
  caja(8.1, 12.4, YE, 12.42, 2.0, 9.3, 'liso', TEJA);
  caja(27.2, 31.5, YE, 12.42, 2.0, 9.3, 'liso', TEJA);

  // ---------- windows with shutters ----------
  function postigo(cara, a0, a1, y0, y1, p, col, lama){
    bx(cara, a0, a1, y0, y1, p, 0, 0.06, 'liso', col);
    const n = 7, h = (y1 - y0 - 0.16) / n, q = sale(cara, p, 0.068);
    for (let i = 0; i < n; i++)
      pano(cara, a0 + 0.06, a1 - 0.06, y0 + 0.08 + i * h, y0 + 0.08 + i * h + h * 0.45, q, 'liso', lama);
  }
  function hueco(cara, c, y, p, o){
    const w = 0.45, s = 0.42;
    ventana(cara, c - w, c + w, y, y + HV, p, {vidrio: o.vidrio, marco: MARCO, grosor: 0.05, nx: 2, ny: 1});
    if (!o.sinIzq) postigo(cara, c - w - s, c - w, y - 0.03, y + HV + 0.03, p, o.col, o.lama);
    if (!o.sinDer) postigo(cara, c + w, c + w + s, y - 0.03, y + HV + 0.03, p, o.colDer || o.col, o.lamaDer || o.lama);
  }
  function rejaV(c, y, p, col, nv, nh){
    for (let i = 0; i <= nv; i++){
      const x = c - 0.42 + 0.84 * i / nv;
      caja(x - 0.012, x + 0.012, y, y + HV, p - 0.1, p, 'metal', col);
    }
    for (let j = 0; j <= nh; j++){
      const yy = y + 0.03 + (HV - 0.06) * j / nh;
      caja(c - 0.43, c + 0.43, yy - 0.012, yy + 0.012, p - 0.11, p, 'metal', col);
    }
  }
  function rejaRombo(c, y, p){
    const x0 = c - 0.44, W = 0.88, nx = 4, ny = 6, z = p - 0.09, g = 0.018;
    caja(x0 - 0.03, x0, y, y + HV, p - 0.1, p, 'metal', REJA);
    caja(x0 + W, x0 + W + 0.03, y, y + HV, p - 0.1, p, 'metal', REJA);
    caja(x0, x0 + W, y, y + 0.03, p - 0.1, p, 'metal', REJA);
    caja(x0, x0 + W, y + HV - 0.03, y + HV, p - 0.1, p, 'metal', REJA);
    const dx = W / nx, dy = HV / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++){
      const a = x0 + i * dx, b = a + dx, up = (i + j) % 2 === 0;
      const ya = y + (up ? j : j + 1) * dy, yb = y + (up ? j + 1 : j) * dy;
      cuad([a, ya - g, z], [b, yb - g, z], [b, yb + g, z], [a, ya + g, z], 'metal', REJA);
    }
  }

  const VX = [2.65, 5.45, 14.7, 18.0, 21.6, 24.9, 34.1, 36.9];
  for (let f = 0; f < 4; f++) for (let i = 0; i < VX.length; i++){
    const o = {col: NEGRO, lama: LAMA, vidrio: (i * 3 + f * 2) % 5 < 3 ? CLARO : OSCURO};
    if (i === 3 && f === 2) o.sinDer = true;
    if (i === 4 && f === 1){ o.colDer = 0xa3a198; o.lamaDer = 0x8f8d85; }
    hueco('frente', VX[i], BASE[f], F, o);
    if (f === 0){
      if (i < 2) rejaV(VX[i], BASE[0], F, 0x4a4a46, 4, 6);
      else if (i < 6) rejaV(VX[i], BASE[0], F, REJA, 6, 3);
      else rejaRombo(VX[i], BASE[0], F);
    }
    if (f === 2 && i === 4) rejaV(VX[i], BASE[2], F, REJA, 5, 3);
    if (f === 1 && i === 5) rejaV(VX[i], BASE[1], F, REJA, 5, 3);
  }

  // ---------- dormers ----------
  function buhardilla(cara, c, eave){
    const w = 0.48;
    bx(cara, c - w, c + w, 10.68, 12.2, eave, -1.15, -0.25, 'liso', TEJA2);
    ventana(cara, c - w + 0.03, c + w - 0.03, 10.74, 12.16, sale(cara, eave, -0.25), {vidrio: OSCURO, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});
    bx(cara, c - w - 0.18, c + w + 0.18, 12.2, 12.29, eave, -1.15, -0.1, 'liso', TEJA2);
  }
  for (const x of VX) buhardilla('frente', x, -0.15);

  // ---------- recessed entrances with white gates ----------
  for (const e of [[8.9, 11.6], [28.0, 30.7]]){
    const a = e[0], b = e[1], c = (a + b) / 2;
    ventana('frente', a + 0.45, b - 0.45, 0.02, 2.3, 1.8, {vidrio: OSCURO, marco: MARCO, grosor: 0.08, nx: 3, ny: 1});
    for (let f = 1; f < 4; f++)
      ventana('frente', c - 0.8, c + 0.8, BASE[f], BASE[f] + HV, 1.8, {vidrio: OSCURO, marco: MARCO, nx: 3, ny: 1});
    ventana('frente', c - 0.95, c + 0.95, 10.75, 12.1, 2.0, {vidrio: OSCURO, marco: MARCO, nx: 3, ny: 1});
    caja(a - 0.3, b + 0.3, 12.3, 12.46, 1.75, 2.3, 'liso', TEJA2);
    caja(a, b, YE - 0.12, YE + 0.04, 1.7, 2.1, 'liso', ALERO);
    // gate
    for (const y of [0.08, 1.35, 2.15, 2.72]) caja(a, b, y, y + 0.06, 0.2, 0.26, 'metal', REJA);
    const n = 20;
    for (let i = 0; i <= n; i++){
      const x = a + 0.03 + (b - a - 0.06) * i / n;
      const g = i % 10 === 0 ? 0.03 : 0.014;
      caja(x - g, x + g, 0, 2.85, 0.21, 0.25, 'metal', REJA);
    }
  }

  // ---------- side facades: white front strip, orange rear part ----------
  const POST = 0xdedcd3, POST2 = 0xc4c2b9;
  const lados = [['izq', 1.15, 0.95, 0.9, 0.7], ['der', 38.4, 38.6, 38.65, 38.85]];
  for (const l of lados){
    const cara = l[0];
    for (let f = 0; f < 4; f++){
      const y = BASE[f];
      ventana(cara, 3.6, 4.2, y + 0.35, y + 1.45, l[1], {vidrio: OSCURO, marco: NEGRO, nx: 1, ny: 2});
      ventana(cara, 5.9, 6.45, y + 0.35, y + 1.45, l[2], {vidrio: OSCURO, marco: NEGRO, nx: 1, ny: 2});
      hueco(cara, 8.3, y, l[2], {col: POST, lama: POST2, vidrio: f % 2 ? CLARO : OSCURO});
    }
    buhardilla(cara, 3.3, l[3]);
    buhardilla(cara, 6.5, l[4]);
    buhardilla(cara, 8.5, l[4]);
  }

  // ---------- back facade ----------
  const atras = [[3.2, 10.1], [7.2, 11.05], [10.1, 11.05], [13.6, 10.1], [16.7, 10.1], [19.8, 10.1],
                 [22.9, 10.1], [26.5, 11.05], [29.5, 11.05], [33.2, 10.1], [36.2, 10.1]];
  for (let i = 0; i < atras.length; i++){
    const x = atras[i][0], p = atras[i][1];
    for (let f = 0; f < 4; f++)
      hueco('fondo', x, BASE[f], p, {col: POST, lama: POST2, vidrio: (i + f) % 3 ? OSCURO : CLARO});
    buhardilla('fondo', x, p > 11 ? 11.3 : 10.4);
  }

  // ---------- rooftop details ----------
  caja(13.9, 14.2, 12.55, 13.0, 2.2, 2.5, 'concreto', 0x8b8d8a);
  caja(35.0, 35.3, 12.55, 13.0, 3.0, 3.3, 'concreto', 0x8b8d8a);
  caja(4.4, 5.0, 12.5, 13.0, 6.6, 7.2, 'concreto', 0x9a9b97);
  for (const x of [26.0, 6.8]){
    caja(x - 0.025, x + 0.025, 12.5, 13.6, 2.98, 3.02, 'metal', 0x6b6e70);
    caja(x - 0.8, x + 0.8, 13.4, 13.43, 2.98, 3.02, 'metal', 0x6b6e70);
    for (let i = 0; i < 6; i++){
      const a = x - 0.75 + i * 0.3;
      caja(a - 0.01, a + 0.01, 13.4, 13.43, 2.65, 3.35, 'metal', 0x6b6e70);
    }
  }
}
