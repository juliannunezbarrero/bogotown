export const medidas = { ancho: 19.8, fondo: 39.8, alto: 13.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 19.8, D = 39.8, H = 13.8, R = 12.2;
  const NEGRO = 0x2f3035, NEGRO2 = 0x292a2f, JUNTA = 0x3d3e44, NAR = 0xd9502a;
  const GRIS = 0xa6a8a8, MARCO = 0xbcbec0, VID = 0x39424b, OSC = 0x15161a;
  const XA = 2.4, XB = 16.8;      // window band and louvre box
  const G0 = 8.35, G1 = 11.9;     // garage opening

  // ---------- main volumes ----------
  caja(0, W, 0, R, 5, D, 'concreto', GRIS);
  caja(0, W, 3.1, R, 0.6, 5, 'liso', NEGRO);

  // ---------- ground floor ----------
  caja(0, 2.25, 0, 3.1, 0.5, 5, 'liso', NEGRO2);
  caja(0, 0.15, 0, 3.1, 0, 0.5, 'liso', NEGRO);
  caja(2.02, 2.25, 0, 3.1, 0, 0.5, 'liso', NEGRO);
  caja(0.15, 2.02, 2.75, 3.1, 0, 0.5, 'liso', NEGRO);
  ventana('frente', 0.2, 1.4, 0.05, 2.7, 0.5, {vidrio: 0x20262c, marco: 0x141519, nx: 2, ny: 1});
  ventana('frente', 1.42, 1.98, 0.05, 2.7, 0.5, {vidrio: 0x20262c, marco: 0x141519});
  caja(2.25, 7.15, 0, 3.1, 0, 5, 'liso', NAR);
  caja(7.15, G0, 0, 3.1, 1.2, 5, 'liso', NAR);
  caja(G1, W, 0, 3.1, 0, 5, 'liso', NAR);
  // angled wall beside the garage entrance
  cuad([7.15, 0, 0], [G0, 0, 1.2], [G0, 3.1, 1.2], [7.15, 3.1, 0], 'liso', NAR);
  // pale base line
  caja(2.25, 7.15, 0, 0.1, -0.05, 0, 'concreto', 0xa39b90);
  caja(G1, W, 0, 0.1, -0.05, 0, 'concreto', 0xa39b90);

  // dark garage interior
  pano('frente', G0, G1, 0, 3.1, 4.97, 'liso', OSC);
  cuad([G0 + 0.02, 0, 1.4], [G0 + 0.02, 0, 4.97], [G0 + 0.02, 3.1, 4.97], [G0 + 0.02, 3.1, 1.4], 'liso', 0x1d1c1e);
  cuad([G1 - 0.02, 0, 0.35], [G1 - 0.02, 0, 4.97], [G1 - 0.02, 3.1, 4.97], [G1 - 0.02, 3.1, 0.35], 'liso', 0x1d1c1e);
  cuad([7.15, 3.09, 0], [G1, 3.09, 0], [G1, 3.09, 4.97], [7.15, 3.09, 4.97], 'liso', 0x1b1b1e);
  techo(G0, G1, 0.6, 4.97, 0.02, 'concreto', 0x3a3937);

  // blue tariff board on the angled wall
  const tablero = (t0, t1, y0, y1, o, c) => {
    const a = 7.15 + 1.2 * t0 + o, b = 7.15 + 1.2 * t1 + o;
    const za = 1.2 * t0 - o, zb = 1.2 * t1 - o;
    cuad([a, y0, za], [b, y0, zb], [b, y1, zb], [a, y1, za], 'liso', c);
  };
  tablero(0.2, 0.76, 0.95, 2.55, 0.02, 0x1f5fae);
  tablero(0.25, 0.71, 2.32, 2.44, 0.03, 0xd8c85a);
  for (let i = 0; i < 7; i++) {
    tablero(0.27, i % 2 ? 0.56 : 0.68, 1.12 + i * 0.16, 1.18 + i * 0.16, 0.03, 0xbfd6ee);
  }

  // ---------- upper facade skin ----------
  caja(0, W, 3.1, 5.2, 0, 0.6, 'liso', NEGRO);
  caja(0, XA, 5.2, 11.2, 0, 0.6, 'liso', NEGRO);
  caja(XB, W, 5.2, 11.2, 0, 0.6, 'liso', NEGRO);
  caja(XA, XB, 7.8, 8.1, 0, 0.6, 'liso', NEGRO);
  caja(0, W, 11.2, H, 0, 0.6, 'liso', NEGRO);

  // cladding joints
  for (let i = 1; i < 9; i++) {
    const x = i * 2.2;
    pano('frente', x - 0.012, x + 0.012, 3.15, 5.15, -0.008, 'liso', JUNTA);
  }
  for (const y of [4.6, 6.4, 8.1, 9.8, 11.4]) {
    if (y > 5) pano('frente', 0, XA - 0.1, y - 0.012, y + 0.012, -0.008, 'liso', JUNTA);
    pano('frente', XB + 0.1, W, y - 0.012, y + 0.012, -0.008, 'liso', JUNTA);
  }
  pano('frente', 18.3, 18.324, 5.2, 11.2, -0.008, 'liso', JUNTA);
  pano('frente', 0, W, 3.1, 3.16, -0.01, 'liso', 0x1d1e21);

  // ---------- horizontal window band ----------
  caja(XA, XB, 5.2, 7.8, 0.22, 0.6, 'liso', 0x202227);
  const n = 8, paso = (XB - XA) / n;
  for (let i = 0; i < n; i++) {
    const a = XA + i * paso, b = a + paso;
    ventana('frente', a, b, 5.22, 6.1, 0.22, {vidrio: VID, marco: 0x4a4e54, grosor: 0.05, nx: 2, ny: 1});
    ventana('frente', a, b, 6.1, 7.78, 0.22, {vidrio: VID, marco: 0x34373c, grosor: 0.05, nx: 2, ny: 1});
  }

  // ---------- framed box with coloured vertical louvres ----------
  pano('frente', XA, XB, 8.1, 11.2, 0.58, 'liso', 0x241b1b);
  caja(XA - 0.1, XB + 0.1, 8.0, 8.2, -0.28, 0.1, 'metal', MARCO);
  caja(XA - 0.1, XB + 0.1, 11.1, 11.3, -0.28, 0.1, 'metal', MARCO);
  caja(XA - 0.1, XA + 0.1, 8.2, 11.1, -0.28, 0.1, 'metal', MARCO);
  caja(XB - 0.1, XB + 0.1, 8.2, 11.1, -0.28, 0.1, 'metal', MARCO);
  const colores = { o: 0xe0672b, n: 0xcf4f25, a: 0xe98436, r: 0xb3202e };
  const patron = 'oonoonaanrrooaaonooorrrroaaooaonoorr';
  const pf = (XB - XA - 0.3) / patron.length;
  for (let i = 0; i < patron.length; i++) {
    const x = XA + 0.13 + i * pf, x2 = x + 0.3;
    cuad([x, 8.15, -0.12], [x2, 8.15, 0.26], [x2, 11.15, 0.26], [x, 11.15, -0.12], 'liso', colores[patron[i]]);
    // shaded rear face, seen from the left
    cuad([x - 0.02, 8.15, -0.1], [x2 - 0.02, 8.15, 0.28], [x2 - 0.02, 11.15, 0.28], [x - 0.02, 11.15, -0.1], 'liso', 0x4a2a22);
  }

  // ---------- BODYTECH raised letters ----------
  const LY = 11.72, LW = 1.55, LH = 1.45, ZF = -0.26, LET = 0xb9b9b4;
  const S = 0.27, T = 0.24; // stroke fractions
  const formas = {
    B: [[0, S, 0, 1], [S, 0.92, 1 - T, 1], [S, 0.92, 0.4, 0.6], [S, 0.92, 0, T], [0.68, 0.95, 0.6, 1 - T], [0.72, 1, T, 0.4]],
    O: [[0, S, 0.09, 0.91], [1 - S, 1, 0.09, 0.91], [0.09, 0.91, 1 - T, 1], [0.09, 0.91, 0, T]],
    D: [[0, S, 0, 1], [S, 0.9, 1 - T, 1], [S, 0.9, 0, T], [1 - S, 1, 0.1, 0.9]],
    T: [[0, 1, 1 - T, 1], [0.36, 0.64, 0, 1 - T]],
    E: [[0, S, 0, 1], [S, 0.96, 1 - T, 1], [S, 0.88, 0.39, 0.61], [S, 0.96, 0, T]],
    C: [[0, S, 0.09, 0.91], [0.09, 0.91, 1 - T, 1], [0.09, 0.91, 0, T], [1 - S, 1, 0.64, 0.91], [1 - S, 1, 0.09, 0.36]],
    H: [[0, S, 0, 1], [1 - S, 1, 0, 1], [S, 1 - S, 0.38, 0.62]],
    Y: [[0.36, 0.64, 0, 0.45]]
  };
  const prisma = (x0, pts) => {
    const q = pts.map(p => [x0 + p[0] * LW, LY + p[1] * LH]);
    const f = q.map(p => [p[0], p[1], ZF]);
    cuad(f[0], f[1], f[2], f[3], 'liso', LET);
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0], a[1], ZF], [b[0], b[1], ZF], [b[0], b[1], 0], [a[0], a[1], 0], 'liso', 0x8d8e8c);
    }
  };
  const texto = 'BODYTECH';
  const pl = (XB - XA + 0.2 - LW) / 7;
  for (let i = 0; i < texto.length; i++) {
    const x0 = XA - 0.1 + i * pl, c = texto[i];
    for (const s of formas[c]) {
      caja(x0 + s[0] * LW, x0 + s[1] * LW, LY + s[2] * LH, LY + s[3] * LH, ZF, 0, 'liso', LET);
    }
    if (c === 'Y') {
      prisma(x0, [[0.36, 0.42], [0.64, 0.42], [0.31, 1], [0, 1]]);
      prisma(x0, [[0.36, 0.42], [0.64, 0.42], [1, 1], [0.69, 1]]);
    }
  }

  // ---------- parapets ----------
  caja(0, 0.25, R, H, 0.6, 5, 'liso', NEGRO);
  caja(W - 0.25, W, R, H, 0.6, 5, 'liso', NEGRO);
  caja(0, 0.2, R, 12.8, 5, D, 'concreto', GRIS);
  caja(W - 0.2, W, R, 12.8, 5, D, 'concreto', GRIS);
  caja(0.2, W - 0.2, R, 12.8, D - 0.2, D, 'concreto', GRIS);

  // side cladding joints on the dark front return
  for (const y of [3.1, 4.6, 6.4, 8.1, 9.8, 11.4]) {
    pano('izq', 0, 5, y - 0.012, y + 0.012, 0.0, 'liso', JUNTA);
    pano('der', 0, 5, y - 0.012, y + 0.012, W, 'liso', JUNTA);
  }

  // ---------- roof ----------
  techo(0.2, W - 0.2, 0.6, D - 0.2, R + 0.01, 'concreto', 0x77797a);
  // low-pitched metal roof over the rear hall
  const zc = 23;
  inclinado(1, W - 1, R + 0.02, 9, 13.2, zc, 'metal', 0x9a9fa2);
  inclinado(1, W - 1, R + 0.02, 37, 13.2, zc, 'metal', 0x9a9fa2);
  for (const x of [1, W - 1]) {
    cuad([x, R, 9], [x, R, 37], [x, 13.2, zc], [x, 13.2, zc], 'metal', 0x8b9093);
  }
  // translucent roof strips
  for (const x of [4, 9.3, 14.6]) {
    inclinado(x, x + 1.2, R + 0.18, 11, 13.15, zc - 0.5, 'liso', 0xc9d2d4);
    inclinado(x, x + 1.2, R + 0.18, 35, 13.15, zc + 0.5, 'liso', 0xc9d2d4);
  }
  // air-conditioning units hidden behind the front parapet
  for (const x of [3, 6.2, 13.2]) {
    caja(x, x + 1.8, R, 13.3, 5.8, 7.2, 'metal', 0xb0b3b3);
    techo(x + 0.4, x + 1.4, 6.0, 7.0, 13.31, 'metal', 0x4b4e50);
  }

  // ---------- rear facade (inferred) ----------
  for (const y of [4.6, 8.6]) {
    rejilla(1.2, W - 1.2, y, y + 1.6, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: 0x4a4e54, nx: 2, ny: 1, saliente: 0});
    }, {margenX: 0.35, margenY: 0});
  }
  pano('fondo', 8.6, 11.2, 0, 2.7, D, 'metal', 0x55595c);
}
