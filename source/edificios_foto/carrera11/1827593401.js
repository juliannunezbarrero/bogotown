export const medidas = { ancho: 21.9, fondo: 25.7, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb07354, BR2 = 0x8f5238, WH = 0xe6e6e1, GR = 0x1f4234, TJ = 0xb8694c, TJ2 = 0x91492f;
  const GL = 0x2b3438, FR = 0xeeeeea, FBR = 0xa65a40, FBR2 = 0xb87058, NG = 0x1b1b1d;
  const X0 = 2.5, X1 = 18.8, Z0 = 0, Z1 = 11.0;           // house walls
  const E0 = 2.0, E1 = 19.2, F0 = -0.45, F1 = 11.45;      // eaves
  const YE = 7.17, S = 0.605, H = 5.95, YR = YE + S * H;

  // ---------- main house ----------
  caja(X0, X1, 0, 6.9, Z0, Z1, 'ladrillo', BR);
  caja(X0 - 0.04, X1 + 0.04, 0, 0.35, Z0 - 0.04, Z1 + 0.04, 'ladrillo', BR2);
  caja(X0 - 0.06, X1 + 0.06, 6.08, 6.87, Z0 - 0.06, Z1 + 0.06, 'liso', WH);
  caja(X0 - 0.12, X1 + 0.12, 6.7, 6.87, Z0 - 0.12, Z1 + 0.12, 'liso', WH);
  cuad([E0 + 0.06, 6.86, F0 + 0.06], [E1 - 0.06, 6.86, F0 + 0.06], [E1 - 0.06, 6.86, F1 - 0.06], [E0 + 0.06, 6.86, F1 - 0.06], 'liso', WH);
  caja(E0 + 0.06, E1 - 0.06, 6.86, 7.0, F0 + 0.06, F1 - 0.06, 'liso', WH);
  caja(E0, E1, 6.99, YE, F0, F1, 'metal', GR);

  // ---------- hip roof ----------
  const zr = F0 + H, xa = E0 + H, xb = E1 - H;
  cuad([E0, YE, F0], [E1, YE, F0], [xb, YR, zr], [xa, YR, zr], 'liso', TJ);
  cuad([E1, YE, F1], [E0, YE, F1], [xa, YR, zr], [xb, YR, zr], 'liso', TJ);
  cuad([xa, YR, zr], [E0, YE, F1], [E0, YE, zr], [E0, YE, F0], 'liso', TJ);
  cuad([xb, YR, zr], [E1, YE, F0], [E1, YE, zr], [E1, YE, F1], 'liso', TJ);

  // point on a slope: side, position along the eave, height, distance from the eave
  const P = (s, u, y, d) => s === 'frente' ? [u, y, F0 + d]
    : s === 'fondo' ? [u, y, F1 - d]
    : s === 'izq' ? [E0 + d, y, u] : [E1 - d, y, u];

  // tile rows
  const costillas = (s, a, b) => {
    const n = Math.round((b - a) / 0.43);
    for (let i = 1; i < n; i++) {
      const u = a + (b - a) * i / n;
      const d = Math.min(H, u - a, b - u) - 0.05;
      if (d < 0.25) continue;
      const y0 = YE + 0.015, y1 = YE + S * d + 0.015;
      cuad(P(s, u - 0.035, y0, 0), P(s, u + 0.035, y0, 0), P(s, u + 0.035, y1, d), P(s, u - 0.035, y1, d), 'liso', TJ2);
    }
  };
  costillas('frente', E0, E1);
  costillas('fondo', E0, E1);
  costillas('izq', F0, F1);
  costillas('der', F0, F1);

  // ridge and hip caps
  caja(xa - 0.1, xb + 0.1, YR - 0.1, YR + 0.07, zr - 0.12, zr + 0.12, 'liso', TJ2);
  const lima = (x, z, xt, sx, sz) => {
    const w = 0.09;
    cuad([x + sx * 2 * w, YE + 0.05, z], [x, YE + 0.05, z + sz * 2 * w],
      [xt - sx * w, YR + 0.05, zr + sz * w], [xt + sx * w, YR + 0.05, zr - sz * w], 'liso', TJ2);
  };
  lima(E0, F0, xa, 1, 1);
  lima(E1, F0, xb, -1, 1);
  lima(E0, F1, xa, 1, -1);
  lima(E1, F1, xb, -1, -1);

  // ---------- dormers ----------
  const buhardilla = (s, c) => {
    const w = 0.75, e = 0.93, d0 = 2.5, yb = YE + S * d0, yt = yb + 0.8;
    const dt = (yt + 0.08 - YE) / S, yc = yt + 0.55, dc = (yc - YE) / S;
    const bloque = (hw, y0, y1, da, db, m, col) => {
      const p = P(s, c - hw, 0, da), q = P(s, c + hw, 0, db);
      caja(Math.min(p[0], q[0]), Math.max(p[0], q[0]), y0, y1, Math.min(p[2], q[2]), Math.max(p[2], q[2]), m, col);
    };
    bloque(w, yb - 0.15, yt, d0, dt, 'liso', WH);
    bloque(e, yt, yt + 0.08, d0 - 0.18, dt, 'metal', GR);
    const y = yt + 0.08, f = d0 - 0.18, r = d0 + 0.7;
    cuad(P(s, c - e, y, f), P(s, c - e, y, dt), P(s, c, yc, dc), P(s, c, yc, r), 'liso', TJ);
    cuad(P(s, c + e, y, f), P(s, c + e, y, dt), P(s, c, yc, dc), P(s, c, yc, r), 'liso', TJ);
    cuad(P(s, c, yc, r), P(s, c - e, y, f), P(s, c, y, f), P(s, c + e, y, f), 'liso', TJ);
    const q = P(s, c, 0, d0);
    ventana(s, c - 0.67, c + 0.67, yb + 0.06, yt - 0.04, (s === 'frente' || s === 'fondo') ? q[2] : q[0],
      { vidrio: GL, marco: FR, nx: 3, ny: 2, grosor: 0.06 });
  };
  buhardilla('frente', 8.4);
  buhardilla('frente', 12.7);
  buhardilla('izq', zr);
  buhardilla('der', zr);

  // ---------- house windows ----------
  const saliente = (s, a0, a1, y0, y1, p, g, m, col) => {
    if (s === 'frente') caja(a0, a1, y0, y1, p - g, p, m, col);
    else if (s === 'fondo') caja(a0, a1, y0, y1, p, p + g, m, col);
    else if (s === 'izq') caja(p - g, p, y0, y1, a0, a1, m, col);
    else caja(p, p + g, y0, y1, a0, a1, m, col);
  };
  const vent = (s, a0, a1, y0, y1, p, nx, ny) => {
    ventana(s, a0, a1, y0, y1, p, { vidrio: GL, marco: FR, nx: nx, ny: ny, grosor: 0.09 });
    saliente(s, a0 - 0.15, a1 + 0.15, y0 - 0.13, y0, p, 0.1, 'ladrillo', BR2);
    saliente(s, a0 - 0.12, a1 + 0.12, y1, y1 + 0.2, p, 0.025, 'ladrillo', BR2);
  };
  // front
  vent('frente', 4.0, 6.65, 4.5, 5.8, Z0, 4, 3);
  vent('frente', 9.65, 11.7, 4.5, 5.8, Z0, 3, 3);
  vent('frente', 14.55, 17.2, 4.5, 5.8, Z0, 4, 3);
  vent('frente', 3.8, 6.7, 0.8, 2.55, Z0, 6, 4);
  vent('frente', 14.8, 17.7, 0.8, 2.55, Z0, 6, 4);
  // left side
  vent('izq', 2.2, 4.9, 4.5, 5.8, X0, 4, 3);
  vent('izq', 8.2, 10.1, 4.5, 5.8, X0, 3, 3);
  vent('izq', 1.6, 3.6, 0.8, 2.55, X0, 4, 4);
  vent('izq', 7.4, 9.9, 0.8, 2.55, X0, 5, 4);
  // right side
  vent('der', 1.8, 4.2, 4.5, 5.8, X1, 4, 3);
  vent('der', 7.2, 9.4, 4.5, 5.8, X1, 3, 3);
  vent('der', 1.8, 4.2, 0.8, 2.55, X1, 4, 4);
  vent('der', 7.2, 9.4, 0.8, 2.55, X1, 4, 4);
  // back
  vent('fondo', 4.0, 6.65, 4.5, 5.8, Z1, 4, 3);
  vent('fondo', 9.65, 11.7, 4.5, 5.8, Z1, 3, 3);
  vent('fondo', 14.55, 17.2, 4.5, 5.8, Z1, 4, 3);
  vent('fondo', 4.0, 6.65, 0.8, 2.55, Z1, 4, 4);
  vent('fondo', 9.0, 11.2, 0.8, 2.55, Z1, 4, 4);

  // ---------- house entrance ----------
  caja(7.85, 13.5, 2.9, 3.02, -0.62, 0, 'liso', WH);
  caja(7.75, 13.6, 3.02, 3.14, -0.72, 0, 'liso', WH);
  cuad([7.85, 2.9, -0.62], [13.5, 2.9, -0.62], [13.5, 2.9, 0], [7.85, 2.9, 0], 'liso', WH);
  caja(8.1, 8.35, 0, 2.9, -0.3, 0, 'liso', WH);
  caja(11.75, 12.0, 0, 2.9, -0.3, 0, 'liso', WH);
  caja(9.45, 10.75, 0, 2.5, -0.08, 0, 'liso', 0x4a3024);
  pano('frente', 9.55, 10.08, 0.15, 2.4, -0.09, 'liso', 0x5d3d2d);
  pano('frente', 10.12, 10.65, 0.15, 2.4, -0.09, 'liso', 0x5d3d2d);
  ventana('frente', 8.45, 9.35, 0.5, 2.5, 0, { vidrio: GL, marco: FR, nx: 2, ny: 4 });
  ventana('frente', 10.85, 11.65, 0.5, 2.5, 0, { vidrio: GL, marco: FR, nx: 2, ny: 4 });
  ventana('frente', 12.35, 13.25, 0.5, 2.55, 0, { vidrio: GL, marco: FR, nx: 2, ny: 5 });

  // ---------- green downpipes ----------
  const bajanteF = (x) => {
    caja(x - 0.06, x + 0.06, 0, 6.5, -0.15, 0, 'metal', GR);
    caja(x - 0.13, x + 0.13, 5.85, 6.12, -0.22, 0, 'metal', GR);
    caja(x - 0.06, x + 0.06, 6.45, 6.6, -0.38, 0, 'metal', GR);
    caja(x - 0.06, x + 0.06, 6.45, 7.0, -0.4, -0.28, 'metal', GR);
  };
  bajanteF(2.66);
  bajanteF(7.25);
  bajanteF(13.9);
  const bajanteI = (z) => {
    caja(X0 - 0.15, X0, 0, 6.5, z - 0.06, z + 0.06, 'metal', GR);
    caja(X0 - 0.22, X0, 5.85, 6.12, z - 0.13, z + 0.13, 'metal', GR);
    caja(X0 - 0.38, X0, 6.45, 6.6, z - 0.06, z + 0.06, 'metal', GR);
    caja(X0 - 0.4, X0 - 0.28, 6.45, 7.0, z - 0.06, z + 0.06, 'metal', GR);
  };
  bajanteI(6.6);
  caja(X1, X1 + 0.14, 0, 6.9, 5.6, 5.72, 'metal', GR);

  // ---------- street enclosure: gate, sign wall, railings ----------
  const pilar = (x) => {
    caja(x - 0.2, x + 0.2, 0, 2.72, -1.5, -1.1, 'ladrillo', FBR);
    caja(x - 0.24, x + 0.24, 2.72, 2.82, -1.5, -1.06, 'concreto', 0x8d877c);
    caja(x - 0.03, x + 0.03, 2.82, 2.98, -1.33, -1.27, 'metal', NG);
  };
  [2.25, 5.5, 9.4, 11.15, 14.6, 18.95].forEach(pilar);
  // solid sign wall
  caja(5.7, 9.2, 0, 2.62, -1.42, -1.18, 'ladrillo', FBR);
  caja(5.7, 9.2, 2.62, 2.7, -1.45, -1.15, 'ladrillo', BR2);
  caja(5.7, 9.2, 0.62, 0.8, -1.45, -1.42, 'ladrillo', FBR2);
  // company sign
  caja(6.3, 7.45, 1.35, 2.4, -1.46, -1.42, 'liso', 0x101012);
  aviso('frente', 6.36, 7.39, 1.6, 1.82, -1.472, 'TEQUENDAMA', { fondo: 0x101012, tinta: 0xffffff });
  const RJ = 0xd8392f;
  pano('frente', 6.62, 6.86, 2.13, 2.21, -1.472, 'liso', RJ);
  pano('frente', 6.89, 7.13, 2.13, 2.21, -1.472, 'liso', RJ);
  pano('frente', 6.78, 6.86, 1.92, 2.13, -1.472, 'liso', RJ);
  pano('frente', 6.89, 6.97, 1.92, 2.13, -1.472, 'liso', RJ);
  // address and display case
  aviso('frente', 7.85, 9.05, 2.2, 2.4, -1.43, 'CRA 11 No 75-19', { fondo: FBR, tinta: 0x241a16 });
  caja(7.9, 8.95, 0.98, 2.08, -1.48, -1.42, 'metal', NG);
  pano('frente', 7.98, 8.87, 1.12, 2.0, -1.49, 'vidrio', 0x30383c);
  // wooden gate
  caja(9.6, 10.95, 0, 2.62, -1.34, -1.24, 'liso', 0x33231d);
  for (let i = 0; i < 7; i++) {
    const a = 9.69 + i * 0.17;
    pano('frente', a, a + 0.145, 0.08, 2.05, -1.35, 'liso', 0x523a30);
  }
  ventana('frente', 9.75, 10.8, 2.12, 2.48, -1.34, { vidrio: 0x5a6468, marco: 0x33231d, nx: 5, ny: 2, grosor: 0.04, saliente: 0.03 });
  // low walls with railings
  const NE = 0x1c1c1f;
  [[2.45, 5.3], [11.35, 14.4], [14.8, 18.75]].forEach(([a, b]) => {
    caja(a, b, 0, 0.62, -1.42, -1.18, 'ladrillo', FBR);
    inclinado(a, b, 0.62, -1.47, 0.82, -1.3, 'ladrillo', FBR2);
    caja(a, b, 0.6, 0.82, -1.3, -1.16, 'ladrillo', FBR2);
    baranda('frente', a, b, 0.82, -1.23, { alto: 1.65, color: NE, cada: 0.16 });
    caja(a, b, 1.15, 1.18, -1.25, -1.21, 'metal', NE);
  });
  // returns to the house
  caja(2.13, 2.37, 0, 0.75, -1.1, 0.02, 'ladrillo', FBR);
  caja(2.13, 2.52, 0, 0.75, 0, 0.2, 'ladrillo', FBR);
  baranda('izq', -1.1, 0.1, 0.75, 2.25, { alto: 1.7, color: NE, cada: 0.16 });
  caja(18.83, 19.07, 0, 0.75, -1.1, 0.2, 'ladrillo', FBR);
  caja(18.75, 19.07, 0, 0.75, 0, 0.2, 'ladrillo', FBR);
  baranda('der', -1.1, 0.1, 0.75, 18.95, { alto: 1.7, color: NE, cada: 0.16 });

  // ---------- low rear wings ----------
  caja(12.6, 18.8, 0, 3.2, 10.9, 17.4, 'ladrillo', BR);
  caja(12.55, 18.85, 3.2, 3.35, 11.05, 17.4, 'concreto', 0xa8a39a);
  caja(12.7, 21.75, 0, 3.2, 17.35, 21.7, 'ladrillo', BR);
  caja(12.65, 21.8, 3.2, 3.35, 17.35, 21.7, 'concreto', 0xa8a39a);
  caja(9.9, 21.75, 0, 3.2, 21.6, 25.4, 'ladrillo', BR);
  caja(9.9, 21.8, 3.2, 3.35, 21.6, 25.45, 'concreto', 0xa8a39a);
  vent('der', 12.4, 14.6, 0.9, 2.4, 18.8, 4, 3);
  vent('der', 18.6, 20.6, 0.9, 2.4, 21.75, 4, 3);
  vent('izq', 12.8, 15.4, 0.9, 2.4, 12.6, 4, 3);
  vent('izq', 18.0, 20.4, 0.9, 2.4, 12.7, 4, 3);
  vent('fondo', 11.6, 14.0, 0.9, 2.4, 25.4, 4, 3);
  vent('fondo', 16.6, 19.0, 0.9, 2.4, 25.4, 4, 3);

  // ---------- grey annex with rounded corner ----------
  const G = 0xa4a8ad, G2 = 0x7d8287, GT = 6.2, R = 1.5, cx = 1.7, cz = 17.1;
  caja(cx, 10.0, 0, GT, 15.6, 25.35, 'liso', G);
  caja(0.2, cx, 0, GT, cz, 25.35, 'liso', G);
  const N = 6;
  const Q = (i, r, y) => {
    const t = (Math.PI / 2) * i / N;
    return [cx - r * Math.cos(t), y, cz - r * Math.sin(t)];
  };
  const curva = (r, y0, y1, m, col) => {
    for (let i = 0; i < N; i++) cuad(Q(i, r, y0), Q(i + 1, r, y0), Q(i + 1, r, y1), Q(i, r, y1), m, col);
  };
  curva(R, 0, GT, 'liso', G);
  for (let i = 0; i < N; i += 2) cuad([cx, GT, cz], Q(i, R, GT), Q(i + 1, R, GT), Q(i + 2, R, GT), 'liso', G2);
  // panel joints
  [0.9, 1.9, 2.95, 3.6, 5.45].forEach((y) => {
    curva(R + 0.012, y, y + 0.05, 'liso', G2);
    pano('izq', cz, 25.35, y, y + 0.05, 0.188, 'liso', G2);
    pano('frente', cx, 10.0, y, y + 0.05, 15.588, 'liso', G2);
  });
  // ribbon window around the corner
  curva(R + 0.03, 3.95, 5.3, 'vidrio', 0x4a565c);
  curva(R + 0.05, 3.88, 3.96, 'metal', 0xc4c7ca);
  curva(R + 0.05, 5.28, 5.36, 'metal', 0xc4c7ca);
  const VG = { vidrio: 0x4a565c, marco: 0xc4c7ca, nx: 3, ny: 1 };
  ventana('izq', cz, 20.8, 3.9, 5.35, 0.2, VG);
  ventana('izq', 22.4, 23.8, 3.9, 5.35, 0.2, { vidrio: 0x4a565c, marco: 0xc4c7ca, nx: 2 });
  ventana('frente', cx, 3.0, 3.9, 5.35, 15.6, { vidrio: 0x4a565c, marco: 0xc4c7ca });
  ventana('frente', 4.8, 6.2, 3.9, 5.35, 15.6, { vidrio: 0x4a565c, marco: 0xc4c7ca, nx: 2 });
  ventana('frente', 7.6, 9.0, 3.9, 5.35, 15.6, { vidrio: 0x4a565c, marco: 0xc4c7ca, nx: 2 });
  ventana('frente', 2.6, 4.6, 0.9, 2.6, 15.6, { vidrio: 0x4a565c, marco: 0xe2e2de, nx: 4, ny: 3 });
  ventana('frente', 6.0, 8.2, 0.9, 2.6, 15.6, { vidrio: 0x4a565c, marco: 0xe2e2de, nx: 4, ny: 3 });
  ventana('izq', 17.6, 20.0, 0.9, 2.6, 0.2, { vidrio: 0x4a565c, marco: 0xe2e2de, nx: 4, ny: 3 });
  ventana('izq', 21.2, 22.6, 0.05, 2.6, 0.2, { vidrio: 0x39444a, marco: 0xc4c7ca, nx: 2, ny: 1 });
  ventana('fondo', 1.6, 4.2, 3.9, 5.35, 25.35, VG);
  ventana('fondo', 6.0, 8.6, 3.9, 5.35, 25.35, VG);
  ventana('fondo', 1.6, 4.2, 0.9, 2.6, 25.35, VG);
  ventana('fondo', 6.0, 8.6, 0.9, 2.6, 25.35, VG);
  ventana('der', 17.0, 19.6, 3.9, 5.35, 10.0, VG);
  // red company marks
  aviso('izq', 17.5, 19.9, 5.6, 6.0, 0.18, 'TEQUENDAMA', { fondo: G, tinta: 0xcf3328 });
  pano('izq', 23.1, 23.8, 5.85, 6.02, 0.18, 'liso', RJ);
  pano('izq', 23.36, 23.54, 5.52, 5.85, 0.18, 'liso', RJ);
  // roof railing, equipment and antennas
  const BM = { alto: 0.8, color: 0x8c9094, cada: 0.6 };
  baranda('izq', 17.2, 25.1, GT, 0.5, BM);
  baranda('frente', 1.8, 9.7, GT, 15.9, BM);
  caja(4.4, 6.4, GT, GT + 0.9, 18.6, 20.0, 'metal', 0x9a9ea1);
  caja(7.4, 8.6, GT, GT + 1.1, 21.0, 22.4, 'metal', 0xb4b7b8);
  const antena = (x, z, h) => {
    caja(x - 0.05, x + 0.05, GT, h, z - 0.05, z + 0.05, 'metal', 0x9a9ea1);
    caja(x - 0.16, x + 0.16, h - 2.4, h - 0.5, z - 0.16, z + 0.16, 'liso', 0xd2d3cd);
  };
  antena(3.4, 18.2, 10.4);
  antena(6.8, 17.6, 10.1);
  antena(8.8, 19.6, 9.6);
}
