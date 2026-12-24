export const medidas = { ancho: 17.0, fondo: 25.2, alto: 23.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xba9169, LAD2 = 0xab8059, GRIS = 0x8d8d8a, SOF = 0xb4aea4;
  const NEGRO = 0x1b1b1e, MARCO = 0x1d1d20;
  const D = 0x2f3d4e, M = 0x65737f, L = 0xa3acb0;
  const W = 17, YS = 4.6, YB = 19.4, ZB = 25.0;
  const PISO = 2.8, V0 = 5.5, VH = 1.95;
  const WALL = 0.4, CORE = 0.65;

  // ---------- main volumes ----------
  caja(0.1, 16.9, YS, YB, CORE, ZB, 'concreto', GRIS);
  caja(0.1, 16.9, 0, YS, 5, ZB, 'concreto', GRIS);
  caja(0.1, 16.9, YB, 21.0, 1.5, ZB, 'concreto', GRIS);
  caja(5.35, 16.95, 0, YS, 2.2, 5, 'ladrillo', LAD);
  caja(0, W, 0, 0.08, 0.02, 5, 'concreto', 0x85807a);
  // portico soffit
  cuad([0, YS, 0], [W, YS, 0], [W, YS, 5], [0, YS, 5], 'liso', SOF);

  // ---------- brick piers, from the ground to the top beam ----------
  const pil = [[0, 0.7], [5.0, 5.6], [11.6, 12.2], [16.4, 17]];
  pil.forEach(([a, b], i) => {
    const borde = i === 0 || i === 3;
    caja(a, b, 0, YB, 0, borde ? 0.95 : 0.7, 'ladrillo', LAD);
  });

  // ---------- upper facade: 3 bays x 5 storeys ----------
  const tramos = [
    { a: 0.7, b: 5.0, v0: 1.25, v1: 4.8 },
    { a: 5.6, b: 11.6, v0: 6.75, v1: 10.35 },
    { a: 12.2, b: 16.4, v0: 12.4, v1: 15.95 }
  ];
  const tonos = [
    [[D, L], [L, M], [L, L]],
    [[D, M], [M, M], [L, M]],
    [[M, L], [M, L], [L, M]],
    [[L, M], [D, D], [D, D]],
    [[M, D], [L, L], [D, L]]
  ];
  tramos.forEach((t, k) => {
    caja(t.a, t.v0, YS, YB, WALL, 0.7, 'ladrillo', LAD);
    caja(t.v1, t.b, YS, YB, WALL, 0.7, 'ladrillo', LAD);
    for (let f = 0; f <= 5; f++) {
      const y0 = f === 0 ? YS : V0 + PISO * (f - 1) + VH;
      const y1 = f === 5 ? YB : V0 + PISO * f;
      caja(t.v0, t.v1, y0, y1, WALL, 0.7, 'ladrillo', LAD);
      if (f > 0) {
        // underside of the lintel
        cuad([t.v0, y0, WALL], [t.v1, y0, WALL], [t.v1, y0, CORE], [t.v0, y0, CORE], 'ladrillo', LAD2);
      }
      if (f < 5) {
        const m = (t.v0 + t.v1) / 2;
        const c = tonos[f][k];
        ventana('frente', t.v0, m, y1, y1 + VH, CORE, { vidrio: c[0], marco: MARCO, grosor: 0.07 });
        ventana('frente', m, t.v1, y1, y1 + VH, CORE, { vidrio: c[1], marco: MARCO, grosor: 0.07 });
      }
    }
    // projecting top beam, between piers
    caja(t.a, t.b, 18.9, YB, 0.08, WALL, 'ladrillo', LAD);
    cuad([t.a, 18.9, 0.08], [t.b, 18.9, 0.08], [t.b, 18.9, WALL], [t.a, 18.9, WALL], 'ladrillo', LAD2);
  });

  // ---------- slanted glazing and brick attic ----------
  caja(0, W, YB, 21.6, 1.3, 1.6, 'ladrillo', LAD);
  caja(0, W, YB, YB + 0.08, 0.1, 1.3, 'metal', 0x4a4c4e);
  const NP = 14, gx0 = 0.2, gx1 = 16.8, paso = (gx1 - gx0) / NP;
  const gy0 = YB + 0.08, gy1 = 20.5, gz0 = 0.2, gz1 = 1.3;
  for (let i = 0; i < NP; i++) {
    const c = i % 5 === 3 ? 0x9aa5aa : (i % 3 === 1 ? 0x4b5a68 : 0x65727a);
    inclinado(gx0 + i * paso, gx0 + (i + 1) * paso, gy0, gz0, gy1, gz1, 'vidrio', c);
  }
  for (let i = 0; i <= NP; i++) {
    const x = Math.min(gx1 - 0.03, Math.max(gx0 + 0.03, gx0 + i * paso));
    inclinado(x - 0.03, x + 0.03, gy0 + 0.03, gz0 - 0.03, gy1 + 0.03, gz1 - 0.03, 'metal', 0x2b2d30);
  }
  caja(gx0, gx1, gy1 - 0.02, gy1 + 0.07, 1.2, 1.3, 'metal', 0x2b2d30);
  [gx0, gx1].forEach(x => {
    cuad([x, gy0, gz0], [x, gy0, gz1], [x, gy1, gz1], [x, gy1 - 0.05, gz1 - 0.05], 'ladrillo', LAD);
  });

  // ---------- roof ----------
  techo(0.3, 16.7, 1.6, 24.8, 21.02, 'concreto', 0x6f6d69);
  caja(0.1, 0.3, 21.0, 21.35, 1.6, ZB, 'concreto', GRIS);
  caja(16.7, 16.9, 21.0, 21.35, 1.6, ZB, 'concreto', GRIS);
  caja(0.3, 16.7, 21.0, 21.35, 24.8, ZB, 'concreto', GRIS);
  caja(6.2, 10.8, 21.0, 23.0, 14, 19, 'concreto', 0x969490);
  ventana('frente', 7.0, 7.9, 21.05, 22.8, 14, { vidrio: 0x3a4046, marco: 0x55585a });
  caja(12.6, 14.4, 21.0, 21.9, 16, 18, 'metal', 0xa0a3a5);
  caja(2.6, 4.6, 21.0, 21.5, 9, 12, 'metal', 0x8b8f92);
  techo(2.7, 4.5, 9.1, 11.9, 21.52, 'vidrio', 0x7f919b);

  // ---------- left bay: open entrance passage ----------
  caja(0.02, 0.35, 0, 1.9, 0.95, 1.9, 'ladrillo', LAD);
  caja(0.02, 0.75, 0, YS, 1.9, 2.5, 'ladrillo', LAD);
  caja(0.02, 0.4, 0, YS, 2.5, 5, 'ladrillo', LAD);
  caja(0.4, 5.35, 0, YS, 4.8, 5, 'ladrillo', LAD2);
  ventana('frente', 2.3, 5.2, 0.08, 2.65, 4.8, { vidrio: 0x24282c, marco: 0x141416, nx: 4, ny: 1, grosor: 0.09 });
  aviso('frente', 2.3, 5.1, 2.8, 3.2, 4.76, 'AGORA PLAZA', { fondo: LAD2, tinta: 0x2a201a });
  ventana('frente', 3.6, 5.15, 3.3, 4.5, 4.8, { vidrio: M, marco: MARCO, nx: 2 });
  caja(0.4, 1.5, 0, 1.1, 3.6, 4.8, 'ladrillo', LAD);

  // ---------- shop 1: Vargas Mateus ----------
  const ZS = 2.2;
  ventana('frente', 5.65, 11.2, 0.28, 2.2, ZS, { vidrio: 0x36424b, marco: MARCO, nx: 4 });
  ventana('frente', 5.65, 11.2, 2.85, 4.55, ZS, { vidrio: 0x4b565e, marco: MARCO, nx: 4 });
  caja(5.6, 11.25, 2.18, 2.87, 2.06, ZS, 'liso', NEGRO);
  aviso('frente', 6.45, 10.4, 2.22, 2.83, 2.03, 'VARGAS MATEUS', { fondo: NEGRO, tinta: 0xf2f2f2 });
  [5.72, 10.5].forEach(x => {
    aviso('frente', x, x + 0.65, 2.3, 2.75, 2.03, 'VM', { fondo: NEGRO, tinta: 0xcfcfcf });
  });
  // posters with suited figures
  const cartel = (a0, a1, y0, y1, fondo) => {
    pano('frente', a0, a1, y0, y1, 2.13, 'liso', fondo);
    const m = (a0 + a1) / 2, h = y1 - y0, z = 2.1;
    const p = (dx0, dx1, f0, f1, c, zz) => pano('frente', m + dx0, m + dx1, y0 + h * f0, y0 + h * f1, zz, 'liso', c);
    p(-0.17, -0.03, 0.06, 0.48, 0x17181c, z);
    p(0.03, 0.17, 0.06, 0.48, 0x17181c, z);
    p(-0.24, 0.24, 0.46, 0.82, 0x17181c, z);
    p(-0.05, 0.05, 0.64, 0.82, 0xe8e8e8, z - 0.02);
    p(-0.08, 0.08, 0.83, 0.95, 0xa98872, z);
  };
  cartel(5.75, 7.0, 0.36, 2.1, 0xb9bbbc);
  cartel(5.75, 7.0, 2.95, 4.45, 0x8f9295);
  aviso('frente', 8.75, 9.75, 3.0, 4.0, 2.12, 'VM', { fondo: 0x8d9499, tinta: 0xe6e6e6 });
  aviso('frente', 10.0, 11.05, 3.3, 4.1, 2.12, 'ALQUILER VENTA', { fondo: 0x59636a, tinta: 0xd0d4d6 });
  // suits on display
  [[7.7, 0x20242c], [8.6, 0x2a2d34], [9.6, 0x4f6e6d], [10.4, 0x59707c]].forEach(([x, c]) => {
    pano('frente', x - 0.2, x + 0.2, 1.0, 1.75, 2.13, 'liso', c);
    pano('frente', x - 0.14, x + 0.14, 0.4, 1.0, 2.13, 'liso', c);
  });

  // ---------- shop 2: Meya Fashion ----------
  ventana('frente', 11.75, 12.6, 0.1, 2.2, ZS, { vidrio: 0x4a555c, marco: 0xc9cbcb });
  ventana('frente', 12.6, 15.4, 0.28, 2.2, ZS, { vidrio: 0x39434a, marco: MARCO, nx: 3 });
  ventana('frente', 11.75, 15.4, 2.8, 4.55, ZS, { vidrio: 0x46525a, marco: MARCO, nx: 3 });
  caja(11.7, 15.45, 2.18, 2.82, 2.06, ZS, 'liso', NEGRO);
  aviso('frente', 12.45, 15.35, 2.23, 2.77, 2.03, 'MEYA FASHION', { fondo: NEGRO, tinta: 0xf0f0f0 });
  aviso('frente', 11.8, 12.35, 2.26, 2.74, 2.03, 'MF', { fondo: NEGRO, tinta: 0xd8d8d8 });
  // dresses: narrow bodice and flared skirt
  const vestido = (x, y, h, c) => {
    const z = 2.12;
    cuad([x - 0.27, y, z], [x + 0.27, y, z], [x + 0.09, y + h * 0.62, z], [x - 0.09, y + h * 0.62, z], 'liso', c);
    cuad([x - 0.09, y + h * 0.62, z], [x + 0.09, y + h * 0.62, z], [x + 0.15, y + h, z], [x - 0.15, y + h, z], 'liso', c);
  };
  vestido(12.95, 0.38, 1.45, 0xb8323f);
  vestido(13.75, 0.38, 1.45, 0xc98287);
  vestido(14.35, 0.38, 1.45, 0x9c3a40);
  vestido(13.55, 2.92, 1.4, 0x4e7f8c);

  // ---------- small shop at the right end ----------
  ventana('frente', 15.85, 16.85, 0.1, 2.1, ZS, { vidrio: 0x3b464d, marco: MARCO, nx: 2 });
  ventana('frente', 15.85, 16.85, 2.8, 4.55, ZS, { vidrio: 0x2c3a44, marco: MARCO });
  caja(15.82, 16.88, 2.12, 2.75, 2.08, ZS, 'liso', 0xd9d8c4);
  aviso('frente', 15.95, 16.75, 3.2, 4.2, 2.11, 'Minutos', { fondo: 0x24505c, tinta: 0xffffff });
  pano('frente', 15.95, 16.3, 0.9, 1.6, 2.12, 'liso', 0x4d8fb5);

  // ---------- left side: grey party wall with a few dark slots ----------
  [1, 2, 4].forEach(f => {
    const y = V0 + PISO * f + 0.3;
    ventana('izq', 10.5, 13.3, y, y + 1.1, 0.1, { vidrio: 0x2d3439, marco: 0x6d6d6a, saliente: 0.04, nx: 2 });
  });
  // slab lines on both party walls
  for (let f = 1; f <= 5; f++) {
    const y = YS + PISO * f;
    pano('izq', 0.95, ZB, y - 0.03, y + 0.03, 0.08, 'concreto', 0x7e7e7b);
    pano('der', 0.95, ZB, y - 0.03, y + 0.03, 16.92, 'concreto', 0x7e7e7b);
  }

  // ---------- back ----------
  rejilla(0.8, 16.2, V0 - 0.4, V0 - 0.4 + PISO * 5, 3, 5, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.8, a1 - 0.8, y0 + 0.4, y0 + 0.4 + 1.8, ZB, {
      vidrio: (i + j) % 3 === 0 ? L : M, marco: MARCO, nx: 2
    });
  });
  ventana('fondo', 2.0, 3.2, 0.05, 2.3, ZB, { vidrio: 0x3a4046, marco: 0x55585a });
  ventana('fondo', 6.6, 10.4, 1.2, 3.0, ZB, { vidrio: M, marco: MARCO, nx: 3 });
  ventana('fondo', 12.0, 15.2, 1.2, 3.0, ZB, { vidrio: M, marco: MARCO, nx: 2 });
}
