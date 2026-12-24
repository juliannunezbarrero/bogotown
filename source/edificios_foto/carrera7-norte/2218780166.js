export const medidas = { ancho: 14.6, fondo: 14.5, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e4, CREMA = 0xe6dfc9, CREMA2 = 0xe2d6b6, NEGRO = 0x25272a;
  const GRIS = 0x85878a, TEJA = 0x8f3a36, CORT = 0x737a7b, ZOC = 0x9a958b;

  // ---------- helpers ----------
  // thin flat bar lying on a front-facing plane
  const seg = (xa, ya, xb, yb, z, w, col) => {
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([xa + nx, ya + ny, z], [xa - nx, ya - ny, z], [xb - nx, yb - ny, z], [xb + nx, yb + ny, z], 'metal', col);
  };
  // corrugated sloped sheet, in overlapping rows
  const ondulado = (x0, x1, ya, za, yb, zb, paso, alt, filas, c1, c2) => {
    const n = Math.max(1, Math.round((x1 - x0) / paso)), d = (x1 - x0) / n;
    for (let f = 0; f < filas; f++) {
      const t0 = f / filas, t1 = (f + 1) / filas;
      const y0 = ya + (yb - ya) * t0 + (f > 0 ? 0.03 : 0), y1 = ya + (yb - ya) * t1;
      const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
      for (let i = 0; i < n; i++) {
        const a = x0 + i * d, m = a + d / 2, b = a + d;
        cuad([a, y0, z0], [m, y0 + alt, z0], [m, y1 + alt, z1], [a, y1, z1], 'liso', c1);
        cuad([m, y0 + alt, z0], [b, y0, z0], [b, y1, z1], [m, y1 + alt, z1], 'liso', c2);
      }
    }
  };
  const hastial = (x, ye, yr, z0, zr, z1, col) =>
    cuad([x, ye, z0], [x, yr, zr - 0.05], [x, yr, zr + 0.05], [x, ye, z1], 'liso', col);
  const barrasV = (a0, a1, y0, y1, z, n, col) => {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.015, x + 0.015, y0, y1, z, 'metal', col);
    }
  };
  const tanque = (cx, cz, r, y0, y1, col) => {
    const p = [];
    for (let i = 0; i < 8; i++) {
      const t = (i + 0.5) * Math.PI / 4;
      p.push([cx + r * Math.cos(t), cz + r * Math.sin(t)]);
    }
    for (let i = 0; i < 8; i++) {
      const a = p[i], b = p[(i + 1) % 8];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'liso', col);
    }
    const q = (a, b, c, d) => cuad([p[a][0], y1, p[a][1]], [p[b][0], y1, p[b][1]], [p[c][0], y1, p[c][1]], [p[d][0], y1, p[d][1]], 'liso', col);
    q(0, 1, 2, 3); q(0, 3, 4, 7); q(4, 5, 6, 7);
  };

  // ---------- main volumes ----------
  caja(0.15, 3.7, 0, 5.3, 0.3, 11.3, 'liso', BLANCO);        // left white house
  caja(3.7, 7.0, 0, 4.9, 0.95, 11.2, 'liso', CREMA);         // centre cream bay
  caja(7.0, 10.3, 0, 2.5, 0.95, 11.2, 'liso', CREMA);        // under the balcony
  caja(7.0, 10.3, 2.5, 4.9, 2.4, 11.2, 'liso', CREMA);       // recessed balcony wall
  caja(10.3, 12.4, 0, 2.5, 2.0, 11.2, 'liso', CREMA);        // recessed entrance
  caja(10.3, 12.4, 2.5, 4.9, 0.95, 11.2, 'liso', BLANCO);    // latticed box
  caja(12.4, 14.55, 0, 4.9, 0.95, 11.2, 'liso', CREMA2);     // right cream bay
  // low rear additions
  caja(0.3, 1.5, 0, 2.5, 11.3, 14.4, 'liso', BLANCO);
  caja(0.28, 1.55, 2.5, 2.6, 11.3, 14.45, 'concreto', GRIS);
  caja(13.3, 14.55, 0, 2.5, 11.2, 13.0, 'liso', CREMA2);
  caja(10.2, 14.55, 0, 2.5, 13.0, 14.3, 'liso', CREMA2);
  caja(13.3, 14.58, 2.5, 2.6, 11.2, 13.0, 'concreto', GRIS);
  caja(10.2, 14.58, 2.5, 2.6, 13.0, 14.35, 'concreto', GRIS);
  // plinths
  caja(0.15, 3.7, 0, 0.25, 0.26, 0.32, 'concreto', ZOC);
  caja(3.7, 7.0, 0, 0.25, 0.91, 0.97, 'concreto', ZOC);
  caja(12.4, 14.55, 0, 0.25, 0.91, 0.97, 'concreto', ZOC);

  // ---------- roofs ----------
  const ZR = 6.2;
  caja(0.15, 3.7, 5.16, 5.33, -0.05, 0.32, 'liso', BLANCO);
  caja(0.15, 3.7, 5.2, 5.33, 11.28, 11.42, 'liso', BLANCO);
  ondulado(0.05, 3.8, 5.33, -0.12, 6.7, ZR, 0.27, 0.06, 4, 0x8b8d8f, 0x737679);
  ondulado(0.05, 3.8, 5.33, 11.45, 6.7, ZR, 0.27, 0.06, 4, 0x85878a, 0x707376);
  hastial(0.15, 5.29, 6.69, 0.3, ZR, 11.3, BLANCO);
  hastial(3.7, 5.29, 6.69, 0.3, ZR, 11.3, BLANCO);
  caja(0.05, 3.8, 6.67, 6.8, ZR - 0.14, ZR + 0.14, 'liso', 0x7c7f81);

  caja(3.7, 7.0, 4.8, 4.94, 0.55, 0.97, 'liso', 0x4b4d4e);
  caja(7.0, 10.3, 4.8, 4.94, 0.55, 2.42, 'liso', 0xd9d4c4);
  caja(7.0, 10.3, 4.78, 4.95, 0.5, 0.56, 'liso', 0x55585a);
  caja(10.3, 14.55, 4.8, 4.94, 0.55, 0.97, 'liso', 0xb9b6ab);
  caja(3.7, 14.55, 4.8, 4.94, 11.18, 11.32, 'liso', 0xb9b6ab);
  ondulado(3.7, 14.58, 4.94, 0.45, 6.3, ZR, 0.27, 0.06, 4, 0x838587, 0x696c6f);
  ondulado(3.7, 14.58, 4.94, 11.36, 6.3, ZR, 0.27, 0.06, 4, 0x7f8183, 0x696c6f);
  hastial(14.55, 4.89, 6.29, 0.95, ZR, 11.2, CREMA2);
  caja(3.7, 14.58, 6.27, 6.4, ZR - 0.14, ZR + 0.14, 'liso', 0x74777a);
  // replaced, lighter sheets
  inclinado(7.6, 8.4, 5.94, 4.4, 6.16, 5.3, 'liso', 0xb5b7b7);
  inclinado(5.6, 6.2, 5.71, 3.4, 5.89, 4.2, 'liso', 0xa7a9a9);

  // ---------- left white house ----------
  ventana('frente', 0.45, 3.0, 3.75, 4.98, 0.3, {vidrio: 0x4a5357, marco: 0x33373a, nx: 4, ny: 1, grosor: 0.06});
  pano('frente', 2.45, 2.92, 3.82, 4.91, 0.255, 'liso', 0xb9b7ac); // curtain
  rejilla(0.5, 2.95, 3.8, 4.93, 8, 3, (a0, a1, y0, y1) => {
    seg(a0, y0, a1, y1, 0.2, 0.025, 0xd8d8d4);
    seg(a0, y1, a1, y0, 0.2, 0.025, 0xd8d8d4);
  }, {margenX: 0, margenY: 0});
  caja(0.4, 3.05, 3.66, 3.74, 0.18, 0.32, 'liso', BLANCO);
  // clay tile awning
  caja(0.15, 3.7, 2.95, 3.06, 0.15, 0.32, 'liso', TEJA);
  ondulado(0.15, 3.7, 2.62, -0.75, 3.02, 0.25, 0.22, 0.08, 3, 0xa04743, 0x7f302d);
  caja(0.15, 3.7, 2.52, 2.63, -0.74, -0.66, 'liso', 0x6d2f2b);
  for (let i = 0; i < 4; i++) {
    const x = 0.2 + i * 1.12;
    caja(x, x + 0.08, 2.52, 2.62, -0.7, 0.32, 'liso', 0x6d2f2b);
  }
  // ground floor
  ventana('frente', 0.4, 2.1, 0.9, 2.2, 0.3, {vidrio: 0x3b4347, marco: 0xdcdcd8, nx: 3, ny: 1});
  barrasV(0.45, 2.05, 0.95, 2.15, 0.2, 12, 0xd0d0cc);
  caja(2.45, 3.4, 0, 2.2, 0.24, 0.32, 'liso', 0xcfcfca);
  caja(2.53, 3.32, 0.03, 2.12, 0.21, 0.25, 'metal', 0x4b3a30);
  caja(0.17, 0.25, 0, 5.2, 0.2, 0.3, 'liso', 0xc9c9c6); // downpipe

  // ---------- centre cream bay ----------
  ventana('frente', 4.1, 6.35, 3.4, 4.72, 0.95, {vidrio: 0x59605f, marco: 0x2e3133, nx: 4, ny: 1, grosor: 0.06});
  barrasV(4.17, 6.28, 3.45, 4.67, 0.86, 16, 0x35383a);
  caja(4.05, 6.4, 3.31, 3.39, 0.84, 0.97, 'liso', CREMA);
  ventana('frente', 4.7, 6.35, 0.5, 1.95, 0.95, {vidrio: 0x525b5c, marco: 0x3a3d3f, nx: 3, ny: 2, grosor: 0.06});
  barrasV(4.76, 6.29, 0.55, 1.9, 0.86, 12, 0x44484a);
  caja(4.65, 6.4, 0.41, 0.49, 0.84, 0.97, 'liso', CREMA);
  caja(6.92, 7.02, 0, 4.85, 0.84, 0.96, 'metal', 0x3a3c3d); // dark downpipe

  // ---------- recessed balcony ----------
  caja(7.0, 10.3, 2.42, 2.58, 0.82, 2.42, 'liso', BLANCO);
  ventana('frente', 7.65, 8.75, 3.35, 4.65, 2.4, {vidrio: 0x3a4143, marco: 0x26282a, nx: 2, ny: 1});
  ventana('frente', 8.75, 9.6, 2.6, 4.65, 2.4, {vidrio: 0x353c3f, marco: 0x26282a, nx: 2, ny: 2});
  caja(7.15, 7.45, 4.15, 4.35, 2.36, 2.42, 'liso', 0x3b3b39);
  baranda('frente', 7.03, 9.35, 2.58, 0.92, {alto: 0.9, color: NEGRO, cada: 0.13});
  // tall security grille at the right part of the balcony
  barrasV(8.85, 9.4, 2.58, 4.82, 0.9, 5, NEGRO);
  seg(8.85, 3.5, 9.4, 3.5, 0.89, 0.03, NEGRO);
  seg(8.85, 4.2, 9.4, 4.2, 0.89, 0.03, NEGRO);
  // sloping white fins over the porch
  for (const x of [9.42, 10.36]) {
    const w = 0.13, A = [0.96, 3.65], B = [-0.55, 2.62];
    for (const xx of [x, x + w])
      cuad([xx, 2.38, A[0]], [xx, A[1], A[0]], [xx, B[1], B[0]], [xx, 2.28, B[0]], 'liso', BLANCO);
    cuad([x, A[1], A[0]], [x + w, A[1], A[0]], [x + w, B[1], B[0]], [x, B[1], B[0]], 'liso', 0xf2f1ed);
    cuad([x, 2.28, B[0]], [x + w, 2.28, B[0]], [x + w, B[1], B[0]], [x, B[1], B[0]], 'liso', BLANCO);
  }

  // ---------- porch: corrugated canopy, white pillars, black grilles ----------
  ondulado(6.95, 10.6, 2.25, -1.4, 2.47, 0.95, 0.2, 0.045, 2, 0xa9b1b5, 0x858e93);
  caja(7.0, 10.55, 2.14, 2.25, -1.3, -1.18, 'metal', 0x4a4e50);
  const pil = [7.0, 8.12, 9.24, 10.33];
  for (const x of pil) {
    caja(x, x + 0.22, 0, 2.2, -1.32, -1.1, 'liso', BLANCO);
    caja(x + 0.07, x + 0.15, 2.14, 2.24, -1.2, 0.96, 'metal', 0x4a4e50);
  }
  for (let i = 0; i < 3; i++) {
    const a = pil[i] + 0.22, b = pil[i + 1];
    caja(a, b, 0, 0.45, -1.27, -1.15, 'liso', BLANCO);
    barrasV(a + 0.04, b - 0.04, 0.45, 2.14, -1.21, 7, NEGRO);
    caja(a, b, 1.25, 1.3, -1.23, -1.19, 'metal', NEGRO);
    caja(a, b, 2.0, 2.05, -1.23, -1.19, 'metal', NEGRO);
  }
  ventana('frente', 7.35, 8.9, 0.8, 2.05, 0.95, {vidrio: 0x3a4244, marco: 0x2c2f31, nx: 3, ny: 1});
  caja(9.15, 10.05, 0, 2.1, 0.9, 0.97, 'metal', 0x3a3a39);

  // ---------- latticed white box ----------
  caja(10.25, 12.45, 2.42, 2.6, 0.78, 2.02, 'liso', BLANCO);
  ventana('frente', 10.38, 12.32, 2.68, 4.72, 0.95, {vidrio: 0x7f8b8b, marco: 0xf0f0ec, nx: 4, ny: 4, grosor: 0.08, saliente: 0.08});
  rejilla(10.46, 12.24, 2.76, 4.64, 4, 4, (a0, a1, y0, y1) => {
    const z = 0.85, c = 0xeeeeea, w = 0.03, dx = (a1 - a0) * 0.24, dy = (y1 - y0) * 0.24;
    const l = a0 + dx, r = a1 - dx, b = y0 + dy, t = y1 - dy;
    seg(l, b, r, b, z, w, c); seg(l, t, r, t, z, w, c);
    seg(l, b, l, t, z, w, c); seg(r, b, r, t, z, w, c);
    seg(a0, y0, l, b, z, w, c); seg(r, t, a1, y1, z, w, c);
    seg(a0, y1, l, t, z, w, c); seg(r, b, a1, y0, z, w, c);
  }, {margenX: 0, margenY: 0});
  ventana('izq', 1.1, 2.25, 2.7, 4.7, 10.3, {vidrio: 0x7f8b8b, marco: 0xf0f0ec, nx: 3, ny: 4});
  // entrance below
  caja(10.6, 11.5, 0, 2.15, 1.94, 2.02, 'metal', 0x3b322b);
  ventana('frente', 11.6, 12.3, 0.9, 2.1, 2.0, {vidrio: 0x3f484a, marco: 0x2c2f31, nx: 2, ny: 1});
  caja(10.3, 12.4, 0, 0.12, 1.1, 2.02, 'concreto', ZOC);

  // ---------- right cream bay ----------
  ventana('frente', 12.8, 14.42, 3.4, 4.55, 0.95, {vidrio: 0x666c6a, marco: 0x2e3133, nx: 4, ny: 1, grosor: 0.06});
  barrasV(12.87, 14.35, 3.45, 4.5, 0.86, 12, 0x3a3d3f);
  caja(12.75, 14.47, 3.31, 3.39, 0.84, 0.97, 'liso', CREMA2);
  ventana('frente', 12.8, 14.42, 0.8, 1.98, 0.95, {vidrio: 0x515b5e, marco: 0xe6e6e2, nx: 4, ny: 1});
  barrasV(12.88, 14.34, 0.86, 1.92, 0.85, 10, 0x3a3d3f);
  caja(12.75, 14.47, 0.71, 0.79, 0.84, 0.97, 'liso', CREMA2);
  caja(12.5, 12.62, 2.25, 2.45, 0.86, 0.97, 'metal', 0x4a4a48); // wall lamp

  // ---------- roof equipment ----------
  caja(13.25, 14.5, 5.8, 7.0, 5.7, 7.0, 'concreto', 0x77756e);
  caja(13.2, 14.55, 7.0, 7.08, 5.65, 7.05, 'concreto', 0x66645e);
  caja(11.95, 13.25, 5.8, 6.45, 5.75, 6.75, 'concreto', 0x7d7b74);
  tanque(12.3, 6.25, 0.33, 6.45, 7.05, 0x1f2123);
  tanque(12.92, 6.25, 0.3, 6.45, 7.2, 0x232527);
  // dish
  caja(14.2, 14.26, 6.5, 6.75, 5.45, 5.72, 'metal', 0x777777);
  cuad([14.0, 6.6, 5.44], [14.46, 6.6, 5.44], [14.4, 7.0, 5.56], [14.06, 7.0, 5.56], 'liso', 0xd9dad8);
  // antenna
  caja(12.58, 12.63, 6.4, 8.45, 6.2, 6.25, 'metal', 0x55575a);
  caja(12.0, 13.2, 7.85, 7.89, 6.2, 6.24, 'metal', 0x55575a);
  for (let i = 0; i < 6; i++) {
    const x = 12.05 + i * 0.22;
    caja(x, x + 0.02, 7.86, 7.88, 5.95, 6.5, 'metal', 0x55575a);
  }
  seg(12.6, 7.9, 13.05, 8.4, 6.2, 0.03, 0x55575a);
  // small vent pipe on the white roof
  caja(3.35, 3.45, 5.7, 6.75, 3.2, 3.3, 'metal', 0x3b3d3f);

  // ---------- rear facade ----------
  const atras = [[1.9, 3.2], [4.4, 6.1], [7.6, 9.3], [10.7, 12.4]];
  atras.forEach((v, i) => {
    const p = i === 0 ? 11.3 : 11.2;
    ventana('fondo', v[0], v[1], 3.4, 4.5, p, {vidrio: 0x566064, marco: 0x3a3d3f, nx: 3, ny: 1});
    ventana('fondo', v[0], v[1], 0.9, 2.05, p, {vidrio: 0x4d575b, marco: 0x3a3d3f, nx: 3, ny: 1});
  });
  caja(6.5, 7.3, 0, 2.1, 11.18, 11.26, 'metal', 0x5a5148);
  ventana('fondo', 11.4, 12.8, 1.1, 2.0, 14.3, {vidrio: 0x566064, marco: 0x3a3d3f, nx: 2, ny: 1});
}
