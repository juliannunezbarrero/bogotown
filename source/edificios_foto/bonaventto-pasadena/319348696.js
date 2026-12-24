export const medidas = { ancho: 9.0, fondo: 21.0, alto: 5.72 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.0, ZB = 13.5, ZW = 20.85;
  const BLANCO = 0xe4e6ea, BLANCO2 = 0xd6d8da, SUCIO = 0x8d8f8d;
  const MADERA = 0x4a2f22, VID = 0x4a5360, VIDOSC = 0x23282c;
  const PORTON = 0x71684f, PORTON2 = 0x5c5441, HIERRO = 0x3a332c;
  const TEJA = 0xa4573f, TEJA2 = 0x7f4030, LOSA = 0x85837e;

  // ---------- Volumes ----------
  caja(0, W, 0, 5.35, 1.0, ZB, 'concreto', BLANCO);
  caja(4.0, W, 0, 5.35, ZB, ZW, 'concreto', BLANCO2);
  // recessed ground floor, leaving the entrance hollow
  caja(0, 3.85, 0, 2.45, 0.6, 1.0, 'concreto', BLANCO);
  caja(5.5, W, 0, 2.45, 0.6, 1.0, 'concreto', BLANCO);
  // overhanging upper floor, with the recess of the balcony window
  caja(0, 6.25, 2.45, 5.35, 0, 1.0, 'concreto', BLANCO);
  caja(8.75, W, 2.45, 5.35, 0, 1.0, 'concreto', BLANCO);
  caja(6.25, 8.75, 2.45, 2.75, 0, 1.0, 'concreto', BLANCO);
  caja(6.25, 8.75, 4.95, 5.35, 0, 1.0, 'concreto', BLANCO);
  caja(6.25, 8.75, 2.75, 4.95, 0.25, 1.0, 'liso', BLANCO2);

  // ---------- Top: white fascia and weathered coping ----------
  caja(0, 6.25, 5.08, 5.62, -0.32, 0.15, 'concreto', 0xd9dbdc);
  caja(0, 6.25, 5.62, 5.70, -0.35, 0.18, 'concreto', SUCIO);
  for (let i = 0; i < 9; i++) {
    const a = 0.3 + i * 0.66;
    pano('frente', a, a + 0.22 + (i % 3) * 0.1, 5.54 - (i % 2) * 0.04, 5.62, -0.325, 'concreto', 0xb4b6b5);
  }
  caja(0.3, 0.4, 5.38, 5.48, -0.45, -0.32, 'metal', 0x242424);
  caja(6.08, 6.18, 5.36, 5.45, -0.42, -0.32, 'metal', 0x242424);
  // clay-tiled eave on the right
  caja(6.25, W, 5.08, 5.28, -0.38, 0, 'concreto', 0xc3c4c3);
  caja(6.25, W, 5.28, 5.64, -0.02, 0.15, 'concreto', BLANCO2);
  inclinado(6.25, W, 5.30, -0.48, 5.62, -0.02, 'ladrillo', TEJA);
  caja(6.25, W, 5.26, 5.30, -0.48, -0.02, 'liso', TEJA2);
  cuad([W, 5.30, -0.48], [W, 5.30, -0.02], [W, 5.62, -0.02], [W, 5.61, -0.03], 'liso', TEJA);
  for (let i = 0; i < 14; i++) {
    const a = 6.27 + i * 0.194;
    cuad([a, 5.33, -0.49], [a + 0.1, 5.33, -0.49], [a + 0.1, 5.66, -0.02], [a, 5.66, -0.02], 'liso', 0xb8674c);
    caja(a, a + 0.1, 5.27, 5.34, -0.52, -0.47, 'liso', TEJA);
  }
  caja(6.25, W, 5.62, 5.70, -0.04, 0.18, 'concreto', SUCIO);

  // ---------- Roof and party-wall parapets ----------
  techo(0.15, W - 0.15, 0.15, ZB, 5.37, 'concreto', LOSA);
  techo(4.15, W - 0.15, ZB, ZW - 0.15, 5.37, 'concreto', LOSA);
  caja(0, 0.15, 5.35, 5.64, 0.15, ZB, 'concreto', BLANCO2);
  caja(W - 0.15, W, 5.35, 5.64, 0.15, ZW, 'concreto', BLANCO2);
  caja(0.15, 4.15, 5.35, 5.64, ZB - 0.15, ZB, 'concreto', BLANCO2);
  caja(4.0, 4.15, 5.35, 5.64, ZB, ZW, 'concreto', BLANCO2);
  caja(4.15, W - 0.15, 5.35, 5.64, ZW - 0.15, ZW, 'concreto', BLANCO2);
  // skylight over the stairs
  caja(4.0, 5.6, 5.35, 5.55, 6.0, 7.6, 'metal', 0x8a8d8f);
  techo(4.08, 5.52, 6.08, 7.52, 5.57, 'vidrio', 0x7f929c);

  // ---------- Upper floor: large timber window ----------
  const madera = { vidrio: VID, marco: MADERA, grosor: 0.08, saliente: 0.07 };
  ventana('frente', 0.35, 0.70, 3.55, 4.95, 0, madera);
  ventana('frente', 0.70, 3.33, 3.55, 4.95, 0, madera);
  ventana('frente', 3.33, 3.72, 3.55, 4.95, 0, madera);
  caja(0.32, 3.78, 3.47, 3.55, -0.12, 0, 'liso', MADERA);
  // half-closed blinds seen in the glass
  pano('frente', 1.98, 3.25, 3.63, 4.87, -0.03, 'vidrio', 0xa39c92);
  for (let i = 0; i < 15; i++) {
    const y = 3.68 + i * 0.08;
    pano('frente', 1.98, 3.25, y, y + 0.018, -0.035, 'liso', 0x8b857d);
  }
  // white star ornament
  {
    const cx = 2.3, cy = 3.84, R = 0.2, r = 0.065, z = -0.045;
    for (let k = 0; k < 5; k++) {
      const t = Math.PI / 2 + k * Math.PI * 2 / 5, d = Math.PI / 5;
      cuad([cx, cy, z],
        [cx + r * Math.cos(t - d), cy + r * Math.sin(t - d), z],
        [cx + R * Math.cos(t), cy + R * Math.sin(t), z],
        [cx + r * Math.cos(t + d), cy + r * Math.sin(t + d), z], 'liso', 0xe6e4dc);
    }
  }

  // small bathroom window
  ventana('frente', 4.55, 5.52, 4.38, 4.95, 0, { vidrio: VIDOSC, marco: MADERA, grosor: 0.06, ny: 2 });
  caja(4.52, 5.58, 4.32, 4.38, -0.1, 0, 'liso', MADERA);

  // downpipe
  caja(4.08, 4.14, 2.72, 5.08, -0.06, 0, 'liso', 0xdfe1e4);
  caja(4.06, 4.20, 2.68, 2.74, -0.08, 0, 'liso', 0xcfd1d3);

  // ---------- Balcony window ----------
  const bal = { vidrio: 0x7d8584, marco: 0x33261f, grosor: 0.06, saliente: 0.06 };
  ventana('frente', 6.25, 7.45, 2.75, 4.95, 0.25, bal);
  ventana('frente', 7.45, 8.75, 2.75, 4.95, 0.25, bal);
  caja(6.2, 8.8, 2.60, 2.72, -0.38, 0, 'concreto', BLANCO2);
  caja(6.2, 8.8, 2.72, 2.76, -0.40, 0, 'ladrillo', 0x8a4f40);
  baranda('frente', 6.25, 8.75, 2.76, -0.34, { alto: 0.82, color: 0x6d6c68, cada: 0.16 });
  baranda('izq', -0.34, 0, 2.76, 6.25, { alto: 0.82, color: 0x6d6c68, cada: 0.16 });
  baranda('der', -0.34, 0, 2.76, 8.75, { alto: 0.82, color: 0x6d6c68, cada: 0.16 });

  // ---------- Garage door: two leaves, glass on top, slatted panels ----------
  const zg = 0.6;
  caja(0.38, 3.5, 0.02, 2.42, zg - 0.05, zg, 'metal', PORTON2);
  rejilla(0.44, 3.44, 0.05, 2.38, 4, 1, (a0, a1) => {
    ventana('frente', a0 + 0.02, a1 - 0.02, 1.92, 2.36, zg - 0.05,
      { vidrio: VIDOSC, marco: PORTON, grosor: 0.05, saliente: 0.04 });
    const filas = [[0.08, 0.68], [0.74, 1.40], [1.46, 1.88]];
    for (const [b0, b1] of filas) {
      pano('frente', a0 + 0.05, a1 - 0.05, b0, b1, zg - 0.06, 'metal', 0x7d745c);
      const n = Math.round((b1 - b0) / 0.085);
      for (let k = 1; k < n; k++) {
        const y = b0 + (b1 - b0) * k / n;
        pano('frente', a0 + 0.05, a1 - 0.05, y - 0.009, y + 0.009, zg - 0.065, 'metal', 0x575040);
      }
    }
  });
  for (const x of [0.38, 1.16, 1.90, 2.66, 3.42]) {
    const g = x === 1.90 ? 0.08 : 0.06;
    caja(x, x + g, 0.02, 2.42, zg - 0.1, zg - 0.05, 'metal', PORTON);
  }
  for (const y of [0.02, 0.68, 1.40, 1.87, 2.36]) {
    caja(0.38, 3.48, y, y + 0.06, zg - 0.09, zg - 0.05, 'metal', PORTON);
  }
  caja(1.88, 1.93, 1.0, 1.22, zg - 0.14, zg - 0.1, 'metal', 0x3b362c);
  pano('frente', 2.98, 3.2, 2.0, 2.2, zg - 0.1, 'liso', 0xc9c99a);

  // meter plate, lamp and vented box on the piers
  caja(0.08, 0.28, 1.25, 1.65, zg - 0.05, zg, 'metal', 0xa9acae);
  pano('frente', 0.11, 0.25, 1.72, 1.82, zg - 0.01, 'liso', 0x34393d);
  caja(3.59, 3.76, 2.03, 2.27, zg - 0.13, zg, 'metal', 0x2f3032);
  caja(3.54, 3.82, 0, 0.75, zg - 0.14, zg, 'liso', 0xdedfde);
  rejilla(3.59, 3.77, 0.24, 0.68, 3, 7, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.01, a1 - 0.01, y0 + 0.012, y1 - 0.012, zg - 0.145, 'liso', 0x4b4d4e);
  });

  // ---------- Recessed entrance ----------
  caja(3.85, 5.5, 0, 0.14, 0.5, 1.0, 'concreto', 0xa9adad);
  caja(3.92, 4.72, 0.14, 2.38, 0.94, 1.0, 'liso', 0x4b2a20);
  rejilla(3.98, 4.66, 0.22, 2.3, 2, 3, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.04, a1 - 0.04, y0 + 0.05, y1 - 0.05, 0.93, 'liso', 0x5d3527);
  });
  ventana('frente', 4.75, 5.46, 0.14, 2.38, 1.0, { vidrio: VIDOSC, marco: HIERRO, grosor: 0.05, ny: 2 });
  // wrought-iron gate
  for (const y of [0.14, 0.8, 1.55, 2.38]) caja(3.85, 5.5, y, y + 0.04, 0.63, 0.67, 'metal', HIERRO);
  for (let i = 0; i <= 12; i++) {
    const x = 3.86 + i * 0.133;
    const g = (i === 0 || i === 7 || i === 12) ? 0.035 : 0.016;
    caja(x, x + g, 0.14, 2.42, 0.635, 0.665, 'metal', HIERRO);
  }
  // scrollwork, simplified as diamond ornaments
  for (let i = 0; i < 5; i++) {
    for (const y of [0.55, 1.18, 1.95]) {
      const x = 4.07 + i * 0.29, s = 0.075, z = 0.625;
      cuad([x - s, y, z], [x, y - s * 1.3, z], [x + s, y, z], [x, y + s * 1.3, z], 'metal', 0x8b8375);
      cuad([x - s * 0.6, y, z - 0.005], [x, y - s * 0.8, z - 0.005], [x + s * 0.6, y, z - 0.005], [x, y + s * 0.8, z - 0.005], 'metal', HIERRO);
    }
  }
  // house number plate
  caja(5.6, 5.86, 1.98, 2.12, zg - 0.02, zg, 'liso', 0x2c3a42);
  pano('frente', 5.63, 5.83, 2.03, 2.07, zg - 0.025, 'liso', 0xd5d8d8);

  // ---------- Ground-floor barred window ----------
  ventana('frente', 6.0, 8.75, 0.95, 2.28, zg, { vidrio: VIDOSC, marco: MADERA, grosor: 0.07, nx: 3 });
  caja(5.95, 8.8, 0.88, 0.95, zg - 0.12, zg, 'ladrillo', 0x8a4f40);
  for (const y of [1.0, 1.6, 2.2]) caja(5.97, 8.78, y, y + 0.03, zg - 0.13, zg - 0.1, 'metal', 0x2b2725);
  for (const x of [5.97, 8.75]) {
    for (const y of [1.0, 2.2]) caja(x, x + 0.03, y, y + 0.03, zg - 0.13, zg, 'metal', 0x2b2725);
  }
  for (let i = 0; i <= 21; i++) {
    const x = 5.97 + i * 0.132;
    caja(x, x + 0.018, 0.95, 2.36, zg - 0.125, zg - 0.105, 'metal', 0x2b2725);
  }

  // ---------- Back and patio elevations (inferred) ----------
  const tras = { vidrio: 0x55636b, marco: 0xd0d2d2, grosor: 0.06 };
  ventana('fondo', 0.7, 3.3, 3.45, 4.85, ZB, { ...tras, nx: 3 });
  ventana('fondo', 0.7, 3.3, 0.1, 2.25, ZB, { ...tras, nx: 3 });
  ventana('fondo', 4.7, 6.3, 3.45, 4.85, ZW, { ...tras, nx: 2 });
  ventana('fondo', 6.9, 8.4, 3.45, 4.85, ZW, { ...tras, nx: 2 });
  ventana('fondo', 4.7, 6.3, 1.0, 2.25, ZW, { ...tras, nx: 2 });
  caja(7.1, 8.0, 0, 2.15, ZW, ZW + 0.04, 'metal', 0x6b6455);
  for (const z of [14.4, 17.6]) {
    ventana('izq', z, z + 1.8, 3.45, 4.85, 4.0, { ...tras, nx: 2 });
    ventana('izq', z, z + 1.8, 1.0, 2.25, 4.0, { ...tras, nx: 2 });
  }
}
