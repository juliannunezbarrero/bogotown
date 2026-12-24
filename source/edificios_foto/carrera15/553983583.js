export const medidas = { ancho: 13.3, fondo: 32.0, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xd9d5ca, PIEDRA2 = 0xc9c3b4, TERRA = 0xb9785a, SALMON = 0xd3a385;
  const LADO = 0xbdb6a7, OSCURO = 0x2b2a29, VID = 0x56646b, VIDOSC = 0x343d42;
  const MARCO = 0x6f6a60, ACERO = 0xa5a49c, REJA = 0x8d8058, GRIS = 0x8b8983;

  // ---------- main volumes ----------
  caja(0, 13.3, 3.4, 10.8, 5, 32, 'concreto', LADO);
  caja(0, 4, 3.4, 10.8, 0, 5, 'concreto', PIEDRA);
  caja(10, 13.3, 3.4, 10.8, 0, 5, 'concreto', PIEDRA);
  caja(0, 4, 0, 3.4, 1.2, 32, 'concreto', LADO);
  caja(10, 13.3, 0, 3.4, 0.5, 32, 'concreto', LADO);
  caja(4, 10, 0, 3.4, 11, 32, 'concreto', LADO);
  // roof slab bridging the V-shaped recess
  caja(4, 10, 10.3, 10.8, 0, 5, 'concreto', PIEDRA);
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  soffit(4, 10, 0, 5, 10.29, 0xcfcac0);
  soffit(4, 10, 5, 11, 3.39, 0x8a857b);
  soffit(0, 4, 0, 1.2, 3.39, 0x8a857b);
  soffit(10, 13.3, 0, 0.5, 3.39, 0x8a857b);

  // ---------- V-shaped recess: slabs, splayed walls, railings ----------
  const L = [4, 0], A = [7.2, 3], R = [10, 0];
  const EL = [5.4, 1.3125], ER = [8.9, 1.1786];
  const NL = [0.684, -0.73], NR = [-0.731, -0.682];
  const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const diag = (p, q, y0, y1, n, d, mat, c) => {
    const ax = p[0] + n[0] * d, az = p[1] + n[1] * d;
    const bx = q[0] + n[0] * d, bz = q[1] + n[1] * d;
    cuad([ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az], mat, c);
  };
  const vidrioDiag = (p, q, y0, y1, n, c) => {
    diag(p, q, y0, y1, n, 0.02, 'metal', MARCO);
    const a = mix(p, q, 0.05), m1 = mix(p, q, 0.48), m2 = mix(p, q, 0.52), b = mix(p, q, 0.95);
    diag(a, m1, y0 + 0.07, y1 - 0.07, n, 0.04, 'vidrio', c);
    diag(m2, b, y0 + 0.07, y1 - 0.07, n, 0.04, 'vidrio', c);
  };
  const barandaDiag = (p, q, y, n) => {
    for (let i = 0; i <= 4; i++) {
      const c = mix(p, q, 0.03 + i * 0.235);
      const x = c[0] - n[0] * 0.06, z = c[1] - n[1] * 0.06;
      caja(x - 0.025, x + 0.025, y, y + 0.92, z - 0.025, z + 0.025, 'metal', ACERO);
    }
    [0.2, 0.42, 0.64, 0.87].forEach((h, k) =>
      diag(p, q, y + h, y + h + (k === 3 ? 0.07 : 0.035), n, -0.06, 'metal', ACERO));
  };
  [[3.4, 4.5], [6.9, 7.7]].forEach(([y0, y1]) => {
    diag(L, A, y0, y1, NL, 0, 'concreto', PIEDRA);
    diag(A, R, y0, y1, NR, 0, 'concreto', PIEDRA);
    [[y0, 0x99948a], [y1, 0xaaa499]].forEach(([y, c]) => {
      cuad([4, y, 0], [7.2, y, 3], [7.2, y, 5], [4, y, 5], 'liso', c);
      cuad([7.2, y, 3], [10, y, 0], [10, y, 5], [7.2, y, 5], 'liso', c);
    });
    barandaDiag(EL, A, y1, NL);
    barandaDiag(A, ER, y1, NR);
  });
  [[4.5, 6.9], [7.7, 10.3]].forEach(([y0, y1], k) => {
    diag(L, EL, y0, y1, NL, 0, 'concreto', PIEDRA);
    diag(ER, R, y0, y1, NR, 0, 'concreto', PIEDRA);
    cuad([5.4, y0, EL[1]], [5.4, y0, 5], [5.4, y1, 5], [5.4, y1, EL[1]], 'concreto', PIEDRA2);
    cuad([8.9, y0, ER[1]], [8.9, y0, 5], [8.9, y1, 5], [8.9, y1, ER[1]], 'concreto', PIEDRA2);
    vidrioDiag(mix(L, EL, 0.08), mix(L, EL, 0.95), y0 + 0.35, y1 - 0.15, NL, VID);
    // set-back shopfronts behind the balconies
    ventana('frente', 5.5, 8.8, y0 + 0.05, y0 + 2.15, 5,
      { vidrio: VIDOSC, marco: MARCO, nx: 4, ny: 1 });
    ventana('der', 2.0, 4.7, y0 + 0.05, y0 + 2.1, 5.4, { vidrio: VIDOSC, marco: MARCO, nx: 3 });
    ventana('izq', 2.0, 4.7, y0 + 0.05, y0 + 2.1, 8.9, { vidrio: VIDOSC, marco: MARCO, nx: 3 });
    if (k === 0) {
      // dark poster on the right splay
      diag(mix(ER, R, 0.06), mix(ER, R, 0.9), 4.75, 6.75, NR, 0.03, 'liso', 0x37302f);
      diag(mix(ER, R, 0.25), mix(ER, R, 0.7), 5.1, 6.4, NR, 0.045, 'liso', 0x6b5a52);
    } else {
      // purple sign on the right splay
      diag(mix(ER, R, 0.08), mix(ER, R, 0.92), 8.0, 9.35, NR, 0.03, 'liso', 0x54235f);
      diag(mix(ER, R, 0.22), mix(ER, R, 0.78), 8.8, 8.95, NR, 0.045, 'liso', 0xe2d5e6);
      diag(mix(ER, R, 0.3), mix(ER, R, 0.7), 8.45, 8.6, NR, 0.045, 'liso', 0xe2d5e6);
    }
  });
  aviso('frente', 5.8, 7.4, 6.25, 6.55, 4.92, 'RESTAURANTE', { fondo: 0x2f2b29, tinta: 0xe9e3d6 });

  // ---------- wing windows, salmon spandrels ----------
  [[1.95, 3.92], [10.08, 11.95]].forEach(([a, b]) => {
    caja(a, b, 7.05, 8.0, -0.05, 0.05, 'liso', SALMON);
    ventana('frente', a, b, 4.95, 7.05, 0, { vidrio: VID, marco: MARCO, nx: a < 5 ? 2 : 1, ny: 1 });
    ventana('frente', a, b, 8.0, 10.1, 0, { vidrio: 0x7c8a90, marco: MARCO, nx: a < 5 ? 2 : 1, ny: 1 });
    caja(a - 0.05, b + 0.05, 4.85, 4.95, -0.1, 0.05, 'concreto', PIEDRA2);
  });
  aviso('frente', 2.05, 3.82, 5.95, 6.92, -0.08, 'YAGO', { fondo: 0xe6eceb, tinta: 0x6d8c94 });
  aviso('frente', 2.05, 3.82, 5.68, 5.95, -0.08, 'SALON DE BELLEZA', { fondo: 0xe6eceb, tinta: 0x6d8c94 });
  aviso('frente', 10.16, 10.95, 8.08, 8.95, -0.08, 'ASTRO NAILS', { fondo: 0x64267a, tinta: 0xffffff });

  // shopping centre name on the stone wall
  ['CENTRO', 'COMERCIAL', 'CHICO', 'CENTRO'].forEach((t, i) =>
    aviso('frente', 0.25, 1.65, 5.45 - i * 0.38, 5.8 - i * 0.38, -0.025, t, { fondo: 0xd9d5ca, tinta: 0x3b3835 }));

  // fine joints of the stone cladding
  for (let y = 4.6; y < 10.4; y += 0.72) {
    pano('frente', 12.05, 13.28, y, y + 0.02, -0.012, 'liso', 0xb7b1a4);
    if (y > 6) pano('frente', 0.02, 1.85, y, y + 0.02, -0.012, 'liso', 0xb7b1a4);
  }
  pano('frente', 12.66, 12.68, 4.2, 10.5, -0.012, 'liso', 0xb7b1a4);

  // ---------- stepped terracotta mouldings above the ground floor ----------
  for (let i = 0; i < 5; i++) {
    const s = 0.08 + i * 0.065, y = 3.0 + i * 0.19;
    caja(0, 4.0, y, y + 0.15, -s, 0.1, 'liso', TERRA);
    caja(0, 4.0, y + 0.15, y + 0.19, -s + 0.05, 0.1, 'liso', 0x8f5842);
    caja(10, 13.3, y, y + 0.15, -s * 0.6, 0.1, 'liso', TERRA);
    caja(10, 13.3, y + 0.15, y + 0.19, -s * 0.6 + 0.03, 0.1, 'liso', 0x8f5842);
  }

  // ---------- left ground floor: gated parking entrance ----------
  caja(0, 0.45, 0, 3.4, 0, 1.2, 'concreto', PIEDRA2);
  caja(3.4, 4.0, 0, 3.4, 0, 1.2, 'concreto', PIEDRA2);
  pano('frente', 0.45, 3.4, 0, 3.38, 1.17, 'liso', OSCURO);
  [0.08, 1.35, 2.5].forEach(y => caja(0.45, 3.4, y, y + 0.07, 0.2, 0.27, 'metal', REJA));
  for (let i = 0; i <= 18; i++) {
    const x = 0.47 + i * 0.16, w = i % 6 === 0 ? 0.07 : 0.035;
    caja(x, Math.min(x + w, 3.4), 0, 2.57, 0.2, 0.25, 'metal', REJA);
  }
  caja(0.45, 3.4, 2.55, 3.0, 0.18, 0.28, 'liso', 0xcfc8b8);
  aviso('frente', 0.7, 3.15, 2.78, 2.98, 0.16, 'PROHIBIDO ESTACIONAR', { fondo: 0xa8322b, tinta: 0xffffff });
  aviso('frente', 0.7, 3.15, 2.57, 2.78, 0.16, 'CENTRO COMERCIAL', { fondo: 0xe8e4da, tinta: 0x3a3532 });

  // ---------- right ground floor: Claro shop ----------
  caja(9.5, 10.05, 0, 3.4, 0, 0.6, 'concreto', 0xcdc8ae);
  caja(13.0, 13.3, 0, 3.4, 0, 0.5, 'concreto', PIEDRA2);
  pano('frente', 10.05, 13.0, 0, 3.38, 0.48, 'liso', OSCURO);
  ventana('frente', 10.1, 11.0, 0.1, 2.4, 0.46, { vidrio: VIDOSC, marco: 0x9a9a98 });
  ventana('frente', 11.0, 12.1, 0.9, 2.4, 0.46, { vidrio: 0x59676c, marco: 0x9a9a98, nx: 2, ny: 2 });
  caja(11.0, 12.1, 0, 0.9, 0.15, 0.5, 'liso', 0xb9b6ae);
  ventana('frente', 12.1, 12.95, 0.05, 2.4, 0.46, { vidrio: VIDOSC, marco: 0x9a9a98 });
  caja(10.05, 13.0, 2.42, 3.0, 0.02, 0.5, 'liso', 0xc22d27);
  aviso('frente', 10.1, 11.7, 2.45, 2.97, 0.0, 'Claro', { fondo: 0xc22d27, tinta: 0xffffff });
  // awning with coloured stripes and valance
  for (let i = 0; i < 11; i++) {
    const x = 9.95 + i * 0.3, c = i % 2 ? 0xe3b39c : 0xeee9e0;
    cuad([x, 3.65, -0.02], [x + 0.3, 3.65, -0.02], [x + 0.3, 3.0, -1.1], [x, 3.0, -1.1], 'liso', c);
    cuad([x, 3.0, -1.1], [x + 0.3, 3.0, -1.1], [x + 0.3, 2.8, -1.1], [x, 2.8, -1.1], 'liso', c);
  }

  // ---------- central entrance: beam, stairs, ramp and passage ----------
  caja(3.9, 10.05, 3.02, 3.2, 0, 0.14, 'liso', 0xd6d0b4);
  aviso('frente', 6.55, 7.35, 3.04, 3.18, -0.02, 'ENTRADA', { fondo: 0x2f8a57, tinta: 0xffffff });
  for (let i = 0; i < 7; i++) {
    caja(5.35, 9.5, i * 0.15, (i + 1) * 0.15, 0.8 + i * 0.35, 3.25, 'concreto', i % 2 ? 0xaaa594 : 0xb3ae9d);
  }
  caja(9.5, 10, 0, 1.05, 0.6, 3.25, 'concreto', PIEDRA2);
  caja(4, 10, 0, 1.05, 3.25, 11, 'concreto', 0x8f8a80);
  inclinado(4, 5.2, 0.02, 0.3, 1.05, 3.25, 'concreto', 0x9d988b);
  cuad([5.2, 0, 0.3], [5.2, 0, 3.25], [5.2, 1.05, 3.25], [5.2, 0.02, 0.3], 'concreto', PIEDRA2);
  cuad([5.2, 0, 0.3], [5.35, 0, 0.8], [5.35, 1.05, 3.25], [5.2, 1.05, 3.25], 'concreto', PIEDRA2);
  for (let i = 1; i < 10; i++) {
    const t = i / 10, z = 0.3 + 2.95 * t, y = 0.03 + 1.03 * t;
    caja(4.02, 5.2, y - 0.03, y + 0.02, z, z + 0.04, 'liso', 0x77736a);
  }
  // yellowish handrails alongside the ramp
  [4.08, 5.24].forEach(x => {
    for (let i = 0; i < 5; i++) {
      const z = 0.4 + i * 0.68, y = 0.035 * 0 + (z - 0.3) * 0.349;
      caja(x, x + 0.045, Math.max(0, y - 0.05), y + 0.95, z, z + 0.045, 'metal', 0xa99449);
    }
    [0.45, 0.88].forEach(h =>
      cuad([x + 0.02, h + 0.035, 0.4], [x + 0.02, h + 0.985, 3.12],
        [x + 0.02, h + 1.045, 3.12], [x + 0.02, h + 0.095, 0.4], 'metal', 0xa99449));
  });
  // passage: columns, side shops, end wall
  [[4.9, 5.0], [8.6, 5.0], [4.9, 8.2], [8.6, 8.2]].forEach(([x, z]) =>
    caja(x, x + 0.4, 1.05, 3.4, z, z + 0.4, 'concreto', 0xc4bda9));
  ventana('der', 3.6, 10.6, 1.15, 3.0, 4, { vidrio: VIDOSC, marco: MARCO, nx: 5 });
  ventana('izq', 3.6, 10.6, 1.15, 3.0, 10, { vidrio: VIDOSC, marco: MARCO, nx: 5 });
  pano('frente', 4, 10, 1.05, 3.38, 10.97, 'liso', 0x3b3835);
  ventana('frente', 5.2, 8.8, 1.1, 3.0, 10.95, { vidrio: VIDOSC, marco: MARCO, nx: 4 });

  // ---------- parapets, cornices and pediment ----------
  caja(0, 4, 10.8, 11.55, 0, 0.4, 'concreto', PIEDRA);
  caja(10, 13.3, 10.8, 11.55, 0, 0.4, 'concreto', PIEDRA);
  caja(0, 13.3, 10.52, 10.65, -0.1, 0.05, 'liso', SALMON);
  caja(0, 13.3, 10.65, 10.8, -0.2, 0.05, 'liso', TERRA);
  [[0, 4], [10, 13.3]].forEach(([a, b]) => {
    caja(a, b, 11.4, 11.55, -0.1, 0.42, 'liso', SALMON);
    caja(a, b, 11.55, 11.7, -0.2, 0.45, 'liso', TERRA);
  });
  const PX = 7, PY = 12.4;
  [[4, PX], [10, PX]].forEach(([e, m]) => {
    [0, 0.4].forEach(z =>
      cuad([e, 10.8, z], [m, 10.8, z], [m, PY, z], [e, 11.55, z], 'concreto', PIEDRA));
    const banda = (d0, d1, z, c) => {
      cuad([e, 11.55 + d0, z], [m, PY + d0, z], [m, PY + d1, z], [e, 11.55 + d1, z], 'liso', c);
      cuad([e, 11.55 + d0, z], [m, PY + d0, z], [m, PY + d0, 0.45], [e, 11.55 + d0, 0.45], 'liso', c);
      cuad([e, 11.55 + d1, z], [m, PY + d1, z], [m, PY + d1, 0.45], [e, 11.55 + d1, 0.45], 'liso', c);
    };
    banda(-0.15, 0, -0.1, SALMON);
    banda(0, 0.15, -0.2, TERRA);
    cuad([e, 11.55, 0.45], [m, PY, 0.45], [m, PY + 0.15, 0.45], [e, 11.7, 0.45], 'liso', TERRA);
  });

  // ---------- roof ----------
  techo(0.2, 13.1, 0.4, 31.8, 10.83, 'concreto', GRIS);
  caja(0, 0.2, 10.8, 11.3, 0.4, 32, 'concreto', LADO);
  caja(13.1, 13.3, 10.8, 11.3, 0.4, 32, 'concreto', LADO);
  caja(0.2, 13.1, 10.8, 11.3, 31.8, 32, 'concreto', LADO);
  caja(8.8, 12.2, 10.8, 12.4, 19, 23, 'concreto', 0xb0a99b);
  ventana('frente', 9.2, 10.1, 10.9, 12.2, 19, { vidrio: VIDOSC, marco: MARCO });
  // skylight over the inner arcade
  caja(4.6, 8.4, 10.8, 11.1, 9, 16, 'concreto', 0xa39d91);
  inclinado(4.6, 8.4, 11.1, 9, 11.75, 12.5, 'vidrio', 0x71858c);
  inclinado(4.6, 8.4, 11.75, 12.5, 11.1, 16, 'vidrio', 0x71858c);
  [4.6, 8.4].forEach(x =>
    cuad([x, 11.1, 9], [x, 11.1, 16], [x, 11.75, 12.52], [x, 11.75, 12.48], 'metal', ACERO));
  caja(2, 3.4, 10.8, 11.7, 24, 25.4, 'metal', 0x9b9d9c);

  // ---------- rear facade and party walls ----------
  rejilla(0.7, 12.6, 4.3, 10.2, 4, 2, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 32, { vidrio: VID, marco: MARCO, nx: 2 }),
    { margenX: 0.45, margenY: 0.5 });
  ventana('fondo', 1.2, 3.2, 1.0, 2.6, 32, { vidrio: VIDOSC, marco: MARCO, nx: 2 });
  ventana('fondo', 10.0, 12.0, 1.0, 2.6, 32, { vidrio: VIDOSC, marco: MARCO, nx: 2 });
  pano('fondo', 5.8, 7.4, 0, 2.5, 32, 'metal', 0x5d5a55);
  [3.4, 6.95].forEach(y => pano('fondo', 0, 13.3, y, y + 0.2, 32, 'liso', 0xa79f8f));
}
