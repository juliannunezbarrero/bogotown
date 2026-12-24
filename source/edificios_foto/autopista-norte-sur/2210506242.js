export const medidas = { ancho: 7.2, fondo: 19.7, alto: 5.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x222226, ROJO = 0xc4262e, GRIS = 0x8d9194, ACERO = 0x6f767b, BLANCO = 0xf0f0ee;
  const X0 = 0.08, X1 = 7.12, Z0 = 0.08, Z1 = 19.62, R = 0.5;
  const yBase = 4.5, yRojo = 4.68, yNegro = 4.88, yTop = 5.75, yTecho = 5.4;

  // ---------- Canopy: core slab ----------
  caja(X0 + R, X1 - R, yBase, yTecho, Z0 + 0.03, Z1 - 0.03, 'metal', 0xb4b7b8);
  caja(X0 + 0.03, X0 + R, yBase, yTecho, Z0 + R, Z1 - R, 'metal', 0xb4b7b8);
  caja(X1 - R, X1 - 0.03, yBase, yTecho, Z0 + R, Z1 - R, 'metal', 0xb4b7b8);

  // ---------- Fascia outline with rounded corners ----------
  const corners = [
    [X1 - R, Z0 + R, -Math.PI / 2],
    [X1 - R, Z1 - R, 0],
    [X0 + R, Z1 - R, Math.PI / 2],
    [X0 + R, Z0 + R, Math.PI]
  ];
  const pts = [];
  const N = 4;
  for (const [cx, cz, a] of corners) {
    const arc = [];
    for (let i = 0; i <= N; i++) {
      const t = a + (Math.PI / 2) * i / N;
      arc.push([cx + R * Math.cos(t), cz + R * Math.sin(t)]);
    }
    for (const q of arc) pts.push(q);
    // close the roof and the soffit at the corner
    for (const y of [yBase, yTecho]) {
      for (let i = 0; i < N; i += 2) {
        cuad([cx, y, cz], [arc[i][0], y, arc[i][1]], [arc[i + 1][0], y, arc[i + 1][1]],
          [arc[i + 2][0], y, arc[i + 2][1]], 'metal', 0xa6a9aa);
      }
    }
  }
  const bandas = [
    [yBase, yRojo, GRIS],
    [yRojo, yNegro, ROJO],
    [yNegro, yTop, NEGRO]
  ];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    for (const [ya, yb, col] of bandas) {
      cuad([a[0], ya, a[1]], [b[0], ya, b[1]], [b[0], yb, b[1]], [a[0], yb, a[1]], 'liso', col);
    }
  }

  // Parapet coping
  caja(X0 + R, X1 - R, yTop - 0.05, yTop + 0.05, Z0, Z0 + 0.1, 'metal', 0x303035);
  caja(X0 + R, X1 - R, yTop - 0.05, yTop + 0.05, Z1 - 0.1, Z1, 'metal', 0x303035);
  caja(X0, X0 + 0.1, yTop - 0.05, yTop + 0.05, Z0 + R, Z1 - R, 'metal', 0x303035);
  caja(X1 - 0.1, X1, yTop - 0.05, yTop + 0.05, Z0 + R, Z1 - R, 'metal', 0x303035);

  // Roof sheet seams
  for (let z = 1; z < 19; z += 1.2) {
    caja(X0 + 0.2, X1 - 0.2, yTecho - 0.02, yTecho + 0.05, z, z + 0.06, 'metal', 0x92979a);
  }

  // Corrugated soffit, seen as a toothed edge below the fascia
  for (let z = 0.6; z < 19.1; z += 0.4) {
    caja(X0 + 0.06, X1 - 0.06, yBase - 0.13, yBase + 0.02, z, z + 0.2, 'metal', 0xa9adaf);
  }
  for (let x = 0.65; x < 6.5; x += 0.4) {
    caja(x, x + 0.2, yBase - 0.13, yBase + 0.02, Z0 + 0.03, Z0 + 0.3, 'metal', 0xa9adaf);
    caja(x, x + 0.2, yBase - 0.13, yBase + 0.02, Z1 - 0.3, Z1 - 0.03, 'metal', 0xa9adaf);
  }

  // Glossy dark panels of the front fascia
  ventana('frente', X0 + R, X1 - R, yNegro + 0.02, yTop - 0.06, Z0 - 0.01,
    { vidrio: 0x1d1d22, marco: NEGRO, grosor: 0.02, saliente: 0.015, nx: 4, ny: 1 });

  // ---------- Signs ----------
  // Faded lettering on the front
  aviso('frente', 0.9, 4.0, 4.98, 5.62, 0.035, 'TEXACO', { fondo: 0x232226, tinta: 0x55282c });
  // Red lettering on the right side, next to the front corner
  aviso('der', 0.7, 4.7, 4.93, 5.68, X1 + 0.015, 'TEXACO', { fondo: NEGRO, tinta: 0xd8323a });

  // Round star logo; P(u, y, d) maps to the given face
  function estrella(P, u, y, r) {
    const M = 16;
    const c = (rad, ang, d) => P(u + rad * Math.cos(ang), y + rad * Math.sin(ang), d);
    const disco = (rad, d, col) => {
      for (let i = 0; i < M; i += 2) {
        const s = 2 * Math.PI / M;
        cuad(P(u, y, d), c(rad, i * s, d), c(rad, (i + 1) * s, d), c(rad, (i + 2) * s, d), 'liso', col);
      }
    };
    disco(r, 0, BLANCO);
    disco(r * 0.92, 0.01, ROJO);
    for (let k = 0; k < 5; k++) {
      const t = Math.PI / 2 + k * 2 * Math.PI / 5;
      cuad(P(u, y, 0.02), c(r * 0.36, t - Math.PI / 5, 0.02), c(r * 0.86, t, 0.02),
        c(r * 0.36, t + Math.PI / 5, 0.02), 'liso', BLANCO);
    }
    const rect = (a0, a1, b0, b1) => cuad(P(u + a0 * r, y + b0 * r, 0.03), P(u + a1 * r, y + b0 * r, 0.03),
      P(u + a1 * r, y + b1 * r, 0.03), P(u + a0 * r, y + b1 * r, 0.03), 'liso', ROJO);
    rect(-0.24, 0.24, 0.1, 0.24);
    rect(-0.07, 0.07, -0.26, 0.1);
  }
  estrella((u, y, d) => [u, y, 0.04 - d], 4.95, 5.31, 0.4);
  estrella((u, y, d) => [X1 + 0.02 + d, y, u], 18.6, 5.31, 0.4);

  // Hanging price sign at the front
  caja(2.6, 6.3, 3.72, 4.36, 0.3, 0.4, 'metal', 0x2b2d30);
  for (const x of [2.8, 4.7, 6.1]) caja(x, x + 0.05, 4.3, 4.55, 0.32, 0.38, 'metal', ACERO);
  aviso('frente', 2.65, 4.85, 3.76, 4.32, 0.285, '10590', { fondo: 0xcdb63a, tinta: 0x1a1a1a });
  aviso('frente', 4.9, 6.25, 3.76, 4.32, 0.285, 'Diesel', { fondo: 0x3b4146, tinta: 0xf2f2f2 });

  // Hanging red banner on the right side
  caja(6.75, 6.83, 3.9, 4.36, 8.6, 12.4, 'liso', ROJO);
  for (const z of [8.8, 10.5, 12.2]) caja(6.77, 6.81, 4.3, 4.55, z, z + 0.05, 'metal', ACERO);
  pano('der', 8.75, 12.25, 4.2, 4.25, 6.84, 'liso', BLANCO);
  pano('der', 8.75, 11.4, 4.04, 4.08, 6.84, 'liso', BLANCO);

  // ---------- Islands, columns and dispensers ----------
  const cx = 3.6;
  for (const zc of [2.4, 8.9, 15.4]) {
    // Raised island
    caja(cx - 0.65, cx + 0.65, 0, 0.18, zc - 0.7, zc + 3.1, 'concreto', 0xa8a69f);
    caja(cx - 0.66, cx + 0.66, 0, 0.19, zc - 0.76, zc - 0.62, 'liso', 0xd1a92f);
    caja(cx - 0.66, cx + 0.66, 0, 0.19, zc + 3.02, zc + 3.16, 'liso', 0xd1a92f);

    // Steel column with base and capital
    caja(cx - 0.2, cx + 0.2, 0.1, yBase + 0.02, zc - 0.2, zc + 0.2, 'metal', ACERO);
    caja(cx - 0.3, cx + 0.3, 0.15, 0.3, zc - 0.3, zc + 0.3, 'metal', 0x5c6266);
    caja(cx - 0.32, cx + 0.32, 4.2, yBase, zc - 0.32, zc + 0.32, 'metal', 0x7d8488);
    // Beams under the soffit
    caja(0.6, 6.6, 4.24, yBase, zc - 0.09, zc + 0.09, 'metal', 0x878d90);
    // Fire extinguisher box on the column
    caja(cx - 0.13, cx + 0.13, 1.1, 1.65, zc - 0.32, zc - 0.18, 'liso', ROJO);

    // Dispenser
    const a = zc + 0.95, b = zc + 2.15, xl = cx - 0.38, xr = cx + 0.38;
    caja(xl, xr, 0.15, 1.0, a, b, 'liso', ROJO);
    caja(xl + 0.04, xr - 0.04, 1.0, 1.85, a + 0.04, b - 0.04, 'metal', 0x34373b);
    caja(xl - 0.02, xr + 0.02, 1.85, 2.2, a - 0.02, b + 0.02, 'metal', 0xc3c6c7);
    caja(xl - 0.03, xr + 0.03, 0.96, 1.04, a - 0.03, b + 0.03, 'metal', 0xb9bcbd);
    // Silver hose tower
    caja(cx - 0.3, cx + 0.3, 0.15, 2.3, b, b + 0.32, 'metal', 0xb3b7b9);
    ventana('frente', xl + 0.1, xr - 0.1, 1.12, 1.74, a + 0.035,
      { vidrio: 0x3c4c56, marco: 0xb9bcbd, grosor: 0.04, saliente: 0.03 });
    ventana('fondo', cx - 0.22, cx + 0.22, 1.3, 1.9, b + 0.325,
      { vidrio: 0x3c4c56, marco: 0x55595c, grosor: 0.04, saliente: 0.03 });
    ventana('izq', a + 0.2, b - 0.2, 1.3, 1.75, xl + 0.035,
      { vidrio: 0x52646c, marco: 0xb9bcbd, grosor: 0.04, saliente: 0.03, nx: 2 });
    ventana('der', a + 0.2, b - 0.2, 1.3, 1.75, xr - 0.035,
      { vidrio: 0x52646c, marco: 0xb9bcbd, grosor: 0.04, saliente: 0.03, nx: 2 });
    estrella((u, y, d) => [xr + 0.01 + d, y, u], (a + b) / 2, 0.57, 0.28);
    estrella((u, y, d) => [xl - 0.01 - d, y, u], (a + b) / 2, 0.57, 0.28);
    estrella((u, y, d) => [u, y, a - 0.01 - d], cx, 0.57, 0.26);

    // Nozzles and hoses on both sides
    for (let k = 0; k < 3; k++) {
      const z = a + 0.25 + k * 0.32;
      const col = [0x1b1b1d, 0x2f7a45, 0xc9a52c][k];
      caja(xr - 0.05, xr + 0.12, 1.05, 1.25, z, z + 0.09, 'liso', col);
      caja(xl - 0.12, xl + 0.05, 1.05, 1.25, z, z + 0.09, 'liso', col);
    }
    for (const z of [b + 0.06, b + 0.2]) {
      caja(cx + 0.29, cx + 0.35, 0.45, 2.15, z, z + 0.05, 'liso', 0x1b1b1d);
      caja(cx - 0.35, cx - 0.29, 0.45, 2.15, z, z + 0.05, 'liso', 0x1b1b1d);
    }

    // Red promotional panel at the end of the island
    caja(cx - 0.45, cx + 0.45, 0.15, 1.75, zc + 2.8, zc + 2.88, 'liso', 0xd2343a);
    caja(cx + 0.42, cx + 0.5, 0.15, 1.75, zc + 2.6, zc + 2.95, 'liso', 0xd2343a);
    for (let k = 0; k < 4; k++) {
      pano('fondo', cx - 0.33, cx + 0.3 - 0.08 * (k % 2), 0.75 + k * 0.22, 0.83 + k * 0.22, zc + 2.89, 'liso', BLANCO);
    }

    // Protective bollards
    for (const s of [-1, 1]) {
      const xb = cx + s * 0.5;
      caja(xb - 0.06, xb + 0.06, 0.1, 0.95, zc - 0.55, zc - 0.43, 'liso', 0xd1a92f);
      caja(xb - 0.065, xb + 0.065, 0.55, 0.72, zc - 0.555, zc - 0.425, 'liso', 0x222222);
    }
  }

  // Recessed lights in the soffit
  for (let k = 0; k < 6; k++) {
    for (const x of [1.7, 5.1]) {
      const z = 1.6 + k * 3.1;
      caja(x, x + 0.45, yBase - 0.18, yBase, z, z + 0.45, 'liso', 0xf4f2e6);
    }
  }
}
