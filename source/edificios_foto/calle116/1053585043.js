export const medidas = { ancho: 10, fondo: 18.1, alto: 7.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e5e6, BLANCO2 = 0xd9d8d8, MARRON = 0x6b5138, OCRE = 0x8a7650;
  const TERRA = 0xa8674a, VID = 0x3c464c, REJA = 0xb9b6a8, OSCURO = 0x24211f;
  const PIEDRA = [0x9a9186, 0xb3a999, 0x857d74, 0xa89c88, 0xc0b8aa];

  // ---------- Massing ----------
  caja(0, 10, 0, 3.0, 0.6, 14, 'liso', BLANCO);        // ground floor core
  caja(0, 10, 3.0, 6.2, 0, 14, 'liso', BLANCO);        // upper floor
  caja(0, 10, 0, 3.1, 14, 18.1, 'liso', BLANCO2);      // rear single-storey volume

  // Ground floor front pieces, leaving the entrance and garage recessed
  caja(0, 3.1, 0, 3.0, 0, 0.6, 'liso', BLANCO);
  caja(5.1, 6.0, 0, 3.0, 0, 0.6, 'liso', BLANCO);
  caja(9.7, 10, 0, 3.0, 0, 0.6, 'liso', BLANCO);
  caja(3.1, 5.1, 2.7, 3.0, 0, 0.6, 'liso', BLANCO);
  caja(6.0, 9.7, 2.7, 3.0, 0, 0.6, 'liso', BLANCO);

  // ---------- Parapet and roofs ----------
  caja(0, 10, 6.2, 6.6, 0, 0.2, 'liso', BLANCO);
  caja(0, 10, 6.2, 6.5, 13.8, 14, 'liso', BLANCO2);
  caja(0, 0.2, 6.2, 6.5, 0.2, 13.8, 'liso', BLANCO2);
  caja(9.8, 10, 6.2, 6.5, 0.2, 13.8, 'liso', BLANCO2);
  techo(0.2, 9.8, 0.2, 13.8, 6.22, 'concreto', 0x8c8984);
  techo(0.05, 9.95, 14.05, 18.05, 3.12, 'concreto', 0x918d86);
  // White chimney / vent with cap
  caja(6.35, 6.85, 6.2, 7.03, 1.5, 2.0, 'liso', 0xd2d0cb);
  caja(6.25, 6.95, 7.03, 7.15, 1.4, 2.1, 'concreto', 0xb9b6b0);

  // ---------- Stone-clad bands ----------
  const banda = (y0, y1, filas, sal) => {
    caja(0, 10, y0, y1, -sal, 0, 'concreto', 0x91887c);
    const h = (y1 - y0) / filas;
    for (let j = 0; j < filas; j++) {
      const n = 24, w = 10 / n, d = (j % 2) * w * 0.5;
      for (let i = 0; i < n; i++) {
        const a = i * w + d, b = Math.min(10, a + w - 0.02);
        const s = sal + 0.012 + ((i * 7 + j * 5) % 4) * 0.008;
        caja(a, b, y0 + j * h + 0.008, y0 + (j + 1) * h - 0.008, -s, -sal, 'concreto', PIEDRA[(i * 3 + j * 2 + (i * i) % 7) % 5]);
      }
    }
  };
  banda(6.36, 6.6, 3, 0.06);
  caja(0, 10, 6.29, 6.36, -0.1, 0, 'liso', TERRA);
  banda(2.98, 3.18, 2, 0.1);
  caja(0, 10, 2.91, 2.98, -0.13, 0, 'liso', TERRA);

  // ---------- Staggered security grille ----------
  const reja = (a0, a1, y0, y1, p, nx, ny, color) => {
    const w = (a1 - a0) / nx, h = (y1 - y0) / ny, t = 0.009;
    for (let i = 1; i < nx; i++) {
      const x = a0 + i * w;
      caja(x - t, x + t, y0, y1, p - 0.05, p, 'metal', color);
    }
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < ny; j++) {
        const y = y0 + (j + (i % 2 ? 0.75 : 0.3)) * h;
        caja(a0 + i * w, a0 + (i + 1) * w, y - t, y + t, p - 0.045, p, 'metal', color);
      }
    }
  };

  // ---------- Upper floor windows ----------
  const ventanal = (cortes, y0, y1, celdas) => {
    const n = cortes.length - 1;
    for (let k = 0; k < n; k++) {
      ventana('frente', cortes[k], cortes[k + 1], y0, y1, 0, {vidrio: VID, marco: MARRON, grosor: 0.06, saliente: 0.07});
      reja(cortes[k] + 0.06, cortes[k + 1] - 0.06, y0 + 0.06, y1 - 0.06, 0, celdas[k], 5, REJA);
    }
    caja(cortes[0] - 0.05, cortes[n] + 0.05, y0 - 0.06, y0, -0.11, 0, 'liso', 0x8a624a);
  };
  ventanal([0.6, 1.53, 2.05], 4.5, 5.65, [6, 3]);
  ventanal([2.95, 3.5, 5.1, 5.75], 3.9, 5.62, [3, 9, 4]);
  ventanal([6.5, 7.1, 8.62, 9.45], 3.88, 5.6, [3, 9, 4]);

  // ---------- Ground floor: left barred window ----------
  ventana('frente', 0.15, 2.9, 0.88, 2.65, 0, {vidrio: 0x3a3731, marco: MARRON, grosor: 0.08, saliente: 0.07, nx: 3, ny: 1});
  reja(0.23, 2.82, 0.96, 2.57, 0, 14, 4, OCRE);
  caja(0.05, 3.0, 0.78, 0.88, -0.1, 0, 'liso', TERRA);
  caja(2.94, 3.1, 0, 2.91, -0.05, 0, 'liso', TERRA);
  caja(0, 2.94, 0, 0.1, -0.03, 0, 'liso', 0x9c5a45);

  // ---------- Recessed entrance ----------
  caja(3.1, 5.1, 0, 0.1, 0.02, 0.6, 'liso', 0x9b4a38);
  ventana('frente', 3.15, 3.75, 0.1, 2.65, 0.6, {vidrio: 0x2c2d2d, marco: MARRON, grosor: 0.07, nx: 1, ny: 3});
  ventana('frente', 3.8, 5.0, 0.1, 2.65, 0.6, {vidrio: OSCURO, marco: MARRON, grosor: 0.08, saliente: 0.07});
  for (let i = 1; i < 9; i++) {
    const x = 3.88 + i * 0.1155;
    caja(x - 0.01, x + 0.01, 0.18, 2.57, 0.55, 0.6, 'metal', 0x3d332a);
  }
  for (const y of [0.75, 1.3, 2.35]) caja(3.88, 4.92, y, y + 0.03, 0.545, 0.6, 'metal', 0x3d332a);
  aviso('frente', 4.12, 4.78, 1.72, 1.95, 0.535, 'CALLE 116', {fondo: 0x2a2220, tinta: 0xb5503f});
  caja(4.12, 4.78, 1.71, 1.96, 0.54, 0.6, 'liso', 0x2a2220);
  caja(4.15, 4.33, 2.05, 2.28, 0.54, 0.6, 'liso', 0xe8e8e4);
  caja(4.45, 4.62, 2.08, 2.28, 0.54, 0.6, 'liso', 0x3f9a68);
  caja(3.89, 3.95, 1.1, 1.2, 0.5, 0.6, 'metal', 0xb8b4aa);

  // Utility meter cabinet on the white pier
  caja(5.4, 5.72, 1.65, 2.3, -0.04, 0, 'metal', 0xb9b4a8);
  caja(5.45, 5.67, 2.0, 2.24, -0.055, -0.04, 'metal', 0x4b4a46);
  caja(5.45, 5.67, 1.71, 1.93, -0.055, -0.04, 'metal', 0x8f8b82);

  // ---------- Garage gates: solid base, lattice above ----------
  caja(6.0, 9.7, 0, 2.7, 0.38, 0.6, 'metal', 0x766545);
  const hoja = (a0, a1) => {
    caja(a0, a1, 0.05, 0.75, 0.33, 0.38, 'metal', OCRE);
    caja(a0 + 0.12, a1 - 0.12, 0.17, 0.63, 0.315, 0.33, 'metal', 0x9a8660);
    ventana('frente', a0, a1, 0.75, 2.62, 0.38, {vidrio: 0x34322e, marco: OCRE, grosor: 0.07, saliente: 0.06});
    // diamond lattice, clipped to the opening
    const x0 = a0 + 0.07, x1 = a1 - 0.07, y0 = 0.82, y1 = 2.55, z = 0.335, t = 0.012;
    const H = y1 - y0, paso = 0.19;
    for (let c = x0 - H + paso; c < x1; c += paso) {
      const xa = Math.max(x0, c), xb = Math.min(x1, c + H);
      if (xb - xa < 0.05) continue;
      const ya = y0 + xa - c, yb = y0 + xb - c;
      cuad([xa, ya - t, z], [xb, yb - t, z], [xb, yb + t, z], [xa, ya + t, z], 'metal', 0x9c8a66);
      const ma = x0 + x1 - xa, mb = x0 + x1 - xb;
      cuad([ma, ya - t, z], [mb, yb - t, z], [mb, yb + t, z], [ma, ya + t, z], 'metal', 0x9c8a66);
    }
  };
  hoja(6.05, 6.93);
  hoja(6.95, 7.83);
  hoja(7.87, 8.75);
  hoja(8.77, 9.65);

  // ---------- Facade fittings ----------
  // Floodlight
  caja(0.62, 0.88, 5.97, 6.1, -0.16, 0, 'metal', 0x55565a);
  pano('frente', 0.64, 0.86, 5.985, 6.085, -0.165, 'liso', 0xf4f4ee);
  // Dark spotlights
  for (const x of [2.6, 6.6, 9.15]) {
    caja(x - 0.04, x + 0.04, 5.9, 6.06, -0.08, 0, 'metal', 0x3a3835);
    caja(x - 0.14, x + 0.14, 5.93, 6.02, -0.24, -0.06, 'metal', 0x45423d);
  }
  // Ventilation grilles
  const rejillaVent = (a, y) => {
    caja(a, a + 0.24, y, y + 0.2, -0.02, 0, 'liso', 0xc4c3c1);
    for (let k = 0; k < 4; k++) caja(a + 0.02, a + 0.22, y + 0.025 + k * 0.045, y + 0.04 + k * 0.045, -0.03, -0.02, 'liso', 0x96948f);
  };
  rejillaVent(0.25, 5.3);
  rejillaVent(0.9, 3.3);
  // White rainwater pipe on the right edge
  caja(9.4, 9.88, 6.0, 6.09, -0.1, 0, 'liso', 0xdededc);
  caja(9.79, 9.88, 0, 6.0, -0.19, -0.1, 'liso', 0xd4d4d2);
  caja(9.79, 9.88, 5.95, 6.09, -0.19, -0.1, 'liso', 0xd4d4d2);
  for (const y of [0.6, 2.2, 3.7, 5.2]) caja(9.76, 9.91, y, y + 0.05, -0.2, 0, 'metal', 0xb5b5b2);

  // ---------- Back (inferred) ----------
  ventana('fondo', 0.9, 2.7, 4.1, 5.5, 14, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
  ventana('fondo', 4.4, 5.3, 4.6, 5.5, 14, {vidrio: VID, marco: MARRON, nx: 2, ny: 1});
  ventana('fondo', 7.0, 9.0, 4.1, 5.5, 14, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
  ventana('fondo', 1.0, 3.2, 1.0, 2.4, 18.02, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
  ventana('fondo', 6.8, 9.0, 1.0, 2.4, 18.02, {vidrio: VID, marco: MARRON, nx: 3, ny: 1});
  pano('fondo', 4.5, 5.5, 0, 2.2, 18.1, 'metal', MARRON);
}
