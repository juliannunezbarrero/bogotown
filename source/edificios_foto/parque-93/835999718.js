export const medidas = { ancho: 36.2, fondo: 38.4, alto: 10.5 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xcfcabd, JUNTA = 0x8f8b80, REMATE = 0xdedad0, NEGRO = 0x1f2226, HIERRO = 0x2b2e33;
  const VERDE = 0x4f7a72, OCRE = 0xb98f68, PIEDRA = 0xc9b48c, LADR = 0xa0563c, GRAVA = 0x8d8b86;
  const JARD = 0x9a6a45, PLANTA = 0x4c6a35, BRONCE = 0x9b7a4a;

  // ---------- helpers ----------
  // flat-roofed volume with parapet
  function volumen(x0, x1, z0, z1, h) {
    const r = h - 0.35, t = 0.22;
    caja(x0, x1, 0, r, z0, z1, 'concreto', BLANCO);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, r + 0.015, 'concreto', GRAVA);
    caja(x0, x1, r, h, z0, z0 + t, 'concreto', BLANCO);
    caja(x0, x1, r, h, z1 - t, z1, 'concreto', BLANCO);
    caja(x0, x0 + t, r, h, z0 + t, z1 - t, 'concreto', BLANCO);
    caja(x1 - t, x1, r, h, z0 + t, z1 - t, 'concreto', BLANCO);
  }
  // wall between two plan points, thickness t to the inner side
  function muro(p, q, y0, y1, t, mat, col, colTop) {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const nx = -dz / L * t, nz = dx / L * t;
    const a = [p[0] + nx, p[1] + nz], b = [q[0] + nx, q[1] + nz];
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
    cuad([b[0], y0, b[1]], [a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]], mat, col);
    cuad([p[0], y1, p[1]], [q[0], y1, q[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, colTop === undefined ? col : colTop);
    cuad([a[0], y0, a[1]], [p[0], y0, p[1]], [p[0], y1, p[1]], [a[0], y1, a[1]], mat, col);
    cuad([q[0], y0, q[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [q[0], y1, q[1]], mat, col);
  }
  // iron fence between two plan points: pointed bars and two rails
  function reja(p, q, y0, y1, paso, ancho) {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, n = Math.max(1, Math.round(L / paso)), w = ancho / 2;
    for (let i = 0; i <= n; i++) {
      const s = Math.min(L - w, Math.max(w, L * i / n));
      const cx = p[0] + ux * s, cz = p[1] + uz * s;
      cuad([cx - ux * w, y0, cz - uz * w], [cx + ux * w, y0, cz + uz * w],
           [cx + ux * w * 0.3, y1, cz + uz * w * 0.3], [cx - ux * w * 0.3, y1, cz - uz * w * 0.3], 'metal', NEGRO);
    }
    [y0 + 0.08, y1 - 0.28].forEach(function (y) {
      cuad([p[0], y, p[1]], [q[0], y, q[1]], [q[0], y + 0.06, q[1]], [p[0], y + 0.06, p[1]], 'metal', NEGRO);
    });
  }
  // panel joints interrupted by windows, followed by the barred windows
  function fachada(cara, a0, a1, y0, y1, p, paso, wins) {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const n = Math.round((a1 - a0) / paso);
    for (let i = 1; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      let y = y0;
      wins.filter(function (w) { return a > w[0] - 0.12 && a < w[1] + 0.12; })
        .sort(function (u, v) { return u[2] - v[2]; })
        .forEach(function (w) {
          if (w[2] - 0.1 > y) pano(cara, a - 0.012, a + 0.012, y, w[2] - 0.1, p + s * 0.012, 'liso', JUNTA);
          y = w[3] + 0.1;
        });
      if (y1 > y) pano(cara, a - 0.012, a + 0.012, y, y1, p + s * 0.012, 'liso', JUNTA);
    }
    wins.forEach(function (w) {
      ventana(cara, w[0], w[1], w[2], w[3], p, {
        vidrio: VERDE, marco: HIERRO, grosor: 0.07, saliente: 0.1,
        nx: Math.max(2, Math.round((w[1] - w[0]) / 0.3)), ny: 2
      });
    });
  }

  // ---------- main volumes (ring around the courtyard) ----------
  volumen(7.0, 17.0, 7.4, 13.75, 7.7);
  volumen(17.0, 24.2, 7.0, 13.75, 8.0);
  volumen(24.2, 34.7, 7.2, 13.75, 8.2);
  volumen(7.0, 11.55, 13.75, 30.9, 7.7);
  volumen(29.95, 34.7, 13.75, 34.5, 7.7);
  volumen(7.0, 34.7, 34.5, 38.2, 7.7);

  // ---------- front, upper floor ----------
  fachada('frente', 7.0, 17.0, 4.9, 7.6, 7.4, 0.9, [[7.6, 8.8, 5.0, 6.6]]);
  ventana('frente', 12.5, 16.9, 4.55, 7.0, 7.4, { vidrio: 0x6fa39a, marco: HIERRO, grosor: 0.09, saliente: 0.08, nx: 5, ny: 1 });
  fachada('frente', 17.0, 24.2, 0, 7.9, 7.0, 0.9, [
    [17.5, 18.65, 5.2, 7.2], [19.1, 20.25, 5.2, 7.2], [20.75, 21.9, 5.2, 7.2], [22.4, 23.55, 5.2, 7.2],
    [19.1, 20.7, 1.2, 3.1], [21.6, 23.2, 1.2, 3.1]
  ]);
  caja(17.1, 19.0, 4.55, 4.75, 6.8, 7.0, 'concreto', REMATE);
  fachada('frente', 24.2, 34.7, 0, 7.25, 7.2, 0.95, [
    [26.4, 27.7, 6.1, 7.05], [28.1, 29.7, 6.1, 7.05], [31.2, 32.8, 6.1, 7.05],
    [25.4, 27.2, 1.2, 3.1], [28.4, 30.2, 1.2, 3.1]
  ]);
  // projecting parapet and sill on the right-hand block
  caja(25.6, 34.7, 7.3, 8.2, 6.55, 7.2, 'concreto', BLANCO);
  caja(25.6, 34.7, 7.22, 7.3, 6.5, 7.2, 'concreto', REMATE);
  caja(26.2, 29.9, 5.88, 6.0, 7.0, 7.2, 'concreto', REMATE);

  // ---------- entrance portal ----------
  const PZ = 3.8, G0 = 11.8, G1 = 14.9, GH = 3.5;
  caja(10.6, 17.1, 0, 4.5, 4.6, 7.4, 'concreto', BLANCO);
  techo(10.8, 16.9, 4.1, 7.4, 4.515, 'concreto', GRAVA);
  caja(10.6, G0, 0, 4.9, PZ, 4.6, 'concreto', BLANCO);
  caja(G1, 17.1, 0, 4.9, PZ, 4.6, 'concreto', BLANCO);
  caja(G0, G1, GH, 4.9, PZ, 4.6, 'concreto', BLANCO);
  caja(10.6, 10.85, 4.5, 4.9, 4.6, 7.4, 'concreto', BLANCO);
  caja(16.85, 17.1, 4.5, 4.9, 4.6, 7.0, 'concreto', BLANCO);
  caja(10.52, 17.18, 4.9, 5.0, PZ - 0.08, 4.65, 'concreto', REMATE);
  caja(10.52, 10.9, 4.9, 5.0, 4.65, 7.4, 'concreto', REMATE);
  caja(16.8, 17.18, 4.9, 5.0, 4.65, 7.0, 'concreto', REMATE);
  [11.2, 15.4, 16.25].forEach(function (x) {
    pano('frente', x - 0.012, x + 0.012, 0, x === 15.4 ? 3.5 : 4.9, PZ - 0.012, 'liso', JUNTA);
  });
  [12.05, 15.05].forEach(function (x) {
    pano('frente', x - 0.012, x + 0.012, GH, 4.9, PZ - 0.012, 'liso', JUNTA);
  });
  // glazed back of the recess and iron gate
  pano('frente', G0, G1, 0, GH, 4.58, 'vidrio', 0x25292c);
  [G0, 12.4, 13.3, 14.2, G1 - 0.1].forEach(function (x) {
    caja(x, x + 0.1, 0, GH, 3.95, 4.07, 'metal', HIERRO);
  });
  [0.05, 1.15, 2.35, GH - 0.1].forEach(function (y) {
    caja(G0, G1, y, y + 0.08, 3.97, 4.05, 'metal', HIERRO);
  });
  for (let i = 1; i < 26; i++) {
    const x = G0 + (G1 - G0) * i / 26;
    cuad([x - 0.014, 0.05, 3.98], [x + 0.014, 0.05, 3.98], [x + 0.014, GH, 3.98], [x - 0.014, GH, 3.98], 'metal', HIERRO);
  }
  caja(14.32, 14.5, 1.45, 1.75, 3.9, 3.97, 'liso', 0xd8d8d4);
  // lettering
  aviso('frente', 12.4, 14.85, 3.95, 4.27, PZ - 0.025, "AMBASCIATA D'ITALIA", { fondo: BLANCO, tinta: 0x8a713f });
  aviso('frente', 10.85, 11.55, 2.05, 2.25, PZ - 0.025, 'CALLE 93B', { fondo: BLANCO, tinta: 0x5c5142 });
  // oval consular shield
  function disco(cx, cy, rx, ry, z, col, borde) {
    const N = 16;
    for (let i = 0; i < N; i += 2) {
      const pt = function (k) {
        const a = Math.PI * 2 * k / N;
        return [cx + rx * Math.cos(a), cy + ry * Math.sin(a), z];
      };
      const a = pt(i), b = pt(i + 1), c = pt(i + 2);
      cuad([cx, cy, z], a, b, c, 'liso', col);
      if (borde) {
        cuad(a, b, [b[0], b[1], PZ], [a[0], a[1], PZ], 'liso', col);
        cuad(b, c, [c[0], c[1], PZ], [b[0], b[1], PZ], 'liso', col);
      }
    }
  }
  disco(15.75, 4.12, 0.42, 0.52, PZ - 0.07, 0x17181a, true);
  disco(15.75, 4.12, 0.25, 0.3, PZ - 0.08, 0x9a5638, false);
  disco(15.75, 4.12, 0.18, 0.22, PZ - 0.09, 0x1c1c1d, false);
  for (let i = 0; i < 5; i++) {
    const a = Math.PI / 2 + i * Math.PI * 2 / 5, d = Math.PI / 5, z = PZ - 0.1;
    cuad([15.75, 4.12, z],
      [15.75 + 0.07 * Math.cos(a - d), 4.12 + 0.07 * Math.sin(a - d), z],
      [15.75 + 0.17 * Math.cos(a), 4.12 + 0.17 * Math.sin(a), z],
      [15.75 + 0.07 * Math.cos(a + d), 4.12 + 0.07 * Math.sin(a + d), z], 'liso', BRONCE);
  }
  // bulkhead lamps
  [11.2, 16.1].forEach(function (x) {
    caja(x - 0.17, x + 0.17, 2.72, 2.9, PZ - 0.12, PZ, 'metal', 0x55585a);
    caja(x - 0.12, x + 0.12, 2.75, 2.85, PZ - 0.15, PZ - 0.12, 'liso', 0xd5d3c6);
  });
  // terrace spikes and railing
  reja([10.6, 3.95], [17.1, 3.95], 4.98, 5.45, 0.17, 0.045);
  reja([10.7, 7.3], [10.7, 3.95], 4.98, 5.45, 0.2, 0.045);
  baranda('frente', 12.4, 16.85, 4.5, 6.9, { alto: 1.15, color: NEGRO, cada: 0.16 });
  // flags
  [11.5, 12.0, 12.5].forEach(function (x) {
    caja(x - 0.03, x + 0.03, 4.5, 8.7, 4.25, 4.31, 'metal', 0x3a3d40);
  });
  [[0x2f7a48, 0], [0xe6e4de, 1], [0xb3262c, 2]].forEach(function (f) {
    const a = 11.97 - f[1] * 0.14, b = a - 0.14, k = f[1] * 0.35;
    cuad([a, 8.5 - k, 4.28], [b, 8.15 - k, 4.24], [b, 5.75 - k * 0.3, 4.22], [a, 5.9 - k * 0.3, 4.28], 'liso', f[0]);
  });
  cuad([12.53, 8.5, 4.28], [12.9, 7.6, 4.24], [12.82, 5.7, 4.22], [12.53, 5.6, 4.28], 'liso', 0x2c3b82);
  [[12.62, 7.6], [12.74, 7.15], [12.62, 6.75], [12.74, 6.35]].forEach(function (s) {
    cuad([s[0] - 0.05, s[1], 4.2], [s[0], s[1] - 0.05, 4.2], [s[0] + 0.05, s[1], 4.2], [s[0], s[1] + 0.05, 4.2], 'liso', 0xd9b93c);
  });

  // ---------- street wall, right of the portal ----------
  const F = function (x) { return 3.85 + (x - 17.1) * 0.0952; };
  const P = function (x, d) { return [x, F(x) + (d || 0)]; };
  muro(P(17.1), P(31.6), 0, 2.3, 0.25, 'concreto', BLANCO, REMATE);
  muro(P(17.1, 0.08), P(31.6, 0.08), 2.3, 4.0, 0.05, 'metal', 0x30333a);
  reja(P(17.1, 0.05), P(31.6, 0.05), 2.3, 4.45, 0.24, 0.05);
  for (let x = 18.2; x < 31.5; x += 1.1) {
    cuad([x - 0.012, 0.8, F(x) - 0.015], [x + 0.012, 0.8, F(x) - 0.015], [x + 0.012, 2.3, F(x) - 0.015], [x - 0.012, 2.3, F(x) - 0.015], 'liso', JUNTA);
  }
  // clay-coloured planter
  caja(15.3, 17.2, 0, 0.8, 3.1, PZ, 'concreto', JARD);
  techo(15.4, 17.2, 3.2, PZ, 0.815, 'liso', PLANTA);
  muro(P(17.2, -0.75), P(31.4, -0.75), 0, 0.8, 0.74, 'concreto', JARD, PLANTA);
  for (let x = 17.8; x < 31.3; x += 0.75) {
    const z = F(x) - 0.765;
    cuad([x - 0.012, 0, z], [x + 0.012, 0, z], [x + 0.012, 0.8, z], [x - 0.012, 0.8, z], 'liso', 0x6d472e);
  }
  // vehicle gate at the right end
  muro(P(31.6), P(31.95), 0, 3.8, 0.35, 'concreto', BLANCO);
  muro(P(31.95, 0.1), P(35.5, 0.1), 0, 3.5, 0.08, 'metal', 0x30333a);
  reja(P(31.95, 0.06), P(35.5, 0.06), 0, 3.75, 0.3, 0.06);
  muro(P(35.5), P(36.0), 0, 3.8, 0.35, 'concreto', BLANCO);

  // ---------- street wall, left of the portal ----------
  muro([0.75, 7.0], [10.6, 4.3], 0, 2.2, 0.22, 'concreto', BLANCO, REMATE);
  reja([0.75, 7.1], [10.6, 4.4], 2.2, 4.0, 0.2, 0.045);

  // ---------- left side: perimeter wall towards the park ----------
  const per = [[[7.0, 30.8], [5.55, 30.8]], [[5.55, 30.8], [5.55, 16.9]], [[5.55, 16.9], [0.75, 16.9]],
    [[0.75, 16.9], [0.75, 7.0]], [[7.0, 38.2], [5.55, 38.2]], [[5.55, 38.2], [5.55, 34.55]], [[5.55, 34.55], [7.0, 34.55]]];
  per.forEach(function (s) {
    muro(s[0], s[1], 0, 1.3, 0.22, 'concreto', PIEDRA);
    muro(s[0], s[1], 1.3, 2.7, 0.22, 'liso', OCRE, 0xc7a27c);
    reja(s[0], s[1], 2.7, 3.95, 0.22, 0.045);
  });
  caja(0.25, 0.75, 0, 0.45, 7.2, 12.8, 'ladrillo', JARD);
  techo(0.33, 0.75, 7.3, 12.7, 0.465, 'liso', PLANTA);
  caja(5.05, 5.55, 0, 0.45, 17.2, 30.7, 'ladrillo', JARD);
  techo(5.13, 5.55, 17.3, 30.6, 0.465, 'liso', PLANTA);
  // plain tan bay with service door, guard window and notice board
  pano('izq', 12.9, 16.9, 0, 1.35, 0.735, 'liso', OCRE);
  caja(0.5, 0.75, 0, 0.12, 14.4, 15.8, 'concreto', 0x9a958a);
  caja(0.68, 0.76, 0.12, 2.25, 14.6, 15.6, 'metal', 0x3a2a26);
  ventana('izq', 15.95, 16.75, 1.4, 2.4, 0.735, { vidrio: 0x3c4a4a, marco: NEGRO, nx: 2, ny: 1 });
  caja(0.69, 0.76, 1.15, 2.0, 13.1, 14.3, 'liso', 0xe2e1dc);

  // ---------- left side: low wing with dark tiled lean-to roof ----------
  caja(2.4, 7.0, 0, 3.4, 8.6, 16.6, 'concreto', BLANCO);
  cuad([2.0, 3.32, 8.4], [2.0, 3.32, 16.8], [7.0, 4.65, 16.8], [7.0, 4.65, 8.4], 'liso', 0x484a50);
  for (let i = 0; i <= 20; i++) {
    const z = 8.42 + i * 0.41;
    cuad([2.0, 3.36, z], [2.0, 3.36, z + 0.08], [7.0, 4.69, z + 0.08], [7.0, 4.69, z], 'liso', 0x5f6168);
  }
  [8.6, 16.6].forEach(function (z) {
    cuad([2.4, 3.38, z], [7.0, 3.38, z], [7.0, 4.64, z], [2.4, 3.42, z], 'concreto', BLANCO);
  });
  caja(1.95, 2.4, 3.22, 3.34, 8.4, 16.8, 'liso', REMATE);
  [[9.2, 10.8], [11.4, 13.0], [13.8, 15.8]].forEach(function (w) {
    ventana('izq', w[0], w[1], 1.6, 3.05, 2.4, { vidrio: 0x41595a, marco: HIERRO, nx: 4, ny: 1 });
  });

  // ---------- left side: long white wall ----------
  fachada('izq', 7.4, 30.9, 4.75, 7.6, 7.0, 0.95, [
    [7.9, 10.9, 5.1, 6.8], [11.35, 11.6, 5.7, 6.5], [12.2, 12.45, 5.7, 6.5], [13.2, 16.2, 5.1, 6.8],
    [17.5, 19.0, 5.1, 6.6], [20.5, 22.6, 5.1, 6.7], [24.6, 26.1, 5.3, 6.6], [28.9, 30.1, 5.2, 6.6]
  ]);
  fachada('izq', 17.0, 30.9, 0, 4.75, 7.0, 0.95, [
    [18.0, 19.8, 1.6, 3.4], [21.2, 23.0, 1.6, 3.4], [24.6, 26.2, 1.6, 3.4]
  ]);
  caja(6.93, 7.0, 0, 3.2, 28.6, 29.7, 'metal', 0x33302e);
  // small roof-edge floodlights
  [9.5, 21.5, 27.5].forEach(function (z) {
    caja(6.8, 7.0, 7.25, 7.42, z, z + 0.3, 'metal', 0x77756f);
  });
  fachada('izq', 34.5, 38.2, 0, 7.6, 7.0, 0.92, [[35.6, 37.0, 5.1, 6.6]]);

  // ---------- right side: brick boundary wall and white wing ----------
  muro([36.0, F(36.0)], [36.0, 38.2], 0, 3.4, 0.25, 'ladrillo', LADR, 0xb06a4e);
  reja([35.9, F(36.0) + 0.1], [35.9, 38.1], 3.4, 4.6, 0.22, 0.045);
  caja(34.7, 35.76, 0, 3.4, 37.95, 38.2, 'ladrillo', LADR);
  fachada('der', 7.2, 38.2, 0, 7.6, 34.7, 1.0, [
    [8.2, 9.8, 5.1, 6.8], [11.2, 12.8, 5.1, 6.8], [15.2, 16.8, 5.1, 6.6], [19.2, 20.8, 5.1, 6.6],
    [23.2, 24.8, 5.1, 6.6], [27.2, 28.8, 5.1, 6.6], [31.2, 32.8, 5.1, 6.6], [35.4, 36.8, 5.1, 6.6],
    [11.2, 12.8, 1.2, 2.9], [19.2, 20.8, 1.2, 2.9], [27.2, 28.8, 1.2, 2.9]
  ]);

  // ---------- back ----------
  const atras = [];
  rejilla(8.2, 33.5, 0, 7.6, 6, 2, function (a0, a1, y0, y1, i, j) {
    const c = (a0 + a1) / 2, y = (y0 + y1) / 2 > 3.8 ? 5.1 : 1.3;
    atras.push([c - 0.8, c + 0.8, y, y + 1.6]);
  }, { margenX: 0.3, margenY: 0.3 });
  fachada('fondo', 7.0, 34.7, 0, 7.6, 38.2, 1.1, atras);

  // ---------- courtyard ----------
  [13.6, 17.2, 20.8, 24.4].forEach(function (x) {
    [1.0, 5.0].forEach(function (y) {
      ventana('fondo', x, x + 2.0, y, y + 1.8, 13.75, { vidrio: VERDE, marco: HIERRO, nx: 3, ny: 1 });
      ventana('frente', x, x + 2.0, y, y + 1.8, 34.5, { vidrio: VERDE, marco: HIERRO, nx: 3, ny: 1 });
    });
  });
  [16.5, 21.0, 25.5].forEach(function (z) {
    [1.0, 5.0].forEach(function (y) {
      ventana('der', z, z + 1.8, y, y + 1.7, 11.55, { vidrio: VERDE, marco: HIERRO, nx: 3, ny: 1 });
      ventana('izq', z, z + 1.8, y, y + 1.7, 29.95, { vidrio: VERDE, marco: HIERRO, nx: 3, ny: 1 });
    });
  });

  // ---------- roof equipment ----------
  caja(20.44, 20.56, 7.6, 10.5, 9.0, 9.12, 'metal', 0xa9abab);
  caja(20.3, 20.7, 9.6, 10.2, 8.86, 9.26, 'metal', 0xd2d3d0);
  caja(20.1, 20.9, 9.45, 9.55, 9.0, 9.12, 'metal', 0x8b8d8e);
  caja(27.0, 27.06, 7.8, 10.2, 10.0, 10.06, 'metal', 0x9a9c9c);
  caja(26.6, 27.46, 9.6, 9.65, 10.0, 10.06, 'metal', 0x9a9c9c);
  caja(8.2, 9.6, 7.3, 8.1, 18.0, 19.4, 'metal', 0xb4b5b1);
  caja(31.4, 33.0, 7.3, 8.2, 22.0, 23.8, 'metal', 0xb4b5b1);
}
