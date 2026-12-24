export const medidas = { ancho: 27.0, fondo: 24.9, alto: 17.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb8755c, BR2 = 0xa8644d, BR3 = 0xc4846a, GR = 0x96938a, DK = 0x2b2a28, ROOF = 0x8d8a84;
  const GL = [0xb4bec1, 0x8e9ca2, 0xc3c8c6, 0x9fabaf, 0x7b898f];
  const B = 3.7, T = 15.1, H = 2.7, S0 = 4.5, WH = 1.6;
  const y0 = i => S0 + H * i;
  const V = (cara, a0, a1, i, p, nx, k) =>
    ventana(cara, a0, a1, y0(i), y0(i) + WH, p, { vidrio: GL[(i * 2 + k) % 5], marco: DK, nx: nx, ny: 1 });
  const G = (cara, a0, a1, b, t, p, nx, col) =>
    ventana(cara, a0, a1, b, t, p, { vidrio: col || 0x5d6b71, marco: DK, nx: nx, ny: 1 });
  const soffit = (x0, x1, z0, z1, c) =>
    cuad([x0, B, z0], [x1, B, z0], [x1, B, z1], [x0, B, z1], 'liso', c || 0x9c5a47);

  // ---------- ground floor ----------
  caja(5.15, 22.6, 0, B, 0.9, 5.4, 'ladrillo', BR);
  caja(5.15, 25.6, 0, B, 5.4, 24.6, 'ladrillo', BR);
  caja(0.25, 5.15, 0, B, 0.9, 6.05, 'ladrillo', BR);

  // ---------- upper core ----------
  caja(5.15, 25.6, B, 15.0, 0.7, 24.6, 'ladrillo', BR);
  caja(0.25, 5.15, B, 15.0, 0.9, 6.05, 'ladrillo', BR);
  // front volumes
  caja(0.25, 3.2, B, T, 0.3, 1.5, 'ladrillo', BR);
  caja(5.2, 12.2, B, T, 0, 1.5, 'ladrillo', BR);
  caja(14.8, 20.6, B, T, 0.3, 1.5, 'ladrillo', BR);
  caja(20.6, 25.7, B, T, 0, 2.2, 'ladrillo', BR);
  // right side volumes
  caja(24.5, 26.35, B, T, 2.2, 6.2, 'ladrillo', BR);
  caja(24.5, 26.45, B, T, 8.2, 15.2, 'ladrillo', BR);
  caja(24.5, 26.45, B, T, 20.2, 24.65, 'ladrillo', BR);
  // undersides
  soffit(0.25, 3.2, 0.3, 0.9);
  soffit(5.2, 12.2, 0, 0.9);
  soffit(12.2, 14.8, 0.7, 0.9);
  soffit(14.8, 20.6, 0.3, 0.9);
  soffit(20.6, 25.7, 0, 2.2);
  soffit(22.6, 26.35, 2.2, 5.4);
  soffit(20.6, 22.6, 0.6, 0.9);
  soffit(25.6, 26.35, 5.4, 6.2);
  soffit(25.6, 26.45, 8.2, 15.2);
  soffit(25.6, 26.45, 20.2, 24.65);

  // ---------- front windows ----------
  for (let i = 0; i < 4; i++) {
    V('frente', 0.9, 2.5, i, 0.3, 2, 0);
    V('frente', 3.3, 5.1, i, 0.9, 2, 1);
    V('frente', 5.2, 7.2, i, 0, 3, 2);
    V('izq', 0.05, 0.85, i, 5.2, 1, 2);
    V('frente', 9.0, 12.2, i, 0, 3, 4);
    V('der', 0.05, 0.65, i, 12.2, 1, 4);
    V('frente', 12.45, 14.6, i, 0.7, 3, 1);
    V('frente', 17.3, 19.3, i, 0.3, 3, 0);
    V('frente', 19.7, 20.2, i, 0.3, 1, 4);
    // sunken-looking strip with small windows
    ventana('frente', 21.6, 22.6, y0(i) + 0.45, y0(i) + 1.5, 0, { vidrio: GL[4], marco: DK, nx: 2, ny: 1 });
    pano('frente', 21.85, 22.35, y0(i) + 1.85, y0(i) + 2.05, -0.02, 'ladrillo', BR2);
    // stepped corner windows
    V('frente', 23.5, 25.7, i, 0, 3, 2);
    V('der', 0, 2.2, i, 25.7, 2, 2);
    V('frente', 25.74, 26.35, i, 2.2, 1, 3);
    V('der', 2.2, 4.4, i, 26.35, 3, 3);
  }
  for (let i = 0; i < 3; i++) {
    const a = y0(i) + WH, b = y0(i + 1);
    caja(12.25, 14.75, a, b, 0.64, 0.75, 'concreto', GR);
    caja(3.25, 5.15, a, b, 0.84, 0.95, 'concreto', GR);
    caja(25.5, 25.65, a, b, 6.25, 8.15, 'concreto', GR);
    caja(25.5, 25.65, a, b, 15.5, 17.45, 'concreto', GR);
    caja(25.5, 25.65, a, b, 17.95, 19.9, 'concreto', GR);
  }
  // relief edges of the small-window strip
  caja(21.2, 21.35, 4.6, 14.4, -0.06, 0.05, 'ladrillo', BR2);
  caja(22.85, 23.0, 4.6, 14.4, -0.06, 0.05, 'ladrillo', BR2);
  // low window guards on first upper floor
  const gd = { alto: 0.55, color: DK, cada: 0.16 };
  baranda('frente', 17.3, 19.3, y0(0), 0.24, gd);
  baranda('frente', 12.45, 14.6, y0(0), 0.64, gd);
  baranda('frente', 23.5, 25.7, y0(0), -0.06, gd);
  baranda('der', 0, 2.2, y0(0), 25.76, gd);
  baranda('der', 2.2, 4.4, y0(0), 26.4, gd);

  // ---------- right side windows (secondary street) ----------
  for (let i = 0; i < 4; i++) {
    V('der', 6.3, 8.1, i, 25.6, 2, 1);
    V('der', 8.2, 10.5, i, 26.45, 3, 0);
    V('frente', 25.65, 26.45, i, 8.2, 1, 0);
    V('der', 12.5, 15.2, i, 26.45, 3, 2);
    V('fondo', 25.65, 26.45, i, 15.2, 1, 2);
    V('der', 15.55, 17.4, i, 25.6, 3, 0);
    V('der', 18.0, 19.85, i, 25.6, 3, 3);
    V('der', 20.2, 23.0, i, 26.45, 3, 2);
    V('frente', 25.65, 26.45, i, 20.2, 1, 2);
  }
  baranda('der', 8.2, 10.5, y0(0), 26.5, { alto: 1.5, color: DK, cada: 0.2 });
  baranda('der', 6.3, 8.1, y0(0), 25.66, { alto: 1.5, color: DK, cada: 0.2 });
  // brick pier between recessed windows
  caja(25.5, 25.72, 4.3, 14.5, 17.48, 17.92, 'ladrillo', BR3);
  // downpipes
  caja(25.6, 25.7, 0.9, 15, 15.28, 15.38, 'metal', 0x6d4a3e);
  caja(25.6, 25.7, 0.9, 15, 6.21, 6.29, 'metal', 0x6d4a3e);
  caja(14.68, 14.78, B, 15, 0.6, 0.7, 'metal', 0x6d4a3e);
  // stepped mouldings below the recess
  caja(25.5, 25.7, 3.75, 3.87, 15.6, 19.9, 'ladrillo', BR2);
  caja(25.5, 25.7, 4.02, 4.14, 15.9, 19.6, 'ladrillo', BR2);
  // marble plaque
  pano('der', 10.9, 11.7, 4.6, 5.15, 26.47, 'liso', 0xc99a86);
  pano('frente', 12.9, 13.9, 3.85, 4.3, 0.68, 'liso', 0xcdb5a4);

  // ---------- side ground floor ----------
  caja(25.5, 25.75, 0, 0.45, 5.4, 24.6, 'ladrillo', BR2);
  caja(25.5, 25.75, 0.85, 0.97, 6.2, 24.6, 'ladrillo', BR3);
  for (let k = 0; k < 3; k++) {
    const a = [8.6, 14.6, 20.4][k], b = [14.1, 19.9, 23.9][k];
    pano('der', a, b, 0.52, 0.8, 25.62, 'liso', 0x2a201c);
    const n = Math.round((b - a) / 0.2);
    for (let j = 1; j < n; j++) {
      const z = a + (b - a) * j / n;
      pano('der', z - 0.045, z + 0.045, 0.52, 0.8, 25.65, 'ladrillo', BR);
    }
  }
  const sl = [6.6, 7.4, 9.5, 10.3, 12.4, 13.3, 15.5, 16.5, 18.8, 19.8];
  for (const z of sl) {
    pano('der', z - 0.09, z + 0.09, 1.8, 3.35, 25.62, 'liso', 0x17130f);
    caja(25.55, 25.68, 1.8, 3.35, z + 0.09, z + 0.15, 'ladrillo', BR2);
  }
  const pan = [[7.4, 9.5], [10.3, 12.4], [13.3, 15.5], [16.5, 18.8]];
  for (const q of pan) {
    const m = (q[0] + q[1]) / 2;
    caja(25.5, 25.7, 1.68, 1.8, q[0] - 0.2, q[1] + 0.2, 'ladrillo', BR3);
    caja(25.5, 25.66, 3.35, 3.45, q[0] - 0.1, q[1] + 0.1, 'ladrillo', BR2);
    caja(25.5, 25.67, 2.25, 2.85, m - 0.3, m + 0.3, 'ladrillo', BR2);
    pano('der', m - 0.15, m + 0.15, 2.4, 2.7, 25.69, 'concreto', 0x85857c);
  }
  G('der', 21.0, 23.7, 1.85, 3.4, 25.6, 2, 0x71838b);
  caja(25.5, 25.72, 1.7, 1.83, 20.8, 23.9, 'ladrillo', BR3);
  pano('der', 15.75, 16.2, 2.5, 2.85, 25.63, 'liso', 0xd8c4b4);

  // ---------- front ground floor ----------
  const slats = (a, b) => {
    pano('frente', a, b, 0, 3.4, 0.88, 'liso', 0x2a1c14);
    const n = Math.round((b - a) / 0.2);
    for (let j = 0; j < n; j++) {
      const x = a + (b - a) * (j + 0.5) / n;
      caja(x - 0.055, x + 0.055, 0, 3.4, 0.82, 0.9, 'liso', 0x7c5233);
    }
  };
  slats(2.9, 4.8);
  slats(7.2, 8.4);
  G('frente', 0.9, 2.3, 1.7, 3.2, 0.9, 2);
  G('frente', 5.3, 6.8, 1.7, 3.2, 0.9, 2);
  G('frente', 8.7, 11.8, 1.6, 3.35, 0.9, 3, 0x6f7f84);
  pano('frente', 8.85, 11.2, 1.95, 2.3, 0.84, 'vidrio', 0xc4d0d2);
  G('frente', 12.8, 13.75, 2.4, 3.3, 0.9, 2);
  G('frente', 14.2, 15.1, 2.4, 3.3, 0.9, 2, 0x8e9ca2);
  G('frente', 16.2, 18.3, 1.6, 3.4, 0.9, 2, 0x46545a);
  G('frente', 18.9, 19.5, 2.3, 3.2, 0.9, 1, 0x8e9ca2);
  G('frente', 20.0, 22.4, 2.0, 3.3, 0.9, 3, 0x7b898f);
  pano('frente', 12.5, 13.2, 1.55, 1.95, 0.88, 'liso', 0xe2d6cc);
  caja(8.6, 20.2, 0.38, 0.5, 0.78, 0.95, 'ladrillo', BR2);
  caja(8.6, 20.2, 0.95, 1.05, 0.78, 0.95, 'ladrillo', BR3);
  for (let k = 0; k < 5; k++) {
    const a = 9.0 + k * 2.2, b = a + 1.65;
    pano('frente', a, b, 0.55, 0.9, 0.88, 'liso', 0x2a201c);
    for (let j = 1; j < 9; j++) {
      const x = a + (b - a) * j / 9;
      pano('frente', x - 0.045, x + 0.045, 0.55, 0.9, 0.86, 'ladrillo', BR);
    }
  }

  // ---------- corner entrance porch ----------
  caja(22.6, 25.3, 0, 0.9, 0.6, 5.4, 'ladrillo', BR2);
  caja(25.3, 25.65, 0, 0.6, 0.6, 5.4, 'ladrillo', BR3);
  caja(25.65, 26.0, 0, 0.3, 0.6, 5.4, 'ladrillo', BR3);
  techo(22.6, 25.3, 0.6, 5.4, 0.91, 'concreto', 0xa5715d);
  const cx = 24.8, cz = 1.5, r = 0.36, N = 12;
  for (let k = 0; k < N; k++) {
    const a = k * 2 * Math.PI / N, b = (k + 1) * 2 * Math.PI / N;
    const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
    const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
    cuad([xa, 0.9, za], [xb, 0.9, zb], [xb, B, zb], [xa, B, za], 'concreto', 0xb0a797);
  }
  // wooden door and glazing inside the porch
  pano('der', 2.4, 4.4, 0.9, 3.3, 22.63, 'liso', 0x4a2a1e);
  for (let j = 0; j < 5; j++)
    caja(22.6, 22.68, 0.9, 3.3, 2.38 + j * 0.49, 2.46 + j * 0.49, 'liso', 0x65402c);
  G('frente', 23.1, 25.2, 0.95, 3.3, 5.4, 3, 0x46545a);

  // ---------- sign ----------
  aviso('frente', 21.0, 25.0, 4.08, 4.42, -0.03, 'TORRES DE BUCARICA', { fondo: BR, tinta: 0x3a2a24 });
  aviso('frente', 21.0, 24.0, 3.8, 4.04, -0.03, 'CALLE 106 Nº 21-09', { fondo: BR, tinta: 0x3a2a24 });

  // ---------- dentil courses ----------
  const dentF = (a, b, p) => {
    caja(a, b, 14.78, 14.86, p - 0.05, p + 0.05, 'ladrillo', BR2);
    const n = Math.round((b - a) / 0.3);
    for (let j = 0; j < n; j++) {
      const x = a + (b - a) * (j + 0.5) / n;
      pano('frente', x - 0.07, x + 0.07, 14.64, 14.78, p - 0.03, 'ladrillo', 0x7d4636);
    }
  };
  const dentD = (a, b, p) => {
    caja(p - 0.05, p + 0.05, 14.78, 14.86, a, b, 'ladrillo', BR2);
    const n = Math.round((b - a) / 0.3);
    for (let j = 0; j < n; j++) {
      const z = a + (b - a) * (j + 0.5) / n;
      pano('der', z - 0.07, z + 0.07, 14.64, 14.78, p + 0.03, 'ladrillo', 0x7d4636);
    }
  };
  dentF(14.8, 20.6, 0.3);
  dentF(20.6, 25.7, 0);
  dentF(12.2, 14.8, 0.7);
  dentD(0, 2.2, 25.7);
  dentD(2.2, 6.2, 26.35);
  dentD(8.2, 15.2, 26.45);
  dentD(15.2, 20.2, 25.6);
  dentD(20.2, 24.65, 26.45);

  // ---------- party walls, rear and courtyard side ----------
  for (let i = 0; i < 4; i++) {
    V('fondo', 1.6, 3.4, i, 6.05, 2, 1);
    for (let k = 0; k < 4; k++) V('izq', 8 + k * 4.2, 9.8 + k * 4.2, i, 5.15, 2, k);
    for (let k = 0; k < 4; k++) V('fondo', 7 + k * 4.2, 9 + k * 4.2, i, 24.6, 2, k + 1);
  }
  for (let k = 0; k < 3; k++) G('fondo', 7 + k * 4.2, 9 + k * 4.2, 1.6, 3, 24.6, 2);

  // ---------- roof ----------
  techo(5.2, 25.6, 0.75, 24.6, 15.02, 'concreto', ROOF);
  techo(0.25, 5.2, 0.95, 6.05, 15.02, 'concreto', ROOF);
  // parapets
  const P = 15.45;
  caja(0.25, 3.2, 15, P, 0.3, 0.5, 'ladrillo', BR);
  caja(3.2, 5.2, 15, P, 0.9, 1.1, 'ladrillo', BR);
  caja(5.2, 12.2, 15, P, 0, 0.2, 'ladrillo', BR);
  caja(5.2, 5.4, 15, P, 0.2, 1.1, 'ladrillo', BR);
  caja(0.25, 0.45, 15, P, 0.5, 6.05, 'ladrillo', BR);
  caja(0.45, 5.15, 15, P, 5.85, 6.05, 'ladrillo', BR);
  caja(5.15, 5.35, 15, P, 5.85, 24.6, 'ladrillo', BR);
  caja(5.35, 26.45, 15, P, 24.4, 24.6, 'ladrillo', BR);
  caja(25.4, 25.6, 15, 15.3, 15.2, 20.2, 'ladrillo', BR);
  caja(26.25, 26.45, 15, P, 23.4, 24.4, 'ladrillo', BR);
  caja(0.5, 0.9, 15, 16.3, 5.2, 5.6, 'ladrillo', BR2); // chimney
  // set-back rooftop rooms
  caja(10, 22.5, 15, 17.0, 6.0, 22.5, 'liso', 0xb9b2a6);
  techo(10, 22.5, 6.0, 22.5, 17.01, 'concreto', ROOF);
  G('izq', 9, 12, 15.4, 16.6, 10, 3);
  G('fondo', 13, 17, 15.4, 16.6, 22.5, 4);

  const PG = 0x9db0b6, MT = 0x3a3d3e;
  const pw = (cara, a, b, t, p, nx) =>
    ventana(cara, a, b, 15.1, t, p, { vidrio: PG, marco: MT, nx: nx, ny: 1 });
  // corner tower glass penthouse
  caja(14.9, 25.5, 15, 16.6, 0.55, 6.0, 'vidrio', PG);
  pw('frente', 14.9, 20.4, 16.6, 0.55, 6);
  pw('frente', 20.4, 25.5, 16.6, 0.55, 5);
  pw('der', 0.55, 2.4, 16.6, 25.5, 2);
  caja(25.4, 26.15, 15, 16.6, 2.4, 6.0, 'vidrio', PG);
  pw('der', 2.4, 6.0, 16.6, 26.15, 4);
  pw('fondo', 22.6, 26.15, 16.6, 6.0, 3);
  caja(14.8, 25.7, 16.6, 16.72, 0.25, 6.1, 'metal', 0x59605c);
  caja(25.7, 26.35, 16.6, 16.72, 2.2, 6.1, 'metal', 0x59605c);
  // terrace over the narrow recess
  baranda('der', 6.0, 8.3, 15.0, 25.5, { alto: 1.1, color: MT, vidrio: PG });
  // central penthouse with pale roof
  caja(22.5, 26.2, 15, 16.5, 8.3, 15.1, 'vidrio', PG);
  pw('der', 8.3, 15.1, 16.5, 26.2, 8);
  pw('frente', 22.5, 26.2, 16.5, 8.3, 3);
  pw('fondo', 22.5, 26.2, 16.5, 15.1, 3);
  caja(22.5, 26.4, 16.5, 16.62, 8.2, 15.2, 'metal', 0xd5d8d8);
  cuad([26.4, 16.62, 8.2], [26.4, 16.62, 15.2], [22.5, 17.05, 15.2], [22.5, 17.05, 8.2], 'metal', 0xdfe2e2);
  for (let k = 0; k <= 5; k++) {
    const z = 8.25 + k * 1.37;
    caja(26.3, 26.43, 16.48, 16.68, z, z + 0.06, 'metal', MT);
  }
  // dark pergola over the double recess
  cuad([26.1, 16.55, 15.2], [26.1, 16.55, 20.0], [22.5, 17.0, 20.0], [22.5, 17.0, 15.2], 'vidrio', 0x747b7e);
  for (let k = 0; k <= 8; k++) {
    const z = 15.25 + k * 0.59;
    cuad([26.1, 16.42, z], [22.5, 16.87, z], [22.5, 17.0, z], [26.1, 16.55, z], 'metal', MT);
  }
  for (let k = 0; k <= 7; k++) {
    const x = 26.05 - k * 0.48, y = 16.55 + (26.1 - x) * 0.125;
    caja(x - 0.03, x + 0.03, y - 0.13, y - 0.01, 15.2, 20.0, 'metal', MT);
  }
  for (const z of [15.3, 17.6, 19.5]) caja(25.42, 25.5, 15.0, 16.55, z, z + 0.08, 'metal', MT);
  baranda('der', 15.2, 19.7, 15.3, 25.5, { alto: 0.7, color: MT, cada: 0.6 });
  // taller glass box at the far end
  caja(22.5, 26.25, 15, 17.55, 19.7, 23.4, 'vidrio', 0xa9bcc2);
  ventana('der', 19.7, 23.4, 15.1, 17.55, 26.25, { vidrio: 0xa9bcc2, marco: MT, nx: 4, ny: 2 });
  ventana('frente', 22.5, 26.25, 15.1, 17.55, 19.7, { vidrio: 0xa9bcc2, marco: MT, nx: 3, ny: 2 });
  ventana('fondo', 22.5, 26.25, 15.1, 17.55, 23.4, { vidrio: 0xa9bcc2, marco: MT, nx: 3, ny: 2 });
  caja(22.4, 26.45, 17.55, 17.68, 19.4, 23.6, 'metal', 0x4b4f50);
  // pergola on the main facade, left of the glass penthouse
  caja(11.6, 14.9, 15, 16.5, 1.2, 6.0, 'vidrio', PG);
  pw('frente', 11.6, 14.9, 16.5, 1.2, 4);
  pw('izq', 1.2, 6.0, 16.5, 11.6, 4);
  inclinado(9.8, 14.9, 16.5, 0.4, 17.0, 6.0, 'metal', 0x4b4f50);
  cuad([9.8, 16.44, 0.4], [14.9, 16.44, 0.4], [14.9, 16.94, 6.0], [9.8, 16.94, 6.0], 'metal', 0x4b4f50);
  caja(9.8, 14.9, 16.42, 16.54, 0.36, 0.44, 'metal', MT);
  caja(9.9, 9.98, 15, 16.5, 0.4, 0.48, 'metal', MT);
  caja(12.1, 12.18, 15, 16.5, 0.4, 0.48, 'metal', MT);
}
