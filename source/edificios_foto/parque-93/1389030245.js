export const medidas = { ancho: 36, fondo: 29.4, alto: 15.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0xb08a66, L2 = 0x94694a, OSC = 0x2b2725, VID = 0x46525a, CLARO = 0x9aa3a3;
  const MAD = 0x4a3528, TERR = 0x8d7f72, CONC = 0xa59d8e;

  // Vertical prism over a convex polygon [[x,z],...]
  const prisma = (P, y0, y1, col) => {
    const n = P.length;
    for (let i = 0; i < n; i++) {
      const a = P[i], b = P[(i + 1) % n];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'ladrillo', col);
    }
    for (let i = 1; i < n - 1; i++) {
      const a = P[0], b = P[i], c = P[i + 1];
      cuad([a[0], y1, a[1]], [b[0], y1, b[1]], [c[0], y1, c[1]],
        [(a[0] + c[0]) / 2, y1, (a[1] + c[1]) / 2], 'concreto', TERR);
    }
  };
  // Window on an oblique wall A->B, s0..s1 metres along it
  const oblicua = (A, B, s0, s1, y0, y1, vid) => {
    const dx = B[0] - A[0], dz = B[1] - A[1], len = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / len, uz = dz / len, nx = uz, nz = -ux;
    const q = (a, b, c, d, o, m, col) => {
      const p = (s, y) => [A[0] + ux * s + nx * o, y, A[1] + uz * s + nz * o];
      cuad(p(a, c), p(b, c), p(b, d), p(a, d), m, col);
    };
    q(s0 - 0.08, s1 + 0.08, y0 - 0.22, y0 - 0.08, 0.03, 'ladrillo', L2);
    q(s0 - 0.08, s1 + 0.08, y0 - 0.08, y1 + 0.08, 0.03, 'metal', OSC);
    q(s0, s1, y0, y1, 0.05, 'vidrio', vid || VID);
    const m = (s0 + s1) / 2;
    q(m - 0.03, m + 0.03, y0, y1, 0.07, 'metal', OSC);
  };

  // ---------- FRONT BLOCK: massing ----------
  caja(22.1, 28, 0, 9, 0, 12.7, 'ladrillo', L);
  caja(28, 32.5, 0, 12.2, 0, 5.5, 'ladrillo', L);
  caja(28, 32.5, 0, 15, 5.5, 12.7, 'ladrillo', L);
  caja(28, 32.5, 0, 12.2, 12.7, 22, 'ladrillo', L);
  techo(28.02, 32.48, 0.02, 5.48, 12.22, 'concreto', TERR);
  techo(28.2, 32.3, 5.7, 12.5, 15.02, 'concreto', TERR);
  techo(28.2, 32.3, 12.9, 21.8, 12.22, 'concreto', TERR);

  // left wing with recessed balcony
  caja(18.5, 22.1, 0, 2.9, 3.3, 11.5, 'ladrillo', L);
  caja(18.5, 22.1, 2.9, 5.6, 3.3, 5, 'ladrillo', L);
  caja(18.5, 22.1, 2.9, 5.6, 8, 11.5, 'ladrillo', L);
  caja(19.7, 22.1, 2.9, 5.6, 5, 8, 'ladrillo', L);
  caja(18.5, 22.1, 5.6, 9, 3.3, 11.5, 'ladrillo', L);
  caja(18.5, 18.75, 9, 9.8, 3.3, 11.5, 'ladrillo', L);
  prisma([[18.5, 3.3], [22.1, 0], [22.1, 3.3]], 0, 9.8, L);
  prisma([[18.5, 11.5], [22.1, 11.5], [22.1, 12.75]], 0, 9, L);
  prisma([[22.1, 12.7], [28, 12.7], [28, 14.8], [22.1, 12.75]], 0, 9, L);

  // terrace parapet and set-back fourth floor
  caja(22.1, 28, 9, 9.8, 0, 0.25, 'ladrillo', L);
  caja(22.1, 28, 9.8, 9.88, -0.04, 0.29, 'ladrillo', L2);
  techo(22.12, 27.98, 0.25, 3, 9.02, 'concreto', TERR);
  baranda('frente', 22.2, 28, 9.88, 0.12, {alto: 0.5, color: OSC, cada: 0.3});
  caja(23.5, 28, 9, 12.2, 3, 12.7, 'ladrillo', L);
  caja(23.3, 28, 12.2, 12.38, 2.6, 12.7, 'concreto', CONC);
  ventana('frente', 23.8, 27.8, 9.3, 11.8, 3, {vidrio: VID, marco: MAD, nx: 4, ny: 1});
  ventana('izq', 4, 7, 9.3, 11.6, 23.5, {vidrio: VID, marco: MAD, nx: 3});
  ventana('izq', 8.5, 10.5, 10, 11.4, 23.5, {vidrio: VID, marco: OSC, nx: 2});

  // ---------- MAIN FACADE ----------
  const filas = [[1.2, 3.0], [4.1, 5.85], [6.9, 8.5]];
  for (let c = 0; c < 2; c++) {
    const a = c === 0 ? 25.2 : 29.6, b = a + 2.05;
    for (let f = 0; f < 3; f++) {
      const y0 = filas[f][0], y1 = filas[f][1];
      ventana('frente', a, b, y0, y1, 0, {vidrio: f === 0 ? CLARO : VID, marco: OSC, nx: 2, grosor: 0.08});
      caja(a - 0.1, b + 0.1, y0 - 0.16, y0, -0.1, 0.05, 'ladrillo', L2);
      pano('frente', a - 0.1, b + 0.1, y1 + 0.02, y1 + 0.24, -0.015, 'ladrillo', L2);
    }
    baranda('frente', a, b, 1.2, -0.08, {alto: 1.8, color: OSC, cada: 0.2});
  }
  aviso('frente', 22.7, 24.9, 3.25, 3.65, -0.03, 'CRA 9A 93-70', {fondo: 0xcdbb8d, tinta: 0x1c1a18});
  // brick coping on tall corner
  caja(28, 32.5, 12.2, 12.3, -0.04, 0.22, 'ladrillo', L2);
  caja(32.28, 32.54, 12.2, 12.3, 0.22, 5.5, 'ladrillo', L2);
  caja(28, 28.22, 12.2, 12.3, 0.22, 3, 'ladrillo', L2);

  // oblique left corner of the facade
  const A = [18.5, 3.3], B = [22.1, 0];
  oblicua(A, B, 0.5, 1.6, 6.7, 8.5);
  oblicua(A, B, 2.6, 3.8, 4.1, 5.9, CLARO);
  oblicua(A, B, 0.6, 1.7, 1.1, 2.9);

  // courtyard side (left)
  ventana('izq', 5.2, 7.8, 2.95, 5.2, 19.7, {vidrio: VID, marco: OSC, nx: 3});
  caja(18.42, 19.7, 2.75, 2.92, 5, 8, 'concreto', CONC);
  baranda('izq', 5, 8, 2.92, 18.52, {alto: 0.95, color: OSC, cada: 0.18});
  ventana('izq', 4.6, 6.4, 6.8, 8.5, 18.5, {vidrio: VID, marco: OSC, nx: 2});
  ventana('izq', 8.6, 10.4, 6.8, 8.5, 18.5, {vidrio: VID, marco: OSC, nx: 2});
  ventana('izq', 8.8, 10.4, 4, 5.4, 18.5, {vidrio: VID, marco: OSC, nx: 2});
  ventana('izq', 5.6, 6.8, 0.05, 2.3, 18.5, {vidrio: OSC, marco: MAD, nx: 2});
  ventana('izq', 8.8, 10.4, 1, 2.5, 18.5, {vidrio: CLARO, marco: OSC, nx: 2});

  // rear oblique wall of the front block
  for (let f = 0; f < 3; f++) for (let i = 0; i < 3; i++)
    oblicua([28, 14.8], [18.5, 11.5], 1 + i * 3, 2.7 + i * 3, filas[f][0], filas[f][1]);

  // ---------- ROOFTOP CONSERVATORY ----------
  caja(28.6, 32.1, 12.2, 12.5, 0.9, 5.5, 'liso', MAD);
  caja(28.7, 32.0, 12.5, 14.4, 1.0, 5.5, 'liso', MAD);
  ventana('frente', 28.75, 31.95, 12.55, 14.3, 1.0, {vidrio: 0x7d8f98, marco: MAD, nx: 4, grosor: 0.1});
  ventana('der', 1.05, 5.45, 12.55, 14.3, 32.0, {vidrio: 0x7d8f98, marco: MAD, nx: 5, grosor: 0.1});
  ventana('izq', 1.05, 5.45, 12.55, 14.3, 28.7, {vidrio: 0x7d8f98, marco: MAD, nx: 5, grosor: 0.1});
  caja(28.5, 32.25, 14.4, 14.55, 0.75, 5.5, 'liso', MAD);
  for (let i = 0; i < 7; i++) {
    const x = 28.6 + i * 0.57;
    caja(x, x + 0.1, 14.5, 14.66, 0.1, 5.5, 'liso', 0xc9c2b4);
  }
  baranda('frente', 28.05, 32.4, 12.3, 0.1, {alto: 0.85, color: MAD, cada: 0.16});
  baranda('der', 0.1, 5.5, 12.3, 32.4, {alto: 0.85, color: MAD, cada: 0.16});

  // ---------- RIGHT SIDE ----------
  const lat = [
    [1.7, 2.9, 10, 11.25, 2],
    [7.2, 8.2, 13, 13.8, 1],
    [6.8, 8.1, 10.3, 10.8, 1],
    [6.3, 7.4, 6.9, 8.15, 2], [8.3, 9.4, 6.9, 8.15, 2],
    [6.6, 7.8, 4.1, 5.1, 2], [10.2, 11.3, 4.1, 5.1, 2],
    [11.4, 12, 8.8, 9.45, 1],
    [13.6, 14.2, 10.2, 10.9, 1], [16.2, 16.8, 10.2, 10.9, 1],
    [14.2, 14.8, 7.3, 8, 1]
  ];
  for (const v of lat) {
    ventana('der', v[0], v[1], v[2], v[3], 32.5, {vidrio: VID, marco: OSC, nx: v[4]});
    caja(32.45, 32.57, v[2] - 0.12, v[2], v[0] - 0.06, v[1] + 0.06, 'ladrillo', L2);
  }
  ventana('der', 16.8, 19.6, 5.7, 7.7, 32.5, {vidrio: 0x1d1c1c, marco: MAD, nx: 2});
  baranda('der', 16.8, 19.6, 5.7, 32.58, {alto: 0.9, color: OSC, cada: 0.2});
  baranda('der', 12.7, 20.6, 12.2, 32.4, {alto: 1, color: 0x35568c, cada: 0.2});
  // coping of the tall stair volume
  caja(32.26, 32.54, 15, 15.12, 5.46, 12.74, 'ladrillo', L2);
  caja(28, 32.26, 15, 15.12, 5.46, 5.72, 'ladrillo', L2);
  caja(28, 32.26, 15, 15.12, 12.48, 12.74, 'ladrillo', L2);
  caja(27.96, 28.22, 15, 15.12, 5.72, 12.48, 'ladrillo', L2);
  // inner side of the connecting strip
  for (let f = 0; f < 4; f++) {
    const y = 1.2 + f * 2.8;
    ventana('izq', 15.6, 17.2, y, y + 1.6, 28, {vidrio: VID, marco: OSC, nx: 2});
    ventana('izq', 18.4, 20, y, y + 1.6, 28, {vidrio: VID, marco: OSC, nx: 2});
  }

  // ---------- REAR WING ----------
  caja(0.1, 32.5, 0, 12, 22, 29.3, 'ladrillo', L);
  techo(0.3, 32.3, 22.2, 29.1, 12.02, 'concreto', TERR);
  prisma([[0.1, 20.6], [7.5, 18], [11, 22], [0.1, 22]], 0, 12, L);
  prisma([[21.4, 22], [23.3, 16.75], [27.95, 22]], 0, 12, L);
  prisma([[32.5, 20.7], [35.88, 29.3], [32.5, 29.3]], 0, 12, L);
  caja(0.1, 32.5, 12, 12.5, 29.05, 29.3, 'ladrillo', L2);
  caja(0.1, 0.35, 12, 12.5, 22, 29.05, 'ladrillo', L2);
  caja(11, 21.4, 12, 12.5, 22, 22.25, 'ladrillo', L2);
  // stair / lift head and chimneys
  caja(14, 18, 12, 14.4, 24, 27.5, 'ladrillo', L);
  techo(14.1, 17.9, 24.1, 27.4, 14.42, 'concreto', TERR);
  caja(6, 7, 12, 13.6, 25, 26, 'ladrillo', L2);
  caja(26, 27, 12, 13.6, 25, 26, 'ladrillo', L2);

  for (let f = 0; f < 4; f++) {
    const y = 1.1 + f * 2.8, y1 = y + 1.65;
    for (let i = 0; i < 3; i++) {
      const a = 11.9 + i * 3.2;
      if (f === 0 && i === 1) {
        ventana('frente', a, a + 2.2, 0.05, 2.5, 22, {vidrio: VID, marco: MAD, nx: 3});
      } else {
        ventana('frente', a, a + 2.2, y, y1, 22, {vidrio: i === 1 ? CLARO : VID, marco: OSC, nx: 2});
        caja(a - 0.08, a + 2.28, y - 0.14, y, 21.92, 22.05, 'ladrillo', L2);
      }
    }
    oblicua([0.1, 20.6], [7.5, 18], 1, 3, y, y1);
    oblicua([0.1, 20.6], [7.5, 18], 4.7, 6.7, y, y1);
    oblicua([7.5, 18], [11, 22], 1.6, 3.6, y, y1, CLARO);
    oblicua([21.4, 22], [23.3, 16.75], 1.6, 3.6, y, y1);
    oblicua([23.3, 16.75], [27.95, 22], 2, 4, y, y1);
    oblicua([32.5, 20.7], [35.88, 29.3], 1.8, 3.4, y, y1);
    oblicua([32.5, 20.7], [35.88, 29.3], 5.6, 7.2, y, y1);
    // back facade
    for (let i = 0; i < 8; i++) {
      const a = 1.5 + i * 4;
      ventana('fondo', a, a + 2.1, y, y1, 29.3, {vidrio: VID, marco: OSC, nx: 2});
    }
  }
}
