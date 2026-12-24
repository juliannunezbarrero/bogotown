export const medidas = { ancho: 12, fondo: 27.5, alto: 6.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // --- helpers for the oblique lot ---
  const prisma = (p, y0, y1, mat, col) => {
    for (let i = 0; i < 4; i++) {
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], mat, col);
  };
  // front wall: s = distance along the facade, o = offset toward the street
  const P = (s, o) => [s * 0.9701 + o * 0.2425, s * 0.2425 - o * 0.9701];
  const F = (s0, s1, y0, y1, o, mat, col) => {
    const a = P(s0, o), b = P(s1, o);
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  };
  // free quadrilateral on the front wall, points [s, y]
  const G = (q, o, col) => {
    const v = q.map(e => { const a = P(e[0], o); return [a[0], e[1], a[1]]; });
    cuad(v[0], v[1], v[2], v[3], 'liso', col);
  };
  // oblique right side
  const X = z => 10.72 + (z - 2.7) * 0.0484;
  const R = (z0, z1, y0, y1, o, mat, col) =>
    cuad([X(z0) + o, y0, z0], [X(z1) + o, y0, z1], [X(z1) + o, y1, z1], [X(z0) + o, y1, z0], mat, col);
  const ventR = (z0, z1, y0, y1, bars) => {
    R(z0 - 0.07, z1 + 0.07, y0 - 0.07, y1 + 0.07, 0.02, 'liso', 0x5d5a4c);
    R(z0, z1, y0, y1, 0.035, 'vidrio', 0x34403f);
    for (let i = 1; i <= bars; i++) {
      const z = z0 + (z1 - z0) * i / (bars + 1);
      R(z - 0.015, z + 0.015, y0, y1, 0.05, 'metal', 0x44423a);
    }
    if (bars) R(z0, z1, (y0 + y1) / 2 - 0.02, (y0 + y1) / 2 + 0.02, 0.055, 'metal', 0x44423a);
  };

  // --- yard ---
  cuad([0.1, 0.06, 0.2], [10.7, 0.06, 2.8], [11.3, 0.06, 16], [0.1, 0.06, 16], 'concreto', 0x6d7050);

  // --- front perimeter wall ---
  const L = 11.05;
  prisma([P(0.06, 0), P(L, 0), P(L, -0.2), P(0.06, -0.2)], 0, 2.62, 'ladrillo', 0x9aa1a3);
  prisma([P(0.06, 0.03), P(L, 0.03), P(L, -0.22), P(0.06, -0.22)], 2.62, 2.9, 'ladrillo', 0x80493a);
  F(0.06, L, 0, 0.14, 0.012, 'concreto', 0x6b5d53);
  F(2.7, 5.6, 2.46, 2.6, 0.012, 'liso', 0x8496a2);
  F(6.2, 8.3, 2.46, 2.6, 0.012, 'liso', 0xa7b0b0);

  // yellow "LAS CUCHAS TIENEN RAZON" posters
  const amarillo = (s0, s1, n) => {
    const w = (s1 - s0) / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) {
      const a = s0 + i * w + 0.012, b = s0 + (i + 1) * w - 0.012, y = 0.2 + j * 0.76;
      const k = b - a;
      F(a, b, y, y + 0.74, 0.016, 'liso', 0xd9b92c);
      F(a, a + k * 0.62, y + 0.55, y + 0.74, 0.022, 'liso', 0x2a2a2c);
      F(a + k * 0.62, b, y + 0.46, y + 0.7, 0.022, 'liso', 0x9a6238);
      for (let r = 0; r < 3; r++) {
        const yy = y + 0.11 + r * 0.14;
        F(a + 0.03, b - 0.03 - (r === 2 ? k * 0.35 : 0), yy, yy + 0.1, 0.022, 'liso', 0x25231c);
        for (let c = 1; c < 5; c++) {
          const cc = a + k * c / 5;
          if (r < 2 || c < 3) F(cc - 0.012, cc + 0.012, yy, yy + 0.1, 0.027, 'liso', 0xd9b92c);
        }
      }
      F(a + k * 0.35, b - 0.04, y + 0.02, y + 0.07, 0.022, 'liso', 0xefe9d2);
    }
  };
  amarillo(0.15, 2.15, 4);
  amarillo(8.35, 10.4, 4);

  // dark purple photographic posters
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) {
    const a = 2.75 + i * 0.57, b = a + 0.55, y = 0.2 + j * 0.76;
    F(a, b, y, y + 0.74, 0.016, 'liso', (i + j) % 2 ? 0x4b444f : 0x57505a);
    G([[a + 0.05, y + 0.03], [a + 0.25, y + 0.03], [a + 0.4, y + 0.7], [a + 0.24, y + 0.7]], 0.022, 0x927a78);
    G([[a + 0.3, y + 0.03], [a + 0.5, y + 0.03], [a + 0.53, y + 0.42], [a + 0.41, y + 0.5]], 0.022, 0x7c6669);
    F(a, a + 0.1, y + 0.48, y + 0.74, 0.024, 'liso', 0x8794a0);
  }

  // white strip with blue lettering
  F(5.66, 6.12, 0.2, 2.5, 0.018, 'liso', 0xc3d2df);
  for (let j = 0; j < 4; j++) for (let r = 0; r < 4; r++) {
    const y = 0.28 + j * 0.56 + r * 0.115;
    F(5.72, 6.06 - (r % 2) * 0.05, y, y + 0.075, 0.024, 'liso', 0x3f78b8);
    for (let c = 1; c < 4; c++) F(5.72 + c * 0.085 - 0.01, 5.72 + c * 0.085 + 0.01, y, y + 0.075, 0.03, 'liso', 0xc3d2df);
  }

  // mural with torn paper
  F(6.15, 8.32, 0.16, 2.45, 0.013, 'liso', 0x8d9698);
  G([[6.5, 0.75], [7.9, 0.55], [8.1, 1.9], [6.75, 2.1]], 0.018, 0x833a31);
  G([[6.35, 0.2], [8.2, 0.2], [8.0, 0.62], [6.6, 0.85]], 0.021, 0xa39a4c);
  G([[6.6, 0.25], [7.4, 0.22], [7.3, 0.52], [6.8, 0.6]], 0.025, 0x4a6385);
  G([[6.95, 1.0], [7.55, 0.85], [7.65, 1.0], [7.05, 1.15]], 0.026, 0x26282c);
  G([[6.85, 1.1], [7.0, 1.05], [7.12, 1.8], [6.97, 1.85]], 0.026, 0x26282c);
  G([[7.05, 1.7], [7.75, 1.58], [7.8, 1.72], [7.1, 1.84]], 0.026, 0xb99a50);
  G([[7.5, 0.9], [7.65, 0.88], [7.78, 1.6], [7.62, 1.64]], 0.028, 0x26282c);
  const papel = [[6.2, 1.9, 0.4, 0.45], [6.25, 0.5, 0.3, 0.5], [6.7, 2.0, 0.5, 0.3], [7.3, 1.2, 0.25, 0.3], [7.75, 1.65, 0.45, 0.6], [7.9, 0.75, 0.3, 0.55], [6.3, 1.3, 0.22, 0.4]];
  for (const q of papel)
    G([[q[0], q[1]], [q[0] + q[2] * 0.8, q[1] + 0.08], [q[0] + q[2], q[1] + q[3]], [q[0] + 0.07, q[1] + q[3] * 0.85]], 0.032, 0xcfcdc5);

  // black and white mural at the right end
  F(10.43, L, 0.14, 2.5, 0.013, 'liso', 0xa9b2b4);
  G([[10.5, 1.65], [10.95, 1.4], [11.0, 2.3], [10.6, 2.1]], 0.02, 0x202326);
  G([[10.62, 1.8], [10.85, 1.68], [10.88, 1.95], [10.7, 2.0]], 0.026, 0xc6cccc);
  G([[10.55, 0.75], [10.8, 0.65], [10.95, 1.05], [10.6, 1.15]], 0.02, 0x202326);

  // --- white left side wall ---
  caja(0.02, 0.22, 0, 2.75, 0.1, 16.1, 'liso', 0xc9ccd2);
  caja(0.0, 0.25, 2.75, 2.83, 0.1, 16, 'concreto', 0xa5a6a5);
  pano('izq', 0.1, 16, 0, 0.18, 0.008, 'concreto', 0x85847f);

  // --- low one-storey wing along the right side ---
  const verde = 0x969072;
  prisma([[6.5, 2.0], [X(2.7), 2.95], [X(16), 16], [6.5, 16]], 0, 2.58, 'concreto', verde);
  cuad([6.4, 2.86, 2.0], [X(2.9) + 0.06, 2.68, 2.9], [X(16) + 0.06, 2.68, 16], [6.4, 2.86, 16], 'metal', 0x86857c);
  cuad([6.4, 2.5, 2.0], [6.4, 2.5, 16], [6.4, 2.86, 16], [6.4, 2.86, 2.0], 'concreto', verde);
  R(2.72, 16, 2.55, 2.68, 0.06, 'concreto', 0x77705c);
  R(2.72, 16, 0, 0.35, 0.012, 'concreto', 0x66684b);
  ventR(4.0, 5.0, 1.05, 2.1, 4);
  ventR(8.4, 9.3, 1.1, 2.1, 3);
  ventR(12.0, 12.9, 1.1, 2.1, 3);
  for (const d of [[5.9, 0x9a9c94], [10.1, 0x6e8580], [14.2, 0xa3a59c]]) {
    R(d[0] - 0.07, d[0] + 0.97, 0, 2.22, 0.02, 'liso', 0x5c5846);
    R(d[0], d[0] + 0.9, 0.03, 2.15, 0.035, 'metal', d[1]);
    R(d[0] + 0.76, d[0] + 0.82, 1.0, 1.12, 0.05, 'metal', 0x33322c);
  }
  // side wall graffiti
  const tags = [[2.95, 0.4, 0.8, 0.9, 0x3f4650], [4.0, 0.4, 0.8, 0.5, 0x59626d], [7.0, 0.5, 1.1, 0.9, 0x6d7f92], [9.35, 0.6, 0.55, 0.8, 0x4b5358], [11.2, 0.5, 0.65, 0.9, 0x74808a]];
  for (const t of tags) for (let k = 0; k < 4; k++) {
    const z = t[0] + t[2] * k / 4, w = t[2] / 4;
    cuad([X(z) + 0.022, t[1] + (k % 2) * 0.1, z], [X(z + w * 0.5) + 0.022, t[1], z + w * 0.5],
      [X(z + w * 0.9) + 0.022, t[1] + t[3], z + w * 0.9], [X(z + w * 0.3) + 0.022, t[1] + t[3] * 0.9, z + w * 0.3], 'liso', t[4]);
  }

  // --- two-storey rear volume with exposed brick gable ---
  const xa = X(16), xb = X(27.3);
  prisma([[0.05, 16], [xa, 16], [xb, 27.3], [0.05, 26.5]], 0, 5.0, 'liso', 0xc4c5c1);
  pano('frente', 0.05, xa, 0, 3.7, 15.985, 'concreto', 0x8b8b76);
  pano('frente', 0.05, xa - 0.3, 3.7, 5.0, 15.98, 'ladrillo', 0xb98a62);
  pano('frente', xa - 0.3, xa, 2.5, 5.0, 15.975, 'liso', 0xb9bab5);
  cuad([0.05, 5, 15.98], [xa, 5, 15.98], [7.6, 5.45, 15.98], [6.8, 5.45, 15.98], 'ladrillo', 0xb98a62);
  cuad([0.05, 5, 26.5], [xb, 5, 27.3], [7.6, 5.45, 27.0], [6.8, 5.45, 26.95], 'ladrillo', 0xb08560);
  // sheet roof
  cuad([0.02, 5.04, 15.9], [6.8, 5.5, 15.9], [6.8, 5.5, 26.97], [0.02, 5.04, 26.5], 'metal', 0xa9aca8);
  cuad([6.8, 5.5, 15.9], [7.6, 5.5, 15.9], [7.6, 5.5, 27.05], [6.8, 5.5, 26.97], 'metal', 0xb4b7b3);
  cuad([7.6, 5.5, 15.9], [xa + 0.04, 5.04, 15.9], [xb + 0.02, 5.04, 27.3], [7.6, 5.5, 27.05], 'metal', 0xa9aca8);
  cuad([0.02, 4.96, 15.9], [6.8, 5.42, 15.9], [6.8, 5.5, 15.9], [0.02, 5.04, 15.9], 'metal', 0xd0d2ce);
  cuad([6.8, 5.42, 15.9], [7.6, 5.42, 15.9], [7.6, 5.5, 15.9], [6.8, 5.5, 15.9], 'metal', 0xd0d2ce);
  cuad([7.6, 5.42, 15.9], [xa + 0.04, 4.96, 15.9], [xa + 0.04, 5.04, 15.9], [7.6, 5.5, 15.9], 'metal', 0xd0d2ce);
  // black water tanks
  for (const t of [[8.1, 5.3], [9.7, 5.1]]) {
    caja(t[0], t[0] + 0.7, t[1], 5.88, 16.5, 17.2, 'liso', 0x24262a);
    caja(t[0] + 0.1, t[0] + 0.6, 5.88, 6.0, 16.6, 17.1, 'liso', 0x303338);
  }
  // large graffiti above the low roof
  for (let i = 0; i < 4; i++) {
    const a = 8.3 + i * 0.62;
    cuad([a, 2.95, 15.96], [a + 0.52, 2.9, 15.96], [a + 0.6, 3.75, 15.96], [a + 0.08, 3.8, 15.96], 'liso', 0x596f80);
    cuad([a + 0.06, 3.02, 15.95], [a + 0.46, 2.98, 15.95], [a + 0.53, 3.68, 15.95], [a + 0.13, 3.72, 15.95], 'liso', 0xbccbd0);
    cuad([a + 0.22, 3.2, 15.94], [a + 0.32, 3.2, 15.94], [a + 0.37, 3.5, 15.94], [a + 0.27, 3.5, 15.94], 'liso', 0x596f80);
  }
  // inferred windows on the part of the gable wall hidden by trees
  ventana('frente', 1.2, 2.6, 3.4, 4.5, 15.97, { vidrio: 0x3b4a50, marco: 0xb9bab4, nx: 2 });
  ventana('frente', 3.7, 5.1, 3.4, 4.5, 15.97, { vidrio: 0x3b4a50, marco: 0xb9bab4, nx: 2 });
  // inferred side and back openings
  for (const z of [17.3, 20.4, 23.6]) {
    ventR(z, z + 1.4, 3.4, 4.5, 1);
    if (z !== 20.4) ventR(z, z + 1.4, 1.0, 2.1, 3);
  }
  R(20.3, 21.4, 0, 2.2, 0.03, 'metal', 0x6b6d6b);
  R(16, 27.3, 2.62, 2.76, 0.03, 'concreto', 0x9b9c97);

  // --- E.D.S. CALLE 153 price sign, braced to the front wall ---
  const z0 = -0.62, zf = -0.635, oro = 0xc58a2c, blanco = 0xf0eee6;
  caja(0.72, 0.8, 0, 3.5, -0.55, -0.47, 'metal', 0x35363a);
  caja(2.3, 2.38, 0, 3.5, -0.55, -0.47, 'metal', 0x35363a);
  caja(0.72, 0.8, 2.3, 2.38, -0.5, 0.25, 'metal', 0x35363a);
  caja(2.3, 2.38, 2.3, 2.38, -0.5, 0.65, 'metal', 0x35363a);
  caja(0.7, 2.4, 0.5, 3.6, z0, -0.54, 'liso', oro);
  aviso('frente', 0.76, 1.85, 3.02, 3.52, zf, 'E.D.S.', { fondo: oro, tinta: blanco });
  aviso('frente', 0.78, 1.7, 2.82, 3.01, zf, 'CALLE 153', { fondo: oro, tinta: blanco });
  aviso('frente', 1.86, 2.34, 2.8, 3.2, zf, '24 horas', { fondo: oro, tinta: blanco });
  aviso('frente', 0.76, 2.34, 2.5, 2.74, zf, 'SUPER PRECIOS', { fondo: oro, tinta: blanco });
  const precios = [['Corriente', '15.460', 2.08], ['Extra G-Prix', '18.760', 1.6], ['Diesel', '10.680', 1.12]];
  for (const q of precios) {
    aviso('frente', 0.75, 1.34, q[2] + 0.06, q[2] + 0.3, zf, q[0], { fondo: oro, tinta: blanco });
    pano('frente', 1.36, 2.36, q[2], q[2] + 0.38, zf, 'vidrio', 0x17191b);
    aviso('frente', 1.4, 2.32, q[2] + 0.04, q[2] + 0.34, zf - 0.012, q[1], { fondo: 0x17191b, tinta: 0xf4f4ee });
  }
  aviso('frente', 0.9, 2.3, 0.86, 1.03, zf, '¡Nuevo Servicio!', { fondo: oro, tinta: blanco });
  aviso('frente', 0.78, 2.32, 0.55, 0.85, zf, 'LAVADERO', { fondo: oro, tinta: 0xf5e63a });
}
