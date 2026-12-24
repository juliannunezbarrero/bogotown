export const medidas = { ancho: 65.1, fondo: 26.9, alto: 27.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x17191c, FIN = 0x303034, FIN2 = 0x3b3b40, CANTO = 0x77787c;
  const V1 = 0x4a5764, V2 = 0x3e4955, VC = 0x76828c, TIENDA = 0x3d474c;
  const GRIS = 0x55585b, AMAR = 0xe3b21c, BLANCO = 0xe2e5e7;
  const N = 36, NV = 18, NP = 31;            // modules: glass only / fins / raised portal
  const W = 60.3 / N;
  const X = i => i * W;
  const F = x => 0.01 * x;                   // slightly oblique front line
  const G = z => 0.06 + 0.08 * z;            // oblique left wall (z 0..13.1)
  const Y = [4.4, 6.7, 7.9, 10.2, 11.4, 13.7, 14.9, 17.2, 18.4, 20.7, 21.9, 23.2, 24.6, 26];
  const TOP = 26, XP = X(NP), ZS = 1.6, XS = 2.4;
  const M = 13.1 / 8, ML = 13.7 / 8;
  const tono = j => j >= 10 ? VC : (j % 2 ? V2 : V1);

  // ---------- main volumes ----------
  caja(XS, 28.4, 0, 4.4, ZS, 26.8, 'liso', GRIS);
  caja(28.4, XP, 0, 4.4, ZS, 25.8, 'liso', GRIS);
  caja(XP, 61.4, 0, 7.9, 5, 25.8, 'liso', GRIS);
  caja(1.4, XP, 4.4, 25.2, 1.4, 13.1, 'liso', 0x2b2f33);
  caja(XP, 61.4, 7.9, 25.2, 1.4, 13.1, 'liso', 0x2b2f33);
  caja(1.4, 28.4, 4.4, 21.9, 13.1, 26.8, 'liso', 0x4b4e51);
  caja(28.4, 61.4, 4.4, 21.9, 13.1, 25.8, 'liso', 0x4b4e51);
  caja(61.4, 65, 0, 7.9, 17.1, 25.8, 'concreto', 0x8b8a86);

  // ---------- long front: curtain wall ----------
  for (let i = 0; i < N; i++) {
    const a = X(i), b = X(i + 1), z = F(a);
    const alta = i >= NP;
    caja(i === 0 ? 0.25 : a, b, alta ? 7.9 : 4.4, TOP, z + 0.03, 1.4, 'liso', 0x22262a);
    for (let j = alta ? 2 : 0; j < Y.length - 1; j++) {
      pano('frente', i === 0 ? 0.06 : a, b, Y[j], Y[j + 1], z, 'vidrio', tono(j));
    }
  }
  for (let i = 0; i <= N; i++) {
    const x = i === 0 ? 0.1 : X(i);
    pano('frente', x - 0.035, x + 0.035, i >= NP ? 7.9 : 4.4, TOP, F(x) - 0.05, 'metal', NEGRO);
  }
  for (let j = 0; j < Y.length; j++) {
    const g = (j === 0 || j === Y.length - 1) ? 0.09 : 0.03;
    const xe = j < 2 ? XP : 60.3;
    const y0 = j === Y.length - 1 ? Y[j] - 2 * g : Y[j] - (j === 0 ? 0 : g);
    const y1 = j === Y.length - 1 ? Y[j] : Y[j] + (j === 0 ? 2 * g : g);
    cuad([0.06, y0, -0.05], [xe, y0, F(xe) - 0.05], [xe, y1, F(xe) - 0.05], [0.06, y1, -0.05], 'metal', NEGRO);
    if (j === 2) cuad([XP, 7.9, F(XP) - 0.06], [60.3, 7.9, 0.54], [60.3, 8.1, 0.54], [XP, 8.1, F(XP) - 0.06], 'metal', NEGRO);
  }

  // ---------- left side: tall glass part (oblique) ----------
  for (let k = 0; k < 8; k++) {
    const a = k * M, b = (k + 1) * M;
    caja(G(b) + 0.02, 1.4, 4.4, TOP, k === 0 ? 0.05 : a, b, 'liso', 0x22262a);
    for (let j = 0; j < Y.length - 1; j++) {
      cuad([G(a), Y[j], a], [G(b), Y[j], b], [G(b), Y[j + 1], b], [G(a), Y[j + 1], a], 'vidrio', tono(j));
    }
  }
  for (let k = 0; k <= 8; k++) {
    const z = k === 0 ? 0.04 : k * M, x = G(z) - 0.04;
    cuad([x, 4.4, z - 0.035], [x, 4.4, z + 0.035], [x, TOP, z + 0.035], [x, TOP, z - 0.035], 'metal', NEGRO);
  }
  for (let j = 0; j < Y.length; j++) {
    const y0 = j === 0 ? 4.4 : Y[j] - (j === 13 ? 0.18 : 0.03);
    const y1 = j === 13 ? TOP : Y[j] + (j === 0 ? 0.18 : 0.03);
    cuad([G(0) - 0.04, y0, 0], [G(13.1) - 0.04, y0, 13.1], [G(13.1) - 0.04, y1, 13.1], [G(0) - 0.04, y1, 0], 'metal', NEGRO);
  }

  // ---------- left side: lower part behind the fins ----------
  for (let k = 0; k < 8; k++) {
    const a = 13.1 + k * ML, b = a + ML;
    for (let j = 0; j < 10; j++) pano('izq', a, b, Y[j], Y[j + 1], 1.37, 'vidrio', tono(j));
  }
  for (let j = 0; j <= 10; j++) {
    pano('izq', 13.1, 26.8, Y[j] - (j ? 0.03 : 0), Y[j] + (j ? 0.03 : 0.18), 1.33, 'metal', NEGRO);
  }
  caja(1.36, 1.65, 21.9, 22.5, 13.1, 26.8, 'metal', NEGRO);

  // ---------- folded vertical fins ----------
  const aleta = (P, u, y0, y1, idx, dMax) => {
    const paso = 3.5;
    const ys = [y0];
    let y = 4.4 + 1.1 + (idx % 3) * 0.85;
    while (y < y1 - 0.7) { if (y > y0 + 0.7) ys.push(y); y += paso; }
    ys.push(y1);
    const prof = h => {
      const t = (h - 5.5 - (idx % 3) * 0.85) / paso + (idx % 2) + 20;
      const f = t - Math.floor(t);
      const par = Math.floor(t) % 2 === 0;
      return dMax * (0.4 + 0.6 * (par ? f : 1 - f));
    };
    for (let s = 0; s < ys.length - 1; s++) {
      const a = ys[s], b = ys[s + 1], da = prof(a), db = prof(b);
      const ua = u + 0.35 * da, ub = u + 0.35 * db;
      cuad(P(u - 0.12, a, 0), P(ua - 0.035, a, da), P(ub - 0.035, b, db), P(u - 0.12, b, 0), 'metal', FIN);
      cuad(P(u + 0.12, a, 0), P(ua + 0.035, a, da), P(ub + 0.035, b, db), P(u + 0.12, b, 0), 'metal', FIN2);
      cuad(P(ua - 0.035, a, da), P(ua + 0.035, a, da), P(ub + 0.035, b, db), P(ub - 0.035, b, db), 'metal', CANTO);
    }
  };
  const PF = (u, y, d) => [u, y, F(u) - d];
  const PL = (u, y, d) => [1.37 - d, y, u];
  for (let i = NV; i <= N; i++) aleta(PF, i === N ? 60.15 : X(i), i >= NP ? 7.8 : 4.3, 26.5, i, 0.95);
  for (let k = 0; k <= 8; k++) aleta(PL, k === 8 ? 26.4 : 13.25 + k * ML, 4.3, 22.95, k, 0.8);

  // ---------- roofs ----------
  techo(1.4, 61.4, 1.4, 13.1, 25.22, 'concreto', 0x8a8a87);
  caja(1.4, 61.4, 25.2, TOP, 12.85, 13.1, 'liso', 0x34373a);
  caja(61.15, 61.4, 25.2, TOP, 1.4, 12.85, 'liso', 0x34373a);
  techo(1.65, 61.4, 13.1, 25.8, 21.93, 'concreto', 0x858582);
  caja(1.4, 28.4, 21.9, 22.5, 26.55, 26.8, 'liso', 0x3f4245);
  caja(28.4, 61.4, 21.9, 22.5, 25.55, 25.8, 'liso', 0x3f4245);
  caja(61.15, 61.4, 21.9, 22.5, 13.1, 25.55, 'liso', 0x3f4245);
  caja(27, 36, 25.2, 27.2, 7, 12, 'concreto', 0x777976);
  pano('frente', 28, 35, 25.6, 26.8, 6.97, 'metal', 0x4a4d50);
  for (let k = 0; k < 4; k++) {
    caja(8 + k * 4, 10.6 + k * 4, 21.9, 23.3, 18, 20.4, 'metal', 0x9a9d9f);
    caja(40 + k * 4, 42.4 + k * 4, 21.9, 23.1, 18, 20, 'metal', 0x9a9d9f);
  }
  // projecting floodlights near the corner
  for (let k = 0; k < 3; k++) {
    const x = 3.5 + k * 3.6;
    caja(x - 0.04, x + 0.04, 25.9, 26.5, 0.4, 0.5, 'metal', NEGRO);
    caja(x - 0.03, x + 0.03, 26.42, 26.5, -1.2, 0.5, 'metal', NEGRO);
    caja(x - 0.16, x + 0.16, 26.34, 26.5, -1.4, -1.15, 'metal', 0x2a2c2f);
  }

  // ---------- rounded pieces ----------
  const columna = (cx, cz, h, r, color) => {
    for (let s = 0; s < 10; s++) {
      const a = s * Math.PI / 5, b = (s + 1) * Math.PI / 5;
      const x0 = cx + r * Math.cos(a), z0 = cz + r * Math.sin(a);
      const x1 = cx + r * Math.cos(b), z1 = cz + r * Math.sin(b);
      cuad([x0, 0, z0], [x1, 0, z1], [x1, h, z1], [x0, h, z0], 'liso', color);
    }
  };
  const ovalo = (P, u, y, ru, ry, color) => {
    const n = 8;
    for (let s = 0; s < n; s++) {
      const a = -Math.PI / 2 + s * Math.PI / n, b = a + Math.PI / n;
      const ya = y + ry * Math.sin(a), yb = y + ry * Math.sin(b);
      const wa = ru * Math.cos(a) + 0.005, wb = ru * Math.cos(b) + 0.005;
      cuad(P(u - wa, ya), P(u + wa, ya), P(u + wb, yb), P(u - wb, yb), 'liso', color);
    }
  };
  const pepeF = (u, y, ru, ry, z) => {
    ovalo((a, h) => [a, h, z], u, y, ru + 0.08, ry + 0.06, 0x3c62ae);
    ovalo((a, h) => [a, h, z - 0.02], u, y, ru, ry, 0xf1f2f0);
    aviso('frente', u - ru * 0.76, u + ru * 0.76, y - ry * 0.45, y + ry * 0.45, z - 0.04, 'PePe ganga', {fondo: 0xf1f2f0, tinta: 0x2f7a4b});
  };
  const pepeL = (u, y, ru, ry, x) => {
    ovalo((a, h) => [x, h, a], u, y, ru, ry, 0xe6e6e0);
    aviso('izq', u - ru * 0.76, u + ru * 0.76, y - ry * 0.45, y + ry * 0.45, x - 0.02, 'PePe ganga', {fondo: 0xe6e6e0, tinta: 0x33443a});
  };

  // ---------- slatted dark fascia above the shops ----------
  caja(1.75, XP, 3.55, 4.4, 0.9, ZS, 'metal', 0x202124);
  caja(1.75, XS, 3.55, 4.4, ZS, 26.8, 'metal', 0x202124);
  for (let k = 0; k < 5; k++) {
    const y = 3.62 + k * 0.15;
    pano('frente', 1.75, XP, y, y + 0.05, 0.87, 'metal', 0x3a3a3c);
    pano('izq', 0.9, 26.8, y, y + 0.05, 1.72, 'metal', 0x3a3a3c);
  }

  // ---------- front ground floor ----------
  const vf = (a, b, nx, o) => ventana('frente', a, b, 0.12, 3.5, ZS - 0.02, Object.assign({vidrio: TIENDA, marco: 0x2b2d30, nx: nx, ny: 1}, o || {}));
  vf(2.5, 8.3, 4);
  caja(8.4, 14, 0.12, 3.5, ZS - 0.1, ZS, 'liso', AMAR);
  pepeF(11.4, 2.05, 1.35, 0.72, ZS - 0.13);
  vf(15.1, 18.6, 2);
  caja(18.7, 19.3, 0, 3.55, ZS - 0.12, ZS, 'liso', AMAR);
  caja(19.4, 23.6, 0.12, 3.4, ZS - 0.1, ZS, 'liso', BLANCO);
  aviso('frente', 19.6, 23.4, 2.45, 3.3, ZS - 0.13, 'Barbie', {fondo: 0xd83a8b, tinta: 0xffffff});
  pano('frente', 19.6, 23.4, 0.9, 2.45, ZS - 0.13, 'liso', 0xe77fb4);
  pano('frente', 20.2, 21, 1.1, 2.2, ZS - 0.15, 'liso', 0xa52a6c);
  pano('frente', 21.5, 22.8, 1.1, 1.8, ZS - 0.15, 'liso', 0xc93680);
  vf(24.4, 25.6, 1);
  vf(25.7, 28.5, 2, {marco: 0x8c9294, vidrio: 0x4b5355});     // shop entrance
  caja(28.55, 29, 0, 3.55, ZS - 0.12, ZS, 'liso', AMAR);
  caja(29.05, 29.45, 0, 3.55, ZS - 0.12, ZS, 'liso', 0x7090a8);
  pepeF(27.1, 3.98, 0.95, 0.38, 0.84);
  vf(29.5, 31, 1);
  vf(31.8, 35.2, 2, {marco: 0xb98545});
  // posters on the shop glazing
  const carteles = [[3.4, 4.3, 0x2c86c5], [4.9, 6.2, 0xdfe7ee], [6.7, 7.8, 0x2f75b8], [15.6, 16.5, 0xd8483a], [17.1, 18.2, 0x4f9ac7], [29.7, 30.8, 0x88b9d6], [32.2, 33.4, 0xc85c3c], [33.8, 34.9, 0x7bb35a]];
  for (const c of carteles) pano('frente', c[0], c[1], 0.35, 1.75, ZS - 0.1, 'liso', c[2]);
  // Sagal restaurant
  caja(35.3, 35.7, 0, 3.55, ZS - 0.12, ZS, 'metal', NEGRO);
  vf(35.8, 39.6, 3, {vidrio: 0x2f3637});
  vf(40.6, 44, 3, {vidrio: 0x2f3637});
  vf(44.1, 47, 2, {vidrio: 0x374042, marco: 0x141517});
  vf(47.1, 50.6, 2, {vidrio: 0x2f3637});
  caja(50.7, XP, 0, 3.55, ZS - 0.15, ZS, 'metal', 0x35373a);
  aviso('frente', 35.6, 39.6, 3.98, 4.32, 0.84, 'TRADICIÓN FAMILIAR', {fondo: 0x202124, tinta: 0xb9b7b0});
  aviso('frente', 36.4, 38.8, 3.62, 3.95, 0.84, 'DESDE 1998', {fondo: 0x202124, tinta: 0xb9b7b0});
  aviso('frente', 40, 44.6, 3.57, 4.38, 0.84, 'SAGAL', {fondo: 0x202124, tinta: 0xd6d4cc});
  aviso('frente', 45, 49.6, 3.76, 4.18, 0.84, 'EXPERTOS EN CARNES', {fondo: 0x202124, tinta: 0xb9b7b0});
  // round columns
  columna(2.55, 1.5, 3.56, 0.42, BLANCO);
  columna(14.55, 1.45, 3.56, 0.42, BLANCO);
  columna(24, 1.45, 3.56, 0.42, 0xe6c62c);
  columna(31.4, 1.45, 3.56, 0.42, BLANCO);
  columna(40.1, 1.45, 3.56, 0.42, 0xb9cdd6);

  // ---------- double-height office entrance ----------
  ventana('frente', XP + 0.2, 57, 0.05, 7.7, 4.97, {vidrio: 0x46545b, marco: 0x24272a, nx: 4, ny: 3});
  ventana('frente', 57.1, 61.2, 0.05, 7.7, 4.97, {vidrio: 0x46545b, marco: 0x24272a, nx: 3, ny: 3});
  caja(XP, 58.6, 3.55, 3.85, 0.9, 5, 'metal', 0x1c1e20);
  columna(59.4, 2, 7.92, 0.42, BLANCO);

  // ---------- left ground floor ----------
  const vl = (a, b, nx, o) => ventana('izq', a, b, 0.12, 3.5, XS - 0.02, Object.assign({vidrio: TIENDA, marco: 0x2b2d30, nx: nx, ny: 1}, o || {}));
  caja(XS - 0.12, XS, 0, 3.5, 2.2, 3.5, 'liso', 0x1d3b86);
  aviso('izq', 2.35, 3.35, 1.7, 2.3, XS - 0.15, 'PS', {fondo: 0x1d3b86, tinta: 0xffffff});
  vl(3.6, 6.3, 2);
  aviso('izq', 4.3, 5.9, 0.3, 0.95, XS - 0.12, 'RAINBOW', {fondo: 0x151a14, tinta: 0xd9d23c});
  caja(XS - 0.14, XS, 0, 3.55, 6.35, 6.7, 'liso', 0x8c9398);
  vl(6.8, 9.3, 3, {marco: 0x8c9294, vidrio: 0x4b5355});
  pepeL(7.9, 3.98, 0.95, 0.38, 1.69);
  vl(10.6, 12.6, 2);
  pano('izq', 10.8, 12.4, 0.9, 1.9, XS - 0.1, 'liso', 0xa84a4c);
  caja(XS - 0.1, XS, 0.1, 3.5, 12.7, 16.1, 'liso', AMAR);
  pano('izq', 13.1, 15.7, 0.55, 3.35, XS - 0.12, 'liso', 0x3f7fc6);
  pano('izq', 13.3, 15.5, 0.6, 2.2, XS - 0.14, 'liso', 0xb93a35);
  cuad([XS - 0.14, 2.2, 13.2], [XS - 0.14, 2.2, 15.6], [XS - 0.14, 3.1, 14.5], [XS - 0.14, 3.1, 14.3], 'liso', 0xc8322f);
  for (let k = 0; k < 6; k++) {
    const a = 13.45 + (k % 3) * 0.68, y = 0.75 + Math.floor(k / 3) * 0.7;
    pano('izq', a, a + 0.55, y, y + 0.55, XS - 0.16, 'liso', k % 2 ? 0xe2b45a : 0xd88a9a);
  }
  caja(XS - 0.12, XS, 0, 3.55, 17.4, 17.7, 'liso', AMAR);
  vl(17.75, 19.6, 2, {marco: 0x8c9294});
  caja(XS - 0.12, XS, 0, 3.55, 19.65, 20.1, 'liso', AMAR);
  pepeL(18.8, 3.98, 0.95, 0.38, 1.69);
  vl(20.2, 23.4, 2);
  vl(23.5, 26.6, 2);
  pano('izq', 20.6, 23, 0.3, 1.6, XS - 0.1, 'liso', 0xc9ccca);
  columna(2.2, 9.95, 3.56, 0.42, BLANCO);
  columna(2.2, 16.75, 3.56, 0.42, BLANCO);
  columna(2.2, 23.45, 3.56, 0.3, BLANCO);

  // ---------- SONY MUSIC sign on the crown ----------
  const xs = G(9.6) - 0.1;
  for (let s = 0; s < 6; s++) {
    const a = -Math.PI / 2 + s * Math.PI / 6, b = a + Math.PI / 6;
    const wa = 0.68 * Math.cos(a) + 0.005, wb = 0.68 * Math.cos(b) + 0.005;
    const ya = 25.15 + 0.6 * Math.sin(a), yb = 25.15 + 0.6 * Math.sin(b);
    cuad([xs, ya, 10.2 - wa], [xs, ya, 10.2 + wa], [xs, yb, 10.2 + wb], [xs, yb, 10.2 - wb], 'liso', 0x7a2430);
  }
  aviso('izq', 6.4, 9.3, 24.75, 25.55, G(6.4) - 0.08, 'SONY', {fondo: 0x7d868e, tinta: 0x4a1820});
  aviso('izq', 3, 6.2, 24.75, 25.55, G(3) - 0.08, 'MUSIC', {fondo: 0x7d868e, tinta: 0x4a1820});

  // ---------- back and right side (inferred) ----------
  for (let f = 0; f < 5; f++) {
    const y0 = 5.3 + f * 3.5, y1 = y0 + 2;
    for (let k = 0; k < 4; k++) {
      ventana('fondo', 2.4 + k * 6.4, 7.8 + k * 6.4, y0, y1, 26.8, {vidrio: V1, marco: NEGRO, nx: 3, ny: 1});
    }
    for (let k = 0; k < 5; k++) {
      ventana('fondo', 29.4 + k * 6.4, 34.8 + k * 6.4, y0, y1, 25.8, {vidrio: V1, marco: NEGRO, nx: 3, ny: 1});
    }
    if (f > 0) {
      for (let k = 0; k < 4; k++) {
        ventana('der', 2.2 + k * 5.9, 7.2 + k * 5.9, y0, y1, 61.4, {vidrio: V1, marco: NEGRO, nx: 3, ny: 1});
      }
    }
  }
  pano('fondo', 6, 10, 0, 3.2, 26.83, 'metal', 0x6d7173);
  pano('fondo', 40, 42, 0, 2.6, 25.83, 'metal', 0x6d7173);
  ventana('der', 6, 15, 0.6, 3.4, 61.4, {vidrio: TIENDA, marco: NEGRO, nx: 5, ny: 1});
  ventana('frente', 62.2, 64.4, 4.8, 6.8, 17.1, {vidrio: V1, marco: NEGRO, nx: 2, ny: 1});
}
