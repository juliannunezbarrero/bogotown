export const medidas = { ancho: 57.3, fondo: 25.6, alto: 24.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd3cec6, LADO = 0xc8c4ba, JUNTA = 0x6f6c68, MARCO = 0xd9dcdb;
  const ACERO = 0x2b2f36, OSCURO = 0x26292a, VERDE = 0x3f625b, CUB = 0x8d8b86;
  const H = 22.2, YR = 21.4, YB = 3.7, PISO = 3.3, Y1 = 5.0, HV = 2.15;
  const TX0 = 30.7, TX1 = 35.7;
  // footprint, slightly inset from the lot lines
  const P = [[9.22, 0], [0.16, 15.12], [17.35, 25.39], [23.75, 14.69],
             [32.75, 20.09], [39.25, 9.29], [48.25, 14.69], [57.12, 0]];

  // ---------- side and back walls, parapet ----------
  for (let i = 0; i < 7; i++) {
    const a = P[i], b = P[i + 1];
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = -uz, nz = ux;
    const q = (d0, d1, y0, y1, o, mat, col) => cuad(
      [a[0] + ux * d0 + nx * o, y0, a[1] + uz * d0 + nz * o],
      [a[0] + ux * d1 + nx * o, y0, a[1] + uz * d1 + nz * o],
      [a[0] + ux * d1 + nx * o, y1, a[1] + uz * d1 + nz * o],
      [a[0] + ux * d0 + nx * o, y1, a[1] + uz * d0 + nz * o], mat, col);
    q(0, L, 0, H, 0, 'concreto', LADO);
    // coping and inner parapet face
    const e = L - 0.3, w = 0.25;
    q(0.2, e, YR, H, -w, 'concreto', LADO);
    cuad([a[0], H, a[1]],
         [a[0] + ux * e, H, a[1] + uz * e],
         [a[0] + ux * e - nx * w, H, a[1] + uz * e - nz * w],
         [a[0] - nx * w, H, a[1] - nz * w], 'liso', 0xb5b2ab);
    if (i === 0) {
      // vertical glass strip beside the front corner
      q(0.7, 1.9, 3.9, 21, 0.03, 'liso', 0x59615f);
      q(0.78, 1.82, 4, 20.9, 0.05, 'vidrio', VERDE);
      for (let k = 1; k < 11; k++) q(0.78, 1.82, 4 + k * 1.54, 4.06 + k * 1.54, 0.07, 'metal', MARCO);
    } else if (i < 6) {
      const n = Math.max(2, Math.round(L / 4.2)), paso = L / n;
      for (let f = 0; f < 5; f++) {
        for (let k = 0; k < n; k++) {
          const c = paso * (k + 0.5), y = Y1 + f * PISO;
          q(c - 1.3, c + 1.3, y, y + HV, 0.04, 'metal', MARCO);
          q(c - 1.22, c - 0.04, y + 0.08, y + HV - 0.08, 0.07, 'vidrio', 0x5c8d83);
          q(c + 0.04, c + 1.22, y + 0.08, y + HV - 0.08, 0.07, 'vidrio', 0x5c8d83);
        }
      }
    }
    if (i === 0 || i === 6) {
      for (let k = 0; k < 6; k++) q(i === 0 ? 1.95 : 0.05, L - 0.05, 4.4 + k * PISO, 4.43 + k * PISO, 0.02, 'liso', 0x99958d);
    }
  }

  // ---------- roof deck ----------
  const r = (a, b, c, d) => cuad([a[0], YR, a[1]], [b[0], YR, b[1]], [c[0], YR, c[1]], [d[0], YR, d[1]], 'concreto', CUB);
  const F0 = [8.47, 1.25], F7 = [56.37, 1.25], M = [45, 1.25], N = [25, 1.25];
  r(F0, P[1], P[2], P[3]);
  r(F0, P[3], P[4], P[5]);
  r(P[5], M, N, F0);
  r(P[5], P[6], F7, M);
  r(P[0], F0, [TX0, 1.25], [TX0, 0]);
  r([TX1, 0], [TX1, 1.25], F7, P[7]);

  // ---------- main facade walls ----------
  pano('frente', P[0][0], TX0, YB, H, 0, 'concreto', MURO);
  pano('frente', TX1, P[7][0], YB, H, 0, 'concreto', MURO);
  caja(P[0][0], 30.2, H - 0.02, H + 0.07, -0.05, 0.25, 'liso', 0xb9b6af);
  caja(36.2, 56.9, H - 0.02, H + 0.07, -0.05, 0.25, 'liso', 0xb9b6af);
  pano('fondo', 9.3, 30.2, YR, H, 0.25, 'concreto', LADO);
  pano('fondo', 36.2, 56.9, YR, H, 0.25, 'concreto', LADO);
  // soffit over the recessed ground floor
  cuad([P[0][0], YB, 0], [TX0, YB, 0], [TX0, YB, 3.5], [7.12, YB, 3.5], 'liso', 0xaaa79f);
  cuad([TX1, YB, 0], [P[7][0], YB, 0], [56.4, YB, 1.2], [TX1, YB, 1.2], 'liso', 0xaaa79f);

  // ---------- windows: single, double, double, single in each wing ----------
  const cols = [
    [10.72, 13.37, 0], [14.67, 19.42, 1], [20.72, 25.47, 1], [26.77, 29.42, 0],
    [37.2, 39.8, 0], [41.1, 45.75, 1], [47.05, 51.7, 1], [53.0, 55.55, 0]
  ];
  const vidrios = [0x55877f, 0x6ba394, 0x4b766f, 0x62998b, 0x456a67];
  for (let c = 0; c < cols.length; c++) {
    const x0 = cols[c][0], x1 = cols[c][1], xm = (x0 + x1) / 2;
    for (let f = 0; f < 5; f++) {
      const y0 = Y1 + f * PISO, y1 = y0 + HV;
      ventana('frente', x0, x1, y0, y1, 0, {vidrio: vidrios[(c * 2 + f * 3) % 5], marco: MARCO, grosor: 0.06, saliente: 0.06});
      const v = x => caja(x - 0.03, x + 0.03, y0 + 0.05, y1 - 0.05, -0.055, 0, 'metal', MARCO);
      v(x0 + 0.38);
      v(x1 - 0.38);
      if (cols[c][2]) v(xm);
      caja(x0 + 0.05, x1 - 0.05, y0 + 0.26, y0 + 0.31, -0.05, 0, 'metal', MARCO);
      caja(x0 + 0.05, x1 - 0.05, y1 - 0.32, y1 - 0.27, -0.05, 0, 'metal', MARCO);
      // vertical joint above each window
      pano('frente', xm - 0.015, xm + 0.015, y1, f < 4 ? y1 + PISO - HV : 20.9, -0.015, 'liso', JUNTA);
    }
    pano('frente', xm - 0.015, xm + 0.015, YB, Y1, -0.015, 'liso', JUNTA);
  }
  for (let k = 0; k < 6; k++) {
    const y = 4.4 + k * PISO;
    pano('frente', P[0][0], TX0, y, y + 0.03, -0.015, 'liso', JUNTA);
    pano('frente', TX1, P[7][0], y, y + 0.03, -0.015, 'liso', JUNTA);
  }
  aviso('frente', 9.7, 11.9, 21.02, 21.92, -0.08, 'VMH', {fondo: 0xc6cad3, tinta: 0x2b3c6b});
  caja(9.7, 11.9, 21.02, 21.92, -0.07, 0, 'metal', 0x8d929c);

  // ---------- recessed glass stair tower ----------
  pano('frente', TX0, TX1, YB, 24.0, 1.2, 'vidrio', 0x35524f);
  pano('der', 0, 1.2, YB, H, TX0, 'concreto', MURO);
  pano('izq', 0, 1.2, YB, H, TX1, 'concreto', MURO);
  pano('der', 0.3, 1.18, YB, H, TX0 + 0.03, 'vidrio', VERDE);
  for (let k = 0; k < 36; k++) {
    const y = 4.2 + k * 0.55;
    caja(TX0, TX1, y, y + 0.07, 1.08, 1.2, 'metal', 0xc3cac9);
  }
  // white crown around the glass
  caja(30.2, 36.2, YR, 24.6, 1.25, 6.2, 'concreto', MURO);
  caja(30.2, TX0, H, 24.6, 0, 1.25, 'concreto', MURO);
  caja(TX1, 36.2, H, 24.6, 0, 1.25, 'concreto', MURO);
  caja(TX0, TX1, 24.0, 24.6, 0, 1.25, 'concreto', MURO);
  // dark steel bracing
  const cx = 33.2, ex0 = 30.9, ex1 = 35.5;
  caja(TX0, TX0 + 0.25, 4.0, 24.0, 0.5, 0.78, 'metal', ACERO);
  caja(TX1 - 0.25, TX1, 4.0, 24.0, 0.5, 0.78, 'metal', ACERO);
  caja(cx - 0.14, cx + 0.14, 4.0, 24.0, 0.48, 0.78, 'metal', ACERO);
  const diag = (xa, ya, xb, yb) => {
    const h = 0.17, z0 = 0.52, z1 = 0.74;
    cuad([xa, ya - h, z0], [xb, yb - h, z0], [xb, yb + h, z0], [xa, ya + h, z0], 'metal', ACERO);
    cuad([xa, ya - h, z0], [xb, yb - h, z0], [xb, yb - h, z1], [xa, ya - h, z1], 'metal', ACERO);
    cuad([xa, ya + h, z0], [xb, yb + h, z0], [xb, yb + h, z1], [xa, ya + h, z1], 'metal', ACERO);
  };
  for (let i = 0; i <= 6; i++) {
    const y = 4.1 + i * PISO;
    caja(TX0, TX1, y - 0.14, Math.min(y + 0.14, 24.0), 0.49, 0.78, 'metal', ACERO);
    if (i < 6) {
      const lo = y + 0.1, hi = y + PISO - 0.1;
      if (i % 2 === 0) { diag(ex0, lo, cx, hi); diag(ex1, lo, cx, hi); }
      else { diag(ex0, hi, cx, lo); diag(ex1, hi, cx, lo); }
    }
  }

  // ---------- ground floor ----------
  const reja = (x0, x1, nx, ny, z, y0, y1, col) => {
    pano('frente', x0, x1, 0, y1, z, 'vidrio', col);
    if (y0 > 0) caja(x0, x1, 0, y0, z - 0.1, z, 'concreto', 0xb9b5ac);
    for (let i = 0; i <= nx; i++) {
      const x = x0 + 0.06 + (x1 - x0 - 0.12) * i / nx;
      caja(x - 0.06, x + 0.06, y0, y1, z - 0.12, z, 'metal', MARCO);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0 - 0.09) * j / ny;
      caja(x0, x1, y, y + 0.09, z - 0.1, z, 'metal', MARCO);
    }
  };
  // solid end piers
  pano('frente', P[0][0], 10.4, 0, YB, 0, 'concreto', MURO);
  pano('der', 0, 0.5, 0, YB, 10.4, 'concreto', MURO);
  pano('frente', 55.9, P[7][0], 0, YB, 0, 'concreto', MURO);
  pano('izq', 0, 0.5, 0, YB, 55.9, 'concreto', MURO);
  // left glazed front
  reja(10.4, 19, 4, 5, 0.5, 0, YB, 0x34544d);
  // public car park opening
  caja(18.9, 19.1, 0, YB, 0.4, 3.5, 'concreto', 0xb4b0a8);
  caja(25.7, 25.9, 0, YB, 0.4, 3.5, 'concreto', 0x55585a);
  pano('frente', 19.1, 25.7, 0, YB, 3.5, 'liso', OSCURO);
  techo(19.1, 25.7, 0.3, 3.5, 0.03, 'concreto', 0x5b4c47);
  pano('frente', 19.1, 25.7, 1.0, 1.25, 3.46, 'liso', 0xd6a52c);
  pano('frente', 20.2, 21.6, 1.3, 3.1, 3.46, 'liso', 0xc9cdca);
  caja(22.3, 22.6, 0, YB, 2.2, 2.5, 'concreto', 0x8b8984);
  for (let k = 0; k < 16; k++) {
    const w = 6.6 / 16;
    caja(19.1 + k * w, 19.1 + (k + 1) * w, 0.9, 1.02, 1.5, 1.58, 'liso', k % 2 ? 0x1f1f1f : 0xe0b32e);
  }
  aviso('frente', 19.5, 22.2, 3.28, 3.7, 0.38, 'Salida', {fondo: 0xd9982f, tinta: 0x2a2520});
  aviso('frente', 22.4, 25.3, 3.28, 3.7, 0.38, 'Entrada', {fondo: 0x1d1f22, tinta: 0xf0f0f0});
  // lobby
  reja(25.9, 30.9, 2, 5, 1.2, 0.25, YB, 0x3a5d56);
  reja(32.8, 36.1, 1, 5, 1.2, 0.25, YB, 0x3a5d56);
  pano('frente', 30.9, 32.8, 0, YB, 1.2, 'vidrio', 0x2d4743);
  caja(30.9, 32.8, 2.75, 2.87, 1.05, 1.2, 'metal', MARCO);
  caja(31.8, 31.88, 0.3, 2.8, 1.08, 1.2, 'metal', 0x4a5052);
  caja(31.65, 31.7, 1.1, 1.9, 1.0, 1.2, 'metal', MARCO);
  caja(31.98, 32.03, 1.1, 1.9, 1.0, 1.2, 'metal', MARCO);
  caja(TX0, TX1, YB - 0.08, YB + 0.1, 1.0, 1.2, 'metal', MARCO);
  aviso('frente', 28.6, 30.6, 1.95, 2.25, 1.07, 'Av. 9 No. 103', {fondo: 0x3a5d56, tinta: 0xf2f4f2});
  // entrance steps and low planters
  caja(30.2, 33.4, 0, 0.16, -0.9, 1.2, 'concreto', 0x4a4b4e);
  caja(30.5, 33.1, 0.16, 0.32, -0.45, 1.2, 'concreto', 0x55565a);
  for (const pl of [[26.0, 30.1], [33.5, 36.1]]) {
    caja(pl[0], pl[1], 0, 0.42, -0.7, 1.12, 'concreto', 0xbdb9b0);
    techo(pl[0] + 0.15, pl[1] - 0.15, -0.55, 1.0, 0.44, 'liso', 0x5d5145);
  }
  // owners' garage gates
  caja(36.0, 36.25, 0, YB, 0.35, 1.25, 'metal', 0xb8bcbb);
  reja(36.25, 44, 4, 5, 0.5, 0, YB, 0x2f4a45);
  aviso('frente', 38.3, 41.1, 1.75, 2.3, 0.36, 'Entrada', {fondo: 0x17191c, tinta: 0xf4f4f4});
  aviso('frente', 36.5, 38.0, 1.85, 2.25, 0.36, 'PARQUEADERO', {fondo: 0xe0a92c, tinta: 0x1f1f1f});
  // right glazed bays
  reja(44, 55.9, 5, 4, 0.5, 0.3, YB, 0x34544d);
  for (let i = 1; i < 3; i++) {
    const x = 44 + i * 3.97;
    caja(x - 0.18, x + 0.18, 0, YB, 0.1, 0.5, 'concreto', 0xc9c5bd);
  }

  // ---------- rooftop volumes ----------
  caja(25.8, 30.2, YR, 23.6, 2.4, 7.2, 'concreto', MURO);
  ventana('frente', 27.8, 30.0, 22.3, 23.4, 2.4, {vidrio: 0x4fa08c, marco: MARCO, nx: 3});
  ventana('izq', 3.2, 6.4, 22.3, 23.3, 25.8, {vidrio: 0x4fa08c, marco: MARCO, nx: 3});
  caja(31.2, 35.2, YR, 23.8, 6.2, 9.5, 'concreto', LADO);
  ventana('fondo', 32.2, 34.2, 21.7, 23.4, 9.5, {vidrio: 0x5c8d83, marco: MARCO, nx: 2});
  caja(12.5, 15, YR, 22.7, 11, 13, 'metal', 0xa9adad);
  caja(16.5, 19, YR, 22.7, 11, 13, 'metal', 0xa9adad);
  caja(43.5, 46, YR, 22.6, 7, 9, 'metal', 0xa9adad);
  caja(47, 48.6, YR, 22.5, 7, 8.6, 'metal', 0x9da1a1);
  // roof access rails seen over the parapet
  baranda('frente', 24.4, 25.6, H + 0.07, 0.1, {alto: 0.8, color: 0x8a8e90, cada: 0.4});
  baranda('frente', 37.6, 38.8, H + 0.07, 0.1, {alto: 0.8, color: 0x8a8e90, cada: 0.4});
}
