export const medidas = { ancho: 20.0, fondo: 32.4, alto: 17.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9643f, BR2 = 0x9c5a39, WH = 0xc8c6c3, FL = 0x5b5852, FR = 0xd3d4d2, CO = 0x9a978f;
  const G1 = 0x5b7389, G2 = 0xb4bcc2, G3 = 0x3c4a50, G4 = 0x8c9aa3;

  // vertical prism on a 4-point footprint [[x,z]...]
  const vol = (q, y0, y1, mat, col) => {
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]], mat, col);
    cuad([q[0][0], y0, q[0][1]], [q[1][0], y0, q[1][1]], [q[2][0], y0, q[2][1]], [q[3][0], y0, q[3][1]], mat, col);
  };
  // strip on an oblique wall A->B, between fractions t0..t1, pushed outwards by off
  const strip = (A, B, t0, t1, y0, y1, off, mat, col) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L * off, nz = -dx / L * off;
    const xa = A[0] + dx * t0 + nx, za = A[1] + dz * t0 + nz;
    const xb = A[0] + dx * t1 + nx, zb = A[1] + dz * t1 + nz;
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
  };
  const winO = (A, B, y0, y1, cuts, cols) => {
    const L = Math.sqrt((B[0] - A[0]) * (B[0] - A[0]) + (B[1] - A[1]) * (B[1] - A[1]));
    const w = 0.06 / L;
    const e = [0].concat(cuts, [1]);
    for (let i = 0; i < e.length - 1; i++) {
      strip(A, B, e[i], e[i + 1], y0, y1, 0.03, 'vidrio', cols[i % cols.length]);
    }
    for (let i = 0; i < e.length; i++) {
      const c = Math.min(1 - w / 2, Math.max(w / 2, e[i]));
      strip(A, B, c - w / 2, c + w / 2, y0, y1, 0.055, 'metal', FR);
    }
    strip(A, B, 0, 1, y0, y0 + 0.06, 0.06, 'metal', FR);
    strip(A, B, 0, 1, y1 - 0.06, y1, 0.06, 'metal', FR);
  };

  // ---------- GROUND FLOOR ----------
  caja(0, 5.9, 0, 4.7, 3.1, 32.3, 'ladrillo', BR);
  caja(9.4, 20, 0, 4.7, 3.1, 32.3, 'ladrillo', BR);
  caja(5.9, 9.4, 0, 4.7, 4.7, 32.3, 'ladrillo', BR2);
  caja(0, 5.9, 0, 1.2, 3.04, 3.12, 'concreto', 0x85837c);
  caja(9.4, 20, 0, 0.6, 3.04, 3.12, 'concreto', 0x85837c);
  caja(0, 2.5, 4.7, 4.78, 3.02, 32.3, 'concreto', FL);
  caja(17.5, 20, 4.7, 4.78, 3.02, 32.3, 'concreto', FL);

  // security lattice on ground windows
  const lattice = (a0, a1, y0, y1, z) => {
    const h = y1 - y0, t = 0.022;
    for (let c = a0 - h + 0.15; c < a1 - 0.05; c += 0.3) {
      const xa = Math.max(a0, c), xb = Math.min(a1, c + h);
      if (xb - xa < 0.08) continue;
      const ya = y0 + xa - c, yb = y0 + xb - c;
      cuad([xa, ya - t / 2, z], [xb, yb - t / 2, z], [xb, yb + t / 2, z], [xa, ya + t / 2, z], 'metal', 0xc4c4c0);
      const ya2 = y1 - (xa - c), yb2 = y1 - (xb - c);
      cuad([xa, ya2 - t / 2, z], [xb, yb2 - t / 2, z], [xb, yb2 + t / 2, z], [xa, ya2 + t / 2, z], 'metal', 0xc4c4c0);
    }
  };
  const gw = [[0.5, 2.95, G3, 1], [3.3, 5.15, 0x2b3336, 1], [10.2, 13.2, 0x8a958f, 0], [14.2, 16.15, 0x2f383a, 1], [16.35, 19.65, 0xa3a8a3, 1]];
  for (const g of gw) {
    ventana('frente', g[0], g[1], 2.45, 3.88, 3.1, { vidrio: g[2], marco: FR });
    const m = g[0] < 9 ? g[0] + 0.42 : g[1] - 0.42;
    caja(m - 0.03, m + 0.03, 2.5, 3.84, 3.03, 3.1, 'metal', FR);
    caja(g[0] - 0.06, g[1] + 0.06, 2.37, 2.45, 2.98, 3.12, 'concreto', 0xc2c0ba);
    if (g[3]) lattice(g[0] + 0.07, g[1] - 0.07, 2.52, 3.81, 3.05);
  }
  aviso('frente', 1.3, 1.98, 2.52, 2.98, 3.02, 'SE VENDE', { fondo: 0xf0eeea, tinta: 0xc23a2c });

  // recessed entrance
  caja(5.9, 9.4, 0, 1.5, 2.6, 4.72, 'concreto', 0x7d8480);
  pano('frente', 5.95, 9.35, 1.5, 4.0, 4.66, 'liso', 0x1d1b1a);
  ventana('frente', 6.1, 7.0, 1.52, 3.8, 4.64, { vidrio: 0x20282b, marco: 0x2a2522, nx: 2, ny: 3 });
  ventana('frente', 7.02, 8.28, 1.52, 3.8, 4.64, { vidrio: 0x263033, marco: 0x3a2c24, nx: 2, ny: 1 });
  ventana('frente', 8.3, 9.2, 1.52, 3.8, 4.64, { vidrio: 0x20282b, marco: 0x2a2522, nx: 2, ny: 3 });
  caja(7.1, 8.2, 2.5, 2.6, 4.52, 4.62, 'metal', 0x6d4a33);

  // stairs, with an intermediate landing
  const nS = 9, rise = 1.5 / nS;
  let zf = 2.6;
  for (let i = 1; i < nS; i++) {
    const tread = i === 4 ? 0.85 : 0.33;
    const y = 1.5 - rise * i;
    const x0 = i > 4 ? 5.65 : 5.9, x1 = i > 4 ? 9.65 : 9.4;
    caja(x0, x1, 0, y, zf - tread, zf, 'concreto', 0x7f8984);
    caja(x0, x1, y - 0.045, y + 0.005, zf - tread - 0.03, zf - tread + 0.05, 'concreto', 0xa3aaa5);
    zf -= tread;
  }
  // brass handrails
  for (const x of [5.98, 9.32]) {
    const col = 0x8f7440;
    caja(x - 0.025, x + 0.025, 1.5, 2.4, 2.65, 2.7, 'metal', 0x2c2a28);
    caja(x - 0.025, x + 0.025, 1.5, 2.4, 3.3, 3.35, 'metal', 0x2c2a28);
    caja(x - 0.03, x + 0.03, 2.38, 2.44, 2.65, 3.35, 'metal', col);
    caja(x - 0.025, x + 0.025, 0.7, 1.72, 0.98, 1.03, 'metal', col);
    caja(x - 0.025, x + 0.025, 0.1, 1.0, -0.55, -0.5, 'metal', col);
    cuad([x, 2.36, 2.68], [x, 2.44, 2.68], [x, 1.74, 1.0], [x, 1.66, 1.0], 'metal', col);
    cuad([x - 0.03, 2.44, 2.68], [x + 0.03, 2.44, 2.68], [x + 0.03, 1.74, 1.0], [x - 0.03, 1.74, 1.0], 'metal', col);
    cuad([x, 1.66, 1.0], [x, 1.74, 1.0], [x, 1.02, -0.53], [x, 0.94, -0.53], 'metal', col);
    cuad([x - 0.03, 1.74, 1.0], [x + 0.03, 1.74, 1.0], [x + 0.03, 1.02, -0.53], [x - 0.03, 1.02, -0.53], 'metal', col);
  }

  // ---------- UPPER MASS, stepping outwards towards the back ----------
  const seg = [[2.5, 17.5, 3.15, 9], [1.9, 18.1, 9, 16.5], [0.8, 19.2, 16.5, 21.5], [1.2, 18.8, 21.5, 25.5], [0.1, 19.9, 25.5, 32.3]];
  const RY = 15.6, PY = 15.95;
  seg.forEach((s, i) => {
    caja(s[0], s[1], 4.0, RY, s[2], s[3], 'ladrillo', i % 2 ? BR2 : BR);
    techo(s[0] + 0.2, s[1] - 0.2, s[2], s[3], RY + 0.02, 'concreto', 0x8b8880);
    for (const x of [s[0], s[1] - 0.2]) {
      caja(x, x + 0.2, RY, PY, s[2], s[3], 'ladrillo', BR);
      caja(x - 0.03, x + 0.23, PY, PY + 0.06, s[2], s[3], 'concreto', FL);
    }
    if (i > 0) {
      const p = seg[i - 1];
      if (s[0] < p[0]) {
        caja(s[0], p[0] + 0.2, RY, PY, s[2], s[2] + 0.2, 'ladrillo', BR);
        caja(p[1] - 0.2, s[1], RY, PY, s[2], s[2] + 0.2, 'ladrillo', BR);
      } else {
        caja(p[0], s[0] + 0.2, RY, PY, s[2] - 0.2, s[2], 'ladrillo', BR);
        caja(s[1] - 0.2, p[1], RY, PY, s[2] - 0.2, s[2], 'ladrillo', BR);
      }
    }
  });
  caja(0.1, 19.9, RY, PY, 32.1, 32.3, 'ladrillo', BR);
  caja(0.1, 19.9, PY, PY + 0.06, 32.08, 32.32, 'concreto', FL);

  // ---------- FRONT: central prow, brick piers, side bays ----------
  const prow = (x0, zs, za, zb) => [
    [[x0, zb], [x0, zs], [10, za], [10, zb]],
    [[10, zb], [10, za], [20 - x0, zs], [20 - x0, zb]]
  ];
  const vols = (qs, y0, y1, m, c) => qs.forEach(q => vol(q, y0, y1, m, c));
  const F0 = 4.1, H = 2.75;
  const core = prow(6.68, 2.4, 0.45, 3.2);
  const band = prow(6.65, 2.02, 0.12, 3.2);
  const cap = prow(6.62, 1.98, 0.06, 3.2);
  vols(core, 4.2, 15.2, 'liso', 0x55585a);

  const gA = [6.68, 2.4], gM = [10, 0.45], gB = [13.32, 2.4];
  const leftC = [[G2, G1, G2], [G2, 0x4b6684, G2], [G3, 0x9aa09f, G2], [G2, 0x35485a, G4]];
  const rightC = [[G4, 0x6d7b80, G2, G4], [G2, G2, G3, G4], [G2, 0xaeb6b6, G2, G4], [G2, 0x8d9ba0, G2, G2]];
  for (let k = 0; k < 4; k++) {
    const b = F0 + H * k;
    vols(band, b, b + 1.06, 'liso', WH);
    vols(cap, b + 1.06, b + 1.12, 'concreto', FL);
    const y0 = b + 1.12, y1 = b + H;
    winO(gA, gM, y0, y1, [0.09, 0.8], leftC[k]);
    winO(gM, gB, y0, y1, [0.17, 0.8, 0.92], rightC[k]);
    // white pillar at the apex
    strip(gA, gM, 0.91, 1.0, y0, y1, 0.08, 'liso', WH);
    strip(gM, gB, 0.0, 0.09, y0, y1, 0.08, 'liso', WH);
    // small spotlights on the white bands
    for (const x of [7.45, 8.85, 11.2, 12.6]) {
      const z = 0.12 + Math.abs(x - 10) * 0.567;
      caja(x - 0.07, x + 0.07, b + 0.48, b + 0.62, z - 0.13, z + 0.08, 'metal', 0x77736d);
    }
  }
  vols(cap, 15.04, 15.12, 'concreto', 0x8d8a84);
  vols(band, 15.12, 16.2, 'ladrillo', BR);
  vols(cap, 16.2, 16.27, 'concreto', FL);

  // sale signs on the first upper floor
  const sg = x => 0.45 + (x - 10) * 0.587 - 0.05;
  aviso('frente', 10.75, 11.2, 6.2, 6.5, sg(10.75), '300', { fondo: 0xf2f2f0, tinta: 0x23262e });
  aviso('frente', 11.2, 11.65, 6.2, 6.5, sg(11.2), '394', { fondo: 0xf2f2f0, tinta: 0x23262e });
  aviso('frente', 11.65, 12.2, 6.2, 6.5, sg(11.65), '67 81', { fondo: 0xf2f2f0, tinta: 0x23262e });
  aviso('frente', 11.7, 12.25, 5.6, 6.05, sg(11.7), 'SE VENDE', { fondo: 0xf0eeea, tinta: 0xc23a2c });
  // yellow sale sign on the top floor
  strip(gA, gM, 0.46, 0.78, 14.45, 14.95, 0.07, 'liso', 0xe0b53a);
  strip(gA, gM, 0.49, 0.75, 14.74, 14.88, 0.085, 'liso', 0xb8322a);
  strip(gA, gM, 0.52, 0.72, 14.12, 14.42, 0.07, 'liso', 0xdfe6ec);

  // stepped brick piers
  const mx = (m, x0, x1, y0, y1, z0, z1, mat, c) => m ? caja(20 - x1, 20 - x0, y0, y1, z0, z1, mat, c) : caja(x0, x1, y0, y1, z0, z1, mat, c);
  for (const m of [0, 1]) {
    mx(m, 5.55, 6.2, 4.0, 16.1, 2.4, 3.3, 'ladrillo', BR2);
    mx(m, 6.2, 6.68, 4.0, 16.2, 2.08, 3.3, 'ladrillo', BR);
    mx(m, 5.55, 6.2, 16.1, 16.17, 2.36, 3.3, 'concreto', FL);
    mx(m, 6.2, 6.68, 16.2, 16.27, 2.04, 3.3, 'concreto', FL);

    const X = x => m ? 20 - x : x;
    const O = [X(2.2), 2.5], I = [X(5.6), 1.72], IB = [X(5.6), 3.25], OB = [X(2.55), 3.25];
    const bay = [O, I, IB, OB];
    const lip = [[X(2.14), 2.46], [X(5.65), 1.65], [X(5.65), 3.25], [X(2.5), 3.25]];
    vol(bay, 4.05, 16.05, 'ladrillo', BR);
    vol(lip, 3.97, 4.07, 'concreto', 0xc0bdb6);
    vol(lip, 16.05, 16.12, 'concreto', FL);
    for (let k = 0; k < 4; k++) {
      const y0 = F0 + H * k + 1.25, y1 = y0 + 1.45;
      vol(lip, y0 - 0.07, y0, 'concreto', FL);
      vol(lip, y1, y1 + 0.05, 'concreto', FL);
      const c = m
        ? [[G4, G3, G4], [G2, G2, G2], [0xc3cace, G2, G2], [0xc3cace, G2, 0xc3cace]][k]
        : [[0x8fa09f, G3, 0x7f9092], [0x8fa5b8, G4, 0x8ca0b4], [G4, G1, 0x8d92b0], [G2, G4, G2]][k];
      if (m) {
        winO(I, O, y0, y1, [0.46, 0.57], c);
        winO(O, [X(2.4), 2.95], y0, y1, [], [G2]);
        ventana('izq', 1.8, 2.3, y0, y1, X(5.6), { vidrio: G2, marco: FR, grosor: 0.05, saliente: 0.04 });
      } else {
        winO(O, I, y0, y1, [0.43, 0.54], c);
        winO([X(2.4), 2.95], O, y0, y1, [], [G2]);
        ventana('der', 1.8, 2.3, y0, y1, X(5.6), { vidrio: G2, marco: FR, grosor: 0.05, saliente: 0.04 });
      }
    }
  }

  // ---------- SIDES ----------
  for (let k = 0; k < 4; k++) {
    const y0 = F0 + H * k + 1.25, y1 = y0 + 1.4;
    for (const d of [0, 1]) {
      const cara = d ? 'der' : 'izq';
      const P = i => d ? seg[i][1] : seg[i][0];
      const sill = (z0, z1, i, y) => {
        const p = P(i);
        caja(p - 0.07, p + 0.07, y - 0.07, y, z0 - 0.05, z1 + 0.05, 'concreto', FL);
      };
      const w = (z0, z1, i, a, b, v, nx) => {
        ventana(cara, z0, z1, a, b, P(i), { vidrio: v, marco: FR, nx: nx });
        sill(z0, z1, i, a);
      };
      w(7.5, 8.1, 0, y0 + 0.55, y0 + 1.15, G3, 1);
      w(9.9, 11.7, 1, y0, y1, k % 2 ? G2 : G4, 2);
      w(12.3, 14.0, 1, y0, y1, G2, 2);
      w(14.9, 15.7, 1, y0 + 0.4, y1, G4, 1);
      w(16.6, 18.6, 2, y0, y1, G2, 2);
      w(19.6, 20.6, 2, y0 + 0.4, y1, G4, 1);
      w(22.6, 24.4, 3, y0, y1, k === 1 ? 0x3f63a8 : G4, 2);
      w(25.6, 27.4, 4, y0, y1, G2, 2);
      w(29.4, 30.2, 4, y0 + 0.4, y1, G3, 1);
      // front-facing panes on the stepped returns
      if (d) {
        ventana('frente', 18.2, 19.15, y0, y1, 16.5, { vidrio: G2, marco: FR });
        ventana('frente', 18.95, 19.85, y0, y1, 25.5, { vidrio: G2, marco: FR });
      } else {
        ventana('frente', 0.85, 1.8, y0, y1, 16.5, { vidrio: G2, marco: FR });
        ventana('frente', 0.15, 1.05, y0, y1, 25.5, { vidrio: G2, marco: FR });
      }
    }
  }

  // ---------- BACK ----------
  rejilla(0.8, 19.2, 4.3, 15.3, 6, 4, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0, a1, y0 + 1.0, y1 - 0.25, 32.3, { vidrio: (i + j) % 3 ? G4 : G2, marco: FR, nx: 2 });
    caja(a0 - 0.05, a1 + 0.05, y0 + 0.93, y0 + 1.0, 32.26, 32.37, 'concreto', FL);
  }, { margenX: 0.5, margenY: 0 });
  rejilla(0.8, 19.2, 1.4, 3.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 32.3, { vidrio: G3, marco: FR, nx: 2 });
  }, { margenX: 0.6, margenY: 0 });

  // ---------- ROOF ----------
  // glazed rooftop room by the right side
  caja(14.6, 17.25, RY, 17.35, 6.2, 9.2, 'liso', 0xb9bab6);
  caja(14.5, 17.35, 17.35, 17.45, 6.1, 9.3, 'metal', 0x8b8e8e);
  ventana('der', 6.3, 9.1, 15.75, 17.3, 17.25, { vidrio: 0x9fb2ba, marco: FR, nx: 3 });
  ventana('frente', 14.7, 17.15, 15.75, 17.3, 6.2, { vidrio: 0x9fb2ba, marco: FR, nx: 3 });
  // stair and lift housing
  caja(8.0, 12.0, RY, 17.6, 14, 18.5, 'ladrillo', BR2);
  caja(7.9, 12.1, 17.6, 17.7, 13.9, 18.6, 'concreto', 0x8b8880);
  caja(8.6, 9.5, RY, 17.4, 13.94, 14.05, 'metal', 0x5e6263);
  // skylights
  caja(5, 6.6, RY, 15.95, 21, 23, 'vidrio', G4);
  caja(13.4, 15, RY, 15.95, 21, 23, 'vidrio', G4);
}
