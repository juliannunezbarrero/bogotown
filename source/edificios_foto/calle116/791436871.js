export const medidas = { ancho: 10.6, fondo: 12.9, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 6.5, R = 6.1;
  const GRIS = 0x827c6c, CLARO = 0x928d7f, OSC = 0x5f5a4e, JUNTA = 0x6f6a5c;
  const NEGRO = 0x1b1b1e, BLANCO = 0xe4e4de, TURQ = 0x7fb5ab, AZUL = 0x1d2f63;
  const A = [0.05, 0.15], B = [5.15, 0.15], C = [5.15, 2.55], D = [9.7, 2.55], E = [10.5, 3.65],
        F = [10.5, 5.62], G = [9.7, 5.62], I = [9.7, 12.85], J = [0.75, 12.85];

  // vertical quad on the wall p->q: s0..s1 metres along it, d metres outwards
  const tira = (p, q, s0, s1, y0, y1, d, mat, col) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    const P = (s, y) => [p[0] + ux * s + uz * d, y, p[1] + uz * s - ux * d];
    cuad(P(s0, y0), P(s1, y0), P(s1, y1), P(s0, y1), mat, col);
  };
  const largo = (p, q) => Math.sqrt((q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2);

  // ---- perimeter walls ----
  const muros = [[B, C, GRIS], [C, D, GRIS], [D, E, CLARO], [E, F, CLARO], [F, G, CLARO], [G, I, CLARO], [I, J, GRIS], [J, A, GRIS]];
  for (const [p, q, col] of muros) tira(p, q, 0, largo(p, q), 0, H, 0, 'concreto', col);

  // front left block, with its tall recessed bay
  const r0 = 0.35, r1 = 3.3, rh = 4.5, rz = 0.38;
  pano('frente', A[0], r0, 0, H, 0.15, 'concreto', GRIS);
  pano('frente', r1, B[0], 0, H, 0.15, 'concreto', GRIS);
  pano('frente', r0, r1, rh, H, 0.15, 'concreto', GRIS);
  pano('frente', r0, r1, 0, rh, rz, 'concreto', 0x7a7462);
  cuad([r0, 0, 0.15], [r0, 0, rz], [r0, rh, rz], [r0, rh, 0.15], 'concreto', OSC);
  cuad([r1, 0, 0.15], [r1, 0, rz], [r1, rh, rz], [r1, rh, 0.15], 'concreto', OSC);
  cuad([r0, rh, 0.15], [r1, rh, 0.15], [r1, rh, rz], [r0, rh, rz], 'concreto', OSC);

  // ---- roof and parapet ----
  const plano = (a, b, c, d) => cuad([a[0], R, a[1]], [b[0], R, b[1]], [c[0], R, c[1]], [d[0], R, d[1]], 'concreto', 0x77736a);
  plano(A, B, C, [0.17, 2.55]);
  plano([0.17, 2.55], D, I, J);
  plano(D, E, F, G);
  for (const [p, q] of [[A, B], ...muros]) {
    const L = largo(p, q), ux = (q[0] - p[0]) / L, uz = (q[1] - p[1]) / L, w = 0.18;
    const p2 = [p[0] - uz * w, p[1] + ux * w], q2 = [q[0] - uz * w, q[1] + ux * w];
    cuad([p[0], H, p[1]], [q[0], H, q[1]], [q2[0], H, q2[1]], [p2[0], H, p2[1]], 'concreto', OSC);
    cuad([p2[0], R, p2[1]], [q2[0], R, q2[1]], [q2[0], H, q2[1]], [p2[0], H, p2[1]], 'concreto', JUNTA);
    tira(p, q, 0, L, H - 0.16, H, 0.02, 'concreto', OSC);
  }

  // ---- block courses and pilasters ----
  for (let y = 0.4; y < 6.2; y += 0.4) {
    tira(C, D, 0, 4.55, y, y + 0.018, 0.006, 'liso', JUNTA);
    tira(D, E, 0, largo(D, E), y, y + 0.018, 0.006, 'liso', 0x7d786b);
    tira(E, F, 0, largo(E, F), y, y + 0.018, 0.006, 'liso', 0x7d786b);
  }
  caja(9.5, 9.7, 0, 6.34, 2.51, 2.6, 'concreto', CLARO);
  caja(5.15, 5.3, 0, 6.34, 2.51, 2.6, 'concreto', OSC);
  tira(D, E, 0, 0.16, 0, 6.34, 0.03, 'concreto', CLARO);
  tira(E, F, 0, 0.14, 0, 6.34, 0.03, 'concreto', CLARO);
  tira(C, D, 0.15, 4.35, 0, 0.35, 0.012, 'concreto', OSC);

  // The photos show a practically blind facade: these three windows are an
  // assumption, added only because the game requires glass on the front.
  // Concrete-toned and kept high up, clear of the graffiti.
  const VID = 0x6b695f;
  ventana('frente', 0.5, 3.15, 3.95, 4.4, rz, { vidrio: VID, marco: OSC, grosor: 0.05, saliente: 0.05, nx: 4, ny: 1 });
  ventana('frente', 0.35, 4.9, 4.75, 6.2, 0.15, { vidrio: VID, marco: JUNTA, grosor: 0.05, saliente: 0.04, nx: 6, ny: 2 });
  ventana('frente', 5.42, 9.4, 5.5, 6.22, 2.54, { vidrio: VID, marco: JUNTA, grosor: 0.05, saliente: 0.04, nx: 6, ny: 1 });

  // ---- graffiti, recessed bay ----
  const f1 = rz - 0.012;
  aviso('frente', 0.7, 3.0, 2.75, 3.8, f1, 'MH', { fondo: 0x6b4a2c, tinta: 0xe0a83c });
  aviso('frente', 0.45, 3.2, 1.75, 2.7, f1, 'CRWD', { fondo: 0x6e2b45, tinta: 0xf0e6e4 });
  pano('frente', 0.45, 3.2, 0.35, 1.7, f1, 'liso', 0x8d8a86);
  for (let i = 0; i < 6; i++) {
    const x = 0.55 + i * 0.43, c = [0xa8323a, 0x86a9b8, 0x2b2b33][i % 3];
    cuad([x, 0.5, f1 - 0.01], [x + 0.3, 0.42, f1 - 0.01], [x + 0.4, 1.5, f1 - 0.01], [x + 0.1, 1.62, f1 - 0.01], 'liso', c);
  }
  aviso('frente', 3.5, 5.0, 0.5, 1.7, 0.138, 'SEK', { fondo: 0x767366, tinta: 0x33464a });

  // ---- graffiti, set-back front wall ----
  const z1 = 2.535, z2 = 2.525, z3 = 2.515;
  const q = (a, b, c, d, z, col) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  // big white "TC" outlined in black
  const barra = (x0, x1, y0, y1) => {
    q([x0 - 0.08, y0 - 0.08], [x1 + 0.08, y0 - 0.08], [x1 + 0.14, y1 + 0.08], [x0 - 0.02, y1 + 0.08], z1, NEGRO);
    q([x0, y0], [x1, y0], [x1 + 0.06, y1], [x0 + 0.06, y1], z2, BLANCO);
  };
  barra(5.42, 6.0, 4.95, 5.25);
  barra(5.6, 5.85, 4.0, 4.95);
  barra(6.25, 7.55, 4.95, 5.25);
  barra(6.25, 6.6, 4.3, 4.95);
  barra(6.25, 7.45, 4.0, 4.3);
  // arrow pointing left
  q([7.8, 4.8], [8.5, 4.3], [8.5, 4.8], [8.5, 5.3], z1, NEGRO);
  q([8.4, 4.52], [9.35, 4.52], [9.35, 5.08], [8.4, 5.08], z1, NEGRO);
  q([7.98, 4.8], [8.42, 4.47], [8.42, 4.8], [8.42, 5.13], z2, BLANCO);
  q([8.42, 4.62], [9.25, 4.62], [9.25, 4.98], [8.42, 4.98], z2, BLANCO);
  // white tag
  aviso('frente', 7.1, 9.2, 2.95, 3.75, z1, 'HKUS', { fondo: 0x59605e, tinta: 0xeef0ea });
  // black round "OK?" tag
  aviso('frente', 5.95, 6.5, 3.0, 3.35, z1, 'OK?', { fondo: NEGRO, tinta: BLANCO });
  // black bubbles
  pano('frente', 6.2, 9.45, 1.8, 2.4, z1, 'liso', NEGRO);
  for (let i = 0; i < 6; i++) {
    const x = 6.25 + i * 0.53;
    q([x, 2.4], [x + 0.52, 2.4], [x + 0.4, 2.8], [x + 0.12, 2.8], z1, NEGRO);
    q([x + 0.1, 2.32], [x + 0.42, 2.38], [x + 0.42, 2.43], [x + 0.1, 2.37], z2, 0x9a9a9a);
  }
  // turquoise and grey lower band
  pano('frente', 5.32, 9.45, 0.5, 1.7, z1, 'liso', 0x78908a);
  aviso('frente', 6.3, 9.35, 0.6, 1.6, z2, 'GEMSO', { fondo: 0x9aa39c, tinta: 0x22282a });
  for (let i = 0; i < 3; i++) {
    const x = 5.38 + i * 0.29;
    q([x, 0.6], [x + 0.18, 0.6], [x + 0.26, 1.55], [x + 0.06, 1.6], z3, i % 2 ? 0x2f4a4c : 0xa9cfc6);
  }

  // ---- graffiti, chamfer and projecting right wall ----
  tira(D, E, 0.22, 1.28, 0.4, 2.1, 0.015, 'liso', TURQ);
  tira(D, E, 0.35, 0.62, 0.6, 1.9, 0.025, 'liso', 0x24393b);
  tira(D, E, 0.8, 1.15, 0.9, 1.7, 0.025, 'liso', 0xd5e6df);
  tira(D, E, 0.4, 1.1, 3.1, 3.9, 0.015, 'liso', 0x8fa9b4);
  aviso('der', 3.95, 5.4, 5.2, 5.95, 10.515, '57', { fondo: 0x89857a, tinta: 0xd6d5cf });
  aviso('der', 4.0, 5.35, 3.1, 4.2, 10.515, 'REK', { fondo: 0x7c98a6, tinta: 0xe6ecec });
  aviso('der', 3.95, 5.45, 0.45, 2.0, 10.515, 'SOK', { fondo: 0x6f9f9a, tinta: 0x1f2c33 });

  // ---- painted billboard, right side ----
  caja(9.7, 9.75, 3.0, 6.3, 5.8, 12.4, 'metal', 0x8a8c8c);
  pano('der', 5.88, 9.7, 3.08, 6.22, 9.757, 'liso', AZUL);
  pano('der', 9.7, 12.32, 3.08, 6.22, 9.757, 'liso', 0xdfe3e4);
  const cz = 7.85, cy = 4.7, rad = 1.42, n = 20;
  for (let i = 0; i < n; i += 2) {
    const pt = k => {
      const t = k * 2 * Math.PI / n;
      return [9.765, cy + rad * Math.sin(t), cz + rad * Math.cos(t)];
    };
    cuad([9.765, cy, cz], pt(i), pt(i + 1), pt(i + 2), 'liso', 0xeceeee);
  }
  aviso('der', 6.75, 8.95, 4.65, 5.2, 9.772, 'Referenda', { fondo: 0xeceeee, tinta: AZUL });
  cuad([9.765, 6.22, 10.4], [9.765, 6.22, 12.32], [9.765, 4.5, 12.32], [9.765, 5.2, 11.3], 'liso', 0xe3bd35);
  cuad([9.772, 5.7, 11.2], [9.772, 5.35, 11.6], [9.772, 5.7, 12.0], [9.772, 6.05, 11.6], 'liso', 0x2c5aa0);
  // tags over the bottom of the billboard
  aviso('der', 5.9, 8.7, 3.1, 3.95, 9.778, 'RUKS', { fondo: 0x3a4468, tinta: 0xf0dfe2 });
  aviso('der', 9.0, 12.2, 3.1, 4.1, 9.778, 'LESKOES', { fondo: 0xcfd6da, tinta: 0x2d3d78 });
  // lower graffiti strip
  const colores = [0x4f8f7c, 0x77858f, 0x6aa3a6, 0x596a78];
  const textos = ['NERK', 'SOE', 'TKO', 'ASER'];
  for (let i = 0; i < 4; i++) {
    const a = 5.85 + i * 1.62;
    aviso('der', a, a + 1.55, 0.4, 2.75, 9.715, textos[i], { fondo: colores[i], tinta: i % 2 ? 0x20262c : 0xdce6e0 });
  }
  caja(9.7, 9.77, 0, 6.34, 12.5, 12.8, 'concreto', GRIS);

  // ---- left side wall: big white letters with black outline ----
  // measured from the front corner towards the back
  const Lz = largo(J, A);
  const izq = (s0, s1, y0, y1, d, col) => tira(J, A, Lz - s1, Lz - s0, y0, y1, d, 'liso', col);
  const letra = (s0, s1, y0, y1) => {
    izq(s0 - 0.09, s1 + 0.09, y0 - 0.09, y1 + 0.09, 0.012, NEGRO);
    izq(s0, s1, y0, y1, 0.022, BLANCO);
  };
  letra(1.0, 1.35, 2.6, 4.5); letra(2.1, 2.45, 2.6, 4.5); letra(1.35, 2.1, 3.4, 3.75);
  letra(3.0, 4.4, 4.15, 4.5); letra(4.05, 4.4, 2.95, 4.15); letra(3.0, 4.4, 2.6, 2.95);
  letra(4.9, 5.25, 2.6, 4.5); letra(5.25, 6.2, 4.15, 4.5); letra(6.2, 6.55, 2.6, 4.5);
  izq(0.6, 6.8, 0.4, 2.2, 0.012, 0x7d9298);
  for (let i = 0; i < 8; i++) {
    const s = 0.8 + i * 0.74;
    izq(s, s + 0.45, 0.6 + (i % 2) * 0.2, 1.8 + (i % 3) * 0.12, 0.022, [0x2b3440, 0xc9d3d2, 0x5d8fa6][i % 3]);
  }
  izq(7.2, 10.6, 0.4, 3.2, 0.012, 0x9c6a5f);
  izq(7.6, 8.7, 0.8, 2.7, 0.022, 0xc9b7ac);
  izq(9.1, 10.2, 0.7, 2.4, 0.022, 0x5c4a50);

  // ---- back: inferred blank wall with a service door and pilasters ----
  for (const x of [0.8, 3.7, 6.6, 9.45]) caja(x, x + 0.22, 0, 6.34, 12.8, 12.88, 'concreto', CLARO);
  pano('fondo', 4.6, 5.6, 0, 2.2, 12.865, 'metal', 0x55585a);
}
