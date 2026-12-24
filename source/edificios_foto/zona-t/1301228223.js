export const medidas = { ancho: 18.6, fondo: 12.6, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 18.6, D = 12.6;
  const NEGRO = 0x303036, NEGRO2 = 0x26262b, MARCO = 0x18181b, VID = 0x39444d, VID2 = 0x242b31;
  const BLANCO = 0xd9dad8, ORO = 0xb99b62, PIEDRA = 0xbd9f73, BORDE = 0xcdb184;
  const XS = 0.7, ZC = 2.4, XC = 3.0, XP = 10.0;
  const G = 2.95, B1 = 4.2, F0 = 5.75, F1 = 6.5, CORE = 6.3;
  const S = 0.15;
  const L = Math.sqrt(2.3 * 2.3 + 2.4 * 2.4);
  const ux = 2.3 / L, uz = -2.4 / L;

  // ---------- main masses ----------
  caja(XC, XP, 0, CORE, 0, D, 'concreto', NEGRO);
  caja(XP, W, 0, CORE, 0, D, 'concreto', 0xa99a80);
  caja(XS, XC, 0, CORE, ZC, D, 'concreto', NEGRO);
  cuad([XS, 0, ZC], [XC, 0, 0], [XC, CORE, 0], [XS, CORE, ZC], 'concreto', NEGRO);
  cuad([XS, CORE, ZC], [XC, CORE, 0], [XC, CORE, ZC], [(XS + XC) / 2, CORE, ZC], 'concreto', 0x55555a);
  techo(XS, W, ZC, D, CORE + 0.01, 'concreto', 0x68686a);
  techo(XC, W, 0, ZC, CORE + 0.01, 'concreto', 0x68686a);

  // ---------- helpers ----------
  // point on the chamfered corner: t left to right, d outwards
  const ch = (t, y, d) => [XS + ux * t + uz * d, y, ZC + uz * t - ux * d];
  const obl = (t0, t1, y0, y1, d0, d1, mat, col) => {
    cuad(ch(t0, y0, d1), ch(t1, y0, d1), ch(t1, y1, d1), ch(t0, y1, d1), mat, col);
    cuad(ch(t0, y0, d0), ch(t0, y0, d1), ch(t0, y1, d1), ch(t0, y1, d0), mat, col);
    cuad(ch(t1, y0, d1), ch(t1, y0, d0), ch(t1, y1, d0), ch(t1, y1, d1), mat, col);
    cuad(ch(t0, y1, d1), ch(t1, y1, d1), ch(t1, y1, d0), ch(t0, y1, d0), mat, col);
    cuad(ch(t0, y0, d0), ch(t1, y0, d0), ch(t1, y0, d1), ch(t0, y0, d1), mat, col);
  };
  const trazo = (P, a, b, c, e, w, d, col) => {
    const dx = c - a, dy = e - b, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad(P(a - nx, b - ny, d), P(c - nx, e - ny, d), P(c + nx, e + ny, d), P(a + nx, b + ny, d), 'liso', col);
  };
  // M monogram with crown, scrolls and the word CANTINA
  const logo = (P, cx, cy, s, d) => {
    const q = (a, b, c, e, w) => trazo(P, cx + a * s, cy + b * s, cx + c * s, cy + e * s, w * s, d, ORO);
    q(-0.34, -0.25, -0.34, 0.3, 0.11);
    q(0.34, -0.25, 0.34, 0.3, 0.11);
    q(-0.34, 0.28, 0, -0.12, 0.11);
    q(0, -0.12, 0.34, 0.28, 0.11);
    q(-0.17, -0.24, 0.17, -0.24, 0.07);
    q(0.17, -0.24, 0.2, -0.05, 0.07);
    q(-0.2, 0.12, 0.2, -0.05, 0.07);
    q(-0.2, 0.12, -0.15, 0.3, 0.07);
    q(-0.15, 0.3, 0.17, 0.3, 0.07);
    q(-0.16, 0.4, 0.16, 0.4, 0.06);
    q(-0.14, 0.4, -0.18, 0.54, 0.05);
    q(0, 0.4, 0, 0.6, 0.06);
    q(0.14, 0.4, 0.18, 0.54, 0.05);
    for (const m of [-1, 1]) {
      q(m * 0.42, -0.24, m * 0.68, -0.12, 0.08);
      q(m * 0.68, -0.12, m * 0.74, 0.12, 0.08);
      q(m * 0.74, 0.12, m * 0.6, 0.28, 0.07);
      q(m * 0.6, 0.28, m * 0.5, 0.14, 0.06);
      q(m * 0.5, 0.14, m * 0.58, 0.02, 0.06);
      q(m * 0.42, -0.08, m * 0.56, -0.06, 0.06);
    }
    const letras = {
      C: [[1, 1, 0, 1], [0, 1, 0, 0], [0, 0, 1, 0]],
      A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.2, 0.35, 0.8, 0.35]],
      N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]],
      T: [[0, 1, 1, 1], [0.5, 1, 0.5, 0]],
      I: [[0.5, 0, 0.5, 1]]
    };
    const w = 'CANTINA';
    for (let i = 0; i < w.length; i++) {
      const x0 = -0.68 + i * 0.2;
      for (const k of letras[w[i]]) {
        q(x0 + k[0] * 0.13, -0.52 + k[1] * 0.14, x0 + k[2] * 0.13, -0.52 + k[3] * 0.14, 0.035);
      }
    }
  };
  // split-face stone cladding on the front
  const tonos = [0xcbb083, 0xa98b60, 0xc4a678, 0xb39468, 0xd2b98e, 0x9f8259];
  const piedra = (x0, x1, y0, y1, z0, z1) => {
    caja(x0, x1, y0, y1, z0, z1, 'concreto', PIEDRA);
    const n = Math.max(1, Math.round((y1 - y0) / 0.15)), h = (y1 - y0) / n;
    for (let j = 0; j < n; j++) {
      const m = Math.max(1, Math.round((x1 - x0) / 0.6)), w = (x1 - x0) / m;
      for (let i = 0; i < m; i++) {
        const k = (i * 7 + j * 5 + ((i * j) % 3)) % 6;
        const o = m > 1 && i < m - 1 && j % 2 ? w * 0.3 : 0;
        pano('frente', x0 + i * w + o, x0 + (i + 0.85) * w + o * 0.4, y0 + j * h + 0.015, y0 + (j + 1) * h - 0.02,
          z0 - 0.012, 'concreto', tonos[k]);
      }
    }
  };

  // ---------- dark front: MEDIO SED ----------
  const xf = 2.94;
  caja(xf, XP, G, B1, -S, 0, 'concreto', NEGRO);
  caja(xf, XP, 0, 0.14, -S, 0, 'concreto', NEGRO2);
  aviso('frente', 3.15, 7.45, 3.22, 3.98, -S - 0.02, 'MEDIO SED', { fondo: NEGRO, tinta: 0xc4a873 });
  // upper piers
  for (const p of [[xf, 3.2], [5.55, 5.8], [7.75, 8.02], [9.8, XP]]) caja(p[0], p[1], B1, F0, -S, 0, 'concreto', NEGRO);
  for (const x of [3.12, 5.55, 5.75, 7.75, 7.96]) caja(x, x + 0.05, B1, F0, -S - 0.03, -S + 0.02, 'liso', BLANCO);
  ventana('frente', 3.2, 5.55, B1, F0 - 0.08, 0, { vidrio: VID, marco: MARCO, grosor: 0.05 });
  ventana('frente', 5.8, 7.75, B1, F0 - 0.08, 0, { vidrio: VID, marco: MARCO, grosor: 0.05 });
  ventana('frente', 8.02, 9.8, B1, F0 - 0.08, 0, { vidrio: VID, marco: MARCO, grosor: 0.05 });
  caja(9.0, 9.05, B1, F0 - 0.08, -0.09, 0, 'liso', BLANCO);
  // ground floor piers and glass
  for (const p of [[xf, 3.12], [5.1, 5.4], [7.68, 7.95], [9.82, XP]]) caja(p[0], p[1], 0, G, -S, 0, 'concreto', NEGRO);
  for (const x of [3.06, 5.1, 5.34, 7.68, 7.9]) caja(x, x + 0.05, 0.1, G, -S - 0.03, -S + 0.02, 'liso', BLANCO);
  ventana('frente', 3.12, 5.1, 0.14, G, 0, { vidrio: VID2, marco: MARCO, nx: 2 });
  ventana('frente', 5.4, 7.68, 0.14, G, 0, { vidrio: VID2, marco: MARCO, nx: 2 });
  ventana('frente', 7.95, 9.82, 0.14, G, 0, { vidrio: VID2, marco: MARCO, nx: 2 });
  for (const x of [8.74, 8.99]) caja(x, x + 0.04, 0.95, 1.45, -0.12, 0, 'metal', ORO);
  // security camera
  caja(8.98, 9.04, 4.02, 4.1, -0.3, -S, 'metal', 0xdddddd);
  caja(8.9, 9.12, 3.94, 4.04, -0.42, -0.24, 'liso', 0xe8e8e8);

  // ---------- stone front: OBSESION VALLENATA ----------
  const BD0 = 3.12, BD1 = 4.15, DT = 2.4;
  piedra(XP, 11.0, 0, DT, -0.2, 0);
  piedra(18.0, W, 0, DT, -0.2, 0);
  piedra(XP, W, DT, BD0, -0.2, 0);
  caja(XP, W, BD0 - 0.05, BD0, -0.25, 0, 'liso', BORDE);
  caja(XP, XP + 0.05, 0, BD0, -0.24, 0, 'liso', BORDE);
  caja(10.96, 11.02, 0, DT, -0.23, 0, 'liso', BORDE);
  caja(XP, W, BD0, BD1, -0.17, 0, 'concreto', NEGRO2);
  aviso('frente', 11.0, 18.35, BD0 + 0.08, BD1 - 0.03, -0.2, 'OBSESION VALLENATA', { fondo: NEGRO2, tinta: 0xc4a873 });
  // entrance door
  ventana('frente', 11.02, 12.3, 0.05, DT, 0, { vidrio: VID2, marco: MARCO, grosor: 0.09 });
  for (const k of [[0.3, 0.14], [0.22, 0.24], [0.1, 0.3]]) {
    pano('frente', 11.66 - k[0], 11.66 + k[0], 1.4 - k[1], 1.4 + k[1], -0.02 - k[1] * 0.02, 'liso', 0x171719);
  }
  caja(12.12, 12.16, 0.9, 1.4, -0.11, 0, 'metal', 0x9a9a9a);
  caja(12.3, 12.5, 0, DT, -0.12, 0, 'liso', MARCO);
  pano('frente', 12.34, 12.46, 1.25, 1.42, -0.13, 'liso', 0xe6e6e6);
  ventana('frente', 12.5, 18.0, 0.4, DT, 0, { vidrio: VID2, marco: MARCO, nx: 4, grosor: 0.05 });
  // upper floor
  piedra(XP, 10.9, BD1, 5.62, -0.2, 0);
  piedra(17.85, W, BD1, 5.62, -0.2, 0);
  caja(XP, XP + 0.05, BD1, F0, -0.24, 0, 'liso', BORDE);
  caja(10.86, 10.92, BD1, 5.6, -0.23, 0, 'liso', BORDE);
  caja(17.83, 17.89, BD1, 5.6, -0.23, 0, 'liso', BORDE);
  ventana('frente', 10.92, 17.83, BD1, 5.5, 0, { vidrio: VID, marco: MARCO, nx: 5, grosor: 0.05 });
  // overhanging stone parapet with slanted soffit
  piedra(XP, W, F0, F1, -0.65, 0);
  inclinado(XP, W, F0, -0.65, 5.48, 0, 'concreto', 0x93774f);
  for (const x of [XP, W]) cuad([x, F0, -0.65], [x, F0, 0], [x, 5.48, 0], [x, 5.62, -0.325], 'concreto', PIEDRA);
  caja(XP, W, F1 - 0.04, F1, -0.68, 0, 'liso', BORDE);

  // stone planter with sansevierias
  caja(12.45, W, 0, 0.42, -0.65, 0, 'concreto', PIEDRA);
  caja(12.42, W, 0.42, 0.48, -0.69, -0.55, 'liso', BORDE);
  techo(12.5, W - 0.05, -0.55, -0.2, 0.425, 'liso', 0x3c3022);
  for (let i = 0; i < 80; i++) {
    const x = 12.62 + i * 0.073, z = -0.5 + (i * 7 % 5) * 0.06, h = 0.4 + (i * 11 % 7) * 0.055;
    const lean = ((i * 5) % 7 - 3) * 0.022;
    cuad([x - 0.04, 0.4, z], [x + 0.04, 0.4, z + 0.03], [x + lean + 0.015, 0.42 + h, z + 0.02], [x + lean - 0.015, 0.42 + h, z],
      'liso', [0x6f8450, 0x8f9d5e, 0x546d3e, 0xa3a869][i % 4]);
  }
  // round projecting sign at the right end
  caja(18.38, 18.42, 3.72, 3.78, -0.4, -0.15, 'metal', 0x222222);
  {
    const cy = 3.75, cz = -0.72, r = 0.36;
    for (const e of [[18.36, r, 0x151517], [18.44, r, 0x151517], [18.352, r * 0.72, ORO], [18.345, r * 0.6, 0x151517]]) {
      const v = [];
      for (let i = 0; i < 12; i++) v.push([e[0], cy + e[1] * Math.sin(i * Math.PI / 6), cz + e[1] * Math.cos(i * Math.PI / 6)]);
      for (let i = 1; i < 11; i += 2) cuad(v[0], v[i], v[i + 1], v[(i + 2) % 12 === 0 ? 11 : i + 2], 'liso', e[2]);
    }
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
      cuad([18.36, cy + r * Math.sin(a), cz + r * Math.cos(a)], [18.44, cy + r * Math.sin(a), cz + r * Math.cos(a)],
        [18.44, cy + r * Math.sin(b), cz + r * Math.cos(b)], [18.36, cy + r * Math.sin(b), cz + r * Math.cos(b)], 'liso', 0x151517);
    }
  }

  // ---------- chamfered corner ----------
  const e = 0.06;
  obl(-e, L + e, G, B1, 0, S, 'concreto', NEGRO);
  obl(-e, L + e, 0, 0.1, 0, S, 'concreto', NEGRO2);
  obl(0.1, L - 0.1, 0.1, G, 0, 0.03, 'vidrio', VID2);
  obl(0.1, L - 0.1, B1, F0, 0, 0.03, 'vidrio', VID);
  for (const y of [[0, G], [B1, F0]]) {
    obl(-e, 0.16, y[0], y[1], 0, S, 'concreto', NEGRO);
    obl(L - 0.16, L + e, y[0], y[1], 0, S, 'concreto', NEGRO);
    obl(0.09, 0.14, y[0], y[1], S - 0.02, S + 0.03, 'liso', BLANCO);
    obl(L - 0.14, L - 0.09, y[0], y[1], S - 0.02, S + 0.03, 'liso', BLANCO);
  }
  for (const t of [0.95, L / 2, L - 0.95]) obl(t - 0.035, t + 0.035, 0.1, G, 0, 0.08, 'liso', MARCO);
  obl(0.16, L - 0.16, 2.3, 2.37, 0, 0.08, 'liso', MARCO);
  obl(L / 2 - 0.03, L / 2 + 0.03, B1, F0, 0, 0.07, 'liso', MARCO);
  for (const t of [L / 2 - 0.14, L / 2 + 0.1]) obl(t, t + 0.04, 0.9, 1.5, 0, 0.12, 'metal', ORO);
  logo(ch, L / 2, 3.56, 0.98, S + 0.025);

  // ---------- left side: SOLO MUSICA POPULAR ----------
  const xw = XS - S, z0 = ZC - 0.06;
  caja(xw, XS, G, B1, z0, D, 'concreto', NEGRO);
  caja(xw, XS, 0, 0.14, z0, D, 'concreto', NEGRO2);
  aviso('izq', 3.0, 12.1, 3.2, 3.98, xw - 0.02, 'SOLO MUSICA POPULAR', { fondo: NEGRO, tinta: 0xc4a873 });
  const paso = (D - ZC) / 4;
  for (let i = 0; i <= 4; i++) {
    const c = ZC + i * paso;
    const a = i === 0 ? z0 : c - 0.14, b = i === 4 ? D : c + 0.14;
    for (const y of [[0, G], [B1, F0]]) {
      caja(xw, XS, y[0], y[1], a, b, 'concreto', NEGRO);
      if (i > 0) caja(xw - 0.03, xw + 0.02, y[0], y[1], a, a + 0.05, 'liso', BLANCO);
      if (i < 4) caja(xw - 0.03, xw + 0.02, y[0], y[1], b - 0.05, b, 'liso', BLANCO);
    }
    if (i < 4) {
      const q = c + 0.14, r = c + paso - 0.14;
      ventana('izq', q, r, B1, F0 - 0.05, XS, { vidrio: VID, marco: MARCO, grosor: 0.05 });
      ventana('izq', q, r, 0.14, G, XS, { vidrio: VID2, marco: MARCO, grosor: 0.05, nx: 2 });
    }
  }

  // planters of the dark part
  const PLT = 0x453831;
  caja(0.08, xw + 0.02, 0, 0.42, 2.75, D, 'concreto', PLT);
  caja(3.25, 7.75, 0, 0.42, -0.62, -S + 0.02, 'concreto', PLT);
  const mata = (x, z, i) => {
    const v = [0x4f7a35, 0x3c6429, 0x6b9444, 0x47702f];
    for (let k = 0; k < 5; k++) {
      const a = k * 1.2566 + i * 0.7, r = 0.15 + ((i + k) % 3) * 0.018, h = 0.32 + ((i * 3 + k * 2) % 5) * 0.07;
      const cx = Math.cos(a), cz = Math.sin(a);
      cuad([x, 0.4, z], [x + cx * r * 0.6 - cz * 0.08, 0.4 + h * 0.75, z + cz * r * 0.6 + cx * 0.08],
        [x + cx * r, 0.4 + h, z + cz * r],
        [x + cx * r * 0.6 + cz * 0.08, 0.4 + h * 0.75, z + cz * r * 0.6 - cx * 0.08], 'liso', v[(i + k) % 4]);
    }
  };
  for (let i = 0; i < 32; i++) mata(0.31, 3.0 + i * 0.295, i);
  for (let i = 0; i < 15; i++) mata(3.5 + i * 0.285, -0.39, i + 3);

  // ---------- continuous overhanging dark fascia ----------
  const inn = [[XS, D], [XS, ZC], [XC, 0], [XP, 0]];
  const out = [[0.05, D], [0.05, 2.14], [2.72, -0.65], [XP, -0.65]];
  for (let i = 0; i < 3; i++) {
    const a = out[i], b = out[i + 1], c = inn[i + 1], d = inn[i];
    cuad([a[0], F0, a[1]], [b[0], F0, b[1]], [b[0], F1, b[1]], [a[0], F1, a[1]], 'concreto', NEGRO);
    cuad([a[0], F0, a[1]], [b[0], F0, b[1]], [c[0], F0, c[1]], [d[0], F0, d[1]], 'liso', NEGRO2);
    cuad([a[0], F1, a[1]], [b[0], F1, b[1]], [c[0], F1, c[1]], [d[0], F1, d[1]], 'liso', 0x3c3c42);
    cuad([d[0], CORE, d[1]], [c[0], CORE, c[1]], [c[0], F1, c[1]], [d[0], F1, d[1]], 'concreto', NEGRO);
  }
  cuad([0.05, F0, D], [XS, F0, D], [XS, F1, D], [0.05, F1, D], 'concreto', NEGRO);
  // rear and right parapets
  caja(XS, W, CORE, F1, D - 0.15, D, 'concreto', 0x77736b);
  caja(W - 0.15, W, CORE, F1, 0, D - 0.15, 'concreto', 0xa99a80);

  // ---------- set-back rooftop volume ----------
  const xr = 2.3;
  caja(xr + 0.25, 9.6, CORE, 7.95, 5.0, D, 'concreto', NEGRO);
  techo(xr + 0.25, 9.6, 5.0, D, 7.96, 'concreto', 0x55555a);
  caja(xr, xr + 0.35, CORE, 8.6, 4.8, 7.6, 'concreto', NEGRO);
  caja(xr + 0.08, xr + 0.35, CORE, 8.35, 7.6, 10.2, 'concreto', 0x34343a);
  caja(xr + 0.16, xr + 0.35, CORE, 8.05, 10.2, D, 'concreto', 0x46464b);
  caja(xr + 0.02, xr + 0.35, CORE, 8.4, 9.95, 10.2, 'concreto', NEGRO2);
  caja(xr + 0.35, 9.7, 7.8, 8.05, 4.85, 5.15, 'concreto', NEGRO);
  ventana('frente', 3.0, 9.3, 6.75, 7.7, 5.0, { vidrio: VID, marco: MARCO, nx: 5 });
  pano('izq', 5.15, 7.25, 6.75, 8.45, xr - 0.015, 'liso', NEGRO2);
  logo((u, y, d) => [xr - d, y, 7.2 - u], 1.0, 7.65, 1.2, 0.035);

  // roof equipment and skylight, stone half
  caja(12.0, 13.2, CORE, 6.95, 8.2, 9.2, 'metal', 0x9b9d9d);
  caja(14.2, 15.0, CORE, 6.85, 8.4, 9.2, 'metal', 0x8b8e8f);

  // ---------- back wall ----------
  for (const x of [2.0, 5.2, 8.4, 11.6, 14.8]) {
    ventana('fondo', x, x + 1.5, 4.3, 5.4, D - 0.07, { vidrio: VID, marco: MARCO, nx: 2 });
  }
}
