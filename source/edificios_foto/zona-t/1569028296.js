export const medidas = { ancho: 11.7, fondo: 21.2, alto: 9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0714c, BR2 = 0x9c6040, ACERO = 0x8b8f90, OSC = 0x3a2c26;
  const VID = 0x5f7274, VOSC = 0x35403f, OCRE = 0xb27c38, PUERTA = 0x4a2c20;
  const H = 7;

  // Lot-following outline
  const A = [2.7, 0.55], D = [0.2, 13.75], E = [1.3, 14.0], F = [1.0, 19.0], G = [11.6, 21.0];

  // Main solid mass
  caja(2.75, 11.6, 0, H - 0.02, 0.78, 18.9, 'ladrillo', BR);

  // Helper for oblique walls: s along the wall, y height, o outward offset
  function lienzo(p, q) {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = -uz, nz = ux;
    const P = (s, y, o) => [p[0] + ux * s + nx * o, y, p[1] + uz * s + nz * o];
    const cara = (s0, s1, y0, y1, o, m, c) =>
      cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), m, c);
    const barra = (s0, s1, y0, y1, o, m, c) => {
      cara(s0, s1, y0, y1, o, m, c);
      cuad(P(s0, y1, 0), P(s1, y1, 0), P(s1, y1, o), P(s0, y1, o), m, c);
      cuad(P(s0, y0, 0), P(s1, y0, 0), P(s1, y0, o), P(s0, y0, o), m, c);
      cuad(P(s0, y0, 0), P(s0, y1, 0), P(s0, y1, o), P(s0, y0, o), m, c);
      cuad(P(s1, y0, 0), P(s1, y1, 0), P(s1, y1, o), P(s1, y0, o), m, c);
    };
    const vent = (s0, s1, y0, y1, marco, nX, nY, g, vid) => {
      cara(s0, s1, y0, y1, 0.025, 'vidrio', vid);
      barra(s0, s0 + g, y0, y1, 0.07, 'liso', marco);
      barra(s1 - g, s1, y0, y1, 0.07, 'liso', marco);
      barra(s0, s1, y0, y0 + g, 0.07, 'liso', marco);
      barra(s0, s1, y1 - g, y1, 0.07, 'liso', marco);
      for (let i = 1; i < nX; i++) {
        const c = s0 + (s1 - s0) * i / nX;
        cara(c - 0.018, c + 0.018, y0, y1, 0.05, 'liso', marco);
      }
      for (let j = 1; j < nY; j++) {
        const c = y0 + (y1 - y0) * j / nY;
        cara(s0, s1, c - 0.018, c + 0.018, 0.05, 'liso', marco);
      }
    };
    return { L, P, cara, barra, vent };
  }

  const izq = lienzo(A, D), ret = lienzo(D, E), izq2 = lienzo(E, F);
  const fon = lienzo(F, G), der = lienzo(G, [11.6, 0.75]);
  for (const w of [izq, ret, izq2, fon, der]) w.cara(0, w.L, 0, H, 0, 'ladrillo', BR);

  // Roof deck following the outline
  const v = (p) => [p[0], H, p[1]];
  const GR = 0x8d8880;
  cuad(v(A), v([11.6, 0.75]), v([11.6, 13.75]), v(D), 'concreto', GR);
  cuad(v(D), v([11.6, 13.75]), v([11.6, 14.05]), v(E), 'concreto', GR);
  cuad(v(E), v([11.6, 14.05]), v(G), v(F), 'concreto', GR);

  // Brick corner pier, standing proud of the glazing
  cuad([2.7, 0, 0.55], [3.35, 0, 0.5], [3.35, H, 0.5], [2.7, H, 0.55], 'ladrillo', BR);
  pano('der', 0.5, 0.78, 0, H, 3.35, 'ladrillo', BR2);
  cuad([2.7, H, 0.55], [3.35, H, 0.5], [3.35, H, 0.8], [2.7, H, 0.8], 'ladrillo', BR2);

  // Main glazed facade
  const filas = [[0.08, 0.48], [0.48, 3.2], [3.2, 3.6], [3.6, 5.85], [5.85, 6.92]];
  const bahias = [[3.35, 5.2], [5.2, 7.3], [7.3, 8.8], [8.8, 10.2], [10.2, 11.6]];
  for (let i = 0; i < bahias.length; i++) {
    for (let j = 0; j < filas.length; j++) {
      ventana('frente', bahias[i][0], bahias[i][1], filas[j][0], filas[j][1], 0.75,
        { vidrio: j === 4 ? 0x778382 : (j === 1 ? 0x4a5a58 : VID), marco: ACERO, grosor: 0.045, saliente: 0.06 });
    }
  }
  caja(3.35, 11.6, 0, 0.08, 0.66, 0.8, 'concreto', 0x77736c);
  caja(3.35, 11.6, 6.92, 7.04, 0.66, 0.85, 'metal', ACERO);
  // Brick panel seen in the upper right corner of the left glazing
  pano('frente', 6.35, 7.25, 5.92, 6.86, 0.72, 'ladrillo', 0x74402f);
  // Timber louvres in the upper right glazing
  for (let k = 0; k < 6; k++)
    caja(8.88, 11.52, 5.98 + k * 0.15, 6.03 + k * 0.15, 0.69, 0.76, 'liso', 0x70442f);

  // Double-C logo and line of lettering on the glass
  const logo = (cx, cy, r0, r1) => {
    for (let k = 0; k < 10; k++) {
      const a = 0.7 + k * 0.488, b = a + 0.488;
      const q = (r, t) => [cx + r * Math.cos(t), cy + r * Math.sin(t), 0.685];
      cuad(q(r0, a), q(r1, a), q(r1, b), q(r0, b), 'liso', 0xb9bebb);
    }
  };
  logo(5.0, 5.72, 0.2, 0.28);
  logo(5.32, 5.72, 0.2, 0.28);
  for (let k = 0; k < 9; k++) {
    const x = 4.2 + k * 0.21;
    caja(x, x + 0.04, 5.08, 5.28, 0.68, 0.76, 'liso', 0xb9bebb);
    caja(x, x + 0.13, k % 2 ? 5.08 : 5.24, k % 2 ? 5.12 : 5.28, 0.68, 0.76, 'liso', 0xb9bebb);
  }

  // Tapered brick tower
  const N = 24, HT = 8.35;
  const anillo = (cx, cz, r, y, i) => {
    const t = i / N * Math.PI * 2;
    return [cx + r * Math.cos(t), y, cz + r * Math.sin(t)];
  };
  for (let i = 0; i < N; i++) {
    cuad(anillo(7.9, 1.5, 1.35, 0, i), anillo(7.9, 1.5, 1.35, 0, i + 1),
      anillo(8.15, 0.87, 0.58, HT, i + 1), anillo(8.15, 0.87, 0.58, HT, i), 'ladrillo', BR);
    // Glass disc crowning the tower
    cuad(anillo(8.15, 0.98, 0.84, HT + 0.02, i), anillo(8.15, 0.98, 0.84, HT + 0.02, i + 1),
      anillo(8.15, 0.98, 0.84, HT + 0.09, i + 1), anillo(8.15, 0.98, 0.84, HT + 0.09, i), 'liso', 0xc4d2cf);
  }
  for (let i = 0; i < N; i += 2) {
    for (const y of [HT + 0.02, HT + 0.09])
      cuad([8.15, y, 0.98], anillo(8.15, 0.98, 0.84, y, i), anillo(8.15, 0.98, 0.84, y, i + 1),
        anillo(8.15, 0.98, 0.84, y, i + 2), 'vidrio', 0xb8cac7);
  }

  // Left facade: tall ochre window beside the corner
  izq.vent(0.95, 2.45, 0.4, 4.95, OCRE, 1, 1, 0.1, VOSC);
  izq.vent(0.95, 2.45, 4.95, 5.95, OCRE, 4, 2, 0.08, VID);
  // Upper floor steel grid windows and small clerestory windows
  for (let k = 0; k < 6; k++) {
    const s = 3.45 + k * 1.64;
    izq.vent(s, s + 1.2, 3.3, 5.15, 0x4b463d, 4, 5, 0.06, VID);
    izq.barra(s - 0.06, s + 1.26, 3.2, 3.3, 0.08, 'ladrillo', BR2);
    izq.vent(s + 0.1, s + 1.1, 5.8, 6.5, OCRE, 3, 2, 0.06, VID);
  }
  // Ground floor glazing on the terrace side
  for (let k = 0; k < 4; k++) {
    const s = 6.2 + k * 1.75;
    izq.vent(s, s + 1.5, 0.15, 2.65, 0x5a4030, 3, 3, 0.08, VOSC);
  }
  // Small wall lights below the parapet
  for (let k = 0; k < 5; k++)
    izq.barra(0.6 + k * 2.6, 0.72 + k * 2.6, 6.6, 6.7, 0.1, 'metal', 0x25221f);
  izq2.vent(0.8, 2.0, 3.3, 5.15, 0x4b463d, 4, 5, 0.06, VID);
  izq2.vent(2.9, 4.1, 3.3, 5.15, 0x4b463d, 4, 5, 0.06, VID);

  // Entrance: brick pier, recessed panelled door and steel canopy
  caja(0.55, 1.02, 0, 3.2, 4.06, 5.85, 'ladrillo', BR);
  caja(0.53, 1.04, 3.2, 3.27, 4.04, 5.86, 'ladrillo', BR2);
  caja(1.02, 2.05, 0, 2.95, 4.5, 5.85, 'liso', OSC);
  caja(1.08, 1.88, 0.03, 2.5, 4.44, 4.52, 'liso', PUERTA);
  rejilla(1.12, 1.84, 0.12, 2.44, 4, 8, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 4.41, 4.45, 'liso', 0x5d392a);
  }, { margenX: 0.03, margenY: 0.04 });
  caja(1.78, 1.82, 1.0, 1.35, 4.37, 4.43, 'metal', 0x9a8a60);
  caja(0.98, 2.12, 2.72, 2.8, 3.95, 4.55, 'metal', 0x4a3a34);
  caja(0.94, 2.14, 2.8, 2.98, 3.95, 4.6, 'metal', 0x59443b);
  pano('frente', 0.68, 0.88, 2.3, 2.42, 4.045, 'liso', 0x2e6b4c);
  // Dark arched piece standing on the pier
  caja(0.68, 0.98, 3.27, 3.75, 4.5, 4.62, 'metal', 0x342d2a);
  caja(0.74, 0.92, 3.75, 3.87, 4.5, 4.62, 'metal', 0x342d2a);

  // Rear facade
  for (let k = 0; k < 4; k++) {
    const s = 1.0 + k * 2.45;
    fon.vent(s, s + 1.4, 3.5, 5.2, 0x4b463d, 4, 4, 0.06, VID);
    if (k !== 1) fon.vent(s, s + 1.4, 0.9, 2.5, 0x4b463d, 4, 3, 0.06, VOSC);
  }
  fon.barra(3.55, 4.65, 0, 2.3, 0.06, 'liso', PUERTA);

  // Glass balustrade around the roof terrace
  const VB = 0xa9bfc0;
  baranda('frente', 3.3, 7.55, H + 0.03, 0.8, { alto: 1.0, color: 0x5b5f60, vidrio: VB });
  baranda('frente', 8.75, 11.55, H + 0.03, 0.8, { alto: 1.0, color: 0x5b5f60, vidrio: VB });
  cuad([2.74, H, 0.62], [3.3, H, 0.8], [3.3, H + 1, 0.8], [2.74, H + 1, 0.62], 'vidrio', VB);
  izq.cara(0.08, izq.L - 0.05, H, H + 1.0, -0.05, 'vidrio', VB);
  izq.cara(0.08, izq.L - 0.05, H + 0.97, H + 1.02, -0.045, 'metal', 0x5b5f60);
  for (let k = 0; k <= 9; k++) {
    const p = izq.P(0.15 + k * 1.45, 0, -0.09);
    caja(p[0] - 0.03, p[0] + 0.03, H - 0.02, H + 1.02, p[2] - 0.03, p[2] + 0.03, 'metal', 0x4b4d4d);
  }
  // Low brick parapets on the remaining edges
  caja(11.45, 11.6, H - 0.02, H + 0.5, 0.85, 20.8, 'ladrillo', BR2);
  izq2.cara(0, izq2.L, H, H + 0.5, 0, 'ladrillo', BR2);
  ret.cara(0, ret.L, H, H + 0.5, 0, 'ladrillo', BR2);
  fon.cara(0, fon.L, H, H + 0.5, 0, 'ladrillo', BR2);

  // Rusted steel pergola over the terrace
  const OX = 0x49352d;
  for (const z of [1.4, 5.2, 9.0]) {
    for (const x of [3.0, 7.0, 11.0])
      caja(x - 0.06, x + 0.06, H - 0.02, 8.6, z - 0.06, z + 0.06, 'metal', OX);
    caja(2.9, 11.1, 8.4, 8.6, z - 0.06, z + 0.06, 'metal', OX);
  }
  for (const x of [3.0, 7.0, 11.0])
    caja(x - 0.09, x + 0.09, 8.6, 8.82, 0.7, 9.6, 'metal', OX);
  for (let k = 0; k < 6; k++)
    caja(2.95, 11.05, 8.82, 8.87, 2.0 + k * 1.4, 2.05 + k * 1.4, 'metal', 0x5d4a40);

  // Rear roof equipment and stair housing
  caja(5.0, 9.0, H - 0.02, 8.7, 13.5, 17.0, 'ladrillo', BR2);
  caja(4.9, 9.1, 8.7, 8.82, 13.4, 17.1, 'concreto', 0x77736c);
  ventana('frente', 5.5, 7.0, 7.4, 8.4, 13.5, { vidrio: VID, marco: 0x4b463d, nx: 3 });
  caja(7.6, 8.5, H, 8.5, 13.44, 13.52, 'liso', PUERTA);
  for (let k = 0; k < 3; k++)
    caja(2.4, 3.4, H - 0.02, 7.9, 12.2 + k * 1.7, 13.2 + k * 1.7, 'metal', 0x4c4f50);
}
