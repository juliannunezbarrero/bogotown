export const medidas = { ancho: 20.0, fondo: 28.9, alto: 5.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e3, AZUL = 0x1f56a8, TEJA = 0x4f7fc4, TEJA2 = 0x3d69ab;
  const LONA = 0xa39786, LONA2 = 0x958a7a, TUBO = 0x4c4b49, OSCURO = 0x16191d, REJA = 0xeeeeec;
  const NAVY = 0x2b3c52, CREMA = 0xcdbf92;

  // ---------- Front office ----------
  const W = 5.4, F = 0.1, B = 5.0, EAVE = 2.75, RIDGE = 3.25, MID = 2.55;
  caja(0.05, W, 0, EAVE, F, B, 'liso', BLANCO);
  // gable ends
  for (const x of [0.05, W]) {
    cuad([x, EAVE, F], [x, RIDGE, MID], [x, EAVE, B], [x, EAVE, MID], 'liso', BLANCO);
  }
  // corrugated blue roof with two slopes
  const n = 27, x0r = 0.02, x1r = 5.48, dr = (x1r - x0r) / n;
  for (let i = 0; i < n; i++) {
    const a = x0r + i * dr, b = a + dr, c = i % 2 ? TEJA2 : TEJA;
    inclinado(a, b, EAVE - 0.02, -0.12, RIDGE + 0.04, MID, 'metal', c);
    cuad([a, RIDGE + 0.04, MID], [b, RIDGE + 0.04, MID], [b, EAVE, 5.1], [a, EAVE, 5.1], 'metal', c);
  }
  caja(0.02, 5.48, EAVE - 0.14, EAVE - 0.01, -0.12, F, 'metal', TEJA2);
  caja(0.02, 5.48, RIDGE - 0.02, RIDGE + 0.09, MID - 0.12, MID + 0.12, 'metal', TEJA);

  // blue painted wave, high on the left and falling to the right
  const ola = (x) => {
    const t = Math.max(0, Math.min(1, x / W));
    return 1.0 + 0.68 * Math.cos(Math.PI * t);
  };
  const ns = 18;
  for (let i = 0; i < ns; i++) {
    const a = 0.05 + (W - 0.05) * i / ns, b = 0.05 + (W - 0.05) * (i + 1) / ns;
    cuad([a, 0, F - 0.015], [b, 0, F - 0.015], [b, ola(b), F - 0.015], [a, ola(a), F - 0.015], 'liso', AZUL);
  }
  // light shuttered glazing on the right half
  ventana('frente', 2.6, 4.72, 1.08, 2.55, F, { vidrio: 0xc3ccd0, marco: 0xf2f2f0, grosor: 0.06, saliente: 0.05, nx: 5, ny: 1 });
  // vertical banner
  pano('frente', 4.8, 5.2, 0.55, 2.3, F - 0.04, 'liso', 0x4a4f8c);
  for (let k = 0; k < 6; k++) {
    pano('frente', 4.87, 5.13, 0.72 + k * 0.26, 0.84 + k * 0.26, F - 0.05, 'liso', 0xc9cce2);
  }

  // fence in front, bars painted following the wave
  const zf = -0.35;
  const nb = 38;
  for (let i = 0; i <= nb; i++) {
    const x = 0.08 + i * (5.3 / nb), h = ola(x);
    caja(x - 0.015, x + 0.015, 0, h, zf - 0.015, zf + 0.015, 'metal', AZUL);
    caja(x - 0.015, x + 0.015, h, 2.3, zf - 0.015, zf + 0.015, 'metal', REJA);
  }
  for (const y of [0.18, 2.05]) {
    caja(0.05, 5.42, y, y + 0.05, zf - 0.025, zf + 0.025, 'metal', y < 1 ? AZUL : REJA);
    for (const x of [0.05, 5.36]) caja(x, x + 0.05, y, y + 0.05, zf, F, 'metal', y < 1 ? AZUL : REJA);
  }
  for (const x of [0.03, 2.7, 5.35]) caja(x, x + 0.08, 0, 2.4, zf - 0.04, zf + 0.04, 'metal', REJA);

  // right side: dark workshop entrance with cream door leaves
  pano('der', 0.95, 3.35, 0, 2.35, W + 0.015, 'liso', OSCURO);
  caja(W, W + 0.07, 2.35, 2.45, 0.87, 3.43, 'metal', 0xd5d5d0);
  caja(W, W + 0.07, 0, 2.35, 0.87, 0.95, 'metal', 0xd5d5d0);
  caja(W, W + 0.07, 0, 2.35, 3.35, 3.43, 'metal', 0xd5d5d0);
  caja(W, W + 0.06, 0.05, 2.35, 3.45, 4.7, 'metal', CREMA);
  for (let k = 1; k < 6; k++) {
    pano('der', 3.45 + k * 0.2, 3.48 + k * 0.2, 0.1, 2.3, W + 0.068, 'metal', 0xa99c72);
  }
  for (const z of [0.3, 0.5, 0.7]) pano('der', z, z + 0.02, 0, 2.7, W + 0.01, 'liso', 0xbfc1c0);
  // rear: plain metal service door
  pano('fondo', 3.2, 4.1, 0, 2.1, B + 0.015, 'metal', 0x9aa0a5);

  // ---------- Boundary walls ----------
  caja(0.03, 0.18, 0, 2.6, B, 28.4, 'liso', 0xd6d5d0);
  caja(0.03, 19.9, 0, 3.0, 28.2, 28.4, 'concreto', 0x8d8c88);
  for (let i = 0; i < 12; i++) {
    const a = 0.3 + i * 1.62;
    pano('frente', a, a + 1.56, 0.05, 2.85, 28.18, 'metal', i % 2 ? NAVY : 0x33465e);
    // dark glazed band along the top of the rear panels
    ventana('frente', a + 0.05, a + 1.51, 1.85, 2.8, 28.18, { vidrio: 0x3a4c5e, marco: NAVY, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1 });
  }
  caja(19.75, 19.9, 0, 2.6, 24.0, 28.3, 'liso', 0xd6d5d0);
  // blue and white lattice near the right rear corner
  rejilla(24.3, 27.9, 0.5, 2.0, 12, 5, (a0, a1, y0, y1, i, j) => {
    pano('izq', a0, a1, y0, y1, 19.73, 'liso', (i + j) % 2 ? 0xe8e8ea : 0x34418a);
  });

  // ---------- Inner service bays along the left side ----------
  const S = 2.1;
  caja(0.1, S, 0, 2.7, 12.0, 23.6, 'liso', 0x24479a);
  // street-facing window of the service bays
  ventana('frente', 0.35, 1.9, 0.9, 2.25, 12.0, { vidrio: 0x5c7078, marco: 0xdedede, nx: 2 });
  for (let i = 0; i < 4; i++) {
    const z = 12.3 + i * 2.85;
    if (i % 2 === 0) pano('der', z, z + 2.3, 0, 2.15, S + 0.02, 'liso', OSCURO);
    else ventana('der', z, z + 2.3, 0.8, 2.15, S, { vidrio: 0x5c7078, marco: 0xdedede, nx: 3 });
    pano('der', z, z + 2.3, 2.27, 2.58, S + 0.02, 'liso', i % 2 ? 0xe6e6e6 : 0xc9a63a);
  }
  // green awning
  cuad([S, 2.72, 15.0], [S, 2.72, 23.5], [4.3, 2.4, 23.5], [4.3, 2.4, 15.0], 'metal', 0x6f9a68);
  caja(4.24, 4.32, 2.28, 2.42, 15.0, 23.5, 'metal', 0x4f7a50);
  for (const z of [15.05, 19.2, 23.4]) caja(4.24, 4.32, 0, 2.35, z, z + 0.08, 'metal', TUBO);

  // ---------- Left arched canopy (vault running toward the back) ----------
  const p1 = [[0.1, 3.5], [0.7, 4.25], [1.4, 4.85], [2.2, 5.25], [3.0, 5.45], [3.7, 5.4], [4.4, 5.15]];
  const zA = 5.25, zB = 23.7, tramos = 5, dz = (zB - zA) / tramos;
  for (let k = 0; k < tramos; k++) {
    const a = zA + k * dz, b = a + dz;
    for (let i = 0; i < p1.length - 1; i++) {
      const p = p1[i], q = p1[i + 1];
      cuad([p[0], p[1], a], [q[0], q[1], a], [q[0], q[1], b], [p[0], p[1], b], 'liso', k % 2 ? LONA2 : LONA);
    }
  }
  for (let k = 0; k <= tramos; k++) {
    const z = Math.min(zA + k * dz, zB - 0.02);
    for (let i = 0; i < p1.length - 1; i++) {
      const p = p1[i], q = p1[i + 1];
      cuad([p[0], p[1] - 0.12, z], [q[0], q[1] - 0.12, z], [q[0], q[1], z], [p[0], p[1], z], 'metal', TUBO);
      // inner chord of the truss
      cuad([p[0], p[1] - 0.48, z], [q[0], q[1] - 0.48, z], [q[0], q[1] - 0.41, z], [p[0], p[1] - 0.41, z], 'metal', TUBO);
      // web diagonal
      cuad([p[0], p[1] - 0.45, z], [p[0] + 0.05, p[1] - 0.45, z], [q[0], q[1] - 0.05, z], [q[0] - 0.05, q[1] - 0.05, z], 'metal', TUBO);
    }
    const zp = Math.min(z, zB - 0.1);
    caja(0.08, 0.18, 0, 3.5, zp, zp + 0.1, 'metal', TUBO);
    caja(4.33, 4.43, 0, 5.12, zp, zp + 0.1, 'metal', TUBO);
  }
  caja(4.35, 4.42, 5.03, 5.13, zA, zB, 'metal', TUBO);
  caja(0.09, 0.16, 3.38, 3.48, zA, zB, 'metal', TUBO);

  // ---------- Rear arched canopy (vault running across the lot) ----------
  const p2 = [[24.0, 4.3], [24.7, 4.8], [25.6, 5.1], [26.5, 5.15], [27.4, 4.9], [28.35, 4.2]];
  const xA = 0.15, xB = 19.8, vanos = 4, dx = (xB - xA) / vanos;
  for (let k = 0; k < vanos; k++) {
    const a = xA + k * dx, b = a + dx;
    for (let i = 0; i < p2.length - 1; i++) {
      const p = p2[i], q = p2[i + 1];
      inclinado(a, b, p[1], p[0], q[1], q[0], 'liso', k % 2 ? LONA2 : LONA);
    }
    // curved fabric valance on the front edge
    const m = 8;
    for (let j = 0; j < m; j++) {
      const u = j / m, v = (j + 1) / m;
      const hu = 0.18 + 0.4 * Math.pow(2 * u - 1, 2), hv = 0.18 + 0.4 * Math.pow(2 * v - 1, 2);
      cuad([a + dx * u, 4.3 - hu, 24.0], [a + dx * v, 4.3 - hv, 24.0], [a + dx * v, 4.3, 24.0], [a + dx * u, 4.3, 24.0], 'liso', LONA2);
    }
  }
  for (let k = 0; k <= vanos; k++) {
    const x = Math.min(xA + k * dx, xB - 0.1);
    for (let i = 0; i < p2.length - 1; i++) {
      const p = p2[i], q = p2[i + 1];
      cuad([x, p[1] - 0.13, p[0]], [x, q[1] - 0.13, q[0]], [x, q[1], q[0]], [x, p[1], p[0]], 'metal', TUBO);
    }
    caja(x, x + 0.1, 4.0, 4.1, 24.02, 28.3, 'metal', TUBO);
    caja(x, x + 0.1, 0, 4.28, 24.02, 24.12, 'metal', TUBO);
    caja(x, x + 0.1, 0, 4.2, 28.22, 28.34, 'metal', TUBO);
  }
  caja(xA, xB, 4.18, 4.28, 24.02, 24.1, 'metal', TUBO);
  caja(xA, xB, 4.08, 4.18, 28.24, 28.32, 'metal', TUBO);
}
