export const medidas = { ancho: 14.7, fondo: 27.5, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14.7, ZB = 27.35, H = 7.5;
  const blanco = 0xe4e4e2, gris = 0xb9b8b3, reja = 0xd6d5cc, azul = 0x2b3f8c, rojo = 0xc8352f;
  const vid = 0x2c353b, alum = 0xd3d6d6, lona = 0x85857f;

  // ---------- Main volume ----------
  caja(0, W, 0, 6.4, 0.3, ZB, 'concreto', 0xcfcec9);

  // ---------- Front wall with real openings ----------
  const muro = (y0, y1, tramos) => {
    for (const t of tramos) caja(t[0], t[1], y0, y1, 0, 0.3, 'liso', blanco);
  };
  muro(0, 2.6, [[0, 0.35], [4.55, 6.0], [9.3, 10.5], [13.8, W]]);
  muro(2.6, 4.25, [[0, 0.35], [4.55, W]]);
  muro(4.25, 4.45, [[0, 0.35], [4.55, 5.9], [9.0, 10.3], [13.4, W]]);
  muro(4.45, 5.85, [[0, 5.9], [9.0, 10.3], [13.4, W]]);
  muro(5.85, H, [[0, W]]);
  caja(0, W, H, H + 0.06, 0, 0.34, 'concreto', 0x9b9a95);

  // Worn plinth
  for (const t of [[0, 0.35], [4.55, 6.0], [9.3, 10.5], [13.8, W]]) {
    pano('frente', t[0], t[1], 0, 0.22, -0.012, 'concreto', 0xa9a8a3);
  }

  // ---------- Vehicle gate ----------
  const gx0 = 0.35, gx1 = 4.55, gy = 4.45;
  caja(gx0, gx1, 0, gy, 0.14, 0.3, 'liso', 0xdededa);
  for (let i = 0; i <= 16; i++) {
    const x = gx0 + 0.04 + i * (gx1 - gx0 - 0.08) / 16;
    caja(x - 0.018, x + 0.018, 0.05, gy - 0.05, 0.11, 0.14, 'liso', 0xcacac5);
  }
  caja(gx0, gx0 + 0.08, 0, gy, 0.05, 0.14, 'metal', 0xc4c4bf);
  caja(gx1 - 0.08, gx1, 0, gy, 0.05, 0.14, 'metal', 0xc4c4bf);
  caja(gx0, gx1, gy - 0.09, gy, 0.05, 0.14, 'metal', 0xc4c4bf);
  pano('frente', 2.43, 2.47, 0, gy - 0.09, 0.1, 'liso', 0x62625f);
  // wicket door in the right leaf
  pano('frente', 2.75, 2.78, 0.1, 2.15, 0.1, 'liso', 0x7c7c78);
  pano('frente', 3.62, 3.65, 0.1, 2.15, 0.1, 'liso', 0x7c7c78);
  pano('frente', 2.75, 3.65, 2.12, 2.15, 0.1, 'liso', 0x7c7c78);
  caja(2.52, 2.6, 1.15, 1.4, 0.07, 0.14, 'metal', 0x55565a);

  // Parking sign above the gate
  caja(0.5, 4.6, 4.85, 5.75, -0.08, 0, 'liso', 0xb4bfd0);
  aviso('frente', 0.56, 4.54, 5.3, 5.71, -0.095, 'PARQUEADERO EXCLUSIVO CLIENTES', {fondo: 0xb4bfd0, tinta: 0x26356f});
  aviso('frente', 1.7, 3.15, 4.9, 5.27, -0.095, 'DEPRIS', {fondo: 0xb4bfd0, tinta: azul});
  cuad([3.2, 4.96, -0.095], [3.62, 4.96, -0.095], [3.43, 5.24, -0.095], [3.4, 5.24, -0.095], 'liso', rojo);

  // ---------- Upper windows with security grilles ----------
  for (const v of [[5.9, 9.0], [10.3, 13.4]]) {
    const a = v[0], b = v[1], y0 = 4.25, y1 = 5.85;
    ventana('frente', a, b, y0, y1, 0.27, {vidrio: 0x3b4446, marco: 0xb8b8b0, nx: 4, ny: 2});
    caja(a - 0.05, b + 0.05, y0 - 0.07, y0, -0.1, 0.02, 'concreto', gris);
    const n = 20;
    for (let i = 0; i <= n; i++) {
      const x = a + 0.02 + i * (b - a - 0.04) / n;
      caja(x - 0.016, x + 0.016, y0, y1, -0.075, -0.045, 'metal', reja);
    }
    for (const y of [y0, y0 + 0.36, y0 + 0.78, y0 + 1.2, y1 - 0.04]) {
      caja(a, b, y, y + 0.035, -0.08, -0.04, 'metal', reja);
    }
    // small alternating ornament plates of the grille
    for (let i = 0; i < n; i += 2) {
      const x = a + 0.02 + i * (b - a - 0.04) / n, d = (b - a - 0.04) / n;
      const y = (i % 4 === 0) ? y0 + 0.5 : y0 + 0.93;
      caja(x, x + d, y, y + 0.035, -0.075, -0.045, 'metal', reja);
    }
    for (const x of [a, b - 0.04]) {
      for (const y of [y0 + 0.02, y1 - 0.06]) caja(x, x + 0.04, y, y + 0.04, -0.05, 0.25, 'metal', reja);
    }
  }

  // ---------- Shopfronts ----------
  for (const s of [[6.0, 9.3], [10.5, 13.8]]) {
    const a = s[0], b = s[1], w = (b - a) / 4;
    caja(a, b, 0, 0.08, 0.05, 0.3, 'concreto', 0x8d8c87);
    ventana('frente', a, b, 0.08, 2.6, 0.27, {vidrio: vid, marco: alum, grosor: 0.08, nx: 4, ny: 1});
    for (let i = 0; i < 4; i++) {
      const p0 = a + i * w + 0.07, p1 = a + (i + 1) * w - 0.07;
      pano('frente', p0, p1, 0.3, 0.78, 0.225, 'liso', 0x8996b5);
      pano('frente', p0, p1, 0.84, 1.2, 0.225, 'liso', 0xb9c0c8);
    }
    // white triangle decal and door handles
    const c = a + 1.5 * w;
    cuad([c - 0.28, 1.5, 0.222], [c + 0.28, 1.5, 0.222], [c + 0.03, 2.05, 0.222], [c - 0.01, 2.05, 0.222], 'liso', 0xd5d8da);
    caja(a + 2 * w - 0.1, a + 2 * w - 0.06, 0.95, 1.4, 0.15, 0.27, 'metal', 0x8b8d8e);
    caja(a + 2 * w + 0.06, a + 2 * w + 0.1, 0.95, 1.4, 0.15, 0.27, 'metal', 0x8b8d8e);
  }

  // ---------- Grey canvas awnings ----------
  for (const t of [[5.85, 9.75], [10.2, 14.2]]) {
    const a = t[0], b = t[1], yt = 3.12, yb = 2.72, zf = -1.0;
    cuad([a, yb, zf], [b, yb, zf], [b, yt, 0], [a, yt, 0], 'liso', lona);
    cuad([a, yb - 0.16, zf], [b, yb - 0.16, zf], [b, yb, zf], [a, yb, zf], 'liso', 0x74746f);
    for (const x of [a, b]) {
      cuad([x, yb - 0.16, zf], [x, yb - 0.02, 0], [x, yt, 0], [x, yb, zf], 'liso', 0x6d6d68);
    }
    caja(a, b, yt - 0.03, yt + 0.04, -0.06, 0, 'metal', 0x8c8c88);
    for (let i = 1; i < 4; i++) {
      const x = a + i * (b - a) / 4;
      cuad([x - 0.02, yb + 0.012, zf], [x + 0.02, yb + 0.012, zf], [x + 0.02, yt + 0.012, 0], [x - 0.02, yt + 0.012, 0], 'liso', 0x696964);
    }
  }

  // ---------- Large DEPRIS Aeropuerto sign ----------
  const sx0 = 5.6, sx1 = 13.35, sy0 = 5.95, sy1 = 7.46, sz = -0.28, fs = 0xd9dce2;
  caja(sx0, sx1, sy0, sy1, sz, 0, 'liso', azul);
  pano('frente', sx0 + 0.04, sx1 - 0.07, sy0 + 0.03, sy1 - 0.03, sz - 0.012, 'liso', fs);
  aviso('frente', 6.2, 11.05, 6.42, 7.38, sz - 0.024, 'DEPRIS', {fondo: fs, tinta: azul});
  for (let i = 0; i < 4; i++) {
    const y = 6.56 + i * 0.1;
    pano('frente', 6.3, 10.95, y, y + 0.022, sz - 0.036, 'liso', fs);
  }
  // red triangle with its pale cut-out
  cuad([11.1, 6.5, sz - 0.024], [12.6, 6.5, sz - 0.024], [11.88, 7.37, sz - 0.024], [11.82, 7.37, sz - 0.024], 'liso', rojo);
  cuad([11.32, 6.5, sz - 0.036], [11.72, 6.5, sz - 0.036], [11.86, 6.84, sz - 0.036], [11.55, 6.78, sz - 0.036], 'liso', fs);
  aviso('frente', 10.1, 12.7, 6.02, 6.4, sz - 0.024, 'Aeropuerto', {fondo: fs, tinta: rojo});
  for (let i = 0; i < 3; i++) {
    pano('frente', 8.9, 10.05, 6.09 + i * 0.1, 6.14 + i * 0.1, sz - 0.024, 'liso', rojo);
  }

  // Small fixtures on the white wall
  caja(14.2, 14.38, 4.2, 4.45, -0.08, 0, 'metal', 0x6a6b6b);
  caja(5.1, 5.3, 2.5, 2.62, -0.14, 0, 'metal', 0x8a8b8b);

  // ---------- Side and rear parapets ----------
  caja(0, 0.22, 6.4, 7.15, 0.3, ZB, 'concreto', 0xc6c5c0);
  caja(W - 0.22, W, 6.4, 7.15, 0.3, ZB, 'concreto', 0xc6c5c0);
  caja(0.22, W - 0.22, 6.4, 7.3, ZB - 0.22, ZB, 'concreto', 0xc6c5c0);
  caja(0, 0.26, 7.15, 7.2, 0.34, ZB, 'concreto', 0x93928d);
  caja(W - 0.26, W, 7.15, 7.2, 0.34, ZB, 'concreto', 0x93928d);
  caja(0, W, 7.3, 7.35, ZB - 0.26, ZB, 'concreto', 0x93928d);

  // Shallow gabled metal roof behind the parapets
  const mx = W / 2, ye = 6.45, yr = 7.15, z0 = 0.3, z1 = ZB - 0.22;
  cuad([0.22, ye, z0], [0.22, ye, z1], [mx, yr, z1], [mx, yr, z0], 'metal', 0x979b9b);
  cuad([mx, yr, z0], [mx, yr, z1], [W - 0.22, ye, z1], [W - 0.22, ye, z0], 'metal', 0x8f9393);
  const yAt = x => yr - (yr - ye) * Math.abs(x - mx) / (mx - 0.22);
  for (let i = 1; i < 14; i++) {
    const z = z0 + i * (z1 - z0) / 14;
    for (const e of [[0.22, mx], [mx, W - 0.22]]) {
      cuad([e[0], yAt(e[0]) + 0.015, z - 0.03], [e[1], yAt(e[1]) + 0.015, z - 0.03],
           [e[1], yAt(e[1]) + 0.015, z + 0.03], [e[0], yAt(e[0]) + 0.015, z + 0.03], 'metal', 0x767a7a);
    }
  }
  // translucent skylight strips
  for (const z of [5, 11, 17, 23]) {
    for (const e of [[1.8, 5.8], [8.9, 12.9]]) {
      cuad([e[0], yAt(e[0]) + 0.03, z], [e[1], yAt(e[1]) + 0.03, z],
           [e[1], yAt(e[1]) + 0.03, z + 0.9], [e[0], yAt(e[0]) + 0.03, z + 0.9], 'liso', 0xc7d0ce);
    }
  }
  caja(mx - 0.15, mx + 0.15, yr - 0.05, yr + 0.04, z0, z1, 'metal', 0x7f8383);

  // ---------- Party walls: blank, with subtle structural joints ----------
  for (let i = 1; i < 6; i++) {
    const z = i * ZB / 6;
    pano('izq', z - 0.03, z + 0.03, 0, 6.4, -0.0, 'concreto', 0xb0afaa);
    pano('der', z - 0.03, z + 0.03, 0, 6.4, W, 'concreto', 0xb0afaa);
  }

  // ---------- Rear facade (inferred) ----------
  rejilla(1.2, 13.5, 4.2, 5.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x3b4446, marco: 0xb8b8b0, nx: 3, ny: 1});
  }, {margenX: 0.5, margenY: 0.1});
  caja(5.6, 9.1, 0, 3.2, ZB, ZB + 0.06, 'metal', 0xa3a6a5);
  for (let i = 1; i < 10; i++) {
    pano('fondo', 5.6, 9.1, i * 0.32, i * 0.32 + 0.03, ZB + 0.075, 'liso', 0x7f8281);
  }
  caja(11.2, 12.2, 0, 2.2, ZB, ZB + 0.06, 'metal', 0x777b7c);
}
