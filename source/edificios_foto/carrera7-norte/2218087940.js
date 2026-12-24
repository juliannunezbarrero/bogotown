export const medidas = { ancho: 24.1, fondo: 34.6, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e6dd, ZOCALO = 0xb9b1a3, TEJA = 0x9b6049, TEJA2 = 0x7d4a39;
  const MADERA = 0x5e3328, ALERO = 0x54392c, VIDRIO = 0x3a444b;
  const EJE = 3.2; // wall height

  const mezcla = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

  // Tiled roof slope: a-b is the eave, d-c the ridge, with raised tile rows
  function falda(a, b, c, d, n) {
    cuad(a, b, c, d, 'liso', TEJA);
    const up = p => [p[0], p[1] + 0.035, p[2]];
    for (let i = 0; i < n; i++) {
      const t0 = (i + 0.3) / n, t1 = (i + 0.7) / n;
      cuad(up(mezcla(a, b, t0)), up(mezcla(a, b, t1)), up(mezcla(d, c, t1)), up(mezcla(d, c, t0)), 'liso', TEJA2);
    }
  }

  function muros(x0, x1, z0, z1) {
    caja(x0, x1, 0, EJE, z0, z1, 'liso', BLANCO);
    caja(x0 - 0.05, x1 + 0.05, 0, 0.4, z0 - 0.05, z1 + 0.05, 'concreto', ZOCALO);
  }

  function ventanaAlta(cara, c, p, w, y0, y1) {
    ventana(cara, c - w / 2, c + w / 2, y0, y1, p, { vidrio: VIDRIO, marco: MADERA, grosor: 0.1, saliente: 0.07, nx: 2, ny: 3 });
  }

  // ---------- Main body, ridge parallel to the street ----------
  muros(1.7, 19.5, 8.5, 15);
  caja(1.4, 19.8, EJE, 3.3, 8.2, 15.3, 'liso', ALERO);
  falda([1.4, 3.3, 8.2], [19.8, 3.3, 8.2], [19.8, 5.8, 11.75], [1.4, 5.8, 11.75], 40);
  falda([1.4, 3.3, 15.3], [19.8, 3.3, 15.3], [19.8, 5.8, 11.75], [1.4, 5.8, 11.75], 40);
  caja(1.4, 19.8, 5.72, 5.9, 11.62, 11.88, 'liso', TEJA2);
  for (const x of [1.7, 19.5]) {
    cuad([x, 3.3, 8.3], [x, 3.3, 15.2], [x, 5.74, 11.77], [x, 5.74, 11.73], 'liso', BLANCO);
  }

  // ---------- Rear left wing ----------
  muros(1.7, 8.7, 14.9, 32.5);
  caja(1.4, 9.0, EJE, 3.3, 15, 32.8, 'liso', ALERO);
  falda([1.4, 3.3, 15.3], [1.4, 3.3, 32.8], [5.2, 5.4, 32.8], [5.2, 5.4, 12.3], 36);
  falda([9.0, 3.3, 15.3], [9.0, 3.3, 32.8], [5.2, 5.4, 32.8], [5.2, 5.4, 12.3], 36);
  caja(5.07, 5.33, 5.32, 5.5, 12.3, 32.8, 'liso', TEJA2);
  cuad([1.5, 3.3, 32.5], [8.9, 3.3, 32.5], [5.22, 5.34, 32.5], [5.18, 5.34, 32.5], 'liso', BLANCO);

  // ---------- Rear right wing ----------
  muros(15.5, 19.5, 14.9, 33.7);
  caja(15.2, 19.8, EJE, 3.3, 15, 34.0, 'liso', ALERO);
  falda([15.2, 3.3, 15.3], [15.2, 3.3, 34.0], [17.5, 4.9, 34.0], [17.5, 4.9, 13.03], 38);
  falda([19.8, 3.3, 15.3], [19.8, 3.3, 34.0], [17.5, 4.9, 34.0], [17.5, 4.9, 13.03], 38);
  caja(17.37, 17.63, 4.82, 5.0, 13.03, 34.0, 'liso', TEJA2);
  cuad([15.3, 3.3, 33.7], [19.7, 3.3, 33.7], [17.52, 4.84, 33.7], [17.48, 4.84, 33.7], 'liso', BLANCO);

  // ---------- Connecting volume closing the courtyard ----------
  muros(8.6, 15.6, 22, 28.3);
  caja(8.9, 15.3, EJE, 3.3, 21.7, 28.6, 'liso', ALERO);
  falda([9.0, 3.3, 21.7], [15.2, 3.3, 21.7], [17.3, 4.8, 25.15], [6.3, 4.8, 25.15], 16);
  falda([9.0, 3.3, 28.6], [15.2, 3.3, 28.6], [17.3, 4.8, 25.15], [6.3, 4.8, 25.15], 16);
  caja(6.3, 17.3, 4.72, 4.9, 25.02, 25.28, 'liso', TEJA2);

  // ---------- Front wing with the curved gable ----------
  const FZ = 2.75;
  caja(10.1, 22.0, 0, 3.0, FZ, 8.6, 'liso', BLANCO);
  caja(10.05, 22.05, 0, 0.4, FZ - 0.05, 8.65, 'concreto', ZOCALO);
  const curva = x => {
    const u = (x - 16.05) / 6.25;
    return 3.0 + 1.3 * (1 - u * u);
  };
  const N = 28;
  for (let i = 0; i < N; i++) {
    const xa = 9.8 + 12.5 * i / N, xb = 9.8 + 12.5 * (i + 1) / N;
    const ya = curva(xa), yb = curva(xb);
    const zb = xb > 19.8 ? 8.9 : 10.0;
    cuad([xa, ya, 2.45], [xb, yb, 2.45], [xb, yb, zb], [xa, ya, zb], 'liso', TEJA);
    const xm = xa + (xb - xa) * 0.45, ym = ya + (yb - ya) * 0.45;
    cuad([xa, ya + 0.035, 2.45], [xm, ym + 0.035, 2.45], [xm, ym + 0.035, zb], [xa, ya + 0.035, zb], 'liso', TEJA2);
    // tiled edge following the curve
    cuad([xa, ya - 0.14, 2.45], [xb, yb - 0.14, 2.45], [xb, yb + 0.03, 2.45], [xa, ya + 0.03, 2.45], 'liso', i % 2 ? TEJA : TEJA2);
    cuad([xa, ya - 0.14, 2.45], [xb, yb - 0.14, 2.45], [xb, yb - 0.14, FZ], [xa, ya - 0.14, FZ], 'liso', ALERO);
    // curved masonry above the wall
    const wa = Math.max(xa, 10.1), wb = Math.min(xb, 22.0);
    if (wb > wa) {
      for (const z of [FZ, 8.6]) {
        cuad([wa, 2.98, z], [wb, 2.98, z], [wb, curva(wb), z], [wa, curva(wa), z], 'liso', BLANCO);
      }
    }
  }
  for (const x of [10.1, 22.0]) {
    cuad([x, 2.98, FZ], [x, 2.98, 8.6], [x, curva(x), 8.6], [x, curva(x), FZ], 'liso', BLANCO);
  }

  // Semicircular-headed opening on a wall facing the street
  function arco(cx, r, y0, ys, p, puerta) {
    const S = 12, zg = p - 0.03, zm = p - 0.09;
    if (puerta) {
      caja(cx - r, cx + r, y0, ys, p - 0.05, p + 0.02, 'liso', MADERA);
      for (let k = 0; k < 2; k++) {
        const a = cx - r + 0.15 + k * r;
        for (let j = 0; j < 3; j++) {
          const h = (ys - y0 - 0.2) / 3;
          caja(a, a + r - 0.3, y0 + 0.15 + j * h, y0 + j * h + h, p - 0.09, p - 0.04, 'liso', 0x70402f);
        }
      }
      caja(cx - 0.02, cx + 0.02, y0, ys, p - 0.1, p - 0.04, 'liso', 0x35201a);
    } else {
      ventana('frente', cx - r, cx + r, y0, ys, p, { vidrio: VIDRIO, marco: MADERA, grosor: 0.1, saliente: 0.09, nx: 4, ny: 3 });
      caja(cx - r - 0.15, cx + r + 0.15, y0 - 0.14, y0, p - 0.16, p + 0.02, 'liso', ZOCALO);
    }
    const pt = (R, t, z) => [cx + R * Math.cos(t), ys + R * Math.sin(t), z];
    for (let i = 0; i < S; i++) {
      const t0 = Math.PI * i / S, t1 = Math.PI * (i + 1) / S;
      const x0 = cx + r * Math.cos(t1), x1 = cx + r * Math.cos(t0);
      cuad([x0, ys - 0.01, zg], [x1, ys - 0.01, zg], [x1, ys + r * Math.sin(t0) + 0.001, zg], [x0, ys + r * Math.sin(t1) + 0.001, zg], 'vidrio', VIDRIO);
      cuad(pt(r - 0.1, t0, zm), pt(r + 0.03, t0, zm), pt(r + 0.03, t1, zm), pt(r - 0.1, t1, zm), 'liso', MADERA);
      cuad(pt(r + 0.03, t0, zm), pt(r + 0.03, t1, zm), pt(r + 0.03, t1, p), pt(r + 0.03, t0, p), 'liso', MADERA);
    }
    for (const t of [Math.PI / 4, Math.PI / 2, Math.PI * 3 / 4]) {
      const dx = Math.sin(t) * 0.03, dy = Math.cos(t) * 0.03;
      const ex = cx + (r - 0.05) * Math.cos(t), ey = ys + (r - 0.05) * Math.sin(t);
      cuad([cx - dx, ys + dy, zm], [cx + dx, ys - dy, zm], [ex + dx, ey - dy, zm], [ex - dx, ey + dy, zm], 'liso', MADERA);
    }
    caja(cx - r, cx + r, ys - 0.05, ys + 0.05, p - 0.1, p, 'liso', MADERA);
  }

  arco(17.7, 0.8, 0.85, 2.1, FZ, false);
  arco(12.1, 0.8, 0.85, 2.1, FZ, false);
  arco(14.9, 0.75, 0.05, 2.15, FZ, true);
  ventanaAlta('frente', 20.6, FZ, 0.9, 0.9, 2.5);

  // Front wing sides
  ventanaAlta('izq', 4.4, 10.1, 1.0, 0.6, 2.6);
  ventanaAlta('izq', 6.8, 10.1, 1.0, 0.6, 2.6);
  ventanaAlta('der', 4.4, 22.0, 1.0, 0.8, 2.5);
  ventanaAlta('der', 6.8, 22.0, 1.0, 0.8, 2.5);

  // Set-back left facade: tall narrow windows
  for (let i = 0; i < 4; i++) ventanaAlta('frente', 2.75 + i * 1.95, 8.5, 0.95, 0.5, 2.65);

  // Long left side
  for (let i = 0; i < 9; i++) ventanaAlta('izq', 9.9 + i * 2.6, 1.7, 1.0, 0.6, 2.6);
  // Right side
  for (let i = 0; i < 9; i++) ventanaAlta('der', 10.3 + i * 2.7, 19.5, 1.0, 0.8, 2.5);

  // Back faces
  for (const x of [3.4, 7.0]) ventanaAlta('fondo', x, 32.5, 1.1, 0.8, 2.5);
  ventanaAlta('fondo', 17.5, 33.7, 1.2, 0.8, 2.5);
  ventanaAlta('fondo', 10.6, 28.3, 1.0, 0.8, 2.5);
  caja(12.6, 13.6, 0, 2.3, 28.25, 28.36, 'liso', MADERA);

  // Courtyard faces
  for (const x of [10.4, 12.1, 13.8]) {
    ventanaAlta('fondo', x, 15, 0.9, 0.6, 2.5);
    ventanaAlta('frente', x, 22, 0.9, 0.6, 2.5);
  }
  for (const z of [17, 19.8]) {
    ventanaAlta('der', z, 8.7, 1.0, 0.6, 2.5);
    ventanaAlta('izq', z, 15.5, 1.0, 0.6, 2.5);
  }

  // Whitewashed chimney with a tile cap
  caja(7.6, 8.4, 4.5, 6.3, 12.4, 13.1, 'liso', BLANCO);
  caja(7.5, 8.5, 6.3, 6.5, 12.3, 13.2, 'liso', TEJA2);
}
