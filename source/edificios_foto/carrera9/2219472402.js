export const medidas = { ancho: 11.4, fondo: 16.6, alto: 9.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.4, T = 4.3;
  const NAR = 0xd9511f, NAR2 = 0xc94a1c, NEGRO = 0x1f2123, GRIS = 0x9b9892, BEIGE = 0xb39b7c;
  const BLANCO = 0xf1f0ec, ROJO = 0xcb4a2e;

  // ---------- MAIN VOLUMES ----------
  caja(0, T, 0, 2.95, 0.5, 16.5, 'concreto', GRIS);
  caja(0, T, 2.95, 7.9, 4, 16.5, 'concreto', GRIS);
  caja(T, W, 0, 7.9, 0.5, 16.5, 'concreto', GRIS);
  // Dark clad tower
  caja(0, T, 2.95, 9.2, -0.15, 4, 'liso', 0x625a54);
  // Orange front skin
  caja(0, 3.1, 0, 2.95, 0, 0.5, 'liso', NAR);
  caja(5.3, W, 0, 2.95, 0, 0.5, 'liso', NAR);
  caja(T, W, 2.95, 4.75, 0, 0.5, 'liso', NAR);
  caja(T, 11.15, 4.75, 6.5, 0.15, 0.5, 'liso', NEGRO);
  caja(11.15, W, 4.75, 6.5, 0, 0.5, 'liso', NAR);
  caja(T, W, 6.5, 8.8, 0, 0.5, 'liso', NAR);
  // Entrance threshold
  caja(3.1, 5.3, 0, 0.1, 0, 0.5, 'concreto', 0x7d7b77);

  // ---------- ROOF ----------
  techo(T, W, 0.5, 16.5, 7.92, 'concreto', 0x85837e);
  techo(0, T, 4, 16.5, 7.92, 'concreto', 0x85837e);
  caja(0, 0.2, 7.9, 8.25, 4, 16.5, 'concreto', GRIS);
  caja(W - 0.2, W, 7.9, 8.25, 0.5, 16.5, 'concreto', GRIS);
  caja(0.2, W - 0.2, 7.9, 8.25, 16.3, 16.5, 'concreto', GRIS);
  caja(T, W, 8.8, 8.85, -0.03, 0.53, 'metal', 0xa84a2a);
  caja(0, T, 9.2, 9.25, -0.17, 4, 'metal', 0x4b4643);
  for (let i = 0; i < 3; i++) {
    const z = 5.2 + i * 3.6;
    caja(6.4, 8.6, 7.9, 8.12, z, z + 1.4, 'metal', 0x8d9092);
    techo(6.5, 8.5, z + 0.1, z + 1.3, 8.13, 'vidrio', 0x9fb2ba);
  }
  caja(1.4, 2.6, 7.9, 8.7, 10, 11.1, 'metal', 0xa9abab);

  // ---------- TOWER PLANKS ----------
  const tonos = [0x685f58, 0x5c544f, 0x70665e, 0x635b56, 0x574f4b];
  const filas = 30, hf = 6.25 / filas;
  for (let j = 0; j < filas; j++) {
    const y = 2.95 + j * hf;
    let x = 0, k = 0;
    while (x < T - 0.001) {
      let x1 = x + (k === 0 ? 0.35 + ((j * 7) % 5) * 0.24 : 1.3);
      if (x1 > T - 0.2) x1 = T;
      pano('frente', x + 0.006, x1 - 0.006, y + 0.009, y + hf - 0.009, -0.16, 'liso', tonos[(j * 3 + k * 2 + (j >> 2)) % 5]);
      x = x1; k++;
    }
  }

  // ---------- LOGO ----------
  // Fan-filled extruded shape: needs an even number of points
  function forma(pts, zf, zb, color) {
    const n = pts.length;
    for (let i = 1; i + 2 < n; i += 2) {
      cuad([pts[0][0], pts[0][1], zf], [pts[i][0], pts[i][1], zf],
        [pts[i + 1][0], pts[i + 1][1], zf], [pts[i + 2][0], pts[i + 2][1], zf], 'liso', color);
    }
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      cuad([a[0], a[1], zb], [b[0], b[1], zb], [b[0], b[1], zf], [a[0], a[1], zf], 'liso', color);
    }
  }
  function escala(pts, s) {
    let cx = 0, cy = 0;
    for (const p of pts) { cx += p[0] / pts.length; cy += p[1] / pts.length; }
    return pts.map(p => [cx + (p[0] - cx) * s, cy + (p[1] - cy) * s]);
  }
  function disco(cx, cy, rx, ry, n) {
    const r = [];
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n;
      r.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
    }
    return r;
  }
  caja(0.3, 2.6, 6.75, 7.95, -0.3, -0.15, 'liso', BLANCO);
  aviso('frente', 0.38, 2.4, 7.05, 7.9, -0.31, 'ara', { fondo: BLANCO, tinta: 0xc3202f });
  aviso('frente', 0.38, 2.52, 6.79, 7.03, -0.31, 'alegría al mejor precio', { fondo: BLANCO, tinta: 0xc3202f });

  const ala = [[3.36, 8.84], [3.58, 8.5], [3.5, 8.12], [3.05, 7.68], [2.7, 7.61], [2.63, 7.93], [2.84, 8.37], [3.12, 8.71]];
  const cola = [[2.95, 7.4], [3.16, 7.74], [3.54, 7.24], [3.66, 6.84], [3.5, 6.82], [3.2, 7.08]];
  forma(disco(2.4, 8.2, 0.44, 0.42, 14), -0.33, -0.15, BLANCO);
  forma(disco(2.62, 7.78, 0.36, 0.42, 14), -0.335, -0.15, BLANCO);
  forma(escala(ala, 1.17), -0.34, -0.15, BLANCO);
  forma(escala(cola, 1.25), -0.345, -0.15, BLANCO);
  forma(ala, -0.36, -0.33, 0xe8722c);
  forma([[2.7, 7.62], [2.64, 7.93], [2.84, 8.35], [2.94, 8.42], [2.83, 8.05], [2.84, 7.7]], -0.37, -0.35, 0x3b5fa8);
  forma([[2.86, 7.68], [2.85, 8.05], [2.97, 8.42], [3.08, 8.5], [2.97, 8.08], [2.98, 7.74]], -0.37, -0.35, 0xc8322f);
  forma([[3.36, 8.8], [3.53, 8.5], [3.46, 8.2], [3.24, 8.0], [3.36, 8.3], [3.38, 8.55]], -0.37, -0.35, 0xf2b23a);
  forma(cola, -0.365, -0.33, 0x5fae3c);
  forma([[3.08, 7.42], [3.17, 7.62], [3.45, 7.22], [3.58, 6.9]], -0.375, -0.355, 0x9ccc4a);
  forma(disco(2.36, 8.24, 0.33, 0.3, 12), -0.34, -0.32, 0xdfe3e6);
  forma([[2.04, 8.2], [2.2, 8.36], [2.26, 8.18], [2.1, 7.98]], -0.35, -0.33, 0xe0532d);
  forma(disco(2.4, 8.3, 0.06, 0.06, 8), -0.352, -0.33, 0x222222);
  forma(disco(2.68, 7.5, 0.11, 0.11, 10), -0.36, -0.33, 0xe2572b);

  // ---------- GROUND FLOOR, LEFT ----------
  caja(0, 3.1, 0, 0.22, -0.03, 0, 'liso', 0x2e2d2f);
  caja(0, 3.1, 2.55, 2.6, -0.025, 0, 'liso', NAR2);
  pano('frente', 0.2, 1.75, 0.24, 2.4, -0.01, 'metal', 0xcf4c1d);
  caja(0.14, 0.2, 0.22, 2.46, -0.04, 0, 'liso', NAR2);
  caja(1.75, 1.81, 0.22, 2.46, -0.04, 0, 'liso', NAR2);
  caja(0.2, 1.75, 2.4, 2.46, -0.04, 0, 'liso', NAR2);
  pano('frente', 0.965, 0.985, 0.24, 2.4, -0.02, 'liso', 0x8c3212);
  // Barred meter opening
  ventana('frente', 1.96, 2.38, 1.25, 2.08, 0, { vidrio: 0xaeb4b8, marco: NEGRO, grosor: 0.05, nx: 3, ny: 4 });
  caja(2.08, 2.26, 1.55, 1.78, -0.07, 0, 'metal', NEGRO);
  // Notices
  aviso('frente', 2.54, 3.02, 1.85, 2.38, -0.015, 'HORARIO', { fondo: 0xc9743a, tinta: 0xf4dfc0 });
  aviso('frente', 2.6, 3.02, 1.36, 1.76, -0.015, 'NO PARQUEAR', { fondo: 0xb9602c, tinta: 0xf4dfc0 });
  aviso('frente', 2.48, 2.98, 0.4, 0.82, -0.015, 'ZONA VERDE', { fondo: 0x8cc152, tinta: 0xf5f8ea });

  // ---------- ENTRANCE ----------
  ventana('frente', 3.1, 4.2, 0.1, 2.88, 0.5, { vidrio: 0x3c4244, marco: 0x9da0a0, grosor: 0.05 });
  ventana('frente', 4.2, 5.3, 0.1, 2.88, 0.5, { vidrio: 0x3c4244, marco: 0x9da0a0, grosor: 0.05 });
  aviso('frente', 4.27, 5.23, 1.3, 1.52, 0.425, 'PUERTA AUTOMÁTICA', { fondo: 0x55595b, tinta: 0xffffff });
  caja(3.1, 5.3, 2.83, 2.95, 0.3, 0.5, 'metal', 0x2a2b2d);

  // ---------- GROUND FLOOR, RIGHT ----------
  caja(5.3, W, 0, 0.18, -0.03, 0, 'liso', 0x3a3536);
  pano('frente', 5.75, 6.95, 0.3, 2.85, -0.012, 'liso', 0x3fa596);
  aviso('frente', 5.85, 6.6, 2.32, 2.75, -0.02, 'En ara', { fondo: 0x3fa596, tinta: 0xffffff });
  aviso('frente', 5.82, 6.75, 1.45, 2.3, -0.02, 'Sí', { fondo: 0x3fa596, tinta: 0xffffff });
  aviso('frente', 5.85, 6.85, 0.55, 0.95, -0.02, 'hacemos mercado', { fondo: 0x3fa596, tinta: 0xffffff });
  forma([[6.25, 1.4], [6.75, 1.4], [6.67, 1.08], [6.33, 1.08]], -0.035, 0, 0xd8472d);
  forma(disco(6.4, 1.45, 0.1, 0.09, 8), -0.03, 0, 0xf0b63c);
  forma(disco(6.6, 1.46, 0.1, 0.09, 8), -0.03, 0, 0x77b243);
  ventana('frente', 7, 8.03, 0.45, 2.88, 0, { vidrio: 0x3a4042, marco: NEGRO, grosor: 0.05 });
  aviso('frente', 7.06, 7.38, 1.45, 2.45, -0.07, 'OFERTAS', { fondo: 0xd9dcd8, tinta: 0x34373a });
  aviso('frente', 7.42, 7.97, 1.4, 2.5, -0.07, 'ara PROMO', { fondo: 0x2c4fa0, tinta: 0xffffff });
  // Red mural
  pano('frente', 8.08, W, 0.42, 2.88, -0.012, 'liso', ROJO);
  caja(8.08, W, 0.36, 0.42, -0.06, 0, 'metal', 0xc9c3bb);
  aviso('frente', 9.05, 11.3, 1.25, 2.05, -0.02, 'CALIDAD', { fondo: ROJO, tinta: 0xffffff });
  function contorno(cx, cy, rx, ry, n, giro) {
    const p = [];
    for (let i = 0; i < n; i++) {
      const a = i * 2 * Math.PI / n, u = rx * Math.cos(a), v = ry * Math.sin(a);
      p.push([u * Math.cos(giro) - v * Math.sin(giro), u * Math.sin(giro) + v * Math.cos(giro)]);
    }
    for (let i = 0; i < n; i++) {
      const a = p[i], b = p[(i + 1) % n], s = 0.88;
      cuad([cx + a[0], cy + a[1], -0.022], [cx + b[0], cy + b[1], -0.022],
        [cx + b[0] * s, cy + b[1] * s, -0.022], [cx + a[0] * s, cy + a[1] * s, -0.022], 'liso', 0xe39a3c);
    }
  }
  const frutas = [
    [8.36, 2.5, 0.2, 0.13, 0.5], [8.45, 1.6, 0.17, 0.29, -0.3], [8.38, 0.78, 0.18, 0.2, 0],
    [8.85, 2.45, 0.12, 0.25, 0.8], [8.86, 1.0, 0.15, 0.24, 0.5], [9.4, 2.45, 0.25, 0.13, 0.2],
    [9.45, 0.85, 0.21, 0.21, 0], [10.05, 2.5, 0.17, 0.2, 0.3], [10.1, 0.82, 0.27, 0.14, -0.4],
    [10.65, 2.45, 0.27, 0.14, 0.6], [10.75, 0.85, 0.2, 0.22, 0], [11.15, 2.5, 0.14, 0.2, -0.2]
  ];
  for (const f of frutas) {
    contorno(f[0], f[1], f[2], f[3], 12, f[4]);
    cuad([f[0] - 0.015, f[1] - f[3] * 0.5, -0.022], [f[0] + 0.015, f[1] - f[3] * 0.5, -0.022],
      [f[0] + 0.05, f[1] + f[3] * 0.5, -0.022], [f[0] + 0.02, f[1] + f[3] * 0.5, -0.022], 'liso', 0xe39a3c);
  }

  // ---------- PROJECTING SLATTED BAND ----------
  caja(T, W, 2.95, 4.75, -0.3, 0, 'liso', 0x8f7c66);
  const nf = 8, y0b = 3.02, hb = 1.66 / nf, x0b = T + 0.1, nc = 6, wb = (W - x0b) / nc;
  for (let j = 0; j < nf; j++) {
    const y = y0b + j * hb;
    for (let i = 0; i < nc; i++) {
      const morado = (i + j) % 2 === 0;
      const c = morado ? 0x6b5f68 : ((i + j * 2) % 3 === 0 ? 0xb8a78c : 0xa58e70);
      pano('frente', x0b + i * wb, x0b + (i + 1) * wb, y, y + hb, -0.31, 'liso', c);
    }
    for (let k = 0; k < 4; k++) {
      const yy = y + k * hb / 4;
      pano('frente', x0b, W, yy, yy + 0.012, -0.32, 'liso', 0x51463f);
    }
  }
  caja(T, x0b, 2.95, 4.75, -0.36, -0.3, 'liso', BEIGE);
  caja(x0b, W, 4.68, 4.75, -0.36, -0.3, 'liso', BEIGE);
  caja(x0b, W, 2.95, 3.02, -0.36, -0.3, 'liso', BEIGE);
  caja(8.75, 8.95, 3.3, 3.43, -0.5, -0.3, 'metal', 0x77736f);
  caja(9.6, 9.8, 4.75, 4.82, -0.4, -0.2, 'metal', 0x2b2b2b);

  // ---------- UPPER WINDOW STRIP ----------
  // [relative width, has blinds]
  const ritmo = [[1, 0], [1, 0], [0.55, 0], [1.1, 1], [0.8, 0], [1.1, 1], [0.55, 0], [0.55, 0],
    [1.15, 0], [0.45, 0], [1.15, 1], [0.55, 0], [0.55, 0], [1.1, 1]];
  let suma = 0;
  for (const r of ritmo) suma += r[0];
  const wx0 = T + 0.08, wx1 = 11.12, esc = (wx1 - wx0) / suma, yT = 5.2;
  let xw = wx0;
  ritmo.forEach((r, i) => {
    const x1 = xw + r[0] * esc;
    ventana('frente', xw, x1, yT, 6.45, 0.15, { vidrio: r[1] ? 0xcfd2d0 : (i % 3 === 0 ? 0xbfc6c8 : 0xb1babd), marco: NEGRO, grosor: 0.035, saliente: 0.06 });
    if (r[1]) {
      for (let k = 1; k < 12; k++) {
        const y = yT + 0.03 + k * 0.1;
        caja(xw + 0.04, x1 - 0.04, y, y + 0.014, 0.11, 0.15, 'liso', 0x9b9f9f);
      }
    }
    xw = x1;
  });
  // Lower lights, grouped more widely than the panes above
  const grupos = [[0, 2], [2, 4], [4, 6], [6, 8], [8, 10], [10, 11], [11, 13], [13, 14]];
  const acum = [0];
  for (const r of ritmo) acum.push(acum[acum.length - 1] + r[0]);
  for (const g of grupos) {
    const a = wx0 + acum[g[0]] * esc, b = wx0 + acum[g[1]] * esc;
    ventana('frente', a, b, 4.79, yT, 0.15, { vidrio: 0xb9c0c0, marco: NEGRO, grosor: 0.035, saliente: 0.06 });
    caja(a - 0.03, a + 0.03, 4.75, 6.5, 0.05, 0.15, 'metal', NEGRO);
  }
  caja(T, 11.15, yT - 0.035, yT + 0.035, 0.06, 0.15, 'metal', NEGRO);
  caja(T, 11.15, 6.5, 6.56, -0.05, 0, 'liso', NAR2);
  caja(11.13, 11.19, 6.56, 6.85, -0.04, 0, 'liso', NAR2);
  caja(11.13, W, 6.85, 6.91, -0.05, 0, 'liso', NAR2);

  // ---------- FLOODLIGHTS AND WALL JOINTS ----------
  for (const x of [7.7, 10.5]) {
    caja(x - 0.03, x + 0.03, 8.15, 8.21, -0.25, 0, 'metal', 0x4a4a4a);
    caja(x - 0.15, x + 0.15, 8.06, 8.26, -0.35, -0.22, 'metal', 0x5a5b5c);
    pano('frente', x - 0.12, x + 0.12, 8.09, 8.23, -0.36, 'vidrio', 0xc9d0d2);
  }
  for (let i = 1; i < 4; i++) {
    const x = T + i * 1.78;
    pano('frente', x, x + 0.012, 6.58, 8.78, -0.008, 'liso', 0xbd461b);
  }
  caja(1.95, 2.35, 9.25, 9.25 - 0.12, -0.32, -0.15, 'metal', 0x55585a);

  // ---------- BACK (inferred) ----------
  rejilla(0.6, W - 0.6, 4.6, 6.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16.5, { vidrio: 0x8d999d, marco: NEGRO, grosor: 0.05, nx: 3 });
  }, { margenX: 0.35, margenY: 0.05 });
  pano('fondo', 1.2, 3.4, 0, 2.6, 16.51, 'metal', 0x6d6f70);
  ventana('fondo', 7.2, 9.6, 1.4, 2.4, 16.5, { vidrio: 0x7d898d, marco: NEGRO, grosor: 0.05, nx: 3 });
  pano('fondo', 0, W, 3.1, 3.25, 16.51, 'concreto', 0x85827d);
}
