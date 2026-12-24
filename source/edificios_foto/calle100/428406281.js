export const medidas = { ancho: 15.3, fondo: 7.5, alto: 16 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 8, YF = 4.95, YR = 7.4, R = -0.25;
  const OSC = 0x343d47, RIB = 0x46515c, GRIS = 0x7f8993, ZOC = 0x323c4a, MARCO = 0x8d969d, VID = 0x4a5960;
  const AZUL = 0x2450b4, ACERO = 0x3c4248;

  // ---- oblique facade segments: (u along the wall, v height, d outwards)
  const seg = (ax, az, bx, bz) => {
    const L = Math.hypot(bx - ax, bz - az), tx = (bx - ax) / L, tz = (bz - az) / L;
    return { L, P: (u, v, d) => [ax + tx * u + tz * d, v, az + tz * u - tx * d] };
  };
  const S1 = seg(0.15, 4.95, 4.75, 0.15);
  const S2 = seg(4.75, 0.15, 15.15, 1.12);
  const cara = (s, u0, u1, v0, v1, d, m, c) =>
    cuad(s.P(u0, v0, d), s.P(u1, v0, d), s.P(u1, v1, d), s.P(u0, v1, d), m, c);
  const bloque = (s, u0, u1, v0, v1, d0, d1, m, c) => {
    cara(s, u0, u1, v0, v1, d1, m, c);
    cuad(s.P(u0, v0, d0), s.P(u0, v0, d1), s.P(u0, v1, d1), s.P(u0, v1, d0), m, c);
    cuad(s.P(u1, v0, d0), s.P(u1, v0, d1), s.P(u1, v1, d1), s.P(u1, v1, d0), m, c);
    cuad(s.P(u0, v1, d0), s.P(u1, v1, d0), s.P(u1, v1, d1), s.P(u0, v1, d1), m, c);
    cuad(s.P(u0, v0, d0), s.P(u1, v0, d0), s.P(u1, v0, d1), s.P(u0, v0, d1), m, c);
  };
  const vitrina = (s, u0, u1, v0, v1, color) => {
    const g = 0.07;
    cara(s, u0, u1, v0, v1, R + 0.02, 'vidrio', VID);
    bloque(s, u0, u0 + g, v0, v1, R, R + 0.09, 'metal', color);
    bloque(s, u1 - g, u1, v0, v1, R, R + 0.09, 'metal', MARCO);
    bloque(s, u0, u1, v0, v0 + g, R, R + 0.09, 'metal', MARCO);
    bloque(s, u0, u1, v1 - g, v1, R, R + 0.09, 'metal', MARCO);
  };

  // ---- massing
  caja(4.9, 14.9, 0, 7.3, 1.6, 7.2, 'concreto', 0x6d7276);
  caja(0.5, 4.9, 0, 7.3, 5.2, 7.2, 'concreto', 0x6d7276);
  for (const s of [S1, S2]) {
    cara(s, 0, s.L, 0, YF, R, 'liso', GRIS);
    cara(s, 0, s.L, YF, H, 0, 'metal', OSC);
    cuad(s.P(0, YF, R), s.P(s.L, YF, R), s.P(s.L, YF, 0), s.P(0, YF, 0), 'liso', 0x2a3038);
    // corrugated cladding
    const n = Math.round(s.L / 0.21), paso = s.L / n;
    for (let i = 0; i < n; i++) {
      const a = (i + 0.25) * paso, b = (i + 0.75) * paso, d = 0.05;
      cara(s, a, b, YF + 0.06, H - 0.08, d, 'metal', RIB);
      cuad(s.P(a - 0.03, YF + 0.06, 0), s.P(a, YF + 0.06, d), s.P(a, H - 0.08, d), s.P(a - 0.03, H - 0.08, 0), 'metal', OSC);
      cuad(s.P(b, YF + 0.06, d), s.P(b + 0.03, YF + 0.06, 0), s.P(b + 0.03, H - 0.08, 0), s.P(b, H - 0.08, d), 'metal', OSC);
    }
    bloque(s, 0, s.L, H - 0.1, H, -0.15, 0.07, 'metal', 0x2c343d);
    bloque(s, 0, s.L, YF - 0.02, YF + 0.08, -0.1, 0.06, 'metal', 0x2c343d);
    // plinth
    bloque(s, 0, s.L, 0, 0.7, R, -0.1, 'concreto', ZOC);
  }

  // ---- party walls, back and roof
  cuad([0.15, 0, 4.95], [0.15, 0, 7.4], [0.15, YF, 7.4], [0.15, YF, 4.95], 'concreto', 0x737c85);
  cuad([0.15, YF, 4.95], [0.15, YF, 7.4], [0.15, H, 7.4], [0.15, H, 4.95], 'metal', OSC);
  for (let i = 0; i < 9; i++) {
    const z = 5.05 + i * 0.26;
    caja(0.1, 0.16, YF + 0.06, H - 0.08, z, z + 0.12, 'metal', RIB);
  }
  cuad([15.15, 0, 1.12], [15.1, 0, 7.4], [15.1, H, 7.4], [15.15, H, 1.12], 'concreto', 0x7b7f80);
  cuad([0.15, 0, 7.4], [15.1, 0, 7.4], [15.1, H, 7.4], [0.15, H, 7.4], 'concreto', 0x85847f);
  caja(0.15, 15.1, H - 0.1, H, 7.25, 7.45, 'metal', 0x2c343d);
  caja(14.98, 15.15, H - 0.1, H, 1.2, 7.4, 'metal', 0x2c343d);
  caja(0.12, 0.3, H - 0.1, H, 5, 7.4, 'metal', 0x2c343d);
  cuad([0.15, YR, 4.95], [4.75, YR, 0.15], [4.75, YR, 7.4], [0.15, YR, 7.4], 'metal', 0x7d8286);
  cuad([4.75, YR, 0.15], [15.15, YR, 1.12], [15.1, YR, 7.4], [4.75, YR, 7.4], 'metal', 0x7d8286);
  for (let x = 1.5; x < 14.8; x += 1.1) {
    const z0 = x < 4.75 ? 5.4 - 1.04 * x + 0.1 : 1.3;
    caja(x, x + 0.06, YR - 0.02, YR + 0.06, Math.max(z0, 0.6), 7.2, 'metal', 0x6c7175);
  }
  caja(6, 7.1, YR - 0.05, YR + 0.5, 5.2, 6.2, 'metal', 0x9a9fa2);

  // ---- showroom glazing, two tall rows
  const filas = [[0.7, 2.72], [2.86, 4.9]];
  const vanosA = [[1.95, 4.1], [4.18, 6.3]];
  const vanosB = [[0.36, 3.35], [3.43, 7.55], [8.05, 10.2]];
  for (const [v0, v1] of filas) {
    vanosA.forEach(b => vitrina(S1, b[0], b[1], v0, v1, MARCO));
    vanosB.forEach((b, i) => vitrina(S2, b[0], b[1], v0, v1, i === 0 ? 0xa8532c : MARCO));
  }
  // secondary mullions
  bloque(S2, 1.95, 2.0, 2.86, 4.9, R, R + 0.07, 'metal', MARCO);
  bloque(S2, 9.55, 9.61, 0.7, 4.9, R, R + 0.09, 'metal', MARCO);
  // transoms
  bloque(S1, 1.9, 6.35, 2.7, 2.88, R, -0.12, 'metal', GRIS);
  bloque(S2, 0.3, 10.3, 2.7, 2.88, R, -0.12, 'metal', GRIS);
  // pillars
  bloque(S1, S1.L - 0.36, S1.L, 0, YF, R, -0.02, 'liso', GRIS);
  bloque(S2, 0, 0.36, 0, YF, R, -0.02, 'liso', GRIS);
  bloque(S2, 7.55, 8.05, 0, YF, R, -0.02, 'liso', 0x8b959f);
  bloque(S2, 10.2, S2.L, 0, YF, R, -0.02, 'liso', GRIS);
  // solid end with service door and meter boxes
  bloque(S1, 0, 1.9, 0, YF, R, -0.03, 'liso', 0x69747f);
  bloque(S1, 0.3, 1.15, 0, 2.2, -0.04, 0.01, 'metal', 0x46525f);
  bloque(S1, 1.35, 1.75, 1.1, 2.1, -0.04, 0.05, 'metal', 0xa3a8aa);
  // worn paint on the plinth
  [[1.2, 0.5], [2.6, 0.25], [4.6, 0.4], [6.4, 0.3], [8.4, 0.7], [9.5, 0.45]].forEach(([u, w], i) =>
    cara(S2, u, u + w, 0.3 + (i % 3) * 0.08, 0.45 + (i % 2) * 0.1, -0.09, 'liso', i % 2 ? 0xa9aaa5 : 0x8d8f8c));

  // ---- channel letters following the oblique facade
  const O = [[0.25, 0, 0.75, 0], [0.75, 0, 1, 0.25], [1, 0.25, 1, 0.75], [1, 0.75, 0.75, 1], [0.75, 1, 0.25, 1], [0.25, 1, 0, 0.75], [0, 0.75, 0, 0.25], [0, 0.25, 0.25, 0]];
  const LET = {
    O,
    U: [[0, 1, 0, 0.25], [0, 0.25, 0.25, 0], [0.25, 0, 0.75, 0], [0.75, 0, 1, 0.25], [1, 0.25, 1, 1]],
    S: [[1, 1, 0.2, 1], [0.2, 1, 0, 0.8], [0, 0.8, 0.2, 0.53], [0.2, 0.53, 0.8, 0.47], [0.8, 0.47, 1, 0.22], [1, 0.22, 0.8, 0], [0.8, 0, 0, 0]],
    A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.22, 0.32, 0.78, 0.32]],
    D: [[0, 0, 0, 1], [0, 1, 0.65, 1], [0.65, 1, 1, 0.7], [1, 0.7, 1, 0.3], [1, 0.3, 0.65, 0], [0.65, 0, 0, 0]],
    C: [[1, 1, 0.25, 1], [0.25, 1, 0, 0.75], [0, 0.75, 0, 0.25], [0, 0.25, 0.25, 0], [0.25, 0, 1, 0]],
    M: [[0, 0, 0, 1], [0, 1, 0.5, 0.35], [0.5, 0.35, 1, 1], [1, 1, 1, 0]],
    G: [[1, 1, 0.25, 1], [0.25, 1, 0, 0.75], [0, 0.75, 0, 0.25], [0, 0.25, 0.25, 0], [0.25, 0, 1, 0], [1, 0, 1, 0.48], [1, 0.48, 0.55, 0.48]],
    R: [[0, 0, 0, 1], [0, 1, 0.8, 1], [0.8, 1, 1, 0.8], [1, 0.8, 0.8, 0.45], [0.8, 0.45, 0, 0.45], [0.55, 0.45, 1, 0]]
  };
  const trazo = (s, x0, y0, x1, y1, t, d, c) => {
    const l = Math.hypot(x1 - x0, y1 - y0), ex = (x1 - x0) / l * t, ey = (y1 - y0) / l * t;
    const a = x0 - ex * 0.7, b = y0 - ey * 0.7, e = x1 + ex * 0.7, f = y1 + ey * 0.7;
    cuad(s.P(a - ey, b + ex, d), s.P(e - ey, f + ex, d), s.P(e + ey, f - ex, d), s.P(a + ey, b - ex, d), 'liso', c);
  };
  const palabra = (s, txt, u0, u1, v0, h) => {
    const p = (u1 - u0) / txt.length, w = p * 0.72;
    for (let i = 0; i < txt.length; i++) {
      for (const q of LET[txt[i]]) {
        const a = u0 + i * p + q[0] * w, b = v0 + q[1] * h, c = u0 + i * p + q[2] * w, d = v0 + q[3] * h;
        trazo(s, a, b, c, d, 0.075, 0.065, 0x3158b8);
        trazo(s, a, b, c, d, 0.035, 0.085, 0xc3cfe8);
      }
    }
  };
  palabra(S2, 'USADOS', 0.4, 3.9, 6.3, 0.58);
  palabra(S2, 'COMAGRO', 5.5, 10.3, 6.3, 0.68);

  // ---- rooftop billboard on its blue tubular mast
  const N = 12, px = 13, pz = 4.7, r = 0.36;
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    cuad([px + r * ca, 7.2, pz + r * sa], [px + r * cb, 7.2, pz + r * sb], [px + r * cb, 12, pz + r * sb], [px + r * ca, 12, pz + r * sa], 'metal', AZUL);
    cuad([1.6, 11.7 + 0.27 * ca, pz + 0.27 * sa], [1.6, 11.7 + 0.27 * cb, pz + 0.27 * sb], [13.1, 11.7 + 0.27 * cb, pz + 0.27 * sb], [13.1, 11.7 + 0.27 * ca, pz + 0.27 * sa], 'metal', AZUL);
  }
  caja(12.6, 13.4, 11.95, 12.05, 4.3, 5.1, 'metal', AZUL);
  caja(12.3, 12.55, 11.3, 12.1, 4.3, 5.1, 'metal', AZUL);
  caja(12.5, 13.5, YR - 0.05, YR + 0.15, 4.2, 5.2, 'metal', AZUL);
  // ladder
  caja(13.62, 13.67, YR, 12, 4.45, 4.5, 'metal', AZUL);
  caja(13.62, 13.67, YR, 12, 4.9, 4.95, 'metal', AZUL);
  for (let y = 7.8; y < 12; y += 0.4) caja(13.62, 13.66, y, y + 0.04, 4.45, 4.95, 'metal', AZUL);
  for (let y = 8; y < 12; y += 1.2) caja(13.3, 13.66, y, y + 0.05, 4.67, 4.73, 'metal', AZUL);

  const X0 = 1.4, X1 = 12.4, Y0 = 12.7, Y1 = 16, Z0 = 4.25, Z1 = 5.2;
  caja(X0, X1, Y0, Y1, Z0, Z0 + 0.12, 'metal', ACERO);
  caja(X0, X1, Y0, Y1, Z1 - 0.12, Z1, 'metal', ACERO);
  for (let i = 0; i <= 10; i++) {
    const x = X0 + 0.05 + i * 1.08;
    caja(x, x + 0.08, 12.1, 15.8, Z0 + 0.1, Z0 + 0.18, 'metal', ACERO);
    caja(x, x + 0.08, 12.1, 15.8, Z1 - 0.18, Z1 - 0.1, 'metal', ACERO);
    caja(x, x + 0.08, 12.05, 12.13, 3.75, 5.6, 'metal', AZUL);
    caja(x, x + 0.08, 11.85, 12.1, 4.6, 4.8, 'metal', AZUL);
    caja(x, x + 0.08, 14.3, 14.38, Z0 + 0.1, Z1 - 0.1, 'metal', ACERO);
    if (i < 10) {
      cuad([x, 12.1, 3.8], [x + 0.06, 12.1, 3.8], [x + 1.14, 12.1, 4.6], [x + 1.08, 12.1, 4.6], 'metal', AZUL);
      cuad([x, 12.1, 5.55], [x + 0.06, 12.1, 5.55], [x + 1.14, 12.1, 4.8], [x + 1.08, 12.1, 4.8], 'metal', AZUL);
    }
  }
  caja(X0, X1, 12.05, 12.13, 3.75, 3.83, 'metal', AZUL);
  caja(X0, X1, 12.05, 12.13, 5.52, 5.6, 'metal', AZUL);
  caja(X0, X1, 12.1, 12.16, 3.95, 4.3, 'metal', ACERO);
  caja(X0, X1, 12.22, 12.4, Z0 - 0.02, Z0 + 0.12, 'metal', ACERO);
  caja(X0, X1, 12.48, 12.71, Z0 - 0.02, Z0 + 0.12, 'metal', ACERO);
  // floodlights on arms
  for (let i = 0; i < 5; i++) {
    const x = 2.3 + i * 2.2;
    caja(x, x + 0.05, 12.03, 12.08, 3.15, 3.85, 'metal', AZUL);
    caja(x - 0.15, x + 0.2, 11.98, 12.16, 3.0, 3.2, 'metal', 0xb8bcbe);
  }

  // advertising artwork
  const f = Z0 - 0.015, g = Z0 - 0.03;
  pano('frente', X0 + 0.05, 7.75, Y0 + 0.05, Y1 - 0.05, f, 'liso', 0x79604f);
  pano('frente', X0 + 0.05, 7.75, 14.9, Y1 - 0.05, g, 'liso', 0x59513f);
  pano('frente', X0 + 0.05, 7.75, Y0 + 0.05, 13.15, g, 'liso', 0x4c3a32);
  pano('frente', 1.7, 2.7, 13.15, 15.2, Z0 - 0.045, 'liso', 0xa87863);
  pano('frente', 3.0, 5.7, 13.15, 15.5, Z0 - 0.045, 'liso', 0x587fa8);
  pano('frente', 3.7, 5.4, 13.9, 14.8, Z0 - 0.06, 'liso', 0xc89d42);
  for (let i = 0; i < 4; i++) pano('frente', 5.9, 7.7, 13.35 + i * 0.4, 13.5 + i * 0.4, Z0 - 0.045, 'liso', 0xa28672);
  pano('frente', 7.75, 10.9, Y0 + 0.05, Y1 - 0.05, f, 'liso', 0x2a2f9c);
  aviso('frente', 7.95, 10.8, 13.7, 14.95, g, 'PROBAR', { fondo: 0x2a2f9c, tinta: 0xf3d36b });
  aviso('frente', 8.0, 9.6, 15.05, 15.35, g, 'TODO POR', { fondo: 0x2a2f9c, tinta: 0xffffff });
  pano('frente', 10.9, X1 - 0.05, Y0 + 0.05, Y1 - 0.05, f, 'liso', 0x8a5a35);
  pano('frente', 11.25, 12.1, 12.85, 14.9, g, 'liso', 0xc58a35);
  pano('frente', 11.5, 11.85, 14.9, 15.8, g, 'liso', 0xb87a30);
  pano('frente', 11.25, 12.1, 13.4, 14.4, Z0 - 0.045, 'liso', 0xd5dbe2);
  pano('frente', 11.35, 12.0, 13.75, 14.05, Z0 - 0.06, 'liso', 0x3157a5);
  // rear face
  pano('fondo', X0 + 0.05, X1 - 0.05, Y0 + 0.05, Y1 - 0.05, Z1 + 0.015, 'liso', 0xb5654d);
  pano('fondo', 5.6, 7.4, 13.8, 15, Z1 + 0.03, 'liso', 0x55728f);
}
