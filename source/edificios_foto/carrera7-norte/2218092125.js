export const medidas = { ancho: 11.0, fondo: 16.8, alto: 7.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const SAL = 0xc98d74, SAL2 = 0xb57a63, GRIS = 0x9c978d, GRIS2 = 0x85817a;
  const BLANCO = 0xe4e1d8, OSC = 0x2b2d30, CORT = 0x9fb0b8, VID = 0x39464f, ZOC = 0x7d5a4c;

  // Oblique facade: s runs along it, o is the outward offset
  const L = 11.96, dx = 8.8 / L, dz = 8.1 / L, nx = dz, nz = -dx;
  const P = (s, y, o) => [2.2 + s * dx + o * nx, y, 0.2 + s * dz + o * nz];
  const opano = (s0, s1, y0, y1, o, m, c) =>
    cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), m, c);
  const obox = (s0, s1, y0, y1, o0, o1, m, c) => {
    opano(s0, s1, y0, y1, o1, m, c);
    opano(s0, s1, y0, y1, o0, m, c);
    cuad(P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0), m, c);
    cuad(P(s1, y0, o0), P(s1, y0, o1), P(s1, y1, o1), P(s1, y1, o0), m, c);
    cuad(P(s0, y1, o0), P(s1, y1, o0), P(s1, y1, o1), P(s0, y1, o1), m, c);
    cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1), m, c);
  };
  const prisma = (q, y0, y1, m, c, ct) => {
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
    }
    cuad([q[0][0], y1, q[0][1]], [q[1][0], y1, q[1][1]], [q[2][0], y1, q[2][1]], [q[3][0], y1, q[3][1]], 'concreto', ct);
  };
  const marco = (s0, s1, y0, y1, o, c) => {
    const g = 0.07;
    obox(s0, s1, y0, y0 + g, o, o + 0.07, 'metal', c);
    obox(s0, s1, y1 - g, y1, o, o + 0.07, 'metal', c);
    obox(s0, s0 + g, y0, y1, o, o + 0.07, 'metal', c);
    obox(s1 - g, s1, y0, y1, o, o + 0.07, 'metal', c);
  };
  const oventana = (s0, s1, y0, y1, o, n, c) => {
    opano(s0, s1, y0, y1, o + 0.025, 'vidrio', VID);
    marco(s0, s1, y0, y1, o, c);
    for (let i = 1; i < n; i++) {
      const s = s0 + (s1 - s0) * i / n;
      obox(s - 0.025, s + 0.025, y0, y1, o, o + 0.06, 'metal', c);
    }
  };
  const cortina = (s0, s1, y1, c) => {
    opano(s0, s1, 0.02, y1, 0.02, 'metal', c);
    marco(s0, s1, 0, y1, 0, 0x6f7477);
    for (let y = 0.25; y < y1 - 0.1; y += 0.25) opano(s0 + 0.07, s1 - 0.07, y, y + 0.035, 0.03, 'metal', 0x77868e);
  };

  // Ground-floor volumes, following the lot outline
  const H1 = 4.5, H2 = 7.5;
  prisma([[0, 0], [2.2, 0.2], [5, 6.3], [0, 6.3]], 0, H1, 'liso', SAL, GRIS2);
  prisma([[2.2, 0.2], [11, 8.3], [9, 10], [5, 6.3]], 0, H1, 'liso', SAL, GRIS2);
  caja(0, 5, 0, H1, 6.3, 16.5, 'liso', SAL2);

  // Set-back grey upper storey
  const A = P(0.1, 0, -0.7), B = P(11.5, 0, -0.7), C = P(11.5, 0, -2.58);
  prisma([[0, 0.72], [A[0], A[2]], [5, 6.3], [0, 6.3]], H1, H2, 'concreto', GRIS, GRIS2);
  prisma([[A[0], A[2]], [B[0], B[2]], [C[0], C[2]], [5, 6.3]], H1, H2, 'concreto', GRIS, GRIS2);
  caja(0, 5, H1, H2, 6.3, 16.5, 'concreto', GRIS);

  // Roof edges and parapets
  obox(0.1, 11.5, H2 - 0.12, H2 + 0.25, -0.85, -0.6, 'concreto', 0xb0aba0);
  obox(6.3, 11.5, H2 - 0.1, H2 + 0.25, -2.58, -2.43, 'concreto', 0xb0aba0);
  obox(11.35, 11.5, H2 - 0.1, H2 + 0.25, -2.5, -0.7, 'concreto', 0xb0aba0);
  caja(0, 1.85, H2 - 0.12, H2 + 0.25, 0.68, 0.88, 'concreto', 0xb0aba0);
  caja(0, 0.15, H2 - 0.1, H2 + 0.25, 0.8, 16.5, 'concreto', 0xb0aba0);
  caja(4.85, 5, H2 - 0.1, H2 + 0.25, 6.4, 16.5, 'concreto', 0xb0aba0);
  caja(0, 5, H2 - 0.1, H2 + 0.25, 16.35, 16.5, 'concreto', 0xb0aba0);

  // Salmon front parapet, base and slab line
  obox(0, 11.9, H1 - 0.1, H1 + 0.2, -0.15, 0.05, 'liso', SAL2);
  caja(0, 2.2, H1 - 0.1, H1 + 0.2, 0.02, 0.3, 'liso', SAL2);

  // Pale sloping sheet above the left half
  cuad(P(1.3, H1 + 0.15, 0.03), P(4.7, H1 + 0.15, 0.03), P(4.7, 5.45, -0.7), P(1.3, 5.45, -0.7), 'liso', BLANCO);
  for (let i = 0; i < 9; i++) {
    const s = 1.5 + i * 0.38;
    cuad(P(s, H1 + 0.17, 0.04), P(s + 0.04, H1 + 0.17, 0.04), P(s + 0.04, 5.47, -0.69), P(s, 5.47, -0.69), 'liso', 0xc4c1b8);
  }

  // Ground-floor openings on the oblique facade
  cortina(0.25, 1.15, 2.6, 0x71889a);
  cortina(1.4, 2.4, 2.6, CORT);
  opano(2.6, 3.55, 0, 2.6, 0.02, 'liso', OSC);
  marco(2.6, 3.55, 0, 2.6, 0, BLANCO);
  opano(3.08, 3.48, 0.9, 2.5, 0.035, 'vidrio', VID);
  cortina(3.7, 4.5, 2.6, CORT);
  // Price board
  obox(5.3, 6.2, 1.5, 2.75, 0, 0.05, 'liso', BLANCO);
  for (let i = 0; i < 5; i++) opano(5.4, 6.1 - (i % 2) * 0.15, 1.62 + i * 0.22, 1.72 + i * 0.22, 0.06, 'liso', 0x5f8a5c);
  // Main shop entrance
  opano(6.6, 8.5, 0, 2.95, 0.02, 'liso', OSC);
  opano(6.7, 7.5, 0.8, 2.85, 0.035, 'vidrio', VID);
  marco(6.6, 8.5, 0, 2.95, 0, 0x6b6e70);
  obox(7.52, 7.58, 0, 2.95, 0, 0.06, 'metal', 0x6b6e70);
  // Right end: window and door
  oventana(9.0, 10.3, 1.0, 2.7, 0, 3, BLANCO);
  opano(10.65, 11.6, 0, 2.6, 0.02, 'metal', 0x59636a);
  marco(10.65, 11.6, 0, 2.6, 0, BLANCO);
  // Base sections between openings
  [[2.4, 2.6], [4.5, 6.6], [8.5, 10.65]].forEach(r => obox(r[0], r[1], 0, 0.4, 0, 0.04, 'liso', ZOC));

  // Sloped canopy
  cuad(P(0.7, 3.3, 0), P(4.7, 3.3, 0), P(4.7, 2.85, 0.95), P(0.7, 2.85, 0.95), 'metal', 0xaaa9a2);
  cuad(P(0.7, 2.85, 0.95), P(4.7, 2.85, 0.95), P(4.7, 2.74, 0.95), P(0.7, 2.74, 0.95), 'metal', 0x77756f);
  for (let i = 0; i < 5; i++) {
    const s = 0.72 + i * 0.98;
    cuad(P(s, 3.28, 0), P(s, 2.83, 0.95), P(s, 2.74, 0.95), P(s, 3.12, 0), 'metal', 0x66645f);
  }

  // Shop sign with block lettering
  obox(4.8, 9.4, 3.75, 5.3, -0.02, 0.1, 'liso', 0xeceae3);
  const F = {
    D: ['110', '101', '101', '101', '110'], E: ['111', '100', '110', '100', '111'],
    P: ['111', '101', '111', '100', '100'], O: ['111', '101', '101', '101', '111'],
    S: ['111', '100', '111', '001', '111'], I: ['111', '010', '010', '010', '111'],
    T: ['111', '010', '010', '010', '010'], Y: ['101', '101', '010', '010', '010'],
    F: ['111', '100', '110', '100', '100'], R: ['110', '101', '110', '101', '101'],
    A: ['010', '101', '111', '101', '101'], L: ['100', '100', '100', '100', '111'],
    C: ['111', '100', '100', '100', '111']
  };
  const texto = (t, sc, yTop, cw, ch, col) => {
    const ini = sc - (t.length * 4 - 1) * cw / 2;
    for (let k = 0; k < t.length; k++) {
      const g = F[t[k]];
      if (!g) continue;
      for (let r = 0; r < 5; r++) {
        let c = 0;
        while (c < 3) {
          if (g[r][c] === '1') {
            let e = c;
            while (e < 3 && g[r][e] === '1') e++;
            const s = ini + (k * 4 + c) * cw;
            opano(s, s + (e - c) * cw, yTop - (r + 1) * ch, yTop - r * ch, 0.115, 'liso', col);
            c = e;
          } else c++;
        }
      }
    }
  };
  texto('DEPOSITO Y FERRETERIA', 7.1, 5.13, 0.05, 0.085, 0x4c5560);
  texto('EL CERRO', 7.1, 4.52, 0.095, 0.12, 0x24415f);

  // Upper-storey windows
  [[0.8, 2.3], [3.0, 4.5], [5.2, 6.7], [7.4, 8.9], [9.6, 11.1]].forEach(r => {
    oventana(r[0], r[1], 5.55, 6.95, -0.7, 3, 0xd0cec6);
    obox(r[0] - 0.08, r[1] + 0.08, 5.45, 5.55, -0.7, -0.58, 'concreto', 0xb5b0a5);
  });

  // Short section facing the street directly
  caja(0.1, 2.05, 0, 3.0, 0, 0.3, 'liso', SAL);
  ventana('frente', 0.3, 1.85, 0.95, 2.7, 0, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1, saliente: 0.05});
  ventana('frente', 0.3, 1.5, 5.55, 6.95, 0.72, {vidrio: VID, marco: 0xd0cec6, nx: 2, ny: 1});

  // Rear wing, courtyard side
  for (let i = 0; i < 3; i++) {
    const z = 8.0 + i * 2.8;
    ventana('der', z, z + 1.4, 1.1, 2.5, 5, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
    ventana('der', z, z + 1.4, 5.5, 6.8, 5, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  }
  // Back
  ventana('fondo', 0.8, 2.0, 5.5, 6.8, 16.5, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('fondo', 3.0, 4.2, 5.5, 6.8, 16.5, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  ventana('fondo', 3.0, 4.2, 1.2, 2.5, 16.5, {vidrio: VID, marco: BLANCO, nx: 2, ny: 1});
  pano('fondo', 0.9, 1.8, 0, 2.2, 16.52, 'metal', 0x59636a);
  // Back of the oblique wing
  [[7.4, 8.6], [9.6, 10.8]].forEach(r => opano(r[0], r[1], 5.6, 6.8, -2.61, 'vidrio', VID));
}
