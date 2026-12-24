export const medidas = { ancho: 7.1, fondo: 19.2, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdad8d3, VE = 0x1f6b48, VE2 = 0x2c9154, FAS = 0xe6e6e2, TIN = 0x1f5a40;
  const VID = 0x59666e, MAR = 0xc9cccb, OSC = 0x1d1e21;
  // Path along the facades: long left side, rounded corner, main front
  const A = 15.1, L = 5.66, B = A + L, C = B + 3.7, NC = 10;
  const pt = (s, off, y) => {
    if (s <= A) { const z = 19.1 - s; return [0.6 * (z - 0.9) / 18.3 + off, y, z]; }
    if (s < B) {
      const t = (s - A) / L * Math.PI / 2;
      return [3.4 - (3.3 - off) * Math.cos(t), y, 4 - (3.9 - off) * Math.sin(t)];
    }
    const x = 3.4 + (s - B);
    return [x, y, 0.3 * (x - 1.4) / 5.7 + off];
  };
  const cortes = (s0, s1) => {
    const r = [s0];
    for (let i = 0; i <= NC; i++) {
      const s = A + L * i / NC;
      if (s > s0 + 0.01 && s < s1 - 0.01) r.push(s);
    }
    r.push(s1);
    return r;
  };
  const banda = (s0, s1, y0, y1, off, mat, col) => {
    const c = cortes(s0, s1);
    for (let i = 0; i < c.length - 1; i++)
      cuad(pt(c[i], off, y0), pt(c[i + 1], off, y0), pt(c[i + 1], off, y1), pt(c[i], off, y1), mat, col);
  };
  const repisa = (s0, s1, y, o0, o1, mat, col) => {
    const c = cortes(s0, s1);
    for (let i = 0; i < c.length - 1; i++)
      cuad(pt(c[i], o0, y), pt(c[i + 1], o0, y), pt(c[i + 1], o1, y), pt(c[i], o1, y), mat, col);
  };
  const lado = (s, y0, y1, o0, o1, mat, col) =>
    cuad(pt(s, o0, y0), pt(s, o1, y0), pt(s, o1, y1), pt(s, o0, y1), mat, col);
  const poste = (s, w, y0, y1, o0, o1, col) => {
    banda(s - w / 2, s + w / 2, y0, y1, o0, 'metal', col);
    lado(s - w / 2, y0, y1, o0, o1, 'metal', col);
    lado(s + w / 2, y0, y1, o0, o1, 'metal', col);
  };
  // Painted blob (sheared ellipse) on the wall
  const mancha = (sc, yc, rs, ry, inc, off, col, n = 8) => {
    const h = k => Math.max(0.015, ry * Math.sqrt(Math.max(0, 1 - k * k)));
    for (let i = 0; i < n; i++) {
      const k0 = -1 + 2 * i / n, k1 = -1 + 2 * (i + 1) / n;
      const a = sc + k0 * rs, b = sc + k1 * rs, ya = yc + k0 * rs * inc, yb = yc + k1 * rs * inc;
      cuad(pt(a, off, ya - h(k0)), pt(b, off, yb - h(k1)), pt(b, off, yb + h(k1)), pt(a, off, ya + h(k0)), 'liso', col);
    }
  };
  const linea = (ps, g, off, col) => {
    for (let i = 0; i < ps.length - 1; i++) {
      const p = ps[i], q = ps[i + 1];
      cuad(pt(p[0], off, p[1] - g), pt(q[0], off, q[1] - g), pt(q[0], off, q[1] + g), pt(p[0], off, p[1] + g), 'liso', col);
    }
  };
  // Recessed glazed strip with mullions and optional green transom panels
  const franja = (s0, s1, y0, y1, yg, paso, vid) => {
    const n = Math.max(1, Math.round((s1 - s0) / paso));
    if (vid !== null) banda(s0, s1, y0, y1, 0.3, 'vidrio', vid);
    if (yg > y1) {
      banda(s0, s1, y1, yg, 0.24, 'liso', VE);
      banda(s0, s1, y1 - 0.04, y1 + 0.04, 0.17, 'metal', MAR);
    }
    repisa(s0, s1, y0, 0.18, 0.3, 'liso', BL);
    repisa(s0, s1, yg, 0.18, 0.3, 'liso', BL);
    banda(s0, s1, y0, y0 + 0.06, 0.2, 'metal', MAR);
    for (let i = 0; i <= n; i++) {
      const s = Math.min(s1 - 0.035, Math.max(s0 + 0.035, s0 + (s1 - s0) * i / n));
      poste(s, 0.07, y0, yg, 0.16, 0.3, MAR);
    }
  };

  // ---------- Massing ----------
  caja(1.15, 7.0, 0, 13.1, 4.2, 19.0, 'liso', BL);
  caja(3.6, 7.0, 0, 13.1, 1.3, 4.2, 'liso', BL);
  pano('der', 0.8, 19.1, 0, 3.3, 7.1, 'liso', 0xcfccc5);
  pano('der', 0.4, 19.1, 3.3, 13.3, 7.1, 'liso', 0xcfccc5);
  pano('fondo', 0.78, 7.1, 0, 13.3, 19.1, 'liso', BL);

  // ---------- Ground floor ----------
  const G = 0.5;
  const muro = (a, b, col) => banda(a, b, 0, 3.3, G, 'liso', col);
  muro(0, 6.2, BL);
  muro(9.0, 9.6, BL);
  muro(12.6, 15.4, VE2);
  muro(18.0, B + 0.24, 0xdedcd7);
  muro(B + 2.55, C, VE2);
  banda(0, 6.2, 0, 0.25, 0.48, 'liso', 0x9a9892);
  // Back service door
  banda(0.7, 1.75, 0, 2.4, 0.47, 'metal', 0x4a4038);
  banda(1.2, 1.24, 0.05, 2.35, 0.45, 'metal', 0x2c2622);
  // Side shop windows
  for (const [a, b] of [[6.2, 9.0], [9.6, 12.6]]) {
    banda(a, b, 0, 0.3, G, 'liso', 0xc9c7c1);
    repisa(a, b, 0.3, G, 0.65, 'liso', 0xc9c7c1);
    banda(a, b, 0.3, 2.9, 0.65, 'vidrio', 0x3c4a4c);
    banda(a, b, 2.9, 3.3, 0.55, 'metal', 0x8d9191);
    lado(a, 0, 3.3, G, 0.65, 'liso', BL);
    lado(b, 0, 3.3, G, 0.65, 'liso', BL);
    for (let i = 0; i <= 4; i++) poste(a + 0.04 + (b - a - 0.08) * i / 4, 0.06, 0.3, 2.9, 0.58, 0.65, MAR);
    banda(a, b, 2.28, 2.34, 0.6, 'metal', MAR);
  }
  // Open corner entrance
  banda(15.4, 18.0, 0, 3.3, 1.3, 'liso', OSC);
  banda(15.7, 17.7, 0.12, 1.25, 1.2, 'vidrio', 0x6b5552);
  banda(15.7, 17.7, 1.25, 1.31, 1.18, 'metal', MAR);
  banda(15.7, 17.7, 0.65, 0.7, 1.18, 'metal', MAR);
  repisa(15.4, 18.0, 0.12, G, 1.3, 'concreto', 0x9b9a95);
  banda(15.4, 18.0, 0, 0.12, G, 'concreto', 0x8a8984);
  repisa(15.4, 18.0, 3.29, G, 1.3, 'liso', 0x4a4b4c);
  lado(15.4, 0, 3.3, G, 1.3, 'liso', VE2);
  lado(18.0, 0, 3.3, G, 1.3, 'liso', BL);
  banda(15.4, 18.0, 3.0, 3.3, 0.56, 'metal', 0x77797a);
  poste(15.46, 0.09, 0, 3.0, 0.48, 0.6, MAR);
  poste(17.94, 0.09, 0, 3.0, 0.48, 0.6, MAR);
  // Glazed shopfront on the main street
  const fa = B + 0.24, fb = B + 2.55;
  banda(fa, fb, 0, 0.35, G, 'liso', 0xcac8c2);
  repisa(fa, fb, 0.35, G, 0.8, 'liso', 0xcac8c2);
  lado(fa, 0, 3.3, G, 0.8, 'liso', BL);
  lado(fb, 0, 3.3, G, 0.8, 'liso', VE2);
  ventana('frente', 3.64, 5.95, 0.35, 2.75, 0.84, { vidrio: 0x3f4148, marco: MAR, nx: 4, ny: 1 });
  banda(fa, fb, 2.75, 3.3, 0.62, 'metal', 0x858989);
  for (let i = 0; i < 4; i++) banda(fa, fb, 2.82 + i * 0.12, 2.85 + i * 0.12, 0.6, 'metal', 0x5f6363);
  aviso('frente', 4.0, 4.4, 1.45, 1.72, 0.76, 'DROGUERIA', { fondo: 0xf0f0ee, tinta: 0x444444 });

  // Graffiti: the eye capsule on the rounded corner
  const e = 19.45;
  for (let i = 0; i < 14; i++) {
    const t = i / 14 * Math.PI * 2;
    mancha(e + 0.85 * Math.cos(t), 1.5 + 0.5 * Math.cos(t) + 0.52 * Math.sin(t), 0.13, 0.17, 0.3, 0.475, 0x86c75a, 4);
  }
  mancha(e, 1.5, 0.92, 0.55, 0.55, 0.46, 0x86c75a, 10);
  mancha(e, 1.5, 0.78, 0.41, 0.6, 0.445, 0x151716, 10);
  mancha(e - 0.32, 1.3, 0.36, 0.28, 0.6, 0.43, 0xdcdedb);
  mancha(e + 0.3, 1.7, 0.4, 0.3, 0.5, 0.43, 0x1d5638);
  mancha(e + 0.38, 1.7, 0.18, 0.17, 0.3, 0.415, 0xe8e8e4, 6);
  mancha(e + 0.42, 1.7, 0.08, 0.1, 0, 0.4, 0x111111, 4);
  linea([[e - 0.55, 1.15], [e - 0.4, 1.42], [e - 0.3, 1.12], [e - 0.18, 1.45], [e - 0.08, 1.2]], 0.03, 0.41, 0x151716);
  linea([[18.6, 2.45], [18.75, 2.65], [18.85, 2.45], [19.0, 2.68], [19.15, 2.48], [19.35, 2.62], [19.55, 2.5], [19.8, 2.65], [20.05, 2.45], [20.3, 2.55]], 0.045, 0.46, 0x202020);
  linea([[19.7, 0.8], [19.85, 1.05], [20.0, 0.75], [20.15, 1.15], [20.3, 0.9]], 0.04, 0.46, 0x202020);
  linea([[18.4, 0.55], [18.55, 0.72], [18.7, 0.5], [18.85, 0.7], [19.0, 0.52], [19.2, 0.66]], 0.025, 0.46, 0x3fa884);
  linea([[19.6, 0.3], [19.72, 0.65], [19.86, 0.32]], 0.03, 0.46, 0xc85a40);
  mancha(20.55, 0.8, 0.2, 0.24, 0, 0.47, 0xd98a45, 6);
  mancha(20.55, 0.8, 0.14, 0.17, 0, 0.45, 0xdedcd7, 6);
  // Graffiti on the green wall and the white side wall
  for (const [c, r] of [[14.0, 1], [4.7, 0.85], [3.2, 0.85]]) {
    mancha(c, 1.35, 0.85 * r, 0.85 * r, 0, 0.47, 0x1d1f1f, 10);
    mancha(c, 1.35, 0.77 * r, 0.77 * r, 0, 0.455, 0xd6d8d5, 10);
    for (const d of [-0.33, 0.33]) {
      mancha(c + d * r, 1.55, 0.24 * r, 0.24 * r, 0, 0.44, 0x1d1f1f, 6);
      mancha(c + d * r, 1.55, 0.14 * r, 0.14 * r, 0, 0.425, 0xd6d8d5, 6);
    }
    linea([[c - 0.45 * r, 1.0], [c - 0.2 * r, 0.85], [c, 1.02], [c + 0.2 * r, 0.85], [c + 0.45 * r, 1.0]], 0.035, 0.44, 0x1d1f1f);
  }
  linea([[B + 2.75, 1.9], [B + 2.95, 2.05], [B + 3.1, 1.85], [B + 3.3, 2.0]], 0.04, 0.47, 0x16281f);
  linea([[B + 2.75, 0.8], [B + 2.9, 0.95], [B + 3.05, 0.78], [B + 3.2, 0.92]], 0.03, 0.47, 0xa5483c);

  // ---------- Sign fascia over the overhang ----------
  repisa(0, C, 3.3, 0.1, 0.56, 'liso', 0xb9b8b3);
  banda(0, C, 3.3, 4.2, 0.1, 'liso', FAS);
  banda(0, C, 3.3, 3.42, 0.08, 'liso', VE2);
  repisa(0, C, 4.2, 0.1, 0.3, 'liso', BL);
  lado(0, 3.3, 4.2, 0.1, 0.5, 'liso', FAS);
  lado(C, 3.3, 4.2, 0.1, 0.5, 'liso', FAS);
  caja(3.55, 7.08, 3.46, 4.16, 0.12, 0.42, 'liso', FAS);
  aviso('frente', 3.6, 7.05, 3.48, 4.14, 0.1, 'DROGUERIAS', { fondo: FAS, tinta: TIN });
  aviso('izq', 4.1, 6.3, 3.48, 4.14, 0.185, 'ALPUNTO', { fondo: FAS, tinta: TIN });
  aviso('izq', 7.8, 11.0, 3.5, 4.12, 0.306, 'DROGUERIAS', { fondo: FAS, tinta: TIN });
  aviso('izq', 13.0, 15.3, 3.5, 4.12, 0.477, 'ALPUNTO', { fondo: FAS, tinta: TIN });
  banda(12.08, 12.64, 3.72, 3.92, 0.07, 'liso', VE2);
  banda(12.26, 12.46, 3.54, 4.1, 0.06, 'liso', VE2);
  const pulso = (s0, s1, n) => {
    const w = (s1 - s0) / n, ps = [[s0, 3.8]];
    for (let i = 0; i < n; i++) {
      const s = s0 + i * w, k = i % 2 ? 0.6 : 1;
      ps.push([s + w * 0.3, 3.8], [s + w * 0.42, 3.8 + 0.12 * k], [s + w * 0.52, 3.8 - 0.22 * k],
        [s + w * 0.64, 3.8 + 0.3 * k], [s + w * 0.76, 3.8 - 0.14 * k], [s + w * 0.86, 3.8], [s + w, 3.8]);
    }
    linea(ps, 0.022, 0.065, VE2);
  };
  pulso(15.2, B + 0.05, 6);
  pulso(6.2, 7.95, 3);

  // ---------- Second floor ----------
  const D0 = 12.6, D1 = B + 1.1, FIN = B + 3.5;
  banda(0, 1.2, 4.2, 7.1, 0.18, 'liso', BL);
  franja(1.2, 12.5, 4.2, 6.6, 7.1, 1.13, VID);
  banda(12.5, D0, 4.2, 7.1, 0.18, 'liso', BL);
  franja(D0, FIN, 4.2, 6.6, 7.1, 1.3, 0x3c4145);
  banda(FIN, C, 4.2, 7.1, 0.18, 'liso', BL);
  // Dental Zone chequered vinyl
  const NX = 16, cw = (D1 - D0) / NX, ch = 0.468;
  const claros = [0xe3e6e6, 0xd9dfe2, 0xe3e6e6, 0xd8b59c];
  const tonos = [0xa6447f, 0x4b8f98, 0x5a6b9a];
  for (let i = 0; i < NX; i++) for (let j = 0; j < 5; j++) {
    if (j === 2) continue;
    const a = D0 + i * cw, y = 4.26 + j * ch, claro = (i + j) % 2 === 0;
    const k = (i * 3 + j) % 4;
    banda(a, a + cw, y, y + ch, 0.15, claro ? 'liso' : 'vidrio', claro ? claros[k] : ((i + j) % 4 === 1 ? 0x35383b : 0x4d5154));
    if (!claro) continue;
    if (k === 3) {
      mancha(a + cw / 2, y + ch * 0.45, cw * 0.36, ch * 0.24, 0, 0.13, 0xb5473f, 6);
      mancha(a + cw / 2, y + ch * 0.47, cw * 0.28, ch * 0.13, 0, 0.115, 0xf4f2ec, 6);
    } else {
      const t = tonos[(i + 2 * j) % 3];
      mancha(a + cw / 2, y + ch * 0.55, cw * 0.24, ch * 0.24, 0, 0.13, t, 6);
      mancha(a + cw / 2, y + ch * 0.58, cw * 0.15, ch * 0.14, 0, 0.115, 0xe3e6e6, 4);
    }
  }
  banda(D0, D1, 4.26 + 2 * ch, 4.26 + 3 * ch, 0.14, 'liso', 0xd5dcdc);
  aviso('izq', 5.25, 6.4, 5.22, 5.64, 0.22, 'DENTAL', { fondo: 0xd5dcdc, tinta: 0xa0447e });
  aviso('izq', 4.1, 5.2, 5.22, 5.64, 0.22, 'ZONE', { fondo: 0xd5dcdc, tinta: 0x4b8f8c });
  aviso('frente', 3.2, 4.42, 5.22, 5.64, 0.215, 'Odontología', { fondo: 0xd5dcdc, tinta: 0x222222 });
  // Purple orthodontics poster and white price poster
  const p0 = B + 1.16, p1 = B + 2.4, q0 = B + 2.5, q1 = B + 3.45;
  banda(p0, p1, 4.75, 6.55, 0.14, 'liso', 0xb58abb);
  banda(p0, p1, 4.75, 5.08, 0.13, 'liso', 0x8c2f78);
  banda(p0, p1, 4.26, 4.75, 0.14, 'liso', 0xe6e4e8);
  for (const u of [0.32, 0.92]) for (const y of [5.4, 5.9]) {
    mancha(p0 + u, y, 0.24, 0.19, 0, 0.12, 0xc4604f, 6);
    mancha(p0 + u, y, 0.18, 0.09, 0, 0.105, 0xf5f1ea, 6);
  }
  mancha(p0 + 0.62, 5.65, 0.17, 0.16, 0, 0.09, 0xe9e3ee, 6);
  aviso('frente', 4.62, 5.74, 6.18, 6.48, 0.27, 'Dental', { fondo: 0xb58abb, tinta: 0x7d3c86 });
  aviso('frente', 4.6, 5.76, 4.8, 5.04, 0.27, 'TIPOS DE ORTODONCIA', { fondo: 0x8c2f78, tinta: 0xffffff });
  aviso('frente', 4.62, 5.74, 4.36, 4.66, 0.27, '324 224051', { fondo: 0xe6e4e8, tinta: 0x4a2a66 });
  banda(q0, q1, 4.26, 6.55, 0.14, 'liso', 0xd3dad8);
  aviso('frente', 5.95, 6.8, 5.95, 6.25, 0.35, 'Dental', { fondo: 0xd3dad8, tinta: 0x55606a });
  for (let i = 0; i < 9; i++) banda(q0 + 0.15, q1 - 0.15 - (i % 3) * 0.12, 4.5 + i * 0.15, 4.54 + i * 0.15, 0.12, 'liso', 0x6c7777);

  // ---------- Third floor ----------
  banda(0, C, 7.1, 8.4, 0.18, 'liso', BL);
  banda(0, 0.3, 8.4, 10.3, 0.18, 'liso', BL);
  franja(0.3, 1.5, 8.4, 9.85, 10.3, 0.6, VID);
  banda(1.5, 2.0, 8.4, 10.3, 0.18, 'liso', BL);
  franja(2.0, 10.0, 8.4, 9.85, 10.3, 1.14, VID);
  banda(10.0, 13.0, 8.4, 10.3, 0.18, 'liso', BL);
  banda(10.0, 13.0, 9.87, 10.28, 0.15, 'liso', VE);
  banda(10.3, 11.0, 9.4, 9.75, 0.15, 'metal', MAR);
  banda(10.36, 10.94, 9.45, 9.7, 0.13, 'vidrio', 0x3a4348);
  franja(13.0, FIN, 8.4, 9.85, 10.3, 1.25, 0x76828a);
  banda(FIN, C, 8.4, 10.3, 0.18, 'liso', BL);

  // ---------- Fourth floor: continuous glazed ribbon ----------
  banda(0, C, 10.3, 11.7, 0.18, 'liso', BL);
  banda(0, 0.3, 11.7, 13.1, 0.18, 'liso', BL);
  franja(0.3, 1.5, 11.7, 12.65, 13.05, 0.6, VID);
  banda(1.5, 1.7, 11.7, 13.1, 0.18, 'liso', BL);
  franja(1.7, B + 3.6, 11.7, 13.1, 13.1, 0.8, 0x5d6a72);
  banda(1.7, B + 3.6, 12.72, 12.77, 0.2, 'metal', MAR);
  banda(B + 3.6, C, 11.7, 13.1, 0.18, 'liso', BL);

  // ---------- Roof ----------
  banda(0, C, 13.1, 13.3, 0.05, 'liso', 0xc4c5c3);
  repisa(0, C, 13.1, 0.05, 0.32, 'liso', 0xb4b5b3);
  const c = cortes(0, B);
  const zz = z => 0.35 + (z - 0.15) * (18.75 / 18.95);
  for (let i = 0; i < c.length - 1; i++) {
    const a = pt(c[i], 0.05, 13.3), b = pt(c[i + 1], 0.05, 13.3);
    cuad(a, b, [7.1, 13.3, zz(b[2])], [7.1, 13.3, zz(a[2])], 'concreto', 0xa3a29d);
  }
  // Stair head and blue water tanks towards the back
  caja(3.8, 6.9, 13.25, 14.75, 13.2, 16.6, 'liso', BL);
  caja(3.7, 7.0, 14.75, 14.9, 13.1, 16.7, 'concreto', 0xb5b4af);
  ventana('izq', 14.2, 15.5, 13.75, 14.5, 3.8, { vidrio: VID, marco: MAR, nx: 2 });
  for (const x of [2.2, 3.6, 5.0]) {
    caja(x, x + 0.95, 13.25, 14.15, 17.4, 18.35, 'liso', 0x2a5fa8);
    caja(x + 0.25, x + 0.7, 14.15, 14.27, 17.65, 18.1, 'liso', 0x234f8c);
  }

  // ---------- Back facade ----------
  for (const [y0, y1, yg] of [[4.7, 6.3, 6.75], [8.4, 9.85, 10.3], [11.6, 12.6, 13.0]]) {
    for (const [a, b] of [[1.3, 3.5], [4.4, 6.6]]) {
      ventana('fondo', a, b, y0, y1, 19.1, { vidrio: VID, marco: MAR, nx: 3 });
      pano('fondo', a, b, y1 + 0.03, yg, 19.13, 'liso', VE);
    }
  }
  pano('fondo', 1.5, 2.5, 0, 2.2, 19.13, 'metal', 0x5a5d5e);
  ventana('fondo', 4.4, 6.4, 1.2, 2.3, 19.1, { vidrio: VID, marco: MAR, nx: 2 });

  // ---------- Projecting green cross sign ----------
  caja(6.92, 7.06, 7.55, 8.05, -1.4, -0.2, 'liso', VE);
  caja(6.92, 7.06, 7.15, 8.45, -1.02, -0.58, 'liso', VE);
  aviso('izq', -1.38, -0.22, 7.62, 7.98, 6.9, 'DROGUERIA', { fondo: VE, tinta: 0xffffff });
  aviso('der', -1.38, -0.22, 7.62, 7.98, 7.08, 'DROGUERIA', { fondo: VE, tinta: 0xffffff });
  caja(6.96, 7.02, 7.2, 7.26, -0.7, 0.6, 'metal', 0x2b2d2e);
  caja(6.96, 7.02, 8.34, 8.4, -0.7, 0.6, 'metal', 0x2b2d2e);
}
