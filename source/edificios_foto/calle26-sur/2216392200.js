export const medidas = { ancho: 10.1, fondo: 16.6, alto: 11.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 16.6;
  const LAD = 0x9a5b43, LAD2 = 0xa06a56, ROJO = 0x9c4733, ROJO2 = 0x8a3d2c;
  const NEGRO = 0x17161a, REJA = 0x24232a, MARCO = 0x1b1a1c;
  const P = 0.12;   // upper brick plane
  const G = 0.55;   // ground floor pier plane
  const R = 0.78;   // ground floor doors plane

  // ---------- Main volumes ----------
  caja(0, W, 0, 2.42, R, D, 'ladrillo', LAD);
  caja(0, W, 2.4, 10.6, P, D, 'ladrillo', LAD);
  // soffit of the overhang
  cuad([0, 2.395, P], [W, 2.395, P], [W, 2.395, R + 0.02], [0, 2.395, R + 0.02], 'liso', 0x6e3a2c);

  // ---------- Horizontal bands ----------
  caja(0, W, 2.4, 2.76, 0, P + 0.05, 'liso', ROJO);
  caja(0, 9.72, 5.1, 5.45, 0.04, P + 0.05, 'liso', ROJO);
  caja(0, 9.72, 7.8, 8.15, 0.04, P + 0.05, 'liso', ROJO);
  // roof edge beam
  caja(0, W, 10.42, 10.88, -0.12, 0.35, 'liso', ROJO);
  caja(0, W, 10.88, 10.95, -0.17, 0.4, 'liso', ROJO2);

  // ---------- Faded brick below the windows ----------
  const manchas = [
    [1.6, 3.6, 2.9, 3.45], [3.9, 6.6, 2.85, 3.4], [7.0, 9.2, 2.9, 3.4],
    [3.9, 6.3, 5.6, 6.15], [6.9, 9.0, 5.65, 6.1],
    [4.6, 6.6, 8.25, 8.7], [6.9, 8.7, 8.35, 8.75]
  ];
  for (const m of manchas) pano('frente', m[0], m[1], m[2], m[3], P - 0.008, 'ladrillo', LAD2);

  // ---------- Upper windows ----------
  const f = { marco: MARCO, grosor: 0.06, saliente: 0.06 };
  const grande = (a0, a1, y0, y1, vidrio) =>
    ventana('frente', a0, a1, y0, y1, P - 0.012, { ...f, vidrio });
  const lateral = (a0, a1, y0, y1, vidrio) => {
    const t = y1 - 0.36;
    ventana('frente', a0, a1, y0, t, P - 0.012, { ...f, vidrio });
    ventana('frente', a0, a1, t, y1, P - 0.012, { ...f, vidrio: 0x39424a });
  };
  const alfeizar = (a0, a1, y) =>
    caja(a0 - 0.08, a1 + 0.08, y - 0.13, y, -0.07, P + 0.04, 'liso', ROJO);

  const pisos = [
    { y0: 3.73, y1: 5.04, a: 0x59636a, b: 0xaeb3a8, c: 0x9da69f },
    { y0: 6.38, y1: 7.72, a: 0xaaa9a8, b: 0x9a9fb4, c: 0xb3b4bd },
    { y0: 8.97, y1: 10.27, a: 0x565d63, b: 0x8f8796, c: 0x5d666f }
  ];
  pisos.forEach((q, k) => {
    // wide left window: narrow - large - narrow
    lateral(0.34, 0.76, q.y0, q.y1, 0x59626a);
    grande(0.76, 2.64, q.y0, q.y1, q.a);
    lateral(2.64, 3.06, q.y0, q.y1, k === 1 ? 0x8d9092 : 0x6d757a);
    alfeizar(0.34, 3.06, q.y0);
    // centre window: large - narrow
    grande(4.21, 5.45, q.y0, q.y1, q.b);
    lateral(5.45, 5.88, q.y0, q.y1, k === 0 ? 0x7d858a : 0x777783);
    alfeizar(4.21, 5.88, q.y0);
    // right window: narrow - large
    lateral(7.04, 7.44, q.y0, q.y1, 0x7c858d);
    grande(7.44, 8.8, q.y0, q.y1, q.c);
    alfeizar(7.04, 8.8, q.y0);
  });
  // horizontal blinds, second floor
  for (let i = 0; i < 6; i++) {
    const y = 3.88 + i * 0.18;
    pano('frente', 4.29, 5.37, y, y + 0.05, P - 0.03, 'liso', 0xc4c7bb);
  }
  for (let i = 0; i < 4; i++) {
    const y = 4.3 + i * 0.17;
    pano('frente', 7.52, 8.72, y, y + 0.05, P - 0.03, 'liso', 0xbcc2b9);
  }
  // half-drawn curtain, third floor right
  pano('frente', 7.95, 8.5, 6.46, 7.64, P - 0.03, 'liso', 0xc9c9cf);
  // small wall lamp
  caja(1.42, 1.56, 3.28, 3.42, 0, P + 0.02, 'liso', 0xd8d4ca);

  // ---------- Downpipe / column on the right edge ----------
  caja(9.78, 9.98, 2.4, 10.95, -0.06, P + 0.05, 'metal', 0x8b4f39);
  caja(9.8, 9.96, 0, 2.42, G - 0.12, G + 0.05, 'metal', 0x8b4f39);
  caja(9.5, 9.53, 2.76, 10.42, 0.08, P + 0.02, 'liso', 0x3a2a26);
  // thin grey pipe on the left edge
  caja(0.02, 0.1, 2.76, 10.42, 0.03, P + 0.02, 'metal', 0x8d979f);

  // ---------- Ground floor piers ----------
  const pilar = (a0, a1) => caja(a0, a1, 0, 2.42, G, R + 0.05, 'ladrillo', LAD);
  pilar(0, 0.26);
  pilar(3.05, 3.4);
  pilar(5.9, 6.22);
  pilar(9.7, W);

  // ---------- Barred window with meter boxes ----------
  caja(0.26, 2.02, 0, 0.62, G + 0.04, R + 0.05, 'ladrillo', LAD);
  caja(0.26, 2.05, 0.62, 0.75, G - 0.06, R + 0.05, 'liso', ROJO);
  ventana('frente', 0.26, 2.02, 0.75, 2.4, R - 0.03, { vidrio: 0x252a30, marco: NEGRO, nx: 2, ny: 1 });
  for (let i = 0; i <= 14; i++) {
    const x = 0.3 + i * 0.118;
    caja(x, x + 0.022, 0.75, 2.4, G + 0.06, G + 0.082, 'metal', REJA);
  }
  for (const y of [0.78, 1.3, 1.85, 2.34])
    caja(0.26, 2.02, y, y + 0.035, G + 0.05, G + 0.09, 'metal', REJA);
  caja(0.72, 1.86, 0.1, 0.54, G + 0.01, G + 0.08, 'metal', 0x26242a);
  for (let i = 0; i < 4; i++) {
    const x = 0.8 + i * 0.26;
    pano('frente', x, x + 0.19, 0.25, 0.46, G, 'liso', 0x77777a);
    pano('frente', x + 0.04, x + 0.15, 0.31, 0.4, G - 0.008, 'liso', 0x252528);
  }

  // ---------- Pedestrian door ----------
  ventana('frente', 2.05, 3.05, 0.05, 2.4, R - 0.03, { vidrio: 0x20252a, marco: NEGRO, grosor: 0.08 });
  caja(2.02, 2.1, 0, 2.42, G + 0.04, R + 0.03, 'metal', NEGRO);
  caja(2.97, 3.05, 0, 2.42, G + 0.04, R + 0.03, 'metal', NEGRO);
  for (let i = 0; i < 7; i++) {
    const x = 2.18 + i * 0.115;
    caja(x, x + 0.025, 0.04, 2.4, G + 0.07, G + 0.095, 'metal', REJA);
  }
  for (const y of [0.04, 0.8, 1.2, 2.3])
    caja(2.1, 2.97, y, y + 0.05, G + 0.06, G + 0.1, 'metal', REJA);
  caja(2.12, 2.24, 1.0, 1.18, G + 0.03, G + 0.1, 'metal', 0x55555a);
  caja(2.05, 3.05, 0, 0.05, G, R + 0.02, 'concreto', 0x77706a);

  // intercom
  caja(3.13, 3.31, 1.28, 1.63, G - 0.04, G + 0.02, 'metal', 0x222226);
  for (let j = 0; j < 4; j++)
    pano('frente', 3.16, 3.28, 1.32 + j * 0.075, 1.36 + j * 0.075, G - 0.048, 'liso', 0xb8b8b8);

  // ---------- Garage doors ----------
  const porton = (a0, a1, hojas, claro) => {
    caja(a0, a1, 0.03, 2.42, R - 0.08, R + 0.03, 'metal', NEGRO);
    caja(a0, a1, 2.3, 2.42, R - 0.14, R, 'metal', REJA);
    const w = (a1 - a0) / hojas;
    for (let h = 0; h < hojas; h++) {
      const x0 = a0 + h * w, x1 = x0 + w;
      caja(x0, x0 + 0.05, 0.03, 2.32, R - 0.13, R - 0.05, 'metal', REJA);
      caja(x1 - 0.05, x1, 0.03, 2.32, R - 0.13, R - 0.05, 'metal', REJA);
      for (const y of [0.05, 1.28])
        caja(x0, x1, y, y + 0.06, R - 0.12, R - 0.05, 'metal', REJA);
      // glazed strip behind bars
      const m = claro ? 0.28 : 0.09;
      pano('frente', x0 + m, x1 - m, 1.4, 2.2, R - 0.09, 'vidrio', claro ? 0x77746c : 0x3b3d40);
      const n = claro ? 5 : 6;
      for (let i = 0; i <= n; i++) {
        const x = x0 + m + (x1 - x0 - 2 * m - 0.03) * i / n;
        caja(x, x + 0.03, 1.36, 2.24, R - 0.12, R - 0.07, 'metal', NEGRO);
      }
      // vertical ribs in the lower sheet
      for (let i = 1; i < 6; i++) {
        const x = x0 + w * i / 6;
        caja(x - 0.01, x + 0.01, 0.11, 1.28, R - 0.095, R - 0.07, 'metal', REJA);
      }
    }
  };
  porton(3.4, 5.9, 2, true);
  porton(6.22, 9.7, 4, false);
  caja(4.42, 4.52, 1.02, 1.22, R - 0.17, R - 0.07, 'metal', 0x8a8a8c);
  caja(7.9, 8.02, 0.98, 1.1, R - 0.17, R - 0.07, 'metal', 0x66666a);

  // ---------- Signs: no parking and number plates ----------
  for (const x of [5.93, 9.72]) {
    caja(x, x + 0.26, 2.06, 2.34, G - 0.16, G + 0.02, 'liso', 0xcfcac4);
    aviso('frente', x + 0.02, x + 0.24, 2.08, 2.32, G - 0.17, 'P', { fondo: 0xe2ddd8, tinta: 0x8f2a28 });
  }
  caja(2.32, 2.66, 2.48, 2.65, -0.025, 0.02, 'liso', 0xd9dad6);
  caja(5.92, 6.18, 2.5, 2.65, -0.025, 0.02, 'liso', 0x77807f);

  // ---------- Roof ----------
  techo(0.15, W - 0.15, 0.4, D - 0.15, 10.62, 'concreto', 0x85807a);
  caja(0, 0.15, 10.58, 10.88, 0.35, D, 'ladrillo', LAD);
  caja(W - 0.15, W, 10.58, 10.88, 0.35, D, 'ladrillo', LAD);
  caja(0.15, W - 0.15, 10.58, 10.88, D - 0.15, D, 'ladrillo', LAD);
  caja(4.6, 5.6, 10.6, 10.85, 7.2, 8.6, 'concreto', 0x8f8b85);
  techo(4.7, 5.5, 7.3, 8.5, 10.87, 'vidrio', 0x7f8f98);

  // ---------- Party walls: exposed slab edges ----------
  for (const y of [2.45, 5.12, 7.82]) {
    pano('izq', P + 0.05, D, y, y + 0.28, -0.0, 'concreto', 0x8c8178);
    pano('der', P + 0.05, D, y, y + 0.28, W, 'concreto', 0x8c8178);
  }

  // ---------- Rear facade (inferred) ----------
  for (const q of pisos) {
    ventana('fondo', 0.9, 3.1, q.y0, q.y1, D - 0.07, { vidrio: 0x5d676e, marco: MARCO, nx: 3, saliente: 0.07 });
    ventana('fondo', 4.5, 5.5, q.y0 + 0.4, q.y1, D - 0.07, { vidrio: 0x7b858a, marco: MARCO, nx: 2, saliente: 0.07 });
    ventana('fondo', 7.0, 9.2, q.y0, q.y1, D - 0.07, { vidrio: 0x5d676e, marco: MARCO, nx: 3, saliente: 0.07 });
    pano('fondo', 0.9, 3.1, q.y0, q.y1, D, 'vidrio', 0x5d676e);
    pano('fondo', 4.5, 5.5, q.y0 + 0.4, q.y1, D, 'vidrio', 0x7b858a);
    pano('fondo', 7.0, 9.2, q.y0, q.y1, D, 'vidrio', 0x5d676e);
  }
  pano('fondo', 4.5, 5.5, 0.02, 2.15, D, 'metal', 0x2a2a2e);
  pano('fondo', 1.0, 3.0, 0.95, 2.15, D, 'vidrio', 0x5d676e);
  pano('fondo', 7.1, 9.1, 0.95, 2.15, D, 'vidrio', 0x5d676e);
}
