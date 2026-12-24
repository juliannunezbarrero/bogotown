export const medidas = { ancho: 14.7, fondo: 22.4, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e2d8, LADR = 0x8d6552, LADR2 = 0x7a5444, TEJA = 0xa3584a, TEJA2 = 0x8c493e, TEJA3 = 0xb56a58;
  const AMAR = 0xd9bd7c, GRIS = 0xa09b8f, NEGRO = 0x1d1d20, MADERA = 0x5e3a2a, REJA = 0x2a2624;
  const AZUL = 0x1f62b5, AZUL2 = 0x2f86d2, VID = 0x4a565c, VINILO = 0x7fb4d6;

  // ---------- helpers ----------
  // tiled slope: horizontal eave E0-E1, top edge T0-T1, with raised tile ribs
  function faldon(E0, E1, T0, T1, paso) {
    cuad(E0, E1, T1, T0, 'liso', TEJA2);
    const dx = E1[0] - E0[0], dz = E1[2] - E0[2];
    const L = Math.sqrt(dx * dx + dz * dz), ux = dx / L, uz = dz / L;
    const a = (T0[0] - E0[0]) * ux + (T0[2] - E0[2]) * uz;
    const b = (T1[0] - E0[0]) * ux + (T1[2] - E0[2]) * uz;
    const V = [T0[0] - E0[0] - ux * a, T0[1] - E0[1], T0[2] - E0[2] - uz * a];
    const n = Math.max(1, Math.round(L / paso)), w = L / n * 0.4;
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) * L / n;
      let f = 1;
      if (u < a) f = u / a; else if (u > b) f = (L - u) / (L - b);
      const pt = (s, t, h) => [E0[0] + ux * s + V[0] * t, E0[1] + V[1] * t + h, E0[2] + uz * s + V[2] * t];
      const c = i % 3 === 0 ? TEJA3 : TEJA;
      cuad(pt(u - w, 0, 0.01), pt(u, 0, 0.09), pt(u, f, 0.09), pt(u - w, f, 0.01), 'liso', c);
      cuad(pt(u, 0, 0.09), pt(u + w, 0, 0.01), pt(u + w, f, 0.01), pt(u, f, 0.09), 'liso', c);
    }
  }
  // ridge / hip cap
  function cumbrera(A, B) {
    const dx = B[0] - A[0], dz = B[2] - A[2], L = Math.sqrt(dx * dx + dz * dz), w = 0.15;
    const nx = -dz / L * w, nz = dx / L * w;
    const o = (P, s, h) => [P[0] + nx * s, P[1] + h, P[2] + nz * s];
    cuad(o(A, -1, 0), o(A, 0, 0.13), o(B, 0, 0.13), o(B, -1, 0), 'liso', TEJA2);
    cuad(o(A, 0, 0.13), o(A, 1, 0), o(B, 1, 0), o(B, 0, 0.13), 'liso', TEJA2);
  }
  function rejas(cara, a0, a1, y0, y1, p, paso) {
    const n = Math.round((a1 - a0) / paso), g = 0.014;
    const barra = (s0, s1, h0, h1) => {
      if (cara === 'frente') caja(s0, s1, h0, h1, p - g, p + g, 'metal', REJA);
      else caja(p - g, p + g, h0, h1, s0, s1, 'metal', REJA);
    };
    for (let i = 0; i <= n; i++) { const a = a0 + (a1 - a0) * i / n; barra(a - g, a + g, y0, y1); }
    [y0, (y0 + y1) / 2, y1].forEach(y => barra(a0, a1, y - 0.025, y + 0.025));
  }
  // ellipse in horizontal bands; P(u, y) gives the 3D point
  function disco(P, cu, cy, ru, ry, color, n) {
    for (let i = 0; i < n; i++) {
      const t0 = -Math.PI / 2 + Math.PI * i / n, t1 = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const c0 = Math.max(0.03, Math.cos(t0)) * ru, c1 = Math.max(0.03, Math.cos(t1)) * ru;
      const h0 = cy + Math.sin(t0) * ry, h1 = cy + Math.sin(t1) * ry;
      cuad(P(cu - c0, h0), P(cu + c0, h0), P(cu + c1, h1), P(cu - c1, h1), 'liso', color);
    }
  }

  // ---------- volumes ----------
  // ground floor
  caja(1.25, 4.6, 0, 2.55, 0.6, 6.1, 'ladrillo', LADR);
  caja(4.6, 7.2, 0, 2.55, 0.1, 6.1, 'liso', BLANCO);
  caja(7.2, 8.55, 0, 2.6, 1.2, 6.1, 'liso', BLANCO);
  caja(8.55, 14.65, 0, 2.6, 0.45, 6.1, 'concreto', GRIS);
  caja(1.35, 14.65, 0, 2.6, 6.1, 13.1, 'liso', AMAR);
  // upper floor
  caja(0.75, 7.2, 2.5, 5.22, 0.1, 6.1, 'liso', BLANCO);
  caja(7.2, 12.9, 2.5, 5.22, 1.3, 6.1, 'liso', BLANCO);
  caja(2.6, 12.9, 2.5, 5.22, 6.1, 13.1, 'liso', AMAR);
  // yellow rear house
  caja(0.3, 14.6, 0, 2.55, 13.1, 17.9, 'ladrillo', LADR);
  caja(0.3, 14.6, 2.55, 5.02, 13.1, 17.9, 'liso', AMAR);
  caja(6.7, 14.6, 0, 2.7, 17.9, 22.1, 'liso', AMAR);

  // ---------- main roof ----------
  caja(0.5, 13.25, 5.18, 5.3, -0.3, 6.3, 'liso', BLANCO);
  caja(5.0, 13.25, 4.98, 5.2, -0.32, 1.35, 'liso', 0xeeebe3);
  const A = [0.5, 5.3, -0.3], B = [13.25, 5.3, -0.3], C = [13.25, 5.3, 6.3], D = [0.5, 5.3, 6.3];
  const R0 = [3.8, 7.1, 3.0], R1 = [9.95, 7.1, 3.0];
  faldon(A, B, R0, R1, 0.27);
  faldon(D, A, [3.8, 7.1, 3.01], [3.8, 7.1, 2.99], 0.27);
  faldon(B, C, [9.95, 7.1, 2.99], [9.95, 7.1, 3.01], 0.3);
  faldon(C, D, R1, R0, 0.5);
  cumbrera(R0, R1); cumbrera(A, R0); cumbrera(D, R0); cumbrera(B, R1); cumbrera(C, R1);

  // middle roof, ridge running back
  caja(2.3, 13.2, 5.12, 5.22, 6.1, 13.3, 'liso', BLANCO);
  faldon([2.3, 5.2, 13.3], [2.3, 5.2, 3.0], [7.75, 7.1, 9.5], [7.75, 7.1, 3.0], 0.35);
  faldon([13.2, 5.2, 3.0], [13.2, 5.2, 13.3], [7.75, 7.1, 3.0], [7.75, 7.1, 9.5], 0.5);
  faldon([13.2, 5.2, 13.3], [2.3, 5.2, 13.3], [7.76, 7.1, 9.5], [7.74, 7.1, 9.5], 0.5);
  cumbrera([7.75, 7.1, 3.0], [7.75, 7.1, 9.5]);
  cumbrera([2.3, 5.2, 13.3], [7.75, 7.1, 9.5]);
  cumbrera([13.2, 5.2, 13.3], [7.75, 7.1, 9.5]);

  // rear house roof
  caja(0.2, 14.65, 4.95, 5.06, 12.95, 18.05, 'liso', BLANCO);
  faldon([0.2, 5.06, 12.95], [14.65, 5.06, 12.95], [2.8, 6.4, 15.5], [12.05, 6.4, 15.5], 0.45);
  faldon([14.65, 5.06, 18.05], [0.2, 5.06, 18.05], [12.05, 6.4, 15.5], [2.8, 6.4, 15.5], 0.45);
  faldon([0.2, 5.06, 18.05], [0.2, 5.06, 12.95], [2.8, 6.4, 15.51], [2.8, 6.4, 15.49], 0.3);
  faldon([14.65, 5.06, 12.95], [14.65, 5.06, 18.05], [12.05, 6.4, 15.49], [12.05, 6.4, 15.51], 0.5);
  cumbrera([2.8, 6.4, 15.5], [12.05, 6.4, 15.5]);
  cumbrera([0.2, 5.06, 12.95], [2.8, 6.4, 15.5]);
  cumbrera([0.2, 5.06, 18.05], [2.8, 6.4, 15.5]);

  // rear single-storey shed roof
  faldon([14.6, 2.7, 22.2], [6.7, 2.7, 22.2], [14.6, 3.35, 17.9], [6.7, 3.35, 17.9], 0.45);
  [6.7, 14.6].forEach(x => cuad([x, 2.68, 17.9], [x, 2.68, 22.1], [x, 2.72, 22.1], [x, 3.35, 17.9], 'liso', AMAR));

  // ---------- low tiled roof over entrance and garage wall ----------
  caja(7.2, 14.65, 2.48, 2.66, 0.02, 1.3, 'liso', 0xe2dfd6);
  faldon([7.2, 2.66, -0.1], [12.9, 2.66, -0.1], [7.2, 3.17, 1.31], [12.9, 3.17, 1.31], 0.24);
  faldon([12.9, 2.66, -0.1], [14.65, 2.66, -0.1], [12.9, 4.11, 3.9], [14.65, 4.11, 3.9], 0.24);
  faldon([14.65, 2.6, 7.6], [12.9, 2.6, 7.6], [14.65, 4.11, 3.9], [12.9, 4.11, 3.9], 0.35);
  cumbrera([12.9, 4.11, 3.9], [14.65, 4.11, 3.9]);
  cuad([14.64, 2.6, -0.05], [14.64, 2.6, 7.6], [14.64, 4.11, 3.92], [14.64, 4.11, 3.88], 'liso', GRIS);
  cuad([14.3, 3.4, 1.65], [14.65, 3.45, 1.65], [14.65, 4.27, 3.9], [14.3, 4.22, 3.9], 'metal', 0x2f5f4c);

  // ---------- front, upper right windows ----------
  const zr = 1.3;
  caja(9.9, 10.85, 3.65, 4.98, zr - 0.05, zr + 0.05, 'ladrillo', LADR);
  [[8.4, 9.9, 0.36], [10.85, 12.72, 0.3]].forEach(v => {
    const a = v[0], b = v[1], m = a + (b - a) * v[2];
    ventana('frente', a, m, 3.85, 4.97, zr, { vidrio: VINILO, marco: MADERA, grosor: 0.08, saliente: 0.08 });
    ventana('frente', m, b, 3.85, 4.97, zr, { vidrio: VINILO, marco: MADERA, grosor: 0.08, saliente: 0.08 });
    caja(a - 0.05, b + 0.05, 3.66, 3.85, zr - 0.16, zr + 0.02, 'ladrillo', LADR2);
    // small logo decals on the vinyl
    const P = (x, y) => [x, y, zr - 0.075];
    [[a + 0.27, 4.7], [a + 0.27, 4.2], [m + 0.3, 4.55], [m + 0.3, 4.1], [b - 0.3, 4.7], [b - 0.3, 4.2]].forEach(q => {
      disco(P, q[0], q[1], 0.085, 0.13, 0xdcebf4, 4);
      disco((x, y) => [x, y, zr - 0.082], q[0], q[1] + 0.04, 0.05, 0.06, AZUL, 4);
    });
  });
  // brick return where the left block projects
  caja(7.1, 7.24, 2.66, 5.0, 0.07, 1.3, 'ladrillo', LADR);
  caja(7.1, 7.24, 0, 2.5, 0.07, 1.2, 'ladrillo', LADR);

  // ---------- entrance ----------
  pano('frente', 7.24, 8.55, 0, 2.48, 1.18, 'liso', 0x2b211d);
  caja(7.95, 8.5, 0.1, 2.35, 1.1, 1.2, 'liso', 0x6b3426);
  ventana('frente', 7.3, 7.9, 0.15, 2.35, 1.18, { vidrio: 0x39424a, marco: MADERA, ny: 3 });
  caja(7.24, 8.55, 0, 0.1, 0.3, 1.2, 'ladrillo', LADR2);
  rejas('frente', 7.26, 8.53, 0.1, 2.42, 0.4, 0.13);
  caja(8.5, 8.95, 0, 2.5, 0.3, 1.2, 'ladrillo', LADR);

  // garage wall joints and plinth
  caja(11.6, 11.63, 0, 2.48, 0.435, 0.46, 'concreto', 0x77736a);
  caja(8.95, 11.6, 0, 0.35, 0.43, 0.46, 'concreto', 0x6f7056);
  caja(14.45, 14.65, 0, 2.5, 0.4, 0.5, 'concreto', 0x8c877c);

  // ---------- corner window, ground left ----------
  ventana('frente', 1.4, 3.65, 0.95, 2.42, 0.6, { vidrio: VID, marco: MADERA, nx: 4 });
  rejas('frente', 1.27, 3.7, 0.92, 2.45, 0.44, 0.13);
  caja(1.05, 3.8, 0.76, 0.92, 0.38, 0.62, 'ladrillo', LADR2);
  ventana('izq', 0.75, 3.3, 0.95, 2.42, 1.25, { vidrio: VID, marco: MADERA, nx: 4 });
  rejas('izq', 0.62, 3.35, 0.92, 2.45, 1.1, 0.13);
  caja(1.04, 1.27, 0.76, 0.92, 0.38, 3.45, 'ladrillo', LADR2);

  // ---------- billboards ----------
  function cartel(cara, a0, a1, y0, y1, p) {
    const W = a1 - a0, H = y1 - y0, fr = cara === 'frente';
    if (fr) caja(a0, a1, y0, y1, p - 0.1, p + 0.02, 'liso', AZUL);
    else caja(p - 0.1, p + 0.02, y0, y1, a0, a1, 'liso', AZUL);
    const q = p - 0.1;
    const pos = u => fr ? a0 + u * W : a1 - u * W;
    const P = d => (u, v) => fr ? [pos(u), y0 + v * H, q - d] : [q - d, y0 + v * H, pos(u)];
    const rect = (u0, u1, v0, v1, d, c) => { const F = P(d); cuad(F(u0, v0), F(u1, v0), F(u1, v1), F(u0, v1), 'liso', c); };
    const txt = (u0, u1, v0, v1, t, fondo, tinta) => {
      const s = pos(u0), e = pos(u1);
      aviso(cara, Math.min(s, e), Math.max(s, e), y0 + v0 * H, y0 + v1 * H, q - 0.015, t, { fondo: fondo, tinta: tinta });
    };
    const M = 0x2874c4;
    rect(0, 1, 0.25, 0.62, 0.006, M);
    rect(0, 1, 0.62, 1, 0.006, AZUL2);
    // logo: white capsule, blue head
    disco(P(0.015), 0.115, 0.68, 0.055, 0.17, 0xf4f6f8, 8);
    rect(0.06, 0.17, 0.27, 0.68, 0.015, 0xf4f6f8);
    disco(P(0.015), 0.115, 0.27, 0.055, 0.17, 0xf4f6f8, 8);
    disco(P(0.022), 0.115, 0.69, 0.043, 0.135, 0x1c56b0, 8);
    rect(0.112, 0.118, 0.58, 0.83, 0.028, 0xf4f6f8);
    {
      const s = pos(0.066), e = pos(0.164);
      aviso(cara, Math.min(s, e), Math.max(s, e), y0 + 0.35 * H, y0 + 0.52 * H, q - 0.024, 'DOS', { fondo: 0xf4f6f8, tinta: 0x17191c });
      aviso(cara, Math.min(s, e), Math.max(s, e), y0 + 0.27 * H, y0 + 0.34 * H, q - 0.024, 'HEMISFERIOS', { fondo: 0xf4f6f8, tinta: 0x17191c });
    }
    txt(0.28, 0.86, 0.81, 0.95, 'DOS HEMISFERIOS PIENSAN', AZUL2, 0xffffff);
    txt(0.36, 0.76, 0.67, 0.81, 'MEJOR QUE UNO', AZUL2, 0xffffff);
    const L = [['- Déficit de Atención', '- Lectoescritura', '- Comprensión'],
      ['- Activación de Hemisferios', '- Análisis y Lógica', '- Inteligencia Emocional'],
      ['- Manejo de Estudio', '- Concentración', '- Memoria']];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
      txt(0.27 + i * 0.21, 0.46 + i * 0.21, 0.545 - j * 0.068, 0.607 - j * 0.068, L[i][j], M, 0xffffff);
    txt(0.3, 0.86, 0.27, 0.39, 'Niños, Adolescentes y Adultos', M, 0x14161c);
    txt(0.21, 0.52, 0.06, 0.2, 'SOLUCIÓNELAS YA!!!', AZUL, 0xffffff);
    txt(0.56, 0.95, 0.145, 0.235, 'www.doshemisferiospiensan.com', AZUL, 0xffffff);
    txt(0.62, 0.88, 0.03, 0.135, '310 4888638', AZUL, 0xffffff);
    // lamps on arms
    [0.2, 0.52, 0.84].forEach(u => {
      const c = pos(u);
      if (fr) {
        caja(c - 0.02, c + 0.02, y1 + 0.13, y1 + 0.17, p - 0.55, p + 0.02, 'metal', NEGRO);
        caja(c - 0.13, c + 0.13, y1 + 0.09, y1 + 0.21, p - 0.68, p - 0.5, 'metal', NEGRO);
      } else {
        caja(p - 0.4, p + 0.02, y1 + 0.13, y1 + 0.17, c - 0.02, c + 0.02, 'metal', NEGRO);
        caja(p - 0.5, p - 0.35, y1 + 0.09, y1 + 0.21, c - 0.13, c + 0.13, 'metal', NEGRO);
      }
    });
  }
  cartel('frente', 0.93, 6.65, 2.85, 4.65, 0.1);
  cartel('izq', 0.25, 5.95, 2.85, 4.65, 0.75);

  // ---------- graffiti ----------
  function trazo(pts, w, z, color) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * w / 2, ny = dx / l * w / 2, ex = dx / l * w * 0.3, ey = dy / l * w * 0.3;
      cuad([a[0] - ex + nx, a[1] - ey + ny, z], [a[0] - ex - nx, a[1] - ey - ny, z],
        [b[0] + ex - nx, b[1] + ey - ny, z], [b[0] + ex + nx, b[1] + ey + ny, z], 'liso', color);
    }
  }
  const zg = 0.45;
  const letras = [
    [[9.25, 1.95], [9.15, 1.5], [9.3, 1.05], [9.65, 0.55], [9.95, 1.05], [9.98, 1.6], [9.65, 1.95], [9.3, 1.85]],
    [[10.25, 0.6], [10.3, 1.9], [10.72, 0.6], [10.8, 1.9]],
    [[11.35, 1.85], [11.02, 1.7], [10.98, 1.0], [11.05, 0.65], [11.35, 0.95]]
  ];
  letras.forEach(l => trazo(l, 0.62, zg - 0.025, 0xb9443f));
  letras.forEach(l => trazo(l, 0.5, zg - 0.031, NEGRO));
  letras.forEach(l => trazo(l, 0.34, zg - 0.037, 0xb4b6b9));
  trazo([[9.56, 1.38], [9.7, 1.38]], 0.18, zg - 0.043, 0xd98a45);
  const G = d => (x, y) => [x, y, zg - d];
  disco(G(0.043), 9.28, 1.83, 0.07, 0.08, NEGRO, 5);
  disco(G(0.043), 10.75, 1.8, 0.07, 0.08, NEGRO, 5);
  // red patches, face, bulb and cloud
  disco(G(0.012), 11.95, 1.35, 0.27, 0.32, 0xb54a4c, 7);
  disco(G(0.014), 12.15, 1.0, 0.25, 0.12, 0xb54a4c, 5);
  disco(G(0.012), 12.65, 1.4, 0.29, 0.36, NEGRO, 8);
  disco(G(0.018), 12.65, 1.4, 0.25, 0.32, 0xc9c6bd, 8);
  disco(G(0.024), 12.56, 1.46, 0.035, 0.05, NEGRO, 4);
  disco(G(0.024), 12.75, 1.46, 0.035, 0.05, NEGRO, 4);
  trazo([[12.55, 1.25], [12.65, 1.2], [12.76, 1.26]], 0.03, zg - 0.024, NEGRO);
  aviso('frente', 12.45, 13.45, 1.82, 2.02, zg - 0.01, 'ANOMALOS', { fondo: GRIS, tinta: NEGRO });
  aviso('frente', 13.13, 13.3, 1.14, 1.35, zg - 0.012, '!', { fondo: 0xd8c24a, tinta: NEGRO });
  trazo([[13.55, 1.45], [13.45, 1.2], [13.55, 1.05], [13.4, 0.9]], 0.09, zg - 0.012, NEGRO);
  disco(G(0.012), 13.86, 1.4, 0.3, 0.3, 0xc03a3a, 8);
  disco(G(0.018), 13.86, 1.4, 0.24, 0.24, 0xd3c9c0, 8);
  trazo([[13.86, 1.1], [13.86, 0.9]], 0.2, zg - 0.02, 0xc03a3a);
  trazo([[13.74, 1.42], [13.98, 1.42]], 0.05, zg - 0.024, 0xc03a3a);
  [[13.75, 1.98, 0.21], [14.02, 2.12, 0.22], [14.02, 1.88, 0.22], [14.27, 1.99, 0.2]].forEach(c => disco(G(0.026), c[0], c[1], c[2], c[2], 0x3a2d30, 7));
  [[13.75, 1.98, 0.18], [14.02, 2.12, 0.19], [14.02, 1.88, 0.19], [14.27, 1.99, 0.17]].forEach(c => disco(G(0.032), c[0], c[1], c[2], c[2], 0xc4a3a5, 7));
  trazo([[13.82, 2.05], [13.95, 1.99]], 0.035, zg - 0.038, NEGRO);
  trazo([[14.2, 2.05], [14.08, 1.99]], 0.035, zg - 0.038, NEGRO);
  trazo([[13.9, 1.83], [14.12, 1.83]], 0.03, zg - 0.038, NEGRO);

  // black letters on the white wall
  const zw = 0.1;
  trazo([[5.25, 2.05], [5.45, 1.95], [5.35, 0.85], [5.05, 0.7]], 0.15, zw - 0.012, NEGRO);
  trazo([[5.45, 0.65], [5.75, 0.6], [5.8, 1.3], [5.7, 2.05]], 0.17, zw - 0.012, NEGRO);
  trazo([[5.95, 2.1], [6.08, 1.4], [6.45, 0.7], [6.85, 1.2]], 0.15, zw - 0.012, NEGRO);
  trazo([[6.05, 2.1], [6.75, 2.0], [6.45, 1.6], [6.85, 1.4]], 0.1, zw - 0.012, NEGRO);
  trazo([[6.6, 0.62], [6.9, 0.75], [6.88, 0.5], [6.6, 0.62]], 0.06, zw - 0.012, NEGRO);
  const K = d => (x, y) => [x, y, zw - d];
  disco(K(0.012), 6.87, 2.72, 0.22, 0.3, NEGRO, 8);
  disco(K(0.018), 6.87, 2.72, 0.19, 0.265, BLANCO, 8);
  disco(K(0.024), 6.8, 2.75, 0.03, 0.045, NEGRO, 4);
  disco(K(0.024), 6.95, 2.75, 0.03, 0.045, NEGRO, 4);
  trazo([[6.8, 2.58], [6.95, 2.58]], 0.025, zw - 0.024, NEGRO);
  disco(K(0.012), 6.87, 2.28, 0.23, 0.16, NEGRO, 6);
  disco(K(0.018), 6.87, 2.28, 0.2, 0.13, BLANCO, 6);
  trazo([[6.75, 2.3], [6.99, 2.27]], 0.03, zw - 0.024, NEGRO);
  // blue scribble on the brick
  trazo([[3.8, 1.5], [4.15, 1.2], [3.85, 0.7]], 0.05, 0.588, 0x3c5a86);
  trazo([[4.0, 1.55], [4.3, 0.6]], 0.05, 0.588, 0x3c5a86);
  trazo([[3.8, 1.05], [4.45, 1.3], [4.2, 1.5]], 0.05, 0.588, 0x3c5a86);

  // ---------- left side, yellow section ----------
  faldon([1.25, 2.6, 13.1], [1.25, 2.6, 6.1], [2.61, 3.15, 13.1], [2.61, 3.15, 6.1], 0.27);
  ventana('izq', 7.2, 8.6, 3.55, 4.7, 2.6, { vidrio: VID, marco: MADERA, nx: 2 });
  ventana('izq', 10.2, 11.6, 3.55, 4.7, 2.6, { vidrio: VID, marco: MADERA, nx: 2 });
  ventana('izq', 14.3, 16.8, 0.9, 2.2, 0.3, { vidrio: VID, marco: NEGRO, nx: 4 });
  rejas('izq', 14.25, 16.85, 0.88, 2.24, 0.22, 0.2);
  caja(0.2, 0.32, 0.72, 0.88, 14.15, 16.95, 'ladrillo', LADR2);
  ventana('izq', 14.5, 16.6, 2.75, 4.65, 0.3, { vidrio: VID, marco: MADERA, nx: 3 });
  caja(0.2, 0.32, 2.5, 2.62, 13.1, 17.9, 'liso', 0xe4d6ad);
  baranda('izq', 14.4, 16.7, 2.62, 0.23, { alto: 0.85, color: NEGRO, cada: 0.16 });

  // ---------- back ----------
  [[1.2, 2.8], [4.0, 5.6], [7.6, 9.2], [11.2, 12.8]].forEach(v =>
    ventana('fondo', v[0], v[1], 3.55, 4.7, 17.9, { vidrio: VID, marco: MADERA, nx: 2 }));
  ventana('fondo', 1.2, 2.8, 1.0, 2.2, 17.9, { vidrio: VID, marco: MADERA, nx: 2 });
  caja(4.4, 5.3, 0, 2.1, 17.88, 17.95, 'liso', MADERA);
  ventana('fondo', 8.0, 9.8, 1.0, 2.2, 22.1, { vidrio: VID, marco: MADERA, nx: 2 });
  ventana('fondo', 11.4, 13.2, 1.0, 2.2, 22.1, { vidrio: VID, marco: MADERA, nx: 2 });
}
