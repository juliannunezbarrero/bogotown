export const medidas = { ancho: 24.7, fondo: 78.8, alto: 38.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa9a59b, CON2 = 0x9c988e, JUNTA = 0x7d7a72, LOSA = 0x8f8b81;
  const OSC = 0x23282c, CIELO = 0x8fa3b3, ROJO = 0x8a3a30, AZUL = 0x2f5f94;
  const TEAL = 0x35b09a, NEGRO = 0x1d2022;
  const N = 10, H = 2.5, T = N * H;
  const X0 = 0.9, X1 = 16.7, Z0 = 68.0, ZR = 68.7, ZB = 77.5, Z1 = 78.1;

  // ---------- site ground, following the lot ----------
  caja(0.65, 22.3, 0, 0.06, 0.15, 10.85, 'concreto', 0x8d8678);
  caja(0.65, 10.6, 0, 0.06, 10.85, 67.5, 'concreto', 0x8d8678);
  caja(0.75, 18.6, 0, 0.06, 67.5, 78.2, 'concreto', 0x8d8678);

  // ---------- tower core ----------
  caja(X0 + 0.5, X1 - 0.5, 0, T, ZR, ZB, 'concreto', 0x6f6c66);

  // ---------- main facade ----------
  // solid cast concrete panels
  const muro = (a, b, y0, y1, c) => {
    caja(X0 + a, X0 + b, y0, y1, Z0, ZR, 'concreto', c);
    for (let y = Math.ceil((y0 + 0.1) / H) * H; y < y1 - 0.1; y += H)
      pano('frente', X0 + a, X0 + b, y - 0.05, y + 0.05, Z0 - 0.012, 'concreto', JUNTA);
  };
  const HF = 6 * H; // open frame below, walls above
  muro(0, 3.55, 0, T, CON);
  muro(4.8, 8.6, 0, T, CON);
  muro(9.9, 12.7, HF, T, CON2);
  muro(14.0, 15.8, HF, T, CON2);
  // formwork seams
  for (const s of [1.2, 2.4, 6.05, 7.3])
    pano('frente', X0 + s - 0.02, X0 + s + 0.02, 0, T, Z0 - 0.01, 'concreto', 0x8a877e);
  // damp stains
  for (const [a, b, y0, y1] of [[0.3, 0.9, 17.7, 19.9], [1.5, 2.2, 10.2, 12.4], [2.6, 3.3, 20.2, 22.4],
    [5.1, 5.9, 12.7, 14.9], [6.3, 7.1, 20.2, 22.3], [7.5, 8.3, 5.2, 7.4], [10.3, 11.1, 17.7, 19.9]])
    pano('frente', X0 + a, X0 + b, y0, y1, Z0 - 0.008, 'concreto', 0x918d83);

  // recessed vertical slots
  const hueco = (a, b, i, c) => {
    const y = i * H;
    pano('frente', X0 + a, X0 + b, y, y + H, ZR - 0.02, 'vidrio', c);
    caja(X0 + a, X0 + b, y + H - 0.22, y + H, Z0 + 0.06, ZR, 'concreto', LOSA);
  };
  for (let i = 0; i < N; i++) {
    hueco(3.55, 4.8, i, i % 3 === 1 ? CIELO : OSC);
    caja(X0 + 3.55, X0 + 4.8, i * H, i * H + 0.45, Z0 + 0.25, Z0 + 0.4, 'concreto', CON2);
    if (i >= 6) {
      hueco(8.6, 9.9, i, OSC);
      hueco(12.7, 14.0, i, i === 8 ? CIELO : OSC);
    }
  }

  // open concrete frame: three bays, six storeys
  const cols = [[8.6, 8.8], [10.75, 11.1], [13.05, 13.4], [15.4, 15.8]];
  for (const [a, b] of cols) caja(X0 + a, X0 + b, 0, HF, Z0, ZR, 'concreto', CON2);
  const bands = [0xd9b32c, 0xb8322c, 0x2d5fa8, 0xe8e4d8];
  for (let i = 0; i < 6; i++) {
    for (let k = 0; k < 3; k++) {
      const a = cols[k][1], b = cols[k + 1][0];
      hueco(a, b, i, (i + k) % 5 === 2 ? 0x4b565e : OSC);
      if (i === 4) caja(X0 + a, X0 + b, i * H, i * H + 1.5, Z0 + 0.2, Z0 + 0.35, 'ladrillo', ROJO);
      if (i === 5) caja(X0 + a, X0 + b, i * H, i * H + 0.8, Z0 + 0.2, Z0 + 0.35, 'ladrillo', ROJO);
      if (i > 0 && i < 4) baranda('frente', X0 + a, X0 + b, i * H, Z0 + 0.12, {alto: 0.9, color: 0x6d6250, cada: 0.6});
      // safety pennants hanging from the slab edge
      if (i === 1 || i === 2) {
        const n = 6, w = (b - a) / n, y = (i + 1) * H - 0.2;
        for (let q = 0; q < n; q++) {
          const p = X0 + a + q * w;
          cuad([p + 0.03, y, Z0 + 0.05], [p + w - 0.03, y, Z0 + 0.05],
            [p + w / 2 + 0.01, y - 0.32, Z0 + 0.05], [p + w / 2 - 0.01, y - 0.32, Z0 + 0.05], 'liso', bands[(q + k) % 4]);
        }
      }
    }
  }

  // ---------- side facades ----------
  const lado = (cara, xa, xb, pv, pj) => {
    const tr = [[ZR, 71.0], [72.2, 74.2], [75.4, ZB]];
    for (const [a, b] of tr) {
      caja(xa, xb, 0, T, a, b, 'concreto', CON);
      for (let i = 1; i < N; i++) pano(cara, a, b, i * H - 0.05, i * H + 0.05, pj, 'concreto', JUNTA);
    }
    for (const [a, b] of [[71.0, 72.2], [74.2, 75.4]])
      for (let i = 0; i < N; i++) {
        pano(cara, a, b, i * H, (i + 1) * H, pv, 'vidrio', OSC);
        caja(xa + 0.05, xb - 0.05, (i + 1) * H - 0.22, (i + 1) * H, a, b, 'concreto', LOSA);
        caja(xa + 0.15, xb - 0.15, i * H, i * H + 0.5, a, b, 'concreto', CON2);
      }
  };
  lado('izq', X0, X0 + 0.5, X0 + 0.48, X0 - 0.012);
  lado('der', X1 - 0.5, X1, X1 - 0.48, X1 + 0.012);

  // ---------- back facade ----------
  const tb = [[0, 2.6], [4.0, 7.0], [8.4, 11.4], [12.8, 15.8]];
  for (const [a, b] of tb) {
    caja(X0 + a, X0 + b, 0, T, ZB, Z1, 'concreto', CON);
    for (let i = 1; i < N; i++) pano('fondo', X0 + a, X0 + b, i * H - 0.05, i * H + 0.05, Z1 + 0.012, 'concreto', JUNTA);
  }
  for (let k = 0; k < 3; k++)
    for (let i = 0; i < N; i++) {
      const a = X0 + tb[k][1], b = X0 + tb[k + 1][0];
      pano('fondo', a, b, i * H, (i + 1) * H, ZB + 0.02, 'vidrio', OSC);
      caja(a, b, (i + 1) * H - 0.22, (i + 1) * H, ZB, Z1 - 0.06, 'concreto', LOSA);
      caja(a, b, i * H, i * H + 0.5, ZB + 0.2, ZB + 0.35, 'concreto', CON2);
    }

  // ---------- top: slab, work platform, storey being cast ----------
  caja(X0, X1, T, T + 0.2, Z0, Z1, 'concreto', LOSA);
  caja(X0 - 0.15, X1, T - 0.1, T + 0.02, 67.5, Z0, 'metal', 0x5d564a);
  for (let k = 0; k <= 10; k++) {
    const x = X0 + 0.05 + k * 1.56;
    cuad([x, T - 0.1, 67.55], [x + 0.08, T - 0.1, 67.55], [x + 0.08, T - 0.9, Z0], [x, T - 0.9, Z0], 'metal', 0x4b463e);
  }
  baranda('frente', X0 - 0.1, X1 - 0.05, T + 0.02, 67.56, {alto: 1.0, color: 0x6b6458, cada: 0.8});
  baranda('izq', Z0, Z1 - 0.1, T + 0.2, X0 + 0.08, {alto: 1.0, color: 0x6b6458, cada: 1});
  baranda('der', Z0, Z1 - 0.1, T + 0.2, X1 - 0.08, {alto: 1.0, color: 0x6b6458, cada: 1});
  baranda('fondo', X0 + 0.1, X1 - 0.1, T + 0.2, Z1 - 0.08, {alto: 1.0, color: 0x6b6458, cada: 1});
  const R = T + 0.2;
  // formwork and new walls
  caja(X0 + 4.9, X0 + 8.5, R, R + 1.9, 68.5, 68.75, 'concreto', 0x85827a);
  for (let k = 0; k < 7; k++)
    caja(X0 + 4.95 + k * 0.55, X0 + 5.03 + k * 0.55, R, R + 2.0, 68.4, 68.5, 'metal', 0x59564f);
  for (let k = 0; k < 3; k++)
    caja(X0 + 4.9, X0 + 8.5, R + 0.4 + k * 0.6, R + 0.48 + k * 0.6, 68.42, 68.5, 'metal', 0x59564f);
  caja(X0 + 9.9, X0 + 12.7, R, R + 2.2, 68.3, 68.5, 'concreto', CON2);
  caja(X0 + 14.0, X0 + 15.6, R, R + 2.2, 68.3, 68.5, 'concreto', CON2);
  caja(X0 + 12.7, X0 + 14.0, R + 1.9, R + 2.2, 68.3, 68.5, 'concreto', CON2);
  caja(X0 + 15.4, X0 + 15.6, R, R + 2.2, 68.5, 73.0, 'concreto', CON2);
  caja(X0 + 4.9, X0 + 5.1, R, R + 1.9, 68.75, 73.5, 'concreto', 0x85827a);
  caja(X0 + 5.1, X0 + 9.0, R, R + 2.2, 73.5, 73.7, 'concreto', CON);
  // rebar starters
  for (let k = 0; k < 15; k++) {
    const h = 1.1 + (k * 7 % 5) * 0.22;
    caja(X0 + 0.4 + k * 0.3, X0 + 0.43 + k * 0.3, R, R + h, 68.4, 68.43, 'metal', 0x5a4438);
    caja(X0 + 0.6 + k * 1.0, X0 + 0.63 + k * 1.0, R, R + h, 77.4, 77.43, 'metal', 0x5a4438);
  }
  // stacked material on the slab
  caja(X0 + 1.2, X0 + 3.4, R, R + 0.6, 71, 73, 'liso', 0x8d7350);
  caja(X0 + 10.5, X0 + 13.0, R, R + 0.5, 74, 76, 'metal', 0x6d6f70);

  // ---------- tower crane ----------
  const ax = 17.1, bx = 18.5, az = 68.2, bz = 69.6, MT = 36.4, g = 0.14;
  caja(ax - 0.2, bx + 0.05, 0, 0.6, az - 0.2, bz + 0.2, 'concreto', 0x8f8b81);
  for (const x of [ax, bx - g]) for (const z of [az, bz - g]) caja(x, x + g, 0.5, MT, z, z + g, 'metal', AZUL);
  const niv = 24, dh = (MT - 0.6) / niv;
  for (let i = 0; i < niv; i++) {
    const y = 0.6 + i * dh, t = y + dh, e = 0.1;
    for (const z of [az + 0.05, bz - 0.05]) {
      const p = i % 2 ? ax : bx, q = i % 2 ? bx : ax;
      cuad([p, y, z], [p, y + e, z], [q, t, z], [q, t - e, z], 'metal', AZUL);
      cuad([ax, t - e, z], [bx, t - e, z], [bx, t, z], [ax, t, z], 'metal', AZUL);
    }
    for (const x of [ax + 0.05, bx - 0.05]) {
      const p = i % 2 ? az : bz, q = i % 2 ? bz : az;
      cuad([x, y, p], [x, y + e, p], [x, t, q], [x, t - e, q], 'metal', AZUL);
      cuad([x, t - e, az], [x, t - e, bz], [x, t, bz], [x, t, az], 'metal', AZUL);
    }
  }
  // ties to the building
  for (const y of [12.3, 22.3]) {
    caja(X1 - 0.1, ax + 0.1, y, y + 0.15, az, az + 0.15, 'metal', AZUL);
    caja(X1 - 0.1, ax + 0.1, y, y + 0.15, bz - 0.15, bz, 'metal', AZUL);
  }
  // slewing platform and cab
  caja(ax - 1.3, bx + 0.05, 34.0, 34.15, az - 0.1, bz + 0.1, 'metal', 0x3d4850);
  caja(ax - 1.2, ax, 34.15, 36.1, az, az + 1.2, 'liso', 0xd5d6d0);
  ventana('frente', ax - 1.1, ax - 0.1, 34.7, 35.9, az, {vidrio: 0x2f3e48, marco: 0xc8c9c4});
  ventana('izq', az + 0.1, az + 1.1, 34.7, 35.9, ax - 1.2, {vidrio: 0x2f3e48, marco: 0xc8c9c4});
  baranda('frente', ax, bx, 34.15, az - 0.05, {alto: 1.0, color: 0xb9a24a, cada: 0.5});
  caja(ax, bx, MT, MT + 0.3, az, bz, 'metal', 0x33404a);
  // jib, slewed over the slab so it remains inside the lot
  const jy = MT + 0.3, jt = jy + 1.3, jx = 1.0, zm = (az + bz) / 2;
  caja(jx, bx, jy, jy + 0.13, az + 0.1, az + 0.23, 'metal', AZUL);
  caja(jx, bx, jy, jy + 0.13, bz - 0.23, bz - 0.1, 'metal', AZUL);
  caja(jx, bx, jt - 0.13, jt, zm - 0.07, zm + 0.07, 'metal', AZUL);
  const nj = 14, dj = (bx - jx) / nj;
  for (let i = 0; i < nj; i++) {
    const x = jx + i * dj, m = x + dj / 2, f = x + dj;
    for (const z of [az + 0.16, bz - 0.16]) {
      cuad([x, jy + 0.05, z], [x + 0.09, jy + 0.05, z], [m + 0.04, jt - 0.05, zm], [m - 0.05, jt - 0.05, zm], 'metal', AZUL);
      cuad([f - 0.09, jy + 0.05, z], [f, jy + 0.05, z], [m + 0.05, jt - 0.05, zm], [m - 0.04, jt - 0.05, zm], 'metal', AZUL);
    }
    cuad([x, jy + 0.06, az + 0.16], [x + 0.09, jy + 0.06, az + 0.16], [x + 0.09, jy + 0.06, bz - 0.16], [x, jy + 0.06, bz - 0.16], 'metal', AZUL);
  }
  // trolley, cable and hook
  caja(6.4, 7.3, jy - 0.2, jy + 0.02, az + 0.1, bz - 0.1, 'metal', 0x33404a);
  caja(6.83, 6.87, 31.5, jy - 0.15, zm - 0.02, zm + 0.02, 'metal', 0x222222);
  caja(6.7, 7.0, 31.0, 31.55, zm - 0.12, zm + 0.12, 'metal', 0xc79a2a);

  // ---------- street enclosure of the site ----------
  baranda('frente', 0.7, 22.2, 0.06, 0.25, {alto: 2.3, color: NEGRO, cada: 0.2});
  caja(0.7, 22.2, 0, 2.0, 0.36, 0.4, 'liso', TEAL);
  for (let k = 0; k <= 7; k++) {
    const x = 0.7 + k * 3.05;
    caja(x, x + 0.12, 0, 2.5, 0.22, 0.36, 'metal', NEGRO);
  }
  for (let k = 0; k < 28; k++) {
    const x = 0.95 + k * 0.76;
    pano('frente', x, x + 0.1, 0.05, 1.98, 0.35, 'liso', 0x2a9684);
  }
  caja(0.7, 0.74, 0, 2.0, 0.4, 10.8, 'liso', TEAL);
  caja(22.16, 22.2, 0, 2.0, 0.4, 10.8, 'liso', TEAL);
  caja(10.6, 22.2, 0, 2.0, 10.76, 10.8, 'liso', TEAL);
}
