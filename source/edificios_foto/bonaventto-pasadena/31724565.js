export const medidas = { ancho: 9.1, fondo: 27.0, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xd3d3d6, W2 = 0xc4c5c8, G = 0x727a84, GD = 0x4a5059, LN = 0x5b626c, COP = 0x9b9c9e;
  const L = 0.3, R = 8.7, GA = 3.4, GB = 8.0, HT = 4.45, HG = 3.65;

  // ---------- Street wall ----------
  caja(L, GA, 0, HT, 0, 0.4, 'liso', W);
  caja(GB, R, 0, HT, 0, 0.4, 'liso', W);
  caja(GA, GB, HG, HT, 0, 0.4, 'liso', W);
  caja(L, R, HT, HT + 0.07, -0.06, 0.46, 'concreto', COP);
  // horizontal grooves
  for (let i = 0; i < 6; i++) {
    const y = 0.15 + i * 0.7;
    pano('frente', L, GA, y - 0.018, y + 0.018, -0.006, 'liso', LN);
    pano('frente', GB, R, y - 0.018, y + 0.018, -0.006, 'liso', LN);
    if (i < 5) {
      pano('izq', 0, 0.26, y - 0.018, y + 0.018, GB - 0.006, 'liso', LN);
      pano('der', 0, 0.26, y - 0.018, y + 0.018, GA + 0.006, 'liso', LN);
    }
  }

  // ---------- Recessed metal gate ----------
  caja(GA, GB, 0, HG, 0.27, 0.36, 'metal', G);
  const cw = (GB - GA) / 4;
  for (let i = 0; i <= 4; i++) {
    const x = Math.min(GB - 0.02, Math.max(GA + 0.02, GA + i * cw));
    pano('frente', x - 0.015, x + 0.015, 0, HG, 0.262, 'liso', GD);
  }
  [0.04, 0.88, 2.25, HG - 0.03].forEach(function (y) {
    pano('frente', GA, GB, y - 0.015, y + 0.015, 0.261, 'liso', GD);
  });
  // pedestrian door in the second column
  const d0 = GA + cw + 0.02, d1 = GA + 2 * cw - 0.02;
  caja(d0, d0 + 0.05, 0.03, 2.22, 0.235, 0.27, 'metal', 0x7f8791);
  caja(d1 - 0.05, d1, 0.03, 2.22, 0.235, 0.27, 'metal', 0x7f8791);
  caja(d0, d1, 2.17, 2.22, 0.235, 0.27, 'metal', 0x7f8791);
  pano('frente', d1 - 0.075, d1 - 0.055, 0.03, 2.17, 0.258, 'liso', GD);
  caja(d1 - 0.33, d1 - 0.14, 0.58, 0.8, 0.25, 0.27, 'metal', 0x8b929a);
  caja(d1 - 0.14, d1 - 0.09, 0.65, 0.98, 0.2, 0.27, 'metal', 0x54483f);
  // round yellow alarm sticker
  const sx = GA + 2.55 * cw, sy = 3.15;
  function disco(cx, cy, r, z, color) {
    const p = [];
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      p.push([cx + r * Math.cos(a), cy + r * Math.sin(a), z]);
    }
    for (let i = 1; i < 11; i += 2) cuad(p[0], p[i], p[i + 1], p[(i + 2) % 12], 'liso', color);
  }
  disco(sx, sy, 0.145, 0.258, 0xd8c414);
  pano('frente', sx - 0.05, sx + 0.05, sy + 0.02, sy + 0.07, 0.254, 'liso', 0x2b2a1c);
  pano('frente', sx - 0.09, sx + 0.09, sy - 0.03, sy - 0.005, 0.254, 'liso', 0x2b2a1c);
  pano('frente', sx - 0.07, sx + 0.07, sy - 0.075, sy - 0.05, 0.254, 'liso', 0x2b2a1c);

  // ---------- Mailbox, intercom, plate, meter, camera ----------
  caja(2.33, 2.79, 1.17, 1.36, -0.04, 0, 'metal', 0x33363b);
  caja(2.31, 2.81, 1.33, 1.38, -0.08, 0, 'metal', 0x50565e);
  aviso('frente', 2.37, 2.75, 1.19, 1.31, -0.046, 'BUZON', {fondo: 0x25262a, tinta: 0xb98a4a});
  caja(3.0, 3.2, 1.05, 1.42, -0.05, 0, 'metal', 0x4b5058);
  caja(2.98, 3.22, 1.4, 1.45, -0.09, 0, 'metal', 0x5f666f);
  for (let i = 0; i < 3; i++)
    pano('frente', 3.04, 3.16, 1.1 + i * 0.1, 1.16 + i * 0.1, -0.056, 'liso', 0xa3a7ab);
  caja(2.88, 3.13, 2.08, 2.2, -0.02, 0, 'liso', 0x6f8f84);
  caja(2.1, 2.52, 0.02, 0.24, -0.03, 0, 'metal', 0x7d838a);
  caja(8.46, 8.52, 4.2, 4.28, -0.12, 0, 'metal', 0x3a3d42);
  caja(8.4, 8.54, 4.12, 4.22, -0.28, -0.08, 'metal', 0x25272b);

  // ---------- Front patio ----------
  caja(L, R, 0, 0.04, 0.36, 7.7, 'concreto', 0x8d8a85);
  caja(L, L + 0.18, 0, HT, 0.4, 5.2, 'liso', W2);
  caja(R - 0.18, R, 0, 4.1, 0.4, 7.7, 'liso', W2);

  // ---------- Two staggered house modules with steep tiled roofs ----------
  const ZB = 18, YE = 4.5, YR = 7.6, YB = 5.6;
  const tonos = [0x7d3e30, 0x874536, 0x733629, 0x81412f];

  function muro(x0, x1, zf) {
    const zr = zf + 1.2, u = 0.14, f = zf - 0.1;
    [x0, x1].forEach(function (x) {
      cuad([x, 0, f], [x, YE, f], [x, YE, ZB], [x, 0, ZB], 'liso', W);
      cuad([x, YE, f], [x, YR + u, zr - 0.1], [x, YB + u, ZB], [x, YE, ZB], 'liso', W);
    });
    cuad([x0, 0, f], [x1, 0, f], [x1, YE, f], [x0, YE, f], 'liso', W);
    cuad([x0, YE, f], [x1, YE, f], [x1, YR + u, zr - 0.1], [x0, YR + u, zr - 0.1], 'liso', W);
    cuad([x0, YR + u, zr - 0.1], [x1, YR + u, zr - 0.1], [x1, YB + u, ZB], [x0, YB + u, ZB], 'concreto', COP);
    cuad([x0, 0, ZB], [x1, 0, ZB], [x1, YB + u, ZB], [x0, YB + u, ZB], 'liso', W);
  }

  function modulo(x0, x1, zf) {
    const zr = zf + 1.2;
    caja(x0, x1, 0, YE, zf, ZB, 'liso', W);
    // backing plane and individual curved-tile relief
    inclinado(x0, x1, YE, zf, YR, zr, 'liso', 0x5a2a20);
    const nx = 17, ny = 11, w = (x1 - x0) / nx;
    for (let j = 0; j < ny; j++) {
      const t0 = j / ny, t1 = (j + 1) / ny;
      const ya = YE + (YR - YE) * t0, yb = YE + (YR - YE) * t1;
      const za = zf + 1.2 * t0, zb = zf + 1.2 * t1;
      for (let i = 0; i < nx; i++) {
        const a = x0 + i * w, b = a + w, m = a + w * 0.5;
        const c = tonos[(i * 3 + j * 5 + ((i * j) % 3)) % 4];
        cuad([a, ya, za - 0.04], [m, ya, za - 0.1], [m, yb, zb - 0.06], [a, yb, zb - 0.01], 'liso', c);
        cuad([m, ya, za - 0.1], [b, ya, za - 0.04], [b, yb, zb - 0.01], [m, yb, zb - 0.06], 'liso', c - 0x0c0604);
      }
    }
    // ridge caps
    for (let i = 0; i < 12; i++) {
      const s = (x1 - x0) / 12;
      caja(x0 + i * s, x0 + (i + 1) * s - 0.02, YR - 0.06, YR + 0.07, zr - 0.1, zr + 0.12,
        'liso', i % 2 ? 0x6b3a2e : 0x784436);
    }
    // gentle rear slope and rear gable strip
    cuad([x0, YR, zr], [x1, YR, zr], [x1, YB, ZB], [x0, YB, ZB], 'liso', 0x7a3d2f);
    pano('fondo', x0, x1, YE, YB, ZB, 'liso', W);
    // eave
    caja(x0, x1, YE - 0.12, YE, zf - 0.14, zf, 'concreto', COP);
  }

  modulo(0.48, 4.45, 5.2);
  modulo(4.65, 8.52, 7.7);
  muro(L, 0.48, 5.2);
  muro(4.45, 4.65, 5.2);
  muro(8.52, R, 7.7);

  // patio-facing glazing
  const op = {vidrio: 0x5d6b75, marco: 0xe2e2e2, nx: 4, ny: 2};
  ventana('frente', 0.9, 4.0, 0.7, 2.3, 5.2, op);
  ventana('frente', 0.9, 4.0, 2.95, 4.15, 5.2, op);
  ventana('frente', 6.4, 8.2, 0.7, 2.3, 7.7, {vidrio: 0x5d6b75, marco: 0xe2e2e2, nx: 3, ny: 2});
  ventana('frente', 5.0, 8.2, 2.95, 4.15, 7.7, op);
  caja(5.0, 5.95, 0.04, 2.2, 7.64, 7.7, 'metal', 0x5b4334);
  caja(5.78, 5.84, 1.0, 1.15, 7.58, 7.64, 'metal', 0xb5a477);

  // ---------- Satellite dish and small antenna ----------
  const dx = 8.61, dz = 8.85;
  caja(dx - 0.025, dx + 0.025, 7.55, 8.05, dz - 0.025, dz + 0.025, 'metal', 0x4a5258);
  cuad([dx - 0.24, 7.88, dz - 0.05], [dx + 0.02, 7.9, dz - 0.27],
       [dx + 0.09, 8.36, dz + 0.05], [dx - 0.14, 8.34, dz + 0.24], 'metal', 0x4d7484);
  cuad([dx - 0.03, 7.96, dz - 0.02], [dx - 0.03, 8.0, dz - 0.02],
       [dx - 0.5, 8.2, dz - 0.3], [dx - 0.5, 8.16, dz - 0.3], 'metal', 0x4a5258);
  caja(dx - 0.56, dx - 0.46, 8.13, 8.23, dz - 0.34, dz - 0.26, 'metal', 0x394147);
  caja(8.0, 8.02, HT + 0.05, 4.8, 0.2, 0.22, 'metal', 0x777b80);
  caja(7.93, 8.09, 4.74, 4.76, 0.2, 0.22, 'metal', 0x777b80);

  // ---------- Low rear wing following the notched lot ----------
  caja(L, 6.1, 0, 2.9, ZB, 26.9, 'liso', W2);
  caja(6.1, R, 0, 2.9, ZB, 22.5, 'liso', W2);
  techo(L, 6.1, ZB, 26.9, 2.91, 'concreto', 0x85837f);
  techo(6.1, R, ZB, 22.5, 2.91, 'concreto', 0x85837f);
  caja(L, 0.45, 2.9, 3.2, ZB, 26.9, 'liso', W2);
  caja(L, 6.1, 2.9, 3.2, 26.75, 26.9, 'liso', W2);
  caja(5.95, 6.1, 2.9, 3.2, 22.5, 26.75, 'liso', W2);
  caja(5.95, R, 2.9, 3.2, 22.35, 22.5, 'liso', W2);
  caja(R - 0.15, R, 2.9, 3.2, ZB, 22.35, 'liso', W2);

  // rear windows
  const opb = {vidrio: 0x5d6b75, marco: 0xd8d8d8, nx: 3, ny: 1};
  ventana('fondo', 1.3, 3.6, 3.5, 4.8, ZB, opb);
  ventana('fondo', 5.5, 7.8, 3.5, 4.8, ZB, opb);
  ventana('fondo', 1.2, 2.9, 1.0, 2.2, 26.9, opb);
  ventana('fondo', 6.7, 8.2, 1.0, 2.2, 22.5, opb);
  caja(4.1, 5.0, 0, 2.1, 26.9, 26.94, 'metal', 0x6a7078);
}
