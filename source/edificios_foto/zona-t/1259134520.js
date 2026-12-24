export const medidas = { ancho: 15, fondo: 13, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x8f7c57, COL = 0xa39a88, LOSA = 0x6b635a, REPISA = 0x4f3f36;
  const MARMOL = 0xe6e8ea, VETA = 0x4a4d55, VETA2 = 0xa4a8b0, ORO = 0xc1924a;
  const BLANCO = 0xdcdcd8, NEGRO = 0x1d1e21, VID = 0x2b2f33, MARCO = 0xd0d0cb;

  // ---------- upper tower ----------
  const TX = 3.2, TZ = 4.2, TX2 = 14.9, SX = 3.35;
  caja(TX, TX2, 0, 14.8, TZ, 11, 'ladrillo', MURO);
  caja(6, TX2, 0, 14.8, 11, 13, 'ladrillo', MURO);
  caja(SX, 6, 0, 14.2, 11, 13, 'ladrillo', MURO);
  // roof slabs
  caja(2.92, TX2, 14.8, 15.15, 3.92, 11.1, 'concreto', LOSA);
  caja(6, TX2, 14.8, 15.15, 11.1, 13, 'concreto', LOSA);
  caja(3.2, 6, 14.2, 14.4, 11.1, 13, 'concreto', LOSA);
  techo(3.1, 14.8, 4.1, 11, 15.17, 'concreto', 0x77736c);
  techo(6.1, 14.8, 11, 12.9, 15.17, 'concreto', 0x77736c);
  // small antenna
  caja(3.5, 3.54, 14.4, 15.7, 11.3, 11.34, 'metal', 0x444444);
  caja(3.36, 3.68, 15.5, 15.54, 11.3, 11.34, 'metal', 0x444444);

  // columns
  for (const x of [4.05, 6.2, 8.4, 10.55, 12.75, 14.79])
    caja(x - 0.11, x + 0.11, 4, 14.8, TZ - 0.15, TZ + 0.02, 'concreto', COL);
  for (const z of [5.05, 7.05, 9.0, 11.0])
    caja(TX - 0.15, TX + 0.02, 4, 14.8, z - 0.11, z + 0.11, 'concreto', COL);
  caja(SX - 0.08, SX + 0.02, 0, 14.2, 12.84, 13, 'concreto', COL);

  const filas = [
    { y: 5.05, h: 1.5, v: 0x747b80, m: 0xd8aca4 },
    { y: 7.75, h: 1.5, v: 0x34373d, m: MARCO },
    { y: 10.45, h: 1.5, v: 0xb8c1c6, m: MARCO },
    { y: 13.2, h: 1.45, v: 0x8b969c, m: MARCO }
  ];
  function vent(cara, a0, a1, f, p, ancha) {
    const y0 = f.y, y1 = f.y + f.h, w = a1 - a0, g = 0.025;
    ventana(cara, a0, a1, y0, y1, p, { vidrio: f.v, marco: f.m, grosor: 0.06, saliente: 0.05 });
    const barra = (b0, b1, c0, c1) => {
      if (cara === 'frente') caja(b0, b1, c0, c1, p - 0.045, p + 0.01, 'metal', f.m);
      else caja(p - 0.045, p + 0.01, c0, c1, b0, b1, 'metal', f.m);
    };
    const t = y0 + f.h * 0.8;
    barra(a0, a1, t - g, t + g);
    if (ancha) {
      for (const k of [0.23, 0.77]) barra(a0 + w * k - g, a0 + w * k + g, y0, y1);
    }
    // sill ledge and dark lintel line
    if (cara === 'frente') {
      caja(a0 - 0.04, a1 + 0.04, y0 - 0.1, y0, p - 0.14, p + 0.01, 'concreto', REPISA);
      caja(a0 - 0.04, a1 + 0.04, y1, y1 + 0.05, p - 0.07, p + 0.01, 'concreto', 0x7c4a40);
    } else {
      caja(p - 0.14, p + 0.01, y0 - 0.1, y0, a0 - 0.04, a1 + 0.04, 'concreto', REPISA);
      caja(p - 0.07, p + 0.01, y1, y1 + 0.05, a0 - 0.04, a1 + 0.04, 'concreto', 0x7c4a40);
    }
  }
  filas.forEach((f, k) => {
    // main street: corner, window, blank, window, blank, window
    vent('frente', 3.24, 3.9, f, TZ, false);
    vent('frente', 4.2, 6.05, f, TZ, true);
    vent('frente', 8.55, 10.4, f, TZ, true);
    vent('frente', 12.9, 14.64, f, TZ, true);
    // side street: corner, window, banner bay, window
    vent('izq', 4.24, 4.9, f, TX, false);
    vent('izq', 5.2, 6.9, f, TX, true);
    vent('izq', 9.15, 10.85, f, TX, true);
    if (k === 3) vent('izq', 7.2, 8.85, f, TX, true);
    // corner post between the two corner panes
    caja(TX - 0.04, TX + 0.05, f.y, f.y + f.h, TZ - 0.04, TZ + 0.05, 'metal', f.m);
  });
  aviso('frente', 9.15, 9.8, 5.2, 5.75, TZ - 0.06, 'LUX', { fondo: 0x33373b, tinta: 0xd8d8d8 });

  // stair bay small windows
  for (const y of [4.6, 7.2, 9.85, 12.45]) {
    ventana('izq', 11.75, 12.5, y, y + 1.2, SX, { vidrio: 0x3b444a, marco: 0xb9b9b4, grosor: 0.05, ny: 2 });
    caja(SX - 0.12, SX + 0.01, y - 0.09, y, 11.68, 12.57, 'concreto', REPISA);
  }
  // side door to the upper floors
  pano('izq', 12.25, 12.82, 0, 2.2, SX - 0.02, 'metal', 0x2c2a2a);

  // back windows
  rejilla(6.4, 14.6, 4.6, 14.8, 3, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.4, a1 - 0.4, y0 + 0.6, y0 + 1.9, 13 - 0.07, { vidrio: 0x59636a, marco: MARCO, nx: 3 });
    pano('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.5, y0 + 0.58, 12.99 + 0.005, 'concreto', REPISA);
  }, { margenX: 0, margenY: 0 });

  // ---------- LUX TATTOO banner ----------
  caja(3.09, 3.21, 7.3, 12.95, 7.18, 8.87, 'liso', 0x4b5452);
  const bp = 3.075;
  pano('izq', 7.25, 7.28, 7.38, 12.87, bp, 'liso', 0xd5d8d4);
  pano('izq', 8.77, 8.8, 7.38, 12.87, bp, 'liso', 0xd5d8d4);
  pano('izq', 7.25, 8.8, 7.38, 7.41, bp, 'liso', 0xd5d8d4);
  pano('izq', 7.25, 8.8, 12.84, 12.87, bp, 'liso', 0xd5d8d4);
  const bt = { fondo: 0x4b5452, tinta: 0xeeeeea };
  aviso('izq', 7.55, 8.5, 12.35, 12.8, bp, 'LUX', bt);
  aviso('izq', 7.5, 8.55, 12.14, 12.33, bp, 'TATTOO CLUB', bt);
  ['T', 'A', 'T', 'T', 'O', 'O'].forEach((l, i) => {
    const y1 = 12.1 - i * 0.65;
    aviso('izq', 7.6, 8.45, y1 - 0.63, y1, bp, l, bt);
  });
  aviso('izq', 7.55, 8.5, 7.68, 8.16, bp, 'LUX', bt);
  aviso('izq', 7.5, 8.55, 7.46, 7.65, bp, 'TATTOO CLUB', bt);

  // ---------- ground floor restaurant ----------
  const YB = 3.0, YT = 4.25, ZF = 12.2;
  caja(3.47, 14.9, 0, YB, 0.6, ZF, 'liso', 0x3a3735);
  caja(0.5, 3.47, 0, YB, 4.2, ZF, 'liso', 0x3a3735);
  pano('fondo', 0.5, 3.35, 0, YB, ZF + 0.01, 'liso', BLANCO);
  pano('der', 0.6, ZF, 0, YB, 14.91, 'liso', BLANCO);
  // marble fascia
  caja(3.33, 14.9, YB, YT, 0.1, ZF, 'liso', MARMOL);
  caja(0.05, 3.33, YB, YT, 4.12, ZF, 'liso', MARMOL);
  const A0 = [0.05, 4.12], B0 = [3.33, 0.1], A = [0.5, 4.2], B = [3.47, 0.6];
  const q = (a, b, y0, y1, m, c) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  q(A0, B0, YB, YT, 'liso', MARMOL);
  for (const y of [YB, YT])
    cuad([A0[0], y, A0[1]], [B0[0], y, B0[1]], [3.5, y, 0.1], [3.5, y, 4.12], 'liso', MARMOL);
  // flat roof of the restaurant
  techo(3.5, 14.75, 0.3, 4.2, YT + 0.02, 'concreto', 0x8a8a86);
  techo(0.25, 3.2, 4.3, 12.0, YT + 0.02, 'concreto', 0x8a8a86);

  // street-side paths, left to right as seen from the street
  const seg = (P, Q) => {
    const L = Math.sqrt((Q[0] - P[0]) * (Q[0] - P[0]) + (Q[1] - P[1]) * (Q[1] - P[1]));
    const dx = (Q[0] - P[0]) / L, dz = (Q[1] - P[1]) / L;
    return { L, at: (u, o) => [P[0] + dx * u + dz * o, P[1] + dz * u - dx * o] };
  };
  const s1 = seg([0.05, ZF], A0), s2 = seg(A0, B0), s3 = seg(B0, [14.9, 0.1]);
  const lados = [s1, s2, s3];

  // planter
  caja(3.33, 14.9, 0, 0.55, 0.1, 0.6, 'liso', MARMOL);
  caja(0.05, 0.5, 0, 0.55, 4.12, ZF, 'liso', MARMOL);
  q(A0, B0, 0, 0.55, 'liso', MARMOL);
  cuad([A0[0], 0.55, A0[1]], [B0[0], 0.55, B0[1]], [B[0], 0.55, B[1]], [A[0], 0.55, A[1]], 'liso', 0x3d3428);

  // marble veins
  function veta(s, u, y, l, h, g, c) {
    if (u < 0.02 || u + l > s.L - 0.02) return;
    const m = u + l * 0.5, o = 0.012;
    const p = (uu, yy) => { const r = s.at(uu, o); return [r[0], yy, r[1]]; };
    cuad(p(u, y), p(m, y + h * 0.35), p(m, y + h * 0.35 + g), p(u, y + g * 0.3), 'liso', c);
    cuad(p(m, y + h * 0.35), p(u + l, y + h), p(u + l, y + h + g * 0.3), p(m, y + h * 0.35 + g), 'liso', c);
  }
  lados.forEach((s, k) => {
    const n = Math.floor(s.L / 0.62);
    for (let i = 0; i < n; i++) {
      const u = 0.06 + i * 0.62, r = (i * 7 + k * 3) % 5;
      veta(s, u, 0.06 + r * 0.03, 0.5, 0.26, 0.035, i % 3 ? VETA : VETA2);
      if (k === 1) {
        veta(s, u, 3.08 + r * 0.17, 0.58, 0.32, 0.04, i % 3 ? VETA : VETA2);
        veta(s, u + 0.1, 3.08 + ((r + 3) % 5) * 0.17, 0.45, 0.25, 0.025, VETA2);
      } else {
        veta(s, u, 3.03, 0.5, 0.13, 0.03, i % 2 ? VETA : VETA2);
        veta(s, u + 0.08, 4.07, 0.5, 0.13, 0.03, i % 2 ? VETA2 : VETA);
      }
    }
  });
  veta(s3, 0.08, 3.25, 0.6, 0.6, 0.05, VETA);
  veta(s3, 10.2, 3.25, 0.65, 0.55, 0.05, VETA);
  veta(s3, 10.8, 3.4, 0.65, 0.5, 0.04, VETA2);

  // gold lettering and broken-heart logo
  aviso('frente', 4.1, 12.3, 3.22, 4.04, 0.088, 'Corazón Herido', { fondo: MARMOL, tinta: ORO });
  aviso('izq', 4.35, 11.7, 3.22, 4.04, 0.038, 'Corazón Herido', { fondo: MARMOL, tinta: ORO });
  function corazon(s, c, y) {
    const p = (u, yy, o) => { const r = s.at(u, o); return [r[0], yy, r[1]]; };
    for (const d of [-1, 1]) {
      cuad(p(c, y - 0.3, 0.025), p(c + d * 0.36, y + 0.06, 0.025), p(c + d * 0.3, y + 0.22, 0.025), p(c, y + 0.12, 0.025), 'liso', ORO);
      cuad(p(c, y + 0.12, 0.025), p(c + d * 0.3, y + 0.22, 0.025), p(c + d * 0.2, y + 0.28, 0.025), p(c + d * 0.08, y + 0.24, 0.025), 'liso', ORO);
    }
    cuad(p(c - 0.06, y + 0.1, 0.032), p(c + 0.07, y, 0.032), p(c + 0.07, y - 0.03, 0.032), p(c - 0.06, y + 0.06, 0.032), 'liso', NEGRO);
    cuad(p(c + 0.07, y, 0.032), p(c - 0.05, y - 0.1, 0.032), p(c - 0.05, y - 0.13, 0.032), p(c + 0.07, y - 0.03, 0.032), 'liso', NEGRO);
  }
  corazon(s3, 9.4, 3.62);
  corazon(s2, 2.55, 3.62);

  // glazing
  const gl = { vidrio: VID, marco: 0x55565a, grosor: 0.04, saliente: 0.03, nx: 2 };
  const pf = [3.74, 6.44, 9.0, 11.75, 14.6];
  for (let i = 0; i < 4; i++) ventana('frente', pf[i] + 0.25, pf[i + 1] - 0.25, 0.55, YB, 0.59, gl);
  const pl = [4.47, 6.9, 9.4, 11.92];
  for (let i = 0; i < 3; i++) ventana('izq', pl[i] + 0.25, pl[i + 1] - 0.25, 0.55, YB, 0.49, gl);
  q(A, B, 0.5, YB, 'vidrio', VID);
  const sg = seg(A, B);
  q(sg.at(sg.L / 2 - 0.02, 0.02), sg.at(sg.L / 2 + 0.02, 0.02), 0.5, YB, 'metal', 0x55565a);
  for (const u of [0, sg.L - 0.4]) {
    q(sg.at(u, 0.03), sg.at(u + 0.4, 0.03), 0.5, YB, 'liso', BLANCO);
    for (let i = 0; i < 4; i++)
      q(sg.at(u + 0.04 + i * 0.1, 0.045), sg.at(u + 0.07 + i * 0.1, 0.045), 0.5, YB, 'liso', 0xa9aaa8);
  }

  // fluted pillars with globe lamps
  function pilar(frente, c) {
    const b = (a0, a1, y0, y1, d0, d1, m, col) => frente
      ? caja(a0, a1, y0, y1, 0.6 - d1, 0.6 - d0, m, col)
      : caja(0.5 - d1, 0.5 - d0, y0, y1, a0, a1, m, col);
    b(c - 0.26, c + 0.26, 0.4, YB, -0.02, 0.2, 'liso', 0xb4b5b2);
    for (let i = 0; i < 6; i++) {
      const a = c - 0.255 + i * 0.09;
      b(a, a + 0.055, 0.4, YB, 0.19, 0.24, 'liso', BLANCO);
    }
    b(c - 0.02, c + 0.02, 2.2, 2.62, 0.23, 0.27, 'metal', ORO);
    b(c - 0.02, c + 0.02, 2.3, 2.34, 0.23, 0.36, 'metal', ORO);
    b(c - 0.11, c + 0.11, 2.14, 2.3, 0.24, 0.42, 'liso', 0xfaf8f0);
    b(c - 0.075, c + 0.075, 2.09, 2.35, 0.26, 0.4, 'liso', 0xfaf8f0);
  }
  pf.forEach(c => pilar(true, c));
  pl.forEach(c => pilar(false, c));

  // red flowering plants in the planter
  const flor = [0xb8404c, 0xcf5a62, 0x9a2f3c], hoja = [0x3f4a2e, 0x54402f];
  lados.forEach((s, k) => {
    const n = Math.floor((s.L - 0.4) / 0.2);
    for (let i = 0; i <= n; i++) {
      const u = 0.2 + i * 0.2, r = (i * 5 + k * 2) % 7;
      const c = s.at(u, -0.23), h = 0.7 + r * 0.025;
      caja(c[0] - 0.12, c[0] + 0.12, 0.5, h, c[1] - 0.12, c[1] + 0.12, 'liso', hoja[i % 2]);
      const e = s.at(u + (r - 3) * 0.015, -0.17 - (r % 3) * 0.03);
      caja(e[0] - 0.065, e[0] + 0.065, h - 0.09, h + 0.06, e[1] - 0.065, e[1] + 0.065, 'liso', flor[i % 3]);
      if (i % 2) {
        const g = s.at(u + 0.07, -0.1);
        caja(g[0] - 0.04, g[0] + 0.04, 0.5, 0.66, g[1] - 0.04, g[1] + 0.04, 'liso', flor[(i + 1) % 3]);
      }
    }
  });

  // dark ornamental roof vents above the fascia
  for (const [x, z] of [[1.5, 8.0], [7.3, 2.0]]) {
    caja(x - 0.65, x + 0.65, YT, 4.7, z - 0.65, z + 0.65, 'metal', 0x4a4240);
    caja(x - 0.48, x + 0.48, 4.7, 4.95, z - 0.48, z + 0.48, 'metal', 0x5a504c);
    caja(x - 0.3, x + 0.3, 4.95, 5.12, z - 0.3, z + 0.3, 'metal', 0x4a4240);
    caja(x - 0.17, x + 0.17, 5.12, 5.38, z - 0.17, z + 0.17, 'metal', 0x77716c);
    caja(x - 0.04, x + 0.04, 5.38, 5.6, z - 0.04, z + 0.04, 'metal', 0x4a4240);
  }

  // ---------- signs beside the side entrance ----------
  caja(0.35, 0.5, 0, 2.4, ZF - 0.02, 12.88, 'liso', NEGRO);
  const pt = { fondo: NEGRO, tinta: 0xf0eee6 };
  aviso('izq', 12.26, 12.82, 2.16, 2.36, 0.335, 'GOOD', pt);
  'PIERCING'.split('').forEach((l, i) => {
    const y1 = 2.13 - i * 0.255;
    aviso('izq', 12.34, 12.74, y1 - 0.25, y1, 0.335, l, pt);
  });
  function disco(yc, r, col, borde, txt, tinta) {
    const zc = 12.56, k = 0.414;
    const oct = (R, x, c) => {
      const p = (a, b) => [x, yc + b * R, zc + a * R];
      cuad(p(-k, 1), p(k, 1), p(1, k), p(-1, k), 'liso', c);
      cuad(p(-1, k), p(1, k), p(1, -k), p(-1, -k), 'liso', c);
      cuad(p(-1, -k), p(1, -k), p(k, -1), p(-k, -1), 'liso', c);
    };
    caja(0.4, 0.45, yc - 0.03, yc + 0.03, ZF - 0.05, zc + r * 0.9, 'metal', 0x333333);
    oct(r, 0.39, borde);
    oct(r * 0.92, 0.375, col);
    aviso('izq', zc - r * 0.75, zc + r * 0.75, yc - r * 0.3, yc + r * 0.35, 0.36, txt, { fondo: col, tinta });
  }
  disco(2.82, 0.38, 0x25262c, 0xd8d8d8, 'LUX', 0xf2f2f2);
  disco(3.62, 0.34, 0xeeeeea, 0x8a8a86, 'TANTRAS', 0x222222);
}
