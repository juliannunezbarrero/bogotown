export const medidas = { ancho: 39.9, fondo: 7.4, alto: 6.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 39.9, D = 7.4;
  const ROJO = 0xcf2029, BLANCO = 0xc9ccd1, GRIS = 0x6b7077, NEGRO = 0x1f2124;
  const PLAFON = 0xb9b8b3, CLARO = 0xe9e9e6, VID = 0x35434c;
  const S = 5.1, T1 = 6.3, T2 = 6.55, XW = 12.6;

  // ---------- Canopy: perimeter fascias, soffit and roof deck ----------
  caja(0, W - 0.05, S, T1, 0.15, 0.4, 'liso', ROJO);
  caja(0, W - 0.05, S, T1, D - 0.25, D, 'liso', ROJO);
  caja(0, 0.25, S, T1, 0.15, D, 'liso', ROJO);
  caja(W - 0.3, W - 0.05, S, T2, 0.05, D, 'liso', ROJO);
  // raised light grey edge on the right-hand two thirds
  caja(XW, W - 0.3, T1, T2, 0.15, 0.4, 'liso', BLANCO);
  caja(XW, W - 0.3, T1, T2, D - 0.25, D, 'liso', BLANCO);
  caja(XW, XW + 0.15, 5.95, T2, 0.4, D - 0.25, 'liso', BLANCO);
  techo(0.2, W - 0.2, 0.3, D - 0.2, 6.0, 'metal', 0x9a9d9f);
  for (let x = 2; x < W - 1; x += 2) {
    caja(x - 0.03, x + 0.03, 6.0, 6.06, 0.4, D - 0.25, 'metal', 0x8b8e90);
  }
  cuad([0, S, 0.15], [W - 0.05, S, 0.15], [W - 0.05, S, D], [0, S, D], 'liso', PLAFON);

  // light grey wedge projecting over the red band, growing to the right
  const yb = 5.32;
  cuad([XW, T1 - 0.02, 0.04], [W - 0.05, yb, 0.04], [W - 0.05, T2, 0.04], [XW, T2, 0.04], 'liso', BLANCO);
  cuad([XW, T1 - 0.02, 0.04], [W - 0.05, yb, 0.04], [W - 0.05, yb, 0.16], [XW, T1 - 0.02, 0.16], 'liso', 0x8f9296);
  cuad([XW, T2, 0.04], [W - 0.05, T2, 0.04], [W - 0.05, T2, 0.16], [XW, T2, 0.16], 'liso', BLANCO);
  cuad([XW, T1 - 0.02, 0.04], [XW, T2, 0.04], [XW, T2, 0.16], [XW, T1 - 0.02, 0.16], 'liso', BLANCO);
  // red diagonal at the right corner
  cuad([38.85, S, 0.0], [W, S, 0.0], [W, T2, 0.0], [39.6, T2, 0.0], 'liso', ROJO);
  cuad([W, S, 0.0], [W, S, 0.15], [W, T2, 0.15], [W, T2, 0.0], 'liso', ROJO);

  // fascia panel joints
  for (let x = 6.2; x < 12; x += 3.1) {
    pano('frente', x, x + 0.02, S, T1, 0.135, 'liso', 0xa81a22);
  }

  // ---------- Star logo ----------
  const cx = 38.2, cy = 5.94, R = 0.5;
  const disco = (r, z, col) => {
    const n = 20;
    for (let i = 0; i < n; i += 2) {
      const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n, c = (i + 2) * 2 * Math.PI / n;
      cuad([cx, cy, z],
        [cx + r * Math.cos(a), cy + r * Math.sin(a), z],
        [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
        [cx + r * Math.cos(c), cy + r * Math.sin(c), z], 'liso', col);
    }
  };
  const estrella = (ex, ey, r, z, col) => {
    const q = r * 0.4;
    for (let i = 0; i < 5; i++) {
      const a = Math.PI / 2 + i * 2 * Math.PI / 5, h = Math.PI / 5;
      cuad([ex, ey, z],
        [ex + q * Math.cos(a - h), ey + q * Math.sin(a - h), z],
        [ex + r * Math.cos(a), ey + r * Math.sin(a), z],
        [ex + q * Math.cos(a + h), ey + q * Math.sin(a + h), z], 'liso', col);
    }
  };
  disco(R, 0.0, ROJO);
  estrella(cx, cy, 0.45, -0.025, 0xffffff);
  pano('frente', cx - 0.13, cx + 0.13, cy + 0.05, cy + 0.11, -0.045, 'liso', ROJO);
  pano('frente', cx - 0.035, cx + 0.035, cy - 0.16, cy + 0.06, -0.045, 'liso', ROJO);

  // ---------- Signs ----------
  aviso('frente', 0.85, 4.85, 5.3, 6.12, 0.12, 'TEXACO', { fondo: ROJO, tinta: 0xffffff });
  aviso('der', 1.0, 5.0, 5.4, 6.25, W - 0.02, 'TEXACO', { fondo: ROJO, tinta: 0xffffff });
  aviso('frente', 21.2, 22.7, 5.16, 5.32, 0.12, 'Alfaro Márquez Ltda.', { fondo: ROJO, tinta: 0xffffff });

  // ---------- Soffit: joints and recessed luminaires ----------
  for (let x = 1.33; x < W - 0.5; x += 1.33) {
    cuad([x, S - 0.012, 0.4], [x + 0.025, S - 0.012, 0.4], [x + 0.025, S - 0.012, D - 0.25], [x, S - 0.012, D - 0.25], 'liso', 0x9b9a96);
  }
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 2; j++) {
      const x = 2.6 + i * 4.9, z = 2.0 + j * 3.4;
      caja(x - 0.32, x + 0.32, S - 0.05, S, z - 0.32, z + 0.32, 'liso', 0xd5d5d2);
      cuad([x - 0.25, S - 0.06, z - 0.25], [x + 0.25, S - 0.06, z - 0.25], [x + 0.25, S - 0.06, z + 0.25], [x - 0.25, S - 0.06, z + 0.25], 'liso', 0xf6f4e8);
    }
  }
  // black floodlights hanging near the front edge
  for (const x of [15.0, 31.2]) {
    caja(x - 0.04, x + 0.04, S - 0.2, S, 0.75, 0.83, 'metal', NEGRO);
    caja(x - 0.16, x + 0.16, S - 0.4, S - 0.18, 0.65, 0.93, 'metal', NEGRO);
  }

  // ---------- Station shop (red and grey, glazed front) ----------
  // In the photos it stands behind the canopy; brought forward to fit the lot.
  {
    const x0 = 25.0, x1 = 31.3, z0 = 5.6, z1 = 7.1;
    caja(x0, x1, 0, 2.85, z0, z1, 'liso', 0xb4b7ba);
    caja(x0 - 0.08, x1 + 0.08, 2.85, 3.5, z0 - 0.12, z1 + 0.05, 'liso', 0xa9adb1);
    caja(x0 + 1.3, x1 - 1.3, 2.8, 3.62, z0 - 0.2, z0 + 0.3, 'liso', ROJO);
    // shop windows either side of a double glass door
    ventana('frente', x0 + 0.2, x0 + 2.25, 0.3, 2.72, z0, { vidrio: VID, marco: 0x8c9095, nx: 2 });
    ventana('frente', x0 + 2.3, x0 + 4.0, 0.03, 2.72, z0, { vidrio: 0x3d4c55, marco: ROJO, nx: 2 });
    ventana('frente', x0 + 4.05, x1 - 0.2, 0.3, 2.72, z0, { vidrio: VID, marco: 0x8c9095, nx: 2 });
    ventana('izq', z0 + 0.25, z1 - 0.25, 0.9, 2.5, x0, { vidrio: VID, marco: 0x8c9095 });
    ventana('der', z0 + 0.25, z1 - 0.25, 0.9, 2.5, x1, { vidrio: VID, marco: 0x8c9095 });
    pano('fondo', x0 + 0.6, x0 + 1.5, 0.02, 2.1, z1 + 0.015, 'metal', GRIS);
  }

  // ---------- Lubrication booth (dark blue glass, yellow posts) ----------
  // Also behind the canopy in the photos; brought forward to fit the lot.
  {
    const x0 = 3.9, x1 = 9.7, z0 = 5.75, z1 = 7.05;
    const AZUL = 0x1e2c48, AMAR = 0xd9a520;
    caja(x0, x1, 0, 2.75, z0, z1, 'liso', AZUL);
    caja(x0 - 0.25, x1 + 0.25, 2.75, 2.98, z0 - 0.45, z1 + 0.1, 'metal', 0xb5b6b2);
    caja(x0 + 1.2, x1 - 1.2, 2.98, 3.5, z0 + 0.15, z1 - 0.15, 'metal', 0xa7aaab);
    for (const x of [x0 - 0.05, x1 + 0.05]) {
      caja(x - 0.1, x + 0.1, 0, 2.75, z0 - 0.35, z0 - 0.15, 'metal', AMAR);
    }
    rejilla(x0 + 0.12, x1 - 0.12, 0.85, 2.65, 3, 1, (a0, a1, y0, y1) => {
      ventana('frente', a0, a1, y0, y1, z0, { vidrio: 0x2b4470, marco: AZUL, nx: 2 });
    }, { margenX: 0.03, margenY: 0.02 });
    aviso('frente', x0 + 0.3, x1 - 0.3, 0.2, 0.72, z0 - 0.02, 'LUBRICANTES', { fondo: 0x20242c, tinta: 0xe8b52a });
    ventana('izq', z0 + 0.2, z1 - 0.2, 0.9, 2.55, x0, { vidrio: 0x2b4470, marco: AZUL });
    ventana('der', z0 + 0.2, z1 - 0.2, 0.9, 2.55, x1, { vidrio: 0x2b4470, marco: AZUL });
    pano('fondo', x0 + 0.6, x0 + 1.5, 0.02, 2.1, z1 + 0.015, 'metal', GRIS);
  }

  // ---------- Fuel dispenser ----------
  const surtidor = (x0, z, lado) => {
    const x1 = x0 + 1.05, za = z - 0.32, zb = z + 0.32, b = 0.15;
    caja(x0, x1, b, 0.95, za, zb, 'liso', ROJO);
    caja(x0, x1, 0.95, 1.95, za, zb, 'liso', NEGRO);
    caja(x0, x0 + 0.08, 1.95, 2.3, z - 0.1, z + 0.1, 'metal', GRIS);
    caja(x1 - 0.08, x1, 1.95, 2.3, z - 0.1, z + 0.1, 'metal', GRIS);
    // red header, slightly flared
    const h0 = 2.28, h1 = 2.72, xa = x0 - 0.12, xb = x1 + 0.12;
    caja(xa, xb, h0, h1, za, zb, 'liso', ROJO);
    cuad([xa, h0, za], [xb, h0, za], [xb, h0, zb], [xa, h0, zb], 'liso', 0x9c1820);
    aviso('frente', x0 + 0.38, x1 + 0.06, 2.38, 2.62, za - 0.015, 'TEXACO', { fondo: ROJO, tinta: 0xffffff });
    aviso('fondo', x0 + 0.1, x1 - 0.1, 2.38, 2.62, zb + 0.015, 'TEXACO', { fondo: ROJO, tinta: 0xffffff });
    estrella(x0 + 0.12, 2.5, 0.16, za - 0.02, 0xffffff);
    // displays and lower emblem
    ventana('frente', x0 + 0.12, x1 - 0.12, 1.4, 1.87, za, { vidrio: VID, marco: 0x8c9095, grosor: 0.05, saliente: 0.04, nx: 2 });
    ventana('fondo', x0 + 0.12, x1 - 0.12, 1.4, 1.87, zb, { vidrio: VID, marco: 0x8c9095, grosor: 0.05, saliente: 0.04 });
    for (let k = 0; k < 3; k++) {
      const n0 = x0 + 0.16 + k * 0.27;
      caja(n0, n0 + 0.17, 1.02, 1.32, za - 0.09, za, 'liso', [0x2f6f45, 0xb9bcc0, 0xc62a2f][k]);
      caja(n0, n0 + 0.17, 1.02, 1.32, zb, zb + 0.09, 'liso', [0x2f6f45, 0xb9bcc0, 0xc62a2f][k]);
    }
    estrella((x0 + x1) / 2, 0.55, 0.27, za - 0.02, 0xffffff);
    pano('fondo', x0 + 0.25, x1 - 0.25, 0.4, 0.7, zb + 0.015, 'liso', CLARO);
    // hoses on the outer side
    const xm = lado > 0 ? x1 : x0 - 0.05;
    caja(xm, xm + 0.05, 0.4, 1.9, z - 0.2, z - 0.15, 'liso', 0x111111);
    caja(xm, xm + 0.05, 0.4, 1.9, z + 0.15, z + 0.2, 'liso', 0x111111);
    caja(xm, xm + 0.05, 0.36, 0.42, z - 0.2, z + 0.2, 'liso', 0x111111);
  };

  // ---------- Bollard ----------
  const bolardo = (x, z) => {
    caja(x - 0.09, x + 0.09, 0, 1.0, z - 0.09, z + 0.09, 'liso', 0xd5302c);
    caja(x - 0.1, x + 0.1, 0.72, 0.84, z - 0.1, z + 0.1, 'liso', 0xf0f0ee);
  };

  // ---------- Four oblique islands, two columns each ----------
  const frentes = [4.9, 15.5, 26.1, 36.7];
  const zf = 1.9, zt = 5.4, m = -0.8, hw = 1.4;
  for (let i = 0; i < 4; i++) {
    const fx = frentes[i], bx = fx + m * (zt - zf);
    const za = 1.2, zb = 6.2;
    const ca = fx + m * (za - zf), cb = fx + m * (zb - zf), h = 0.15;
    const A = [ca - hw, za], B = [ca + hw, za], C = [cb + hw, zb], E = [cb - hw, zb];
    const P = [A, B, C, E];
    cuad([A[0], h, A[1]], [B[0], h, B[1]], [C[0], h, C[1]], [E[0], h, E[1]], 'concreto', 0xa19e96);
    for (let k = 0; k < 4; k++) {
      const p = P[k], q = P[(k + 1) % 4];
      cuad([p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], h, q[1]], [p[0], h, p[1]], 'concreto', k % 2 ? 0xc9a93a : 0x8f8c85);
    }

    // columns
    for (const c of [[fx, zf], [bx, zt]]) {
      const x = c[0], z = c[1];
      caja(x - 0.19, x + 0.19, 0, S, z - 0.19, z + 0.19, 'metal', GRIS);
      caja(x - 0.24, x + 0.24, 0.1, 0.3, z - 0.24, z + 0.24, 'metal', 0x565b61);
      caja(x - 0.24, x + 0.24, S - 0.1, S, z - 0.24, z + 0.24, 'metal', 0x565b61);
    }
    // pump number plates
    for (let k = 0; k < 2; k++) {
      const x = k ? bx : fx, z = k ? zt : zf, num = String(i * 4 + k * 2 + 1), nu2 = String(i * 4 + k * 2 + 2);
      caja(x - 0.55, x - 0.19, 3.05, 3.38, z - 0.03, z + 0.03, 'liso', ROJO);
      caja(x + 0.19, x + 0.55, 3.05, 3.38, z - 0.03, z + 0.03, 'liso', ROJO);
      aviso('frente', x - 0.52, x - 0.22, 3.08, 3.35, z - 0.045, num, { fondo: ROJO, tinta: 0xffffff });
      aviso('frente', x + 0.22, x + 0.52, 3.08, 3.35, z - 0.045, nu2, { fondo: ROJO, tinta: 0xffffff });
    }
    // white information board on the rear column
    caja(bx - 0.27, bx + 0.27, 1.3, 2.1, zt - 0.24, zt - 0.18, 'liso', CLARO);
    pano('frente', bx - 0.21, bx + 0.21, 1.72, 2.02, zt - 0.255, 'liso', 0xc33a3a);
    pano('frente', bx - 0.21, bx + 0.21, 1.38, 1.62, zt - 0.255, 'liso', 0x8a8f94);

    // dispensers
    surtidor(fx + 0.27, zf, 1);
    surtidor(bx - 1.32, zt, -1);

    // glazed lubricant display cabinet between the columns
    const mz = 3.6, mx = fx + m * (mz - zf);
    caja(mx - 0.5, mx + 0.5, h, 1.8, mz - 0.27, mz + 0.27, 'liso', 0x2a2c30);
    ventana('frente', mx - 0.45, mx + 0.45, 0.35, 1.55, mz - 0.27, { vidrio: 0x4b5a60, marco: ROJO, grosor: 0.06, saliente: 0.05, ny: 4 });
    ventana('fondo', mx - 0.45, mx + 0.45, 0.35, 1.55, mz + 0.27, { vidrio: 0x4b5a60, marco: ROJO, grosor: 0.06, saliente: 0.05, ny: 4 });
    pano('frente', mx - 0.45, mx + 0.45, 1.6, 1.76, mz - 0.29, 'liso', ROJO);

    // litter bin beside the front column
    caja(fx - 0.85, fx - 0.4, h, 1.1, zf - 0.22, zf + 0.22, 'liso', 0x3d444b);
    caja(fx - 0.88, fx - 0.37, 1.1, 1.2, zf - 0.25, zf + 0.25, 'liso', 0x25292d);

    // protective bollards at both ends of the island
    bolardo(ca - 0.6, 0.85);
    bolardo(ca + 0.9, 0.85);
    bolardo(cb - 0.6, 6.6);
    bolardo(cb + 0.9, 6.6);
  }
}
