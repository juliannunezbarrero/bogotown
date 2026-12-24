export const medidas = { ancho: 36.4, fondo: 58.0, alto: 12.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ST = 0xb8a585, BR = 0xb57c5a, DK = 0x24272a, GL = 0x1c2329, MK = 0x2b2a28;
  const GREEN = 0x79b843, BLUE = 0x2450a4, SKY = 0x5279cf, WHITE = 0xf3f4f4, GOLD = 0xa88654, ROOF = 0x85847f;
  const L = 1.1, F = 1.8, ZB = 31.65, XM = 20.8, H = 12.25;
  const tonos = [0xc9b793, 0xa18d6e, 0xbd9a68, 0xd0c4a8, 0x9c9484];
  const vent = { vidrio: GL, marco: MK, saliente: 0.05 };

  // irregular stone cladding, skipping openings
  function piedra(cara, a0, a1, y0, y1, p, huecos) {
    const nx = Math.floor((a1 - a0) / 0.8), ny = Math.floor((y1 - y0) / 0.45);
    const w = (a1 - a0) / nx, h = (y1 - y0) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const k = (i * 7 + j * 13 + i * j * 3) % 11;
      if (k > 3) continue;
      const b0 = a0 + i * w + 0.04, b1 = b0 + w * (0.55 + 0.1 * k);
      const c0 = y0 + j * h + 0.03, c1 = c0 + h * 0.85;
      let libre = true;
      for (const q of huecos) if (b1 > q[0] - 0.1 && b0 < q[1] + 0.1 && c1 > q[2] - 0.1 && c0 < q[3] + 0.1) libre = false;
      if (libre) pano(cara, b0, b1, c0, c1, p - 0.015, 'concreto', tonos[(i * 3 + j * 5) % 5]);
    }
  }
  // elliptical discs and rings on a plane facing the street
  function disco(cx, cy, r, z, color) {
    const P = (k) => [cx + r * Math.cos(k * Math.PI / 8), cy + r * Math.sin(k * Math.PI / 8), z];
    for (let k = 0; k < 16; k += 2) cuad([cx, cy, z], P(k), P(k + 1), P(k + 2), 'liso', color);
  }
  function arco(cx, cy, rx, ry, g0, g1, t0, t1, n, z, color) {
    for (let k = 0; k < n; k++) {
      const a = t0 + (t1 - t0) * k / n, b = t0 + (t1 - t0) * (k + 1) / n;
      const ga = g0 + (g1 - g0) * Math.sin(Math.PI * k / n), gb = g0 + (g1 - g0) * Math.sin(Math.PI * (k + 1) / n);
      cuad([cx + rx * Math.cos(a), cy + ry * Math.sin(a), z],
           [cx + rx * Math.cos(b), cy + ry * Math.sin(b), z],
           [cx + (rx - gb) * Math.cos(b), cy + (ry - gb * 0.6) * Math.sin(b), z],
           [cx + (rx - ga) * Math.cos(a), cy + (ry - ga * 0.6) * Math.sin(a), z], 'liso', color);
    }
  }

  // ===== STONE OFFICE BLOCK =====
  // recessed ground floor and columns
  caja(5, 17.3, 0, 2.7, 4.5, ZB, 'concreto', 0x55524d);
  caja(17.3, XM, 0, 2.7, 1.95, ZB, 'ladrillo', BR);
  for (let i = 0; i < 4; i++) ventana('frente', 5.3 + i * 3, 7.9 + i * 3, 0.2, 2.5, 4.5, { vidrio: GL, marco: MK, nx: 3 });
  for (let i = 0; i < 8; i++) ventana('izq', 5.2 + i * 3.3, 7.6 + i * 3.3, 0.9, 2.4, 5, { vidrio: GL, marco: MK, nx: 2 });
  for (let i = 0; i < 9; i++) caja(1.2, 1.75, 0, 2.7, 2.0 + i * 3.6, 2.5 + i * 3.6, 'concreto', 0x9b9485);
  for (const x of [3.4, 7.9, 12.5, 16.8]) caja(x, x + 0.45, 0, 2.7, 2.0, 2.5, 'concreto', 0x8b8478);
  cuad([L, 2.69, F], [17.3, 2.69, F], [17.3, 2.69, ZB], [L, 2.69, ZB], 'concreto', 0x6d6a64);
  pano('frente', 18.6, 20.5, 0, 2.45, 1.93, 'metal', DK);
  for (let j = 0; j < 7; j++) pano('frente', 18.6, 20.5, 0.3 + j * 0.32, 0.33 + j * 0.32, 1.91, 'metal', 0x44484b);
  pano('frente', 17.75, 18.05, 1.1, 1.7, 1.93, 'liso', 0xb3332c);

  // main volume, glazed core and side screen
  caja(3.3, XM, 2.7, 11.7, F, ZB, 'concreto', ST);
  caja(1.9, 3.3, 2.7, 11.7, 2.6, ZB, 'concreto', 0x4a4b4a);
  caja(L, 1.9, 2.7, 9.5, F, ZB, 'concreto', ST);
  caja(L, 1.9, 9.5, 10.9, 29.8, ZB, 'concreto', ST);
  caja(L, 1.9, 10.9, H, F, ZB, 'concreto', ST);
  // parapets and roof
  caja(3.3, XM, 11.7, H, F, 2.15, 'concreto', ST);
  caja(XM - 0.3, XM, 11.7, H, 2.15, ZB, 'concreto', ST);
  caja(1.9, XM - 0.3, 11.7, H, ZB - 0.3, ZB, 'concreto', ST);
  techo(1.9, XM - 0.3, 2.6, ZB - 0.3, 11.73, 'concreto', ROOF);
  caja(8, 12, 11.7, 12.6, 14, 18, 'concreto', 0xa59f92);
  caja(14.5, 16.5, 11.7, 12.5, 21, 23, 'metal', 0x9da2a4);
  caja(18.5, 19.0, H, 12.6, 1.85, 2.1, 'metal', 0x4c555a);

  // dark vertical glass slit
  ventana('frente', 1.92, 3.28, 2.75, 9.5, 2.6, { vidrio: GL, marco: MK, nx: 2, ny: 6 });
  ventana('frente', 1.92, 3.28, 9.55, 11.0, 2.6, { vidrio: 0x2b343a, marco: MK, nx: 2 });
  pano('frente', 1.9, 3.3, 11.0, 11.7, 2.57, 'liso', 0x60686b);

  // front windows
  const hf = [];
  for (let i = 0; i < 5; i++) {
    const a = 4.5 + i * 2.63;
    hf.push([a, a + 1.7, 3.9, 5.55]);
    ventana('frente', a, a + 1.7, 3.9, 5.55, F, { vidrio: GL, marco: MK, saliente: 0.05, nx: 2 });
  }
  piedra('frente', 3.35, XM - 0.05, 2.75, 6.35, F, hf);
  piedra('frente', 20.05, XM - 0.05, 6.4, 12.2, F, []);

  // left facade: 8 columns, 2 rows and the recessed ribbon
  const hl = [];
  for (let i = 0; i < 8; i++) {
    const a = 4.6 + i * 3.35;
    for (const y of [3.75, 6.7]) {
      hl.push([a, a + 2.05, y, y + 1.7]);
      ventana('izq', a, a + 2.05, y, y + 1.7, L, { vidrio: GL, marco: MK, saliente: 0.05, nx: 2 });
    }
    ventana('izq', 2.7 + i * 3.38, 6.05 + i * 3.38, 9.52, 10.88, 1.9, { vidrio: GL, marco: MK, saliente: 0.05, nx: 3 });
  }
  piedra('izq', F + 0.05, ZB - 0.05, 2.75, 9.45, L, hl);
  piedra('izq', 13, ZB - 0.05, 10.95, 12.2, L, []);
  // side sign with its logo
  aviso('izq', 3.8, 10.8, 10.98, 12.15, L - 0.03, 'Casalimpia S.A.', { fondo: ST, tinta: BLUE });
  cuad([1.05, 11.0, 12.5], [1.05, 11.0, 10.95], [1.05, 11.2, 11.0], [1.05, 12.2, 12.45], 'liso', GREEN);
  for (let k = 0; k < 12; k += 2) {
    const P = (m) => [1.03, 11.5 + 0.42 * Math.sin(m * Math.PI / 6), 11.75 + 0.42 * Math.cos(m * Math.PI / 6)];
    cuad([1.03, 11.5, 11.75], P(k), P(k + 1), P(k + 2), 'liso', BLUE);
  }
  // upper right side and back windows
  for (let i = 0; i < 6; i++) ventana('der', 6 + i * 4, 7.6 + i * 4, 9.75, 11.1, XM, vent);
  for (const y of [3.75, 6.7, 9.5]) ventana('fondo', 2.6, 5.4, y, y + 1.5, ZB, { vidrio: GL, marco: MK, nx: 2 });

  // ===== BANNER =====
  caja(3.95, 20, 6.45, 12.2, 1.68, F, 'liso', WHITE);
  pano('frente', 3.95, 4.6, 6.45, 12.2, 1.66, 'liso', 0x85c25a);
  pano('frente', 18.9, 20, 6.45, 12.2, 1.66, 'liso', SKY);
  arco(7.45, 10.7, 1.85, 1.12, 0.03, 0.5, Math.PI * 0.55, Math.PI * 1.45, 12, 1.64, GREEN);
  arco(7.45, 10.7, 1.85, 1.12, 0.03, 0.5, -Math.PI * 0.45, Math.PI * 0.6, 12, 1.64, BLUE);
  disco(7.5, 10.7, 0.78, 1.64, BLUE);
  pano('frente', 7.05, 7.95, 10.4, 10.65, 1.62, 'liso', WHITE);
  pano('frente', 7.2, 7.8, 10.65, 10.9, 1.62, 'liso', WHITE);
  pano('frente', 7.38, 7.62, 10.9, 11.15, 1.62, 'liso', WHITE);
  const bl = { fondo: WHITE, tinta: BLUE };
  aviso('frente', 9.6, 14.8, 10.6, 11.8, 1.65, 'Organización', bl);
  aviso('frente', 11.2, 15.5, 9.4, 10.55, 1.65, 'Casalimpia', bl);
  aviso('frente', 15.6, 17.1, 10.65, 11.65, 1.65, '65', { fondo: WHITE, tinta: GOLD });
  aviso('frente', 15.7, 17.1, 10.05, 10.62, 1.65, 'años', { fondo: WHITE, tinta: GOLD });
  arco(16.35, 10.8, 1.5, 1.0, 0.03, 0.1, -Math.PI * 0.8, Math.PI * 0.95, 18, 1.62, GOLD);
  const gr = { fondo: WHITE, tinta: 0x7da653 };
  aviso('frente', 6.6, 17.2, 7.85, 9.0, 1.65, 'Generando 20.000', gr);
  aviso('frente', 6.8, 17.1, 6.65, 7.8, 1.65, 'empleos directos.', gr);

  // ===== BRICK WAREHOUSE =====
  const W = 1.7, R = 36.3;
  caja(XM, R, 0, 8.7, 2.6, 55.5, 'ladrillo', BR);
  caja(XM, 27.1, 0, 9.2, W, 2.6, 'ladrillo', BR);
  caja(31.7, R, 0, 9.2, W, 2.6, 'ladrillo', BR);
  caja(27.1, 31.7, 4.5, 9.2, W, 2.6, 'ladrillo', BR);
  caja(R - 0.3, R, 8.7, 9.2, 2.6, 55.5, 'ladrillo', BR);
  caja(XM, R - 0.3, 8.7, 9.2, 55.2, 55.5, 'ladrillo', BR);
  caja(XM, R, 9.2, 9.27, W - 0.04, 2.62, 'concreto', 0x74584a);
  techo(XM, R - 0.3, 2.6, 55.2, 8.73, 'metal', 0x8c9092);
  for (let i = 0; i < 6; i++) caja(27, 32, 8.7, 8.95, 9 + i * 7, 11 + i * 7, 'liso', 0xc4cccd);
  // loading door with half-rolled shutter
  pano('frente', 27.1, 31.7, 0, 2.7, 2.57, 'liso', 0x15171a);
  caja(27.1, 31.7, 2.6, 4.5, 2.05, 2.6, 'metal', 0x2c3035);
  for (let j = 0; j < 9; j++) pano('frente', 27.1, 31.7, 2.7 + j * 0.2, 2.74 + j * 0.2, 2.03, 'metal', 0x50565b);
  cuad([27.1, 4.49, W], [31.7, 4.49, W], [31.7, 4.49, 2.6], [27.1, 4.49, 2.6], 'concreto', 0x4a4038);
  // side doors and small signs
  pano('frente', 21.4, 23.7, 0, 2.5, W - 0.02, 'metal', DK);
  for (let j = 0; j < 7; j++) pano('frente', 21.4, 23.7, 0.3 + j * 0.32, 0.33 + j * 0.32, W - 0.04, 'metal', 0x44484b);
  ventana('frente', 25.55, 26.4, 0, 2.5, W, { vidrio: GL, marco: MK });
  aviso('frente', 24.1, 25.5, 1.3, 2.55, W - 0.04, 'CASALIMPIA', { fondo: 0xdcebf5, tinta: 0x2c7fc0 });
  aviso('frente', 26.5, 27.0, 2.5, 2.95, W - 0.04, 'P', { fondo: BLUE, tinta: WHITE });
  aviso('frente', 31.75, 32.25, 2.5, 2.95, W - 0.04, 'P', { fondo: BLUE, tinta: WHITE });
  caja(34.0, 34.4, 3.05, 3.4, W - 0.15, W, 'metal', 0x8b8d8c);
  // projecting logo
  caja(28.65, 30.35, 5.9, 6.08, W - 0.2, W, 'liso', GREEN);
  caja(28.6, 28.72, 5.9, 7.7, W - 0.2, W, 'liso', GREEN);
  cuad([28.6, 5.9, 1.5], [30.35, 5.9, 1.5], [30.0, 6.3, 1.5], [28.65, 7.75, 1.5], 'liso', GREEN);
  disco(29.35, 6.65, 0.55, 1.47, BLUE);
  pano('frente', 29.1, 29.6, 6.5, 6.68, 1.45, 'liso', 0xa9c4e8);
  pano('frente', 29.22, 29.48, 6.68, 6.88, 1.45, 'liso', 0xa9c4e8);
  arco(30.1, 6.6, 0.42, 0.58, 0.1, 0.22, Math.PI * 0.25, Math.PI * 1.7, 10, 1.45, GREEN);

  // round roof drum behind the offices
  const cx = 23, cz = 34.8, r = 3;
  const D = (k, y) => [cx + r * Math.cos(k * Math.PI / 10), y, cz + r * Math.sin(k * Math.PI / 10)];
  for (let k = 0; k < 20; k++) {
    cuad(D(k, 8.7), D(k + 1, 8.7), D(k + 1, 12.1), D(k, 12.1), 'concreto', 0xa3917b);
    cuad(D(k, 12.1), D(k + 1, 12.1), D(k + 1, 12.4), D(k, 12.4), 'concreto', 0x6f6a62);
  }
  for (let k = 0; k < 20; k += 2) cuad([cx, 12.4, cz], D(k, 12.4), D(k + 1, 12.4), D(k + 2, 12.4), 'concreto', ROOF);

  // ===== LINK AND REAR BLOCK =====
  caja(6.7, XM, 0, 9.2, ZB, 42.45, 'ladrillo', BR);
  techo(6.75, XM, ZB, 42.45, 9.23, 'concreto', ROOF);
  for (let i = 0; i < 3; i++) for (const y of [0.9, 3.75, 6.7])
    ventana('izq', 32.6 + i * 3.1, 34.6 + i * 3.1, y, y + 1.6, 6.7, { vidrio: GL, marco: MK, nx: 2 });

  const HB = 12.0, ZR = 42.45;
  caja(6.4, XM, 0, HB, ZR, 56.5, 'ladrillo', BR);
  techo(6.45, XM - 0.05, ZR + 0.05, 56.45, HB + 0.03, 'concreto', ROOF);
  const A = [0.35, ZR], B = [6.4, 51.7];
  pano('frente', A[0], 6.4, 0, HB, ZR, 'ladrillo', BR);
  // oblique stone facade
  const obl = (t0, t1, y0, y1, o, mat, col) => {
    const X = (t) => A[0] + (B[0] - A[0]) * t - 0.837 * o;
    const Z = (t) => A[1] + (B[1] - A[1]) * t + 0.5475 * o;
    cuad([X(t0), y0, Z(t0)], [X(t1), y0, Z(t1)], [X(t1), y1, Z(t1)], [X(t0), y1, Z(t0)], mat, col);
  };
  obl(0, 1, 0, HB, 0, 'concreto', ST);
  cuad([A[0], HB, A[1]], [6.4, HB, ZR], [6.4, HB, B[1]], [6.3, HB, 51.547], 'concreto', ROOF);
  for (let i = 0; i < 4; i++) {
    const t = 0.08 + i * 0.225;
    for (const y of [0.8, 3.75, 6.7]) {
      obl(t - 0.008, t + 0.158, y - 0.08, y + 1.78, 0.03, 'metal', MK);
      obl(t, t + 0.15, y, y + 1.7, 0.05, 'vidrio', GL);
    }
  }
  obl(0.12, 0.95, 9.45, 10.85, 0.04, 'vidrio', GL);
  for (let i = 0; i < 7; i++) obl(0.12 + i * 0.1375, 0.127 + i * 0.1375, 9.45, 10.85, 0.06, 'metal', MK);
  for (const y of [3.75, 6.7, 9.4]) ventana('izq', 52.6, 55.4, y, y + 1.6, 6.4, { vidrio: GL, marco: MK, nx: 2 });

  // back facades
  for (let i = 0; i < 5; i++) for (const y of [0.9, 3.75, 6.7, 9.5])
    ventana('fondo', 7.3 + i * 2.7, 9 + i * 2.7, y, y + 1.6, 56.5, vent);
  for (let i = 0; i < 4; i++) ventana('fondo', 22.2 + i * 3.6, 24.4 + i * 3.6, 6.2, 7.4, 55.5, vent);
  pano('fondo', 27, 31, 0, 4, 55.53, 'metal', 0x3a3f43);
}
