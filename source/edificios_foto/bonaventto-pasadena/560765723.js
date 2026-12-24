export const medidas = { ancho: 23.9, fondo: 14.2, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e2da, SOMBRA = 0xd2cdc4, TEJA = 0xa65a3e, TEJA2 = 0x8a4630, TEJA3 = 0xb76a4a;
  const MADERA = 0x6e4132, VIDRIO = 0x59636a, NEGRO = 0x2b2a2a, PORTON = 0x4d4541, ZOCALO = 0x9a958b;

  // Tiled slope between (y0,z0) and (y1,z1), with rounded-tile ribs and underside
  function faldon(x0, x1, y0, z0, y1, z1, paso) {
    const g = 0.12;
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', TEJA);
    cuad([x0, y0 - g, z0], [x1, y0 - g, z0], [x1, y1 - g, z1], [x0, y1 - g, z1], 'liso', SOMBRA);
    cuad([x0, y0 - g, z0], [x1, y0 - g, z0], [x1, y0, z0], [x0, y0, z0], 'liso', TEJA2);
    for (const x of [x0, x1]) {
      cuad([x, y0 - g, z0], [x, y1 - g, z1], [x, y1, z1], [x, y0, z0], 'liso', TEJA2);
    }
    const n = Math.max(1, Math.round((x1 - x0) / paso));
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + w * 0.15, b = a + w * 0.7, m = (a + b) / 2, h = 0.07;
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'liso', i % 3 === 0 ? TEJA3 : TEJA);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'liso', i % 4 === 1 ? TEJA2 : TEJA);
    }
  }
  // Gable end wall on plane x
  function hastial(x, yb, z0, y0, zr, yr, z1, y1) {
    cuad([x, yb, z0], [x, yb, zr], [x, yr, zr], [x, y0, z0], 'liso', BLANCO);
    cuad([x, yb, zr], [x, yb, z1], [x, y1, z1], [x, yr, zr], 'liso', BLANCO);
  }
  // Wooden lattice panel on a front-facing wall
  function celosia(a0, a1, y0, y1, p) {
    caja(a0, a1, y0, y1, p - 0.07, p, 'liso', MADERA);
    rejilla(a0 + 0.03, a1 - 0.03, y0 + 0.04, y1 - 0.04, 2, 5, (u0, u1, v0, v1) => {
      pano('frente', u0 + 0.03, u1 - 0.03, v0 + 0.03, v1 - 0.03, p - 0.08, 'liso', 0xa58a78);
    });
  }
  // Window with metal security bars
  function conReja(a0, a1, y0, y1, p, nx) {
    ventana('frente', a0, a1, y0, y1, p, { vidrio: VIDRIO, marco: NEGRO, nx: nx, ny: 1 });
    const n = Math.round((a1 - a0) / 0.2);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, p - 0.09, p, 'metal', NEGRO);
    }
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.1, y0, p - 0.12, p, 'liso', BLANCO);
  }

  // ---------- Two-storey main volume (left) ----------
  caja(0.25, 10, 0, 2.95, 0.8, 13.8, 'liso', BLANCO);
  caja(0.25, 10, 2.85, 6.1, 0.4, 13.8, 'liso', BLANCO);
  hastial(0.25, 6.0, 0.4, 6.1, 7, 7.42, 13.8, 6.1);
  hastial(10, 6.0, 0.4, 6.1, 7, 7.42, 13.8, 6.1);
  faldon(0.2, 10.3, 6.12, 0.03, 7.5, 7, 0.28);
  faldon(0.2, 10.3, 6.12, 13.97, 7.5, 7, 0.4);
  caja(0.2, 10.3, 7.44, 7.6, 6.88, 7.12, 'liso', TEJA2);
  // white fascia under the eave
  caja(0.25, 10.2, 5.86, 6.04, 0.12, 0.42, 'liso', 0xd8d2c8);
  caja(0.25, 10.2, 5.8, 5.86, 0.25, 0.42, 'liso', 0x7b5444);

  // Upper windows
  celosia(2.0, 2.65, 4.05, 5.56, 0.4);
  ventana('frente', 2.65, 5.25, 4.05, 5.56, 0.4, { vidrio: VIDRIO, marco: MADERA, grosor: 0.1, nx: 2, ny: 1 });
  caja(1.95, 5.3, 3.97, 4.05, 0.3, 0.4, 'liso', MADERA);
  celosia(8.0, 8.65, 4.05, 5.56, 0.4);
  ventana('frente', 8.65, 9.98, 4.05, 5.56, 0.4, { vidrio: VIDRIO, marco: MADERA, grosor: 0.1, nx: 1, ny: 1 });
  ventana('der', 0.42, 2.3, 4.05, 5.56, 10, { vidrio: VIDRIO, marco: MADERA, grosor: 0.1, nx: 2, ny: 1 });
  caja(7.95, 10.06, 3.97, 4.05, 0.3, 0.4, 'liso', MADERA);

  // Garage door: ironwork over dark sheet
  caja(0.4, 6.3, 0, 2.7, 0.72, 0.8, 'metal', PORTON);
  caja(0.4, 6.3, 2.62, 2.75, 0.66, 0.8, 'metal', NEGRO);
  caja(0.4, 6.3, 2.12, 2.18, 0.67, 0.75, 'metal', NEGRO);
  caja(0.4, 6.3, 0, 0.12, 0.67, 0.75, 'metal', NEGRO);
  for (let i = 0; i <= 24; i++) {
    const x = 0.43 + i * 5.84 / 24, g = i % 6 === 0 ? 0.045 : 0.014;
    caja(Math.max(0.4, x - g), Math.min(6.3, x + g), 0, 2.7, 0.67, 0.75, 'metal', NEGRO);
  }
  rejilla(0.45, 6.25, 2.2, 2.6, 12, 1, (a0, a1, y0, y1) => {
    const m = (a0 + a1) / 2, c = (y0 + y1) / 2;
    cuad([m - 0.14, c, 0.7], [m, y0, 0.7], [m + 0.14, c, 0.7], [m, y1, 0.7], 'metal', 0x6a5f58);
  });
  // Ground-floor window
  conReja(6.95, 9.4, 0.55, 2.65, 0.8, 4);
  caja(6.35, 10, 0, 0.3, 0.75, 0.8, 'liso', ZOCALO);

  // ---------- Single-storey wing (right) ----------
  caja(10, 19.6, 0, 3.3, 0.8, 9.2, 'liso', BLANCO);
  caja(10, 18.7, 0, 3.3, 9.2, 13.7, 'liso', BLANCO);
  caja(10, 19.7, 2.8, 3.2, 0.3, 0.82, 'liso', BLANCO);
  faldon(10, 19.8, 3.32, 0.05, 4.55, 7, 0.28);
  faldon(10, 18.85, 3.32, 13.95, 4.55, 7, 0.4);
  faldon(18.85, 19.8, 4.16, 9.25, 4.55, 7, 0.32);
  caja(10, 19.8, 4.5, 4.65, 6.88, 7.12, 'liso', TEJA2);
  cuad([19.6, 3.2, 0.8], [19.6, 3.2, 7], [19.6, 4.45, 7], [19.6, 3.36, 0.8], 'liso', BLANCO);
  cuad([19.6, 3.2, 7], [19.6, 3.2, 9.2], [19.6, 4.08, 9.2], [19.6, 4.45, 7], 'liso', BLANCO);
  cuad([18.7, 3.2, 9.2], [18.7, 3.2, 13.7], [18.7, 3.3, 13.7], [18.7, 4.08, 9.2], 'liso', BLANCO);
  cuad([18.7, 3.2, 9.2], [19.6, 3.2, 9.2], [19.6, 4.08, 9.2], [18.7, 4.08, 9.2], 'liso', BLANCO);
  caja(10, 19.6, 0, 0.3, 0.75, 0.8, 'liso', ZOCALO);

  // Small arched window
  ventana('frente', 10.75, 11.4, 1.35, 2.15, 0.8, { vidrio: 0x3c4246, marco: NEGRO, nx: 2, ny: 2 });
  for (let i = 0; i < 6; i++) {
    const t0 = Math.PI * i / 6, t1 = Math.PI * (i + 1) / 6, cx = 11.075, r = 0.325;
    const c0 = Math.cos(t0), c1 = Math.cos(t1), s0 = Math.sin(t0), s1 = Math.sin(t1);
    cuad([cx + r * c0, 2.15, 0.77], [cx + r * c0, 2.15 + r * s0 + 0.005, 0.77],
         [cx + r * c1, 2.15 + r * s1 + 0.005, 0.77], [cx + r * c1, 2.15, 0.77], 'vidrio', 0x3c4246);
    cuad([cx + r * c0, 2.15 + r * s0, 0.74], [cx + (r + 0.08) * c0, 2.15 + (r + 0.08) * s0, 0.74],
         [cx + (r + 0.08) * c1, 2.15 + (r + 0.08) * s1, 0.74], [cx + r * c1, 2.15 + r * s1, 0.74], 'liso', NEGRO);
  }
  caja(10.68, 11.47, 1.26, 1.35, 0.68, 0.8, 'liso', BLANCO);
  conReja(12.3, 15.3, 0.55, 2.65, 0.8, 4);
  conReja(16.4, 18.9, 0.55, 2.65, 0.8, 3);
  ventana('der', 1.3, 3.0, 0.7, 2.5, 19.6, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 1 });
  ventana('der', 10.4, 12.4, 0.9, 2.4, 18.7, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 1 });

  // ---------- Low extension at the right end ----------
  caja(19.6, 23.65, 0, 2.95, 3.75, 9.0, 'liso', BLANCO);
  faldon(19.6, 23.85, 2.98, 3.45, 3.85, 6.35, 0.3);
  faldon(19.6, 23.85, 2.98, 9.25, 3.85, 6.35, 0.4);
  caja(19.6, 23.85, 3.8, 3.93, 6.25, 6.45, 'liso', TEJA2);
  hastial(23.65, 2.85, 3.75, 2.97, 6.35, 3.76, 9.0, 2.97);
  conReja(20.6, 22.8, 0.7, 2.45, 3.75, 3);
  ventana('der', 5.2, 7.4, 0.9, 2.4, 23.65, { vidrio: VIDRIO, marco: MADERA, nx: 3, ny: 1 });

  // ---------- Set-back upper volume behind the wing ----------
  caja(10, 16.5, 3.2, 5.65, 7.2, 13.75, 'liso', BLANCO);
  hastial(16.5, 5.55, 7.2, 5.65, 10.4, 6.52, 13.75, 5.65);
  faldon(10, 16.8, 5.65, 6.85, 6.6, 10.4, 0.3);
  faldon(10, 16.8, 5.65, 13.97, 6.6, 10.4, 0.4);
  caja(10, 16.8, 6.54, 6.7, 10.28, 10.52, 'liso', TEJA2);
  ventana('frente', 11.4, 13.4, 4.72, 5.42, 7.2, { vidrio: VIDRIO, marco: MADERA, nx: 3, ny: 1 });
  ventana('der', 9.3, 11.4, 4.35, 5.4, 16.5, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 1 });

  // ---------- Rear facade (inferred) ----------
  for (const [a, b] of [[1.5, 3.7], [6.0, 8.2]]) {
    ventana('fondo', a, b, 4.05, 5.45, 13.8, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 1 });
    ventana('fondo', a, b, 0.9, 2.4, 13.8, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 1 });
  }
  ventana('fondo', 12.0, 14.4, 4.15, 5.35, 13.75, { vidrio: VIDRIO, marco: MADERA, nx: 2, ny: 1 });
  ventana('fondo', 11.4, 14.4, 0.4, 2.4, 13.7, { vidrio: VIDRIO, marco: MADERA, nx: 3, ny: 1 });
  caja(16.0, 16.95, 0, 2.15, 13.7, 13.76, 'liso', MADERA);

  // ---------- White chimney with arched vents and tiled cap ----------
  caja(0.35, 0.95, 6.2, 7.12, 1.7, 2.3, 'liso', BLANCO);
  caja(0.28, 1.02, 7.05, 7.13, 1.63, 2.37, 'liso', SOMBRA);
  pano('frente', 0.52, 0.78, 6.68, 6.98, 1.69, 'liso', 0x3a302b);
  pano('der', 1.87, 2.13, 6.68, 6.98, 0.96, 'liso', 0x3a302b);
  cuad([0.25, 7.13, 1.58], [1.05, 7.13, 1.58], [1.05, 7.42, 2.0], [0.25, 7.42, 2.0], 'liso', TEJA);
  cuad([0.25, 7.13, 2.42], [1.05, 7.13, 2.42], [1.05, 7.42, 2.0], [0.25, 7.42, 2.0], 'liso', TEJA);
  cuad([0.3, 7.12, 1.62], [0.3, 7.12, 2.0], [0.3, 7.4, 2.0], [0.3, 7.15, 1.62], 'liso', BLANCO);
  cuad([0.3, 7.12, 2.0], [0.3, 7.12, 2.38], [0.3, 7.15, 2.38], [0.3, 7.4, 2.0], 'liso', BLANCO);
  cuad([1.0, 7.12, 1.62], [1.0, 7.12, 2.0], [1.0, 7.4, 2.0], [1.0, 7.15, 1.62], 'liso', BLANCO);
  cuad([1.0, 7.12, 2.0], [1.0, 7.12, 2.38], [1.0, 7.15, 2.38], [1.0, 7.4, 2.0], 'liso', BLANCO);

  // ---------- Cylindrical water tank on the roof ----------
  const tx = 5.3, tz = 5.2, N = 12;
  for (let i = 0; i < N; i++) {
    const t0 = 2 * Math.PI * i / N, t1 = 2 * Math.PI * (i + 1) / N;
    const P = (t, r, y) => [tx + r * Math.cos(t), y, tz + r * Math.sin(t)];
    cuad(P(t0, 0.5, 6.8), P(t1, 0.5, 6.8), P(t1, 0.5, 8.0), P(t0, 0.5, 8.0), 'liso', 0xcfc8ba);
    cuad(P(t0, 0.55, 7.9), P(t1, 0.55, 7.9), P(t1, 0.55, 8.03), P(t0, 0.55, 8.03), 'liso', 0xb9b2a4);
    cuad(P(t0, 0.55, 8.03), P(t1, 0.55, 8.03), P(t1, 0.1, 8.14), P(t0, 0.1, 8.14), 'liso', 0xd8d2c6);
  }
  caja(tx - 0.1, tx + 0.1, 8.05, 8.18, tz - 0.1, tz + 0.1, 'liso', 0xb9b2a4);
}
