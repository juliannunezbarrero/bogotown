export const medidas = { ancho: 37.5, fondo: 73.8, alto: 11.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x222326, NEGRO2 = 0x2c2d31, ROJO = 0xc4242b, TEJA = 0xb5524e;
  const BLANCO = 0xd3d7dc, GRIS = 0x5d6570, CUB = 0x6b6b69, VID = 0x55636e, MARCO = 0xdfe2e4;

  // Helper for oblique walls: t along the wall, o outwards
  function muro(ax, az, bx, bz) {
    const L = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / L, dz = (bz - az) / L;
    const P = (t, o, y) => [ax + dx * t + dz * o, y, az + dz * t - dx * o];
    const box = (t0, t1, y0, y1, o0, o1, m, c) => {
      cuad(P(t0, o1, y0), P(t1, o1, y0), P(t1, o1, y1), P(t0, o1, y1), m, c);
      cuad(P(t0, o0, y0), P(t1, o0, y0), P(t1, o0, y1), P(t0, o0, y1), m, c);
      cuad(P(t0, o0, y0), P(t0, o1, y0), P(t0, o1, y1), P(t0, o0, y1), m, c);
      cuad(P(t1, o0, y0), P(t1, o1, y0), P(t1, o1, y1), P(t1, o0, y1), m, c);
      cuad(P(t0, o0, y1), P(t1, o0, y1), P(t1, o1, y1), P(t0, o1, y1), m, c);
      cuad(P(t0, o0, y0), P(t1, o0, y0), P(t1, o1, y0), P(t0, o1, y0), m, c);
    };
    const pane = (t0, t1, y0, y1, o, m, c) =>
      cuad(P(t0, o, y0), P(t1, o, y0), P(t1, o, y1), P(t0, o, y1), m, c);
    const vent = (t0, t1, y0, y1, n) => {
      pane(t0, t1, y0, y1, 0.03, 'vidrio', VID);
      const g = 0.07;
      box(t0, t1, y0, y0 + g, 0, 0.07, 'metal', MARCO);
      box(t0, t1, y1 - g, y1, 0, 0.07, 'metal', MARCO);
      for (let i = 0; i <= n; i++) {
        const c = t0 + (t1 - t0 - g) * i / n;
        box(c, c + g, y0, y1, 0, 0.07, 'metal', MARCO);
      }
    };
    const reja = (t0, t1, y, o, h) => {
      box(t0, t1, y + h - 0.05, y + h, o - 0.05, o, 'metal', 0x8b8e92);
      box(t0, t1, y + 0.08, y + 0.12, o - 0.05, o, 'metal', 0x8b8e92);
      const n = Math.round((t1 - t0) / 0.22);
      for (let i = 0; i <= n; i++) {
        const c = t0 + (t1 - t0 - 0.03) * i / n;
        pane(c, c + 0.03, y, y + h, o - 0.02, 'metal', 0x8b8e92);
      }
    };
    return { L, P, box, pane, vent, reja };
  }

  // ---------- CORNER BLOCK ----------
  const HC = 7.2;
  const Q = [[3.3, 4.9], [6.5, 0.9], [12.0, 3.9], [13.2, 9.4], [13.2, 11.6], [3.3, 11.6]];
  for (let i = 0; i < 6; i++) {
    const a = Q[i], b = Q[(i + 1) % 6];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], HC, b[1]], [a[0], HC, a[1]], 'liso', NEGRO);
  }
  const q = (i) => [Q[i][0], HC - 0.25, Q[i][1]];
  cuad(q(0), q(1), q(2), q(3), 'concreto', CUB);
  cuad(q(0), q(3), q(4), q(5), 'concreto', CUB);

  // Front chamfer with the red balcony
  const F = muro(6.5, 0.9, 12.0, 3.9);
  F.box(0, 3.5, 5.6, HC, 0, 0.5, 'liso', ROJO);
  F.box(0, 3.5, 2.3, 4.1, 0, 0.5, 'liso', ROJO);
  F.vent(1.1, 2.9, 4.1, 5.5, 3);
  F.reja(0.05, 3.45, 4.1, 0.48, 0.35);
  F.box(3.5, F.L, 5.65, 5.87, 0, 0.3, 'liso', ROJO);
  F.vent(1.0, 2.7, 0.8, 2.1, 2);
  F.box(3.5, F.L, 3.0, 3.06, 0, 0.03, 'liso', NEGRO2);

  // Return towards the recessed facade
  const R = muro(12.0, 3.9, 13.2, 9.4);
  R.box(0, R.L, 5.65, 5.87, 0, 0.25, 'liso', ROJO);
  R.vent(1.8, 3.4, 3.4, 4.7, 2);

  // Left chamfer: covered black balcony
  const I = muro(3.3, 4.9, 6.5, 0.9);
  I.box(0, I.L, 5.7, HC, 0, 0.4, 'liso', NEGRO2);
  I.box(0, I.L, 3.0, 3.25, 0, 0.4, 'liso', NEGRO2);
  I.reja(0, I.L, 3.25, 0.38, 0.9);
  I.vent(0.6, 2.4, 3.3, 5.4, 2);
  I.vent(3.0, 4.5, 3.3, 5.4, 2);
  I.vent(0.8, 1.6, 0.9, 2.5, 1);
  I.vent(2.3, 3.1, 0.9, 2.5, 1);

  // Left side of the corner block
  caja(2.95, 3.3, 5.7, HC, 4.95, 11, 'liso', NEGRO2);
  caja(2.95, 3.3, 3.0, 3.25, 4.95, 11, 'liso', NEGRO2);
  baranda('izq', 4.95, 8.2, 3.25, 2.99, { alto: 0.9, color: 0x8b8e92, cada: 0.22 });
  caja(2.95, 3.3, 3.25, 5.7, 8.2, 11, 'liso', NEGRO);
  ventana('izq', 5.5, 7.6, 3.3, 5.4, 3.3, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('izq', 5.7, 6.6, 0.8, 2.6, 3.3, { vidrio: VID, marco: MARCO, ny: 2 });
  ventana('izq', 7.6, 8.5, 0.8, 2.6, 3.3, { vidrio: VID, marco: MARCO, ny: 2 });

  // ---------- LONG BLACK FACADE ----------
  const ZF = 10.9, HF = 6.2;
  caja(13.1, 15.2, 0, HF, ZF, 20, 'liso', NEGRO);
  caja(18, 28.85, 0, HF, ZF, 20, 'liso', NEGRO);
  caja(15.2, 18, 0, HF, 12.6, 20, 'liso', NEGRO2);
  caja(15.2, 18, 4.75, HF, ZF, 12.6, 'liso', NEGRO);
  caja(15.2, 18, 0, 2.6, ZF, 12.6, 'liso', NEGRO);
  cuad([15.2, 4.74, ZF], [18, 4.74, ZF], [18, 4.74, 12.6], [15.2, 4.74, 12.6], 'liso', 0x8d8a84);
  ventana('frente', 16.2, 17.8, 2.6, 4.5, 12.6, { vidrio: VID, marco: 0xb8b2a6, nx: 2 });
  // roof coping
  caja(13.1, 28.85, HF, HF + 0.12, ZF - 0.05, ZF + 0.2, 'liso', NEGRO2);
  caja(28.6, 28.85, HF, HF + 0.12, ZF + 0.2, 20, 'liso', NEGRO2);
  techo(13.2, 28.6, ZF + 0.2, 20, HF + 0.02, 'concreto', CUB);
  // red strips
  caja(16.0, 21.5, 4.8, 5.02, ZF - 0.35, ZF, 'liso', ROJO);
  caja(20.9, 26.9, 3.0, 3.2, ZF - 0.25, ZF, 'liso', ROJO);
  caja(27.0, 28.85, 4.9, 5.12, ZF - 0.35, ZF, 'liso', ROJO);
  // upper windows
  ventana('frente', 20.2, 20.95, 3.3, 4.6, ZF, { vidrio: 0x8b9aa3, marco: MARCO });
  ventana('frente', 21.4, 22.15, 3.3, 4.6, ZF, { vidrio: 0x8b9aa3, marco: MARCO });
  ventana('frente', 24.5, 26.5, 3.3, 4.6, ZF, { vidrio: 0x8b9aa3, marco: MARCO, nx: 2, ny: 2 });
  // ground floor windows
  ventana('frente', 20.2, 22.0, 0.9, 2.2, ZF, { vidrio: VID, marco: MARCO, nx: 2 });
  ventana('frente', 24.5, 26.5, 0.9, 2.2, ZF, { vidrio: VID, marco: MARCO, nx: 2 });
  // cladding joints
  for (let x = 19; x < 28.8; x += 1.6) {
    pano('frente', x, x + 0.03, 5.15, HF, ZF - 0.012, 'liso', 0x3a3b40);
  }

  // Black perimeter wall with its red coping
  const M = muro(13.15, 9.4, 28.85, 9.98);
  M.box(0, M.L, 0, 2.7, -0.22, 0, 'liso', NEGRO);
  M.box(0, M.L, 2.7, 2.84, -0.3, 0.08, 'liso', TEJA);
  caja(28.63, 28.85, 0, 2.7, 10.05, ZF, 'liso', NEGRO);
  caja(28.58, 28.88, 2.7, 2.84, 10.05, ZF, 'liso', TEJA);
  caja(13.15, 28.7, 0, 0.1, 10.0, ZF, 'concreto', 0x8a8780);

  // ---------- WHITE STEPPED LEFT WING ----------
  const borde = [[4.4, 2.8], [25.9, 0.7], [34, 2.5], [59.5, 1.8], [61.4, 0], [72.7, 1.3]];
  const lim = (z) => {
    for (let i = 0; i < borde.length - 1; i++) {
      const a = borde[i], b = borde[i + 1];
      if (z <= b[0]) return a[1] + (b[1] - a[1]) * (z - a[0]) / (b[0] - a[0]);
    }
    return 1.3;
  };
  const cortes = [11, 16.7, 22.4, 28.2, 34, 40.4, 46.8, 53.2, 59.5, 66, 72.5];
  for (let i = 0; i < 10; i++) {
    const z0 = cortes[i], z1 = cortes[i + 1];
    const x0 = Math.max(lim(z0), lim(z1)) + 0.14;
    const h = 7.0 - i * 0.09;
    caja(x0, 9.2, 0, h - 0.3, z0, z1, 'liso', BLANCO);
    techo(x0 + 0.2, 9.2, z0 + 0.2, z1, h - 0.28, 'concreto', CUB);
    // parapet, taller at the front of every module
    caja(x0, x0 + 0.2, h - 0.3, h, z0, z1, 'liso', BLANCO);
    caja(x0, 9.2, h - 0.3, h + 0.25, z0, z0 + 0.2, 'liso', BLANCO);
    caja(x0, x0 + 0.2, h, h + 0.25, z0 + 0.2, z0 + 2.6, 'liso', BLANCO);
    // grey bands
    caja(x0 - 0.05, x0, 3.0, 3.4, z0, z1, 'liso', GRIS);
    caja(x0 - 0.05, x0, 5.75, 6.1, z0, z1, 'liso', GRIS);
    pano('frente', x0, Math.min(x0 + 1.6, 3.2), 5.75, 6.1, z0 - 0.01, 'liso', GRIS);
    // windows
    const zc = (z0 + z1) / 2;
    ventana('izq', zc - 0.9, zc + 0.9, 4.0, 5.4, x0, { vidrio: VID, marco: 0x6d747c, nx: 2 });
    ventana('izq', zc - 1.7, zc - 0.7, 1.0, 2.4, x0, { vidrio: VID, marco: 0x6d747c });
    ventana('izq', zc + 0.7, zc + 1.7, 1.0, 2.4, x0, { vidrio: VID, marco: 0x6d747c });
  }

  // ---------- CENTRAL AND REAR BODY ----------
  const HM = 5.6;
  caja(9.2, 28.3, 0, HM, 20, 68.4, 'concreto', 0x8f9194);
  techo(9.2, 28.1, 20, 68.4, HM + 0.02, 'concreto', CUB);
  caja(28.1, 28.3, HM, HM + 0.4, 20, 68.4, 'liso', GRIS);
  caja(9.2, 36.6, 0, HM, 68.4, 72.6, 'liso', BLANCO);
  techo(9.2, 36.4, 68.4, 72.4, HM + 0.02, 'concreto', CUB);
  caja(9.2, 36.6, HM, HM + 0.4, 72.4, 72.6, 'liso', BLANCO);
  caja(36.4, 36.6, HM, HM + 0.4, 68.4, 72.4, 'liso', BLANCO);
  caja(28.3, 36.4, HM, HM + 0.4, 68.4, 68.6, 'liso', BLANCO);
  caja(2, 36.6, 3.0, 3.35, 72.6, 72.66, 'liso', GRIS);
  rejilla(2.5, 36, 0, 5.6, 8, 2, (a0, a1, y0, y1) => {
    const c = (a0 + a1) / 2;
    ventana('fondo', c - 0.8, c + 0.8, y0 + 1.1, y0 + 2.3, 72.6, { vidrio: VID, marco: 0x6d747c, nx: 2 });
  });
  // right side: nearly blank party wall
  caja(28.3, 28.36, 3.0, 3.3, 20, 67.5, 'liso', GRIS);
  for (let z = 25; z < 66; z += 6.4) {
    ventana('der', z, z + 1.2, 4.0, 5.0, 28.3, { vidrio: VID, marco: 0x6d747c });
  }

  // ---------- VAULTED TRANSLUCENT ROOF ----------
  const cx = 18, rx = 6, ry = 3.3, zA = 21.5, zB = 44, N = 12;
  const arco = (i, e) => {
    const a = Math.PI * i / N;
    return [cx - (rx + e) * Math.cos(a), HM + (ry + e) * Math.sin(a)];
  };
  for (let i = 0; i < N; i++) {
    const a = arco(i, 0), b = arco(i + 1, 0);
    cuad([a[0], a[1], zA], [b[0], b[1], zA], [b[0], b[1], zB], [a[0], a[1], zB], 'liso', i % 2 ? 0x77756b : 0x6c6a61);
    for (const z of [zA, zB]) {
      cuad([a[0], HM, z], [b[0], HM, z], [b[0], b[1], z], [a[0], a[1], z], 'liso', 0x5f5d55);
    }
    // transverse ribs
    const c = arco(i, 0.06), d = arco(i + 1, 0.06);
    for (let k = 0; k <= 8; k++) {
      const z = zA - 0.05 + (zB - zA - 0.1) * k / 8;
      cuad([c[0], c[1], z], [d[0], d[1], z], [d[0], d[1], z + 0.2], [c[0], c[1], z + 0.2], 'metal', 0x3c3d3d);
    }
    // front arch edge and lattice
    const e = arco(i, -0.3), f = arco(i + 1, -0.3);
    cuad([e[0], Math.max(HM, e[1]), zA - 0.05], [f[0], Math.max(HM, f[1]), zA - 0.05],
      [d[0], d[1], zA - 0.05], [c[0], c[1], zA - 0.05], 'metal', 0x3c3d3d);
    if (i > 0) {
      pano('frente', a[0] - 0.04, a[0] + 0.04, HM, a[1], zA - 0.03, 'metal', 0x3c3d3d);
      cuad([c[0] - 0.04, c[1], zA], [c[0] + 0.04, c[1] + 0.01, zA],
        [c[0] + 0.04, c[1] + 0.01, zB], [c[0] - 0.04, c[1], zB], 'metal', 0x3c3d3d);
    }
  }
  for (const y of [6.5, 7.4, 8.2]) {
    const w = rx * Math.sqrt(1 - Math.pow((y - HM) / ry, 2));
    pano('frente', cx - w, cx + w, y - 0.04, y + 0.04, zA - 0.035, 'metal', 0x3c3d3d);
  }

  // ---------- SIGN TOWER ----------
  caja(14.3, 17.3, HF, 7.9, 11.3, 13.7, 'liso', NEGRO);
  caja(14.28, 17.32, 7.0, 7.04, 11.28, 13.72, 'liso', 0x8a744c);
  caja(15.2, 16.7, 7.9, 8.8, 12.1, 12.7, 'liso', 0x48494d);
  // rounded sign
  const SG = 0x56575b, SZ0 = 12.0, SZ1 = 12.8, SY = 9.9, SR = 1.2;
  caja(15.0, 18.2, SY - SR, SY + SR, SZ0, SZ1, 'liso', SG);
  cuad([15, SY - SR, SZ0], [18.2, SY - SR, SZ0], [18.2, SY - SR, SZ1], [15, SY - SR, SZ1], 'liso', SG);
  for (const s of [-1, 1]) {
    const xc = s < 0 ? 15.0 : 18.2;
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + Math.PI * i / 10, b = a + Math.PI / 10;
      const xa = xc + s * SR * Math.cos(a), ya = SY + SR * Math.sin(a);
      const xb = xc + s * SR * Math.cos(b), yb = SY + SR * Math.sin(b);
      for (const z of [SZ0, SZ1]) {
        cuad([xc, ya, z], [xa, ya, z], [xb, yb, z], [xc, yb, z], 'liso', SG);
      }
      cuad([xa, ya, SZ0], [xb, yb, SZ0], [xb, yb, SZ1], [xa, ya, SZ1], 'liso', 0x3d3e42);
    }
  }
  aviso('frente', 14.2, 15.4, 9.25, 10.85, SZ0 - 0.03, 'R', { fondo: SG, tinta: 0xf2f2f2 });
  aviso('frente', 15.4, 18.8, 9.6, 10.7, SZ0 - 0.03, 'ocamar', { fondo: SG, tinta: 0xd0343c });
  aviso('frente', 16.6, 18.4, 8.85, 9.55, SZ0 - 0.03, 'motel', { fondo: SG, tinta: 0xf2f2f2 });

  // Billboard attached to the tower
  caja(17.1, 20.3, HF, 8.7, 11.15, 11.32, 'metal', 0x77797c);
  pano('frente', 17.18, 20.22, HF + 0.1, 8.62, 11.13, 'liso', 0x2b2a2c);
  aviso('frente', 17.5, 19.9, 8.1, 8.5, 11.11, 'Nuevas Habitaciones', { fondo: 0x2b2a2c, tinta: 0xe8e4da });
  const fotos = [0x71806f, 0x7f8fae, 0x8d4a48];
  for (let i = 0; i < 3; i++) {
    const x = 17.4 + i * 0.93;
    pano('frente', x, x + 0.82, 6.6, 8.0, 11.115, 'liso', 0xb59a62);
    pano('frente', x + 0.04, x + 0.78, 6.64, 7.96, 11.1, 'liso', fotos[i]);
  }
}
