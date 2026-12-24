export const medidas = { ancho: 9.1, fondo: 21.4, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e4, GRIS = 0xc9ccd0, MARRON = 0x6b3a2b, MADERA = 0x55291f;
  const TEJA = 0x8d6552, TEJA2 = 0xa37862, VID = 0x39444b, PIEDRA = 0xa89c86, LAJA = 0x9b9d9a, NEGRO = 0x25272a;
  const F = 1.0;

  // ---------- Main volumes ----------
  caja(0.25, 7.4, 0, 2.6, 2.4, 13.8, 'liso', BLANCO);
  caja(0.25, 7.4, 2.6, 8.2, F, 13.8, 'liso', BLANCO);
  caja(7.2, 7.4, 0, 2.6, F, 2.4, 'liso', BLANCO);
  caja(7.4, 9.1, 0, 8.2, 3.9, 13.8, 'liso', BLANCO);
  caja(7.4, 9.1, 5.8, 8.2, F, 3.9, 'liso', BLANCO);
  caja(8.95, 9.1, 0, 5.8, F, 3.9, 'liso', BLANCO);
  // projecting party wall on the left
  caja(0, 0.7, 0, 8.75, 0, 2.4, 'liso', GRIS);
  caja(0, 0.74, 8.75, 8.85, 0, 2.44, 'concreto', 0xb5b2ab);
  // rear wing
  caja(0.4, 3.7, 0, 5.6, 13.8, 21.3, 'liso', BLANCO);
  inclinado(0.4, 3.7, 6.3, 13.8, 5.62, 21.3, 'liso', TEJA);
  cuad([0.4, 5.6, 13.8], [0.4, 5.6, 21.3], [0.4, 5.62, 21.3], [0.4, 6.3, 13.8], 'liso', BLANCO);
  cuad([3.7, 5.6, 13.8], [3.7, 5.6, 21.3], [3.7, 5.62, 21.3], [3.7, 6.3, 13.8], 'liso', BLANCO);

  // ---------- Garage ----------
  const zg = 2.4;
  caja(0.7, 7.2, 2.4, 2.6, zg - 0.12, zg, 'liso', MADERA);
  rejilla(0.75, 7.15, 0.05, 2.4, 6, 1, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, zg - 0.06, zg, 'liso', MARRON);
    rejilla(a0 + 0.06, a1 - 0.06, y0 + 0.08, y1 - 0.06, 2, 4, (b0, b1, c0, c1) => {
      caja(b0, b1, c0, c1, zg - 0.1, zg - 0.06, 'liso', MADERA);
    }, { margenX: 0.05, margenY: 0.05 });
  }, { margenX: 0.02, margenY: 0 });

  // ---------- Window bands ----------
  function banda(y0, y1, persianas) {
    const xs = [0.95, 1.55, 2.82, 4.09, 5.36, 6.63, 7.3];
    for (let i = 0; i < 6; i++) {
      const a = xs[i], b = xs[i + 1];
      const reja = i === 0 || i === 5;
      ventana('frente', a, b, y0, y1, F, {
        vidrio: VID, marco: MARRON, grosor: 0.06, saliente: 0.08,
        nx: reja ? 4 : (persianas ? 1 : 2), ny: reja ? (persianas ? 8 : 5) : 1
      });
      if (!reja) {
        if (persianas) {
          for (let x = a + 0.12; x < b - 0.12; x += 0.14) {
            pano('frente', x, x + 0.075, y0 + 0.07, y1 - 0.07, F - 0.035, 'liso', 0xc6cac8);
          }
          caja(a, b, y1 - 0.45, y1 - 0.41, F - 0.08, F, 'liso', MARRON);
        } else {
          for (let k = 1; k < 5; k++) {
            const y = y0 + (y1 - y0) * k / 5;
            caja(a, b, y - 0.01, y + 0.01, F - 0.07, F, 'liso', MARRON);
          }
        }
      }
    }
    caja(0.9, 7.35, y0 - 0.08, y0, F - 0.13, F, 'liso', MARRON);
    caja(0.9, 7.35, y1, y1 + 0.05, F - 0.1, F, 'liso', MARRON);
  }
  banda(3.8, 5.8, true);
  banda(6.9, 7.98, false);
  ventana('frente', 7.75, 8.75, 6.9, 7.98, F, { vidrio: VID, marco: MARRON, saliente: 0.08, nx: 4, ny: 5 });

  // small wall lamp on the party wall
  caja(0.7, 0.82, 7.55, 7.85, 0.55, 0.67, 'metal', NEGRO);

  // ---------- Entrance stair ----------
  const n = 15, rise = 0.19, run = 0.3, zs = -1.0;
  for (let i = 0; i < n; i++) {
    const z0 = zs + i * run, y = (i + 1) * rise;
    caja(7.4, 8.95, 0, y - 0.05, z0, 3.9, 'concreto', PIEDRA);
    caja(7.4, 8.95, y - 0.05, y, z0, i === n - 1 ? 3.9 : z0 + run, 'concreto', LAJA);
  }
  const yp = n * rise;
  // handrail
  for (let i = 0; i < 12; i += 3) {
    const z = zs + i * run + 0.12, y = (i + 1) * rise;
    caja(7.46, 7.5, y, y + 0.9, z, z + 0.04, 'metal', NEGRO);
  }
  cuad([7.48, rise + 0.85, zs + 0.12], [7.48, rise + 0.92, zs + 0.12],
       [7.48, 10 * rise + 0.92, zs + 9 * run + 0.16], [7.48, 10 * rise + 0.85, zs + 9 * run + 0.16], 'metal', NEGRO);
  // door, side light and iron gate
  caja(7.5, 8.45, yp, yp + 2.15, 3.82, 3.9, 'liso', MARRON);
  rejilla(7.55, 8.4, yp + 0.08, yp + 2.08, 2, 4, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 3.79, 3.82, 'liso', MADERA);
  }, { margenX: 0.05, margenY: 0.05 });
  ventana('frente', 8.5, 8.9, yp + 0.05, yp + 2.15, 3.9, { vidrio: VID, marco: MARRON, ny: 4 });
  baranda('frente', 7.42, 8.93, yp, 3.6, { alto: 2.1, color: NEGRO, cada: 0.13 });

  // ---------- Rounded stone planter ----------
  const px0 = 4.9, px1 = 7.4, m = 12;
  for (let i = 0; i < m; i++) {
    const a = px0 + (px1 - px0) * i / m, b = px0 + (px1 - px0) * (i + 1) / m;
    const t = ((a + b) / 2 - (px0 + px1) / 2) / ((px1 - px0) / 2);
    const z0 = -0.45 - 1.0 * Math.sqrt(Math.max(0, 1 - t * t));
    caja(a, b, 0, 0.68, z0, 2.2, 'concreto', (i % 2) ? PIEDRA : 0xb3a68e);
    caja(a, b, 0.68, 0.76, z0, z0 + 0.22, 'concreto', 0xc0b8a6);
    if (i > 0 && i < m - 1) caja(a, b, 0.68, 0.8, z0 + 0.22, 2.2, 'liso', 0x6f8f3c);
    else caja(a, b, 0.68, 0.76, z0 + 0.22, 2.2, 'concreto', 0xc0b8a6);
    // stone joints
    pano('frente', a, b, 0.33, 0.36, z0 - 0.01, 'concreto', 0x7d7362);
    pano('frente', a, a + 0.03, (i % 2) ? 0 : 0.35, (i % 2) ? 0.34 : 0.68, z0 - 0.01, 'concreto', 0x7d7362);
  }

  // ---------- Eaves and tiled gable roof ----------
  const ze = 0.45, zr = 7.2, zb = 13.8, ye = 8.36, yr = 9.9;
  caja(0.7, 9.1, 8.2, 8.32, ze, F, 'liso', 0xd8d3c8);
  caja(0.7, 9.1, 8.3, 8.38, ze - 0.03, ze + 0.05, 'liso', TEJA);
  for (let x = 0.95; x < 9.0; x += 0.58) {
    caja(x, x + 0.1, 8.04, 8.2, ze + 0.06, F, 'liso', 0x4c3127);
  }
  inclinado(0.25, 9.1, ye, ze, yr, zr, 'liso', TEJA);
  inclinado(0.25, 9.1, yr, zr, ye, zb, 'liso', TEJA);
  for (const x of [0.25, 9.1]) {
    cuad([x, 8.2, zr], [x, 8.2, zb], [x, yr, zr], [x, 8.2, F], 'liso', BLANCO);
    cuad([x, 8.2, ze], [x, 8.2, F], [x, yr, zr], [x, ye, ze], 'liso', BLANCO);
    cuad([x, 8.2, zb], [x, ye, zb], [x, yr, zr], [x, 8.2, zr], 'liso', BLANCO);
  }
  pano('fondo', 0.25, 9.1, 8.2, ye, zb, 'liso', BLANCO);
  for (let i = 0; i < 30; i++) {
    const x = 0.3 + i * 0.295, w = 0.16, h = 0.07;
    const c = (i % 3 === 0) ? TEJA2 : (i % 3 === 1 ? 0x94695a : 0x9b7664);
    for (const s of [[ze, zr], [zb, zr]]) {
      cuad([x, ye, s[0]], [x + w / 2, ye + h, s[0]], [x + w / 2, yr + h, s[1]], [x, yr, s[1]], 'liso', c);
      cuad([x + w / 2, ye + h, s[0]], [x + w, ye, s[0]], [x + w, yr, s[1]], [x + w / 2, yr + h, s[1]], 'liso', c);
    }
    if (x > 0.7) caja(x, x + w, 8.32, ye + 0.05, ze - 0.05, ze + 0.05, 'liso', c);
  }
  caja(0.25, 9.1, yr - 0.08, yr + 0.12, zr - 0.12, zr + 0.12, 'liso', TEJA2);

  // ---------- Rear facades (inferred) ----------
  const op = { vidrio: VID, marco: MARRON, nx: 3, ny: 2 };
  ventana('fondo', 4.3, 6.3, 0.1, 2.3, 13.8, { vidrio: VID, marco: MARRON, nx: 3, ny: 1 });
  ventana('fondo', 6.9, 8.6, 0.9, 2.3, 13.8, op);
  ventana('fondo', 4.3, 6.3, 3.8, 5.4, 13.8, op);
  ventana('fondo', 6.9, 8.6, 3.8, 5.4, 13.8, op);
  ventana('fondo', 4.3, 6.3, 6.8, 7.9, 13.8, op);
  ventana('fondo', 6.9, 8.6, 6.8, 7.9, 13.8, op);
  ventana('fondo', 1.2, 2.9, 6.8, 7.9, 13.8, op);
  for (const y of [0.9, 3.7]) {
    ventana('fondo', 1.2, 2.9, y, y + 1.4, 21.3, op);
    ventana('der', 14.8, 16.5, y, y + 1.4, 3.7, op);
    ventana('der', 18.2, 19.9, y, y + 1.4, 3.7, op);
  }
}
