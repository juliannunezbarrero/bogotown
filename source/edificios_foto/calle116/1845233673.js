export const medidas = { ancho: 9.6, fondo: 24.0, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcfc7b6, BLANCO = 0xe4e4e0, GRIS = 0xc3c5c4, LAD = 0x7d5a4b;
  const TEJAS = [0x9a6a50, 0x84594a, 0xa87558, 0x75564a, 0x91654f];
  const TEJAS_OSC = [0x7d6052, 0x6b5349, 0x8b6856, 0x5f4c44, 0x80604f];
  const W = 9.6, ZF = 6, ZB = 15, ZR = 10.5;

  // Clay tile slope: from the eave (y0,z0) up to the top (y1,z1)
  function tejado(x0, x1, y0, z0, y1, z1, filas, paso, cols) {
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', 0x4d3a33);
    const n = Math.max(1, Math.round((x1 - x0) / paso)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + w * 0.07, b = x0 + (i + 1) * w - w * 0.07, m = (a + b) / 2;
      for (let j = 0; j < filas; j++) {
        const t0 = j / filas, t1 = (j + 1) / filas;
        const ya = y0 + (y1 - y0) * t0, yb = y0 + (y1 - y0) * t1;
        const za = z0 + (z1 - z0) * t0, zb = z0 + (z1 - z0) * t1;
        const c = cols[(i * 7 + j * 3 + ((i * j) % 4)) % cols.length];
        cuad([a, ya + 0.02, za], [m, ya + 0.12, za], [m, yb + 0.07, zb], [a, yb, zb], 'liso', c);
        cuad([m, ya + 0.12, za], [b, ya + 0.02, za], [b, yb, zb], [m, yb + 0.07, zb], 'liso', c);
      }
      cuad([a, y0, z0], [m, y0 + 0.12, z0], [b, y0, z0], [m, y0 - 0.02, z0], 'liso', cols[i % cols.length]);
    }
  }

  // ---------- Main two-storey volume ----------
  caja(0, W, 0, 5.8, ZF, ZB, 'concreto', CREMA);

  // Main gabled roof, with the slight ridge step
  const partes = [[0, 5.3, 8.0], [5.3, W, 8.22]];
  for (const [a, b, r] of partes) {
    tejado(a, b, 5.62, 5.45, r, ZR, 7, 0.23, TEJAS_OSC);
    tejado(a, b, 5.62, 15.55, r, ZR, 1, 0.23, TEJAS_OSC);
    caja(a, b, r - 0.06, r + 0.12, ZR - 0.12, ZR + 0.12, 'liso', 0x7a5b4d);
    for (const x of [a + 0.01, b - 0.01])
      cuad([x, 5.78, ZF], [x, r - 0.02, ZR], [x, 5.78, ZB], [x, 5.5, ZR], 'concreto', CREMA);
  }
  // Eaves, gutters and downspouts
  caja(0, W, 5.52, 5.62, 5.5, ZF, 'liso', BLANCO);
  caja(0, W, 5.5, 5.66, 5.38, 5.5, 'metal', 0xdadcda);
  caja(0, W, 5.52, 5.62, ZB, 15.55, 'liso', BLANCO);
  for (const x of [0.35, 5.8, 9.23]) {
    caja(x - 0.05, x + 0.05, 4.0, 5.3, 5.9, ZF, 'metal', BLANCO);
    caja(x - 0.05, x + 0.05, 5.25, 5.53, 5.46, ZF, 'metal', BLANCO);
  }

  // Upper windows: narrow - wide - narrow panes
  const altas = [[1.27, 3.08, 0x8f9896], [3.33, 5.22, 0x929b9a], [6.44, 8.47, 0x747c7b]];
  for (const [a, b, v] of altas) {
    ventana('frente', a, b, 4.1, 5.5, ZF, { vidrio: v, marco: BLANCO, grosor: 0.07, saliente: 0.07 });
    for (const x of [a + 0.33, b - 0.33])
      caja(x - 0.035, x + 0.035, 4.12, 5.48, 5.93, ZF, 'metal', BLANCO);
    caja(a - 0.05, b + 0.05, 4.04, 4.11, 5.88, ZF, 'liso', BLANCO);
  }

  // ---------- Lower tiled eave along the whole facade ----------
  caja(0, W, 3.03, 3.15, 3.85, ZF, 'liso', BLANCO);
  tejado(0, W, 3.24, 3.75, 4.05, ZF, 4, 0.23, TEJAS);
  caja(0, W, 3.03, 3.23, 3.75, 3.87, 'metal', 0xdcdcd4);
  for (const x of [0.01, W - 0.01])
    cuad([x, 3.1, 3.8], [x, 3.24, 3.8], [x, 4.04, ZF], [x, 3.1, ZF], 'liso', CREMA);
  // White flashing on the tiles
  cuad([5.76, 3.38, 3.75], [5.82, 3.38, 3.75], [5.82, 4.14, ZF], [5.76, 4.14, ZF], 'metal', 0xc9c9c3);

  // ---------- Ground floor facade ----------
  pano('frente', 0, 5.75, 0, 3.03, 5.98, 'liso', 0xd9d9d6);
  function porton(a, b, hojas, rendijas) {
    caja(a, b, 0.05, 2.38, 5.9, ZF, 'metal', 0xe3e3e3);
    const w = (b - a) / hojas;
    for (let i = 0; i <= hojas; i++) {
      const x = Math.min(b - 0.02, Math.max(a + 0.02, a + i * w));
      caja(x - 0.015, x + 0.015, 0.05, 2.38, 5.87, 5.9, 'metal', 0xbdbdbd);
    }
    for (const x of rendijas) {
      pano('frente', x - 0.08, x + 0.08, 1.36, 2.28, 5.885, 'vidrio', 0x24282a);
      pano('frente', x - 0.08, x + 0.08, 0.16, 1.24, 5.885, 'vidrio', 0x24282a);
    }
  }
  porton(0.1, 1.35, 4, [0.4, 0.98]);
  porton(2.2, 5.7, 12, [3.19, 3.78, 4.37, 4.97]);
  // Stone-clad strip, door and garden window
  caja(5.75, 6.5, 0, 3.03, 5.92, ZF, 'concreto', 0xb19f7c);
  caja(6.58, 7.12, 0, 2.3, 5.93, ZF, 'liso', 0x5b4a3c);
  pano('frente', 6.7, 7.0, 1.0, 2.15, 5.92, 'vidrio', 0x39403f);
  ventana('frente', 7.35, 9.35, 0.7, 2.75, ZF, { vidrio: 0x59625f, marco: BLANCO, nx: 4, ny: 2 });
  for (let i = 1; i < 14; i++) {
    const x = 7.35 + i * 2 / 14;
    caja(x - 0.01, x + 0.01, 0.7, 2.75, 5.88, 5.95, 'metal', BLANCO);
  }

  // ---------- Front patio: floor and side walls ----------
  caja(0, 5.35, 0, 0.05, 0.2, ZF, 'liso', 0x96594a);
  for (let i = 1; i < 6; i++) techo(0.15, 5.3, i, i + 0.03, 0.056, 'liso', 0xb08a78);
  for (let i = 1; i < 5; i++) techo(i * 1.07, i * 1.07 + 0.03, 0.3, 5.85, 0.057, 'liso', 0xb08a78);
  caja(5.35, 9.6, 0, 0.06, 0.2, ZF, 'liso', 0x5f7340);
  caja(0, 0.14, 0, 1.15, 0.3, ZF, 'ladrillo', LAD);
  caja(0, 0.12, 1.15, 2.55, 0.3, ZF, 'liso', 0xd8d8d2);
  caja(5.3, 5.5, 0, 0.8, 0.3, ZF, 'ladrillo', LAD);
  caja(5.27, 5.53, 0.8, 0.87, 0.3, ZF, 'ladrillo', 0x946c59);
  caja(9.46, 9.6, 0, 1.13, 0.3, ZF, 'ladrillo', LAD);

  // ---------- Street front: brick posts, beam and tiled canopy ----------
  caja(2.24, 2.55, 0, 2.52, 0, 0.35, 'ladrillo', LAD);
  caja(5.24, 5.52, 0, 2.52, 0, 0.35, 'ladrillo', LAD);
  caja(0, 0.12, 0, 2.52, 0.2, 0.35, 'liso', GRIS);
  caja(0, 5.52, 2.5, 2.84, 0, 0.35, 'concreto', GRIS);
  caja(0, 5.52, 2.74, 2.83, -0.28, 0.9, 'concreto', 0xa9a49b);
  tejado(0, 5.52, 2.82, -0.36, 3.06, 0.32, 2, 0.225, TEJAS);
  tejado(0, 5.52, 2.82, 0.98, 3.06, 0.32, 1, 0.225, TEJAS);
  caja(0, 5.52, 3.0, 3.13, 0.23, 0.41, 'liso', 0x7e6048);
  for (const x of [0.01, 5.51])
    cuad([x, 2.82, -0.34], [x, 3.06, 0.32], [x, 2.82, 0.96], [x, 2.76, 0.32], 'concreto', GRIS);
  aviso('frente', 2.44, 2.74, 2.56, 2.7, -0.02, '71-61', { fondo: 0x25282a, tinta: 0xf0f0f0 });

  // White barred gates
  function reja(a, b, y0, y1, z, paso, medios, g) {
    caja(a, b, y1 - g, y1, z - 0.025, z + 0.025, 'metal', BLANCO);
    caja(a, b, y0, y0 + g, z - 0.025, z + 0.025, 'metal', BLANCO);
    caja(a, a + g, y0, y1, z - 0.025, z + 0.025, 'metal', BLANCO);
    caja(b - g, b, y0, y1, z - 0.025, z + 0.025, 'metal', BLANCO);
    for (const y of medios) caja(a, b, y - 0.015, y + 0.015, z - 0.02, z + 0.02, 'metal', BLANCO);
    const n = Math.round((b - a) / paso);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.014, x + 0.014, y0, y1, z - 0.014, z + 0.014, 'metal', 0xe9e9e7);
    }
  }
  reja(0.1, 2.26, 0.04, 2.51, 0.22, 0.14, [0.45, 0.9, 1.65], 0.04);
  reja(2.54, 5.25, 0.04, 2.51, 0.06, 0.14, [0.45, 0.85, 1.65], 0.07);

  // Garden wall with its fence and letter box
  caja(5.5, W, 0, 1.08, 0.02, 0.26, 'ladrillo', LAD);
  caja(5.5, W, 1.08, 1.14, 0, 0.28, 'ladrillo', 0x946c59);
  reja(5.52, W, 1.13, 2.65, 0.14, 0.135, [1.35, 2.15], 0.03);
  caja(5.62, 5.98, 1.13, 1.5, 0.17, 0.42, 'metal', 0xe6e6e2);
  caja(5.59, 6.01, 1.5, 1.56, 0.16, 0.45, 'metal', 0xf0f0ec);

  // ---------- Roof details ----------
  caja(4.76, 4.81, 7.9, 8.42, 10.42, 10.47, 'metal', 0x4a4a4a);
  cuad([4.58, 8.25, 10.34], [4.98, 8.25, 10.34], [4.98, 8.6, 10.5], [4.58, 8.6, 10.5], 'metal', 0x3a3d40);
  caja(8.1, 8.24, 8.1, 8.55, 10.4, 10.54, 'metal', 0x8d8d8a);
  caja(8.05, 8.29, 8.55, 8.62, 10.35, 10.59, 'metal', 0x77777a);

  // ---------- Back facade (inferred) ----------
  ventana('fondo', 0.8, 2.6, 4.0, 5.3, ZB, { vidrio: 0x6d7775, marco: BLANCO, nx: 3 });
  ventana('fondo', 4.0, 5.6, 4.0, 5.3, ZB, { vidrio: 0x6d7775, marco: BLANCO, nx: 2 });
  ventana('fondo', 6.9, 8.7, 4.0, 5.3, ZB, { vidrio: 0x6d7775, marco: BLANCO, nx: 3 });
  ventana('fondo', 4.2, 6.6, 0.1, 2.4, ZB, { vidrio: 0x5d6765, marco: BLANCO, nx: 4 });
  ventana('fondo', 7.4, 8.9, 0.9, 2.3, ZB, { vidrio: 0x5d6765, marco: BLANCO, nx: 2 });

  // Single-storey rear wing and patio walls
  caja(0, 3.35, 0, 2.7, ZB, 23.75, 'concreto', CREMA);
  tejado(0, 3.35, 2.72, 23.8, 3.5, ZB, 1, 0.24, TEJAS_OSC);
  for (const x of [0.01, 3.34])
    cuad([x, 2.68, 23.75], [x, 2.74, 23.75], [x, 3.49, ZB], [x, 2.68, ZB], 'concreto', CREMA);
  ventana('der', 15.6, 17.2, 0.9, 2.2, 3.35, { vidrio: 0x5d6765, marco: BLANCO, nx: 2 });
  ventana('fondo', 0.9, 2.4, 0.9, 2.2, 23.75, { vidrio: 0x5d6765, marco: BLANCO, nx: 2 });
  caja(9.45, W, 0, 2.5, ZB, 18.3, 'ladrillo', 0x9a6a55);
  caja(3.35, W, 0, 2.5, 18.15, 18.3, 'ladrillo', 0x9a6a55);
  caja(3.35, 9.45, 0, 0.05, ZB, 18.15, 'concreto', 0x9b9790);
}
