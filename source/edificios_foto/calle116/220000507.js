export const medidas = { ancho: 17.9, fondo: 33.9, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.9, D = 17, PB = 3.4, H = 2.75, TOP = PB + 4 * H;
  const CREMA = 0xd6cba6, CREMA2 = 0xc6ba95, OCRE = 0xa9714a, LAD = 0x96583f;
  const GRIS = 0xb9b4a6, MARCO = 0xd5d5cf, OSC = 0x2a2d30, VID = 0x46545c, CORT = 0xa9b1b0;

  // ---------- Main volumes ----------
  caja(0, W, PB - 0.35, TOP, 0, D, 'liso', CREMA);
  caja(0, W, 0, PB - 0.35, 1.8, D, 'liso', 0x9b958a);
  // soffit of the recessed ground floor
  cuad([0, PB - 0.36, 0], [W, PB - 0.36, 0], [W, PB - 0.36, 1.8], [0, PB - 0.36, 1.8], 'liso', 0x8f8a7c);
  // party walls closing the arcade
  caja(0, 0.2, 0, PB - 0.35, 0, 1.8, 'ladrillo', LAD);

  // ---------- Pilasters and brick columns ----------
  const pil = [[0, 0.5], [8.3, 8.9]];
  for (const [a, b] of pil) {
    caja(a, b, PB - 0.35, TOP + 0.3, -0.28, 0, 'liso', CREMA);
    caja(a, b, 0, PB - 0.35, -0.28, 0.4, 'ladrillo', LAD);
  }
  // brick pier on the right end
  caja(17.1, W, 0, TOP + 0.75, -0.6, 1.8, 'ladrillo', LAD);
  caja(17.05, W, TOP + 0.75, TOP + 0.85, -0.65, 1.85, 'concreto', 0x9a8f82);

  // ---------- Upper floors, mirrored bays ----------
  const vanos = [
    { a: 0.5, b: 8.3, w: [[0.8, 3.65], [4.05, 8.05]] },
    { a: 8.9, b: 17.1, w: [[9.15, 13.3], [13.75, 16.8]] }
  ];
  vanos.forEach((v, k) => {
    // cream band over the shops
    caja(v.a, v.b, PB - 0.35, PB + 0.1, -0.12, 0, 'liso', CREMA);
    for (let i = 0; i < 4; i++) {
      const y = PB + i * H;
      if (i > 0) {
        caja(v.a, v.b, y - 0.18, y + 0.84, -0.08, 0, 'liso', OCRE);
      }
      // continuous sill
      caja(v.a, v.b, y + 0.84, y + 0.92, -0.14, 0, 'liso', CREMA2);
      v.w.forEach((w, j) => {
        const ancha = w[1] - w[0] > 3.5;
        const y0 = y + 0.92, y1 = y + 2.4;
        ventana('frente', w[0], w[1], y0, y1, -0.02, {
          vidrio: (i * 2 + j + k) % 3 === 0 ? CORT : VID,
          marco: MARCO, grosor: 0.07, saliente: 0.06, nx: ancha ? 3 : 2, ny: 1
        });
        // drawn curtains behind part of some windows
        if ((i + j + k) % 2 === 0) {
          const t = (w[1] - w[0]) / (ancha ? 3 : 2);
          const s = (i + k) % 2 === 0 ? w[0] : w[1] - t;
          pano('frente', s + 0.08, s + t - 0.08, y0 + 0.08, y1 - 0.08, -0.05, 'vidrio', 0xc9cbc4);
        }
      });
    }
  });

  // ---------- Cornice, parapet, roof ----------
  caja(0, 17.1, TOP, TOP + 0.4, -0.12, 0.15, 'liso', CREMA);
  caja(0, 17.1, TOP + 0.4, TOP + 0.5, -0.32, 0.22, 'concreto', 0xa9a18a);
  caja(0, 0.2, TOP, TOP + 0.4, 0.15, D, 'liso', CREMA2);
  caja(W - 0.2, W, TOP, TOP + 0.4, 1.8, D, 'liso', CREMA2);
  caja(0.2, W - 0.2, TOP, TOP + 0.4, D - 0.2, D, 'liso', CREMA2);
  techo(0.2, W - 0.2, 0.15, D - 0.2, TOP + 0.03, 'concreto', 0x8d8a83);
  // set-back rooftop volume
  caja(2.2, 9.2, TOP, TOP + 2.1, 5, 11, 'liso', 0xd9d5c6);
  caja(2.05, 9.35, TOP + 2.1, TOP + 2.25, 4.85, 11.15, 'concreto', 0xa8a398);
  ventana('fondo', 3.2, 5, TOP + 0.9, TOP + 1.7, 11, { vidrio: VID, marco: MARCO, nx: 2 });
  caja(6.8, 7.7, TOP + 0.03, TOP + 2.03, 11, 11.1, 'metal', 0x77787a);
  // TV antenna
  caja(8.4, 8.45, TOP + 2.25, 18.2, 6, 6.05, 'metal', 0x8a8c8e);
  caja(7.8, 9.05, 17.9, 17.94, 6, 6.05, 'metal', 0x8a8c8e);
  caja(8.0, 8.85, 17.6, 17.64, 6, 6.05, 'metal', 0x8a8c8e);

  // ---------- Ground floor: left bay (entrance and stairs) ----------
  caja(0.2, 17.1, 0, 0.12, 0.4, 1.8, 'concreto', 0x9d9a92);
  ventana('frente', 0.6, 3.1, 0.35, 2.55, 1.8, { vidrio: 0x2f3b40, marco: OSC, nx: 2, ny: 1 });
  pano('frente', 0.8, 1.7, 0.8, 1.9, 1.72, 'liso', 0x3d9a98);
  ventana('frente', 3.3, 4.7, 0.12, 2.55, 1.8, { vidrio: 0x263035, marco: 0x55585a, nx: 2, ny: 1 });
  ventana('frente', 4.9, 8.1, 1.25, 2.55, 1.8, { vidrio: 0x2b363b, marco: OSC, nx: 3, ny: 1 });
  caja(0.5, 8.3, 2.6, 3.05, 1.68, 1.8, 'liso', 0x4b4a48);
  // stairs with white side
  for (let s = 0; s < 6; s++) {
    const x0 = 4.9 + s * 0.35;
    caja(x0, s === 5 ? 8.1 : x0 + 0.35, 0, 0.28 + s * 0.17, 0.75, 1.75, 'concreto', 0xb5b1a7);
  }
  cuad([4.9, 0.1, 0.74], [6.65, 0.95, 0.74], [6.65, 1.2, 0.74], [4.9, 0.35, 0.74], 'liso', 0xe2e0d8);
  cuad([4.9, 1.05, 0.76], [6.65, 1.9, 0.76], [6.65, 1.97, 0.76], [4.9, 1.12, 0.76], 'metal', 0xdedede);
  for (let s = 0; s < 6; s++) {
    const x = 4.92 + s * 0.34;
    caja(x, x + 0.04, 0.1, 1.1 + (x - 4.9) * 0.486, 0.75, 0.79, 'metal', 0xdedede);
  }
  baranda('frente', 6.65, 8.1, 1.13, 0.78, { alto: 0.85, color: 0xdedede, cada: 0.25 });

  // ---------- Ground floor: right bay (veterinary shop) ----------
  caja(8.9, 17.1, 2.4, 3.05, 1.62, 1.8, 'liso', 0x30335a);
  aviso('frente', 9.1, 15.2, 2.42, 3.03, 1.6, 'Veterinaria', { fondo: 0x30335a, tinta: 0xe6e8ee });
  ventana('frente', 9.1, 12.1, 0.35, 2.35, 1.8, { vidrio: 0x35454c, marco: OSC, nx: 3, ny: 1 });
  ventana('frente', 12.3, 13.9, 0.12, 2.35, 1.8, { vidrio: 0x29363c, marco: 0x8b8e90, nx: 2, ny: 1 });
  ventana('frente', 14.1, 16.9, 0.35, 2.35, 1.8, { vidrio: 0x35454c, marco: OSC, nx: 2, ny: 1 });
  pano('frente', 14.3, 15.35, 0.8, 1.7, 1.72, 'liso', 0x3fa3a0);
  pano('frente', 9.3, 9.95, 0.6, 1.8, 1.72, 'liso', 0xd8dedc);

  // ---------- Party walls: slab lines ----------
  for (let i = 0; i <= 4; i++) {
    const y = PB + i * H;
    pano('izq', 0, D, y - 0.3, y, -0.0, 'concreto', GRIS);
    pano('der', 1.8, D, y - 0.3, y, W, 'concreto', GRIS);
  }

  // ---------- Rear facade ----------
  for (let i = 0; i < 4; i++) {
    const y = PB + i * H;
    caja(0, W, y - 0.15, y + 0.05, D, D + 0.08, 'concreto', GRIS);
    rejilla(0.6, W - 0.6, y + 0.95, y + 2.35, 5, 1, (a0, a1, y0, y1, c) => {
      // the lower rear wing covers the middle of the first upper floor
      if (i === 0 && c > 0 && c < 4) return;
      const m = c === 2 ? 0.9 : 0.35;
      ventana('fondo', a0 + m, a1 - m, y0, y1, D, {
        vidrio: (i + c) % 3 === 0 ? CORT : VID, marco: MARCO, nx: 2, ny: 1
      });
    }, { margenX: 0, margenY: 0 });
  }
  ventana('fondo', 1, 3.6, 0.9, 2.4, D, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('fondo', 14.3, 16.9, 0.9, 2.4, D, { vidrio: VID, marco: MARCO, nx: 2 });

  // ---------- Low rear wing ----------
  const F = 33.9, h2 = 5.9;
  caja(4.5, 13.4, 0, h2, D, F, 'liso', CREMA2);
  caja(4.5, 13.4, h2, h2 + 0.3, F - 0.2, F, 'concreto', GRIS);
  caja(4.5, 4.7, h2, h2 + 0.3, D, F - 0.2, 'concreto', GRIS);
  caja(13.2, 13.4, h2, h2 + 0.3, D, F - 0.2, 'concreto', GRIS);
  techo(4.7, 13.2, D + 0.1, F - 0.2, h2 + 0.03, 'concreto', 0x8d8a83);
  for (let f = 0; f < 2; f++) {
    const y = f * 2.9 + 0.95;
    for (let c = 0; c < 4; c++) {
      const z = 18.6 + c * 3.8;
      ventana('izq', z, z + 2.2, y, y + 1.4, 4.5, { vidrio: VID, marco: MARCO, nx: 2 });
      ventana('der', z, z + 2.2, y, y + 1.4, 13.4, { vidrio: VID, marco: MARCO, nx: 2 });
    }
  }
}
