export const medidas = { ancho: 9.8, fondo: 33.3, alto: 10.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8664a, LAD2 = 0x96593f, PIE = 0xb9a57e, MORT = 0x8f7f62;
  const BLA = 0xe6e3da, ROJO = 0xc8323a, AZUL = 0x2b62a8, NEG = 0x1d1c1e;
  const TEJA = 0x77706a, OXI = 0x5b4a40, ORO = 0xc79a45;
  const F = 3.75;          // street facade plane (set back inside the lot)
  const B = 4.0;           // plane at the bottom of the recesses
  const X0 = 0.05, XM = 3.62, X1 = 6.3, H = 6.9;

  // ---------- main volume ----------
  caja(X0, X1, 0, H, B, 12, 'ladrillo', LAD);

  // brick skin with openings
  caja(X0, XM, 0, 0.9, F, B, 'ladrillo', LAD);
  caja(X0, 0.65, 0.9, 3.3, F, B, 'ladrillo', LAD);
  caja(0.65, 1.27, 0.9, 1.7, F, B, 'ladrillo', LAD);
  caja(2.95, 3.42, 0.9, 1.7, F, B, 'ladrillo', LAD);
  caja(3.42, XM, 0.9, 3.3, F, B, 'ladrillo', LAD);
  caja(X0, XM, 3.3, 4.95, F, B, 'ladrillo', LAD);
  caja(X0, 0.7, 4.95, 6.2, F, B, 'ladrillo', LAD);
  caja(3.5, XM, 4.95, 6.2, F, B, 'ladrillo', LAD);
  caja(X0, XM, 6.2, H, F, B, 'ladrillo', LAD);

  // stone skin with the service door opening
  const DX0 = 4.87, DX1 = 6.08, DY0 = 0.4, DY1 = 2.8;
  caja(XM, DX0, 0, H, F, B, 'concreto', MORT);
  caja(DX1, X1, 0, H, F, B, 'concreto', MORT);
  caja(DX0, DX1, 0, DY0, F, B, 'concreto', MORT);
  caja(DX0, DX1, DY1, H, F, B, 'concreto', MORT);

  // irregular flagstones
  const tonos = [0xc4b087, 0xb59d70, 0xcdbd98, 0xa98f64, 0xbda981, 0xd0bf94];
  const nx = 7, ny = 18;
  const punto = (i, j) => {
    const bx = XM + (X1 - XM) * i / nx, by = H * j / ny;
    const dx = (i === 0 || i === nx) ? 0 : 0.11 * Math.sin(i * 12.9 + j * 7.3);
    const dy = (j === 0 || j === ny) ? 0 : 0.11 * Math.sin(i * 5.7 + j * 11.1);
    return [bx + dx, by + dy];
  };
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const q = [punto(i, j), punto(i + 1, j), punto(i + 1, j + 1), punto(i, j + 1)];
    const xs = q.map(p => p[0]), ys = q.map(p => p[1]);
    if (Math.max(...xs) > DX0 && Math.min(...xs) < DX1 && Math.max(...ys) > DY0 && Math.min(...ys) < DY1) continue;
    const cx = (xs[0] + xs[1] + xs[2] + xs[3]) / 4, cy = (ys[0] + ys[1] + ys[2] + ys[3]) / 4;
    const v = q.map(p => [cx + (p[0] - cx) * 0.92, cy + (p[1] - cy) * 0.92, F - 0.012]);
    cuad(v[0], v[1], v[2], v[3], 'concreto', tonos[(i * 5 + j * 7 + i * j) % 6]);
  }

  // ---------- upper window: 8 lights with security bars ----------
  ventana('frente', 0.7, 3.5, 4.95, 6.2, F + 0.14, {vidrio: 0x3c464b, marco: 0xc9c6bb, grosor: 0.05, saliente: 0.05, nx: 8, ny: 1});
  for (let i = 1; i < 16; i++) {
    const x = 0.7 + 2.8 * i / 16;
    caja(x - 0.01, x + 0.01, 4.95, 6.2, F + 0.02, F + 0.04, 'metal', 0x4a4845);
  }
  for (const y of [5.25, 5.85]) caja(0.7, 3.5, y, y + 0.025, F + 0.02, F + 0.045, 'metal', 0x4a4845);
  caja(0.62, 3.58, 4.85, 4.95, F - 0.1, F + 0.15, 'concreto', 0xb7a888);

  // ---------- shop entrance ----------
  ventana('frente', 0.65, 1.27, 1.7, 3.3, F + 0.14, {vidrio: 0x39443f, marco: 0x5c4a35, grosor: 0.05, nx: 2, ny: 4});
  ventana('frente', 2.95, 3.42, 1.7, 3.3, F + 0.14, {vidrio: 0x39443f, marco: 0x5c4a35, grosor: 0.05, nx: 2, ny: 4});
  caja(0.58, 1.27, 1.62, 1.72, F - 0.12, F + 0.1, 'liso', 0xa83a3a);
  caja(2.95, 3.5, 1.62, 1.72, F - 0.12, F + 0.1, 'liso', 0xa83a3a);
  aviso('frente', 0.85, 1.1, 1.8, 2.02, F + 0.06, 'ABIERTO', {fondo: 0x2f62b5, tinta: 0xffffff});
  ventana('frente', 1.27, 2.95, 1.85, 3.3, F + 0.16, {vidrio: 0x2c2a26, marco: ORO, grosor: 0.06, nx: 2, ny: 1});
  caja(1.27, 2.95, 0.9, 1.85, F + 0.1, B, 'metal', 0x858681);
  aviso('frente', 1.32, 2.9, 0.98, 1.8, F + 0.09, 'WCOK', {fondo: 0x7b7d7b, tinta: 0xd6d7d2});
  // golden honeycomb grille
  const hr = 0.135, hz = F + 0.09;
  for (let c = 0; c < 7; c++) for (let r = 0; r < 5; r++) {
    const cx = 1.48 + c * 0.21, cy = 2.02 + r * 0.243 + (c % 2) * 0.12;
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3, b = (k + 1) * Math.PI / 3, e = hr - 0.035;
      cuad([cx + hr * Math.cos(a), cy + hr * Math.sin(a), hz], [cx + hr * Math.cos(b), cy + hr * Math.sin(b), hz],
           [cx + e * Math.cos(b), cy + e * Math.sin(b), hz], [cx + e * Math.cos(a), cy + e * Math.sin(a), hz], 'metal', ORO);
    }
  }
  caja(2.09, 2.13, 0.9, 3.3, F + 0.06, B, 'metal', 0x8b6a35);

  // brick steps
  for (let s = 0; s < 5; s++) {
    const z = 2.35 + s * 0.28;
    caja(1.3, 3.75, s * 0.18, (s + 1) * 0.18 - 0.05, z, F, 'ladrillo', 0x8a5444);
    caja(1.28, 3.77, (s + 1) * 0.18 - 0.05, (s + 1) * 0.18, z - 0.03, F, 'concreto', 0x9c7566);
  }
  // handrail
  caja(3.78, 3.82, 0, 0.95, 2.4, 2.44, 'metal', 0x8d9092);
  caja(3.78, 3.82, 0, 1.8, F - 0.05, F, 'metal', 0x8d9092);
  cuad([3.8, 0.89, 2.42], [3.8, 0.95, 2.42], [3.8, 1.8, F], [3.8, 1.74, F], 'metal', 0x8d9092);

  // ---------- main sign ----------
  const estrella = (cx, cy, r, z, color) => {
    for (let k = 0; k < 5; k++) {
      const a = Math.PI / 2 + k * 2 * Math.PI / 5, d = Math.PI / 5, q = r * 0.45;
      cuad([cx, cy, z], [cx + q * Math.cos(a - d), cy + q * Math.sin(a - d), z],
           [cx + r * Math.cos(a), cy + r * Math.sin(a), z], [cx + q * Math.cos(a + d), cy + q * Math.sin(a + d), z], 'liso', color);
    }
  };
  caja(0.4, 3.6, 3.38, 4.42, F - 0.16, F, 'metal', 0x4f86bd);
  pano('frente', 0.46, 3.54, 3.44, 4.36, F - 0.165, 'liso', 0xd9dde0);
  aviso('frente', 0.5, 1.5, 3.62, 4.3, F - 0.175, 'SURTI', {fondo: 0xd9dde0, tinta: ROJO});
  aviso('frente', 2.25, 3.5, 3.62, 4.3, F - 0.175, 'AVES · 22', {fondo: 0xd9dde0, tinta: ROJO});
  pano('frente', 0.46, 3.54, 3.44, 3.58, F - 0.175, 'liso', AZUL);
  aviso('frente', 2.3, 3.45, 3.45, 3.57, F - 0.185, 'LO MEJOR DEL POLLO', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 0.5, 0.85, 3.46, 3.6, F - 0.185, '1980', {fondo: 0xf0c330, tinta: 0x3a3a20});
  estrella(1.87, 3.93, 0.44, F - 0.19, 0x1f4f9c);
  estrella(1.87, 3.93, 0.34, F - 0.2, 0x3f86cf);
  pano('frente', 1.78, 1.96, 3.82, 4.1, F - 0.21, 'liso', 0xf3efe4);
  pano('frente', 1.8, 1.94, 4.1, 4.2, F - 0.21, 'liso', ROJO);
  pano('frente', 1.83, 1.91, 3.93, 3.99, F - 0.215, 'liso', 0xf0b52c);

  // ---------- menu board ----------
  const M0 = 4.1, M1 = 6.12, mz = F - 0.1;
  caja(M0, M1, 3.7, 6.05, mz, F, 'liso', 0xe9ebe6);
  pano('frente', M0, M1, 5.98, 6.05, mz - 0.006, 'liso', 0x4f9ccb);
  aviso('frente', M0 + 0.1, 4.82, 5.7, 5.97, mz - 0.01, 'SURTI', {fondo: 0xe9ebe6, tinta: ROJO});
  aviso('frente', 5.2, M1 - 0.08, 5.7, 5.97, mz - 0.01, 'AVES · 22', {fondo: 0xe9ebe6, tinta: ROJO});
  estrella(5.0, 5.83, 0.16, mz - 0.015, 0x2a66b4);
  aviso('frente', 4.6, 5.6, 5.5, 5.64, mz - 0.01, 'PLATOS A LA CARTA', {fondo: 0xd9772b, tinta: 0xffffff});
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
    const x = M0 + 0.18 + c * 0.44, y = 4.38 + r * 0.28;
    cuad([x, y + 0.07, mz - 0.01], [x + 0.08, y, mz - 0.01], [x + 0.32, y + 0.05, mz - 0.01], [x + 0.24, y + 0.15, mz - 0.01],
         'liso', [0xd9b23c, 0x7da03f, 0xb9803a, 0xe0c860][(r + c * 3) % 4]);
    pano('frente', x + 0.04, x + 0.3, y + 0.18, y + 0.205, mz - 0.01, 'liso', 0xb8453c);
  }
  for (let k = 0; k < 4; k++) pano('frente', M0 + 0.1, 4.78, 3.98 + k * 0.08, 4.02 + k * 0.08, mz - 0.01, 'liso', 0x5d9a48);
  aviso('frente', 4.9, M1 - 0.04, 4.02, 4.2, mz - 0.01, 'DOMICILIOS', {fondo: ROJO, tinta: 0xf5dc50});
  aviso('frente', 4.9, M1 - 0.04, 3.76, 4.02, mz - 0.01, '217 9025', {fondo: ROJO, tinta: 0xffffff});
  pano('frente', M0, 4.9, 3.76, 3.86, mz - 0.01, 'liso', ROJO);

  // ---------- service door, canopy, meter ----------
  caja(DX0, DX1, DY0, DY1, F + 0.15, B, 'metal', 0x9b8c70);
  for (let i = 0; i <= 8; i++) {
    const x = DX0 + 0.02 + i * (DX1 - DX0 - 0.07) / 8;
    caja(x, x + 0.03, DY0, DY1, F + 0.11, F + 0.15, 'metal', i % 4 === 0 ? 0x5d4a38 : 0x86775d);
  }
  aviso('frente', 5.0, 5.95, 1.9, 2.35, F + 0.1, 'BESOK', {fondo: 0x9b8c70, tinta: NEG});
  aviso('frente', 5.0, 5.95, 0.75, 1.35, F + 0.1, 'OSOM', {fondo: 0x9b8c70, tinta: NEG});
  caja(4.8, 6.25, 0, 0.2, F - 0.5, F, 'concreto', 0xb0a386);
  caja(4.85, 6.2, 0.2, 0.4, F - 0.25, F, 'concreto', 0xb0a386);
  caja(4.4, 6.28, 3.2, 3.34, F - 0.55, F, 'liso', 0x7d3630);
  caja(4.4, 6.28, 3.34, 3.38, F - 0.58, F, 'metal', 0x55433c);
  caja(4.12, 4.42, 1.35, 1.95, F - 0.14, F, 'metal', 0x8f9492);
  caja(4.24, 4.29, 0, 1.35, F - 0.07, F, 'metal', 0x6e9a90);
  caja(4.24, 4.29, 1.95, 3.6, F - 0.07, F, 'metal', 0x6e9a90);

  // graffiti on the masonry
  aviso('frente', 0.12, 0.6, 2.75, 3.05, F - 0.01, 'T.BOY', {fondo: LAD2, tinta: NEG});
  aviso('frente', 0.12, 0.6, 2.4, 2.7, F - 0.01, 'ROOS', {fondo: LAD2, tinta: NEG});
  aviso('frente', 0.14, 0.6, 1.8, 2.1, F - 0.01, 'VAB', {fondo: 0xc9c7c4, tinta: NEG});
  aviso('frente', 0.15, 1.15, 0.2, 1.3, F - 0.01, 'GOS', {fondo: 0x6e5a52, tinta: 0xb9b6b2});
  aviso('frente', 3.72, 4.1, 2.35, 2.65, F - 0.02, 'SK', {fondo: PIE, tinta: 0x3aa3ad});

  // left downpipes
  caja(X0, 0.13, 0, H, F - 0.08, F, 'metal', BLA);

  // ---------- roof ----------
  caja(0.02, 6.42, 6.8, 6.92, 3.32, F, 'metal', 0x4d4844);
  caja(0.02, 6.42, 6.88, 6.98, 3.26, 3.36, 'metal', 0x3f3b39);
  for (let i = 0; i < 32; i++) {
    const x = 0.04 + i * 0.2;
    caja(x, x + 0.11, 6.95, 7.04, 3.28, 3.6, 'concreto', i % 3 ? TEJA : 0x8b8178);
  }
  const RZ = 8, RY = 7.7;
  inclinado(0.02, 6.42, 6.98, 3.32, RY, RZ, 'concreto', TEJA);
  inclinado(0.02, 6.42, RY, RZ, 6.92, 12.05, 'concreto', TEJA);
  for (let i = 0; i < 32; i++) {
    const x = 0.04 + i * 0.2;
    cuad([x, 7.01, 3.32], [x + 0.09, 7.01, 3.32], [x + 0.09, RY + 0.03, RZ], [x, RY + 0.03, RZ], 'concreto', 0x8d847b);
    cuad([x, RY + 0.03, RZ], [x + 0.09, RY + 0.03, RZ], [x + 0.09, 6.95, 12.05], [x, 6.95, 12.05], 'concreto', 0x8d847b);
  }
  for (const x of [X0, X1]) cuad([x, H, F], [x, 7.04, F], [x, RY, RZ], [x, H, 12], 'ladrillo', LAD);

  // tall metal flue
  caja(2.8, 3.12, 6.95, 10.4, 6, 6.32, 'metal', OXI);
  for (const y of [8.1, 9.2]) caja(2.77, 3.15, y, y + 0.06, 5.97, 6.35, 'metal', 0x463a34);
  caja(2.74, 3.18, 10.35, 10.45, 5.94, 6.38, 'metal', 0x463a34);
  caja(2.64, 3.28, 10.45, 10.65, 5.84, 6.48, 'metal', 0x4b4240);
  // small brick chimney
  caja(0.2, 0.85, 6.95, 8.1, 6.6, 7.2, 'ladrillo', LAD);
  caja(0.13, 0.92, 8.1, 8.22, 6.53, 7.27, 'ladrillo', LAD2);

  // ---------- right side of the main volume ----------
  ventana('der', 6.5, 7.6, 4.85, 6.05, X1, {vidrio: 0x47525a, marco: 0xc9c6bb, nx: 3, ny: 2});
  caja(X1, X1 + 0.09, 4.75, 4.85, 6.4, 7.7, 'concreto', 0xb7a888);
  ventana('der', 9.3, 10.4, 4.85, 6.05, X1, {vidrio: 0x47525a, marco: 0xc9c6bb, nx: 3, ny: 2});
  ventana('der', 7.2, 8.8, 1.1, 2.4, X1, {vidrio: 0x39443f, marco: 0x5c4a35, nx: 3, ny: 1});
  caja(X1, X1 + 0.08, 0, 6.85, 3.95, 4.03, 'metal', 0xb9b5aa);

  // ---------- rear volumes ----------
  const R1 = 24, RF = 32.9;
  caja(0.7, 9.7, 0, 6.2, 12, R1, 'ladrillo', LAD);
  caja(0.7, 9.7, 6.2, 6.5, 12, 12.18, 'ladrillo', LAD2);
  caja(0.7, 9.7, 6.2, 6.5, R1 - 0.18, R1, 'ladrillo', LAD2);
  caja(0.7, 0.88, 6.2, 6.5, 12.18, R1 - 0.18, 'ladrillo', LAD2);
  caja(9.52, 9.7, 6.2, 6.5, 12.18, R1 - 0.18, 'ladrillo', LAD2);
  techo(0.88, 9.52, 12.18, R1 - 0.18, 6.22, 'concreto', 0x85807a);
  caja(1.05, 9.7, 0, 3.2, R1, RF, 'ladrillo', LAD2);
  inclinado(1.05, 9.7, 3.55, R1, 3.22, RF, 'concreto', TEJA);
  for (const x of [1.05, 9.7]) cuad([x, 3.2, R1], [x, 3.55, R1], [x, 3.22, RF], [x, 3.2, RF], 'ladrillo', LAD2);
  ventana('frente', 7.6, 9.1, 4.0, 5.3, 12, {vidrio: 0x47525a, marco: 0xc9c6bb, nx: 3, ny: 1});
  ventana('frente', 7.6, 9.1, 0.9, 2.4, 12, {vidrio: 0x39443f, marco: 0x5c4a35, nx: 3, ny: 1});
  rejilla(1.4, 9.3, 3.9, 5.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, R1, {vidrio: 0x47525a, marco: 0xc9c6bb, nx: 3, ny: 1});
  }, {margenX: 0.35, margenY: 0.05});
  ventana('fondo', 2, 4, 1, 2.3, RF, {vidrio: 0x47525a, marco: 0xc9c6bb, nx: 3, ny: 1});
  caja(6.4, 7.35, 0, 2.2, RF, RF + 0.06, 'metal', 0x6a5a48);
  // side flue against the rear wing
  caja(6.75, 7.05, 0, 7.1, 11.7, 12, 'metal', 0x73777a);
  caja(6.65, 7.15, 7.1, 7.22, 11.6, 12.1, 'metal', 0x3d3d40);

  // ---------- fenced side yard inside the lot ----------
  caja(6.3, 6.52, 0, 0.5, 0.45, B, 'concreto', 0x8d8776);
  caja(6.42, 6.95, 0, 0.95, 0.03, 0.5, 'concreto', 0xa0957a);
  caja(6.95, 9.72, 0, 0.12, 0.1, 0.35, 'concreto', 0x8d8776);
  baranda('der', 0.45, F + 0.1, 0.5, 6.42, {alto: 2.15, color: NEG, cada: 0.16});
  baranda('frente', 6.9, 9.7, 0.12, 0.22, {alto: 2.55, color: NEG, cada: 0.16});
  caja(6.6, 6.68, 0.9, 3.7, 0.2, 0.28, 'metal', NEG);
  caja(9.62, 9.7, 0, 3.7, 0.2, 0.28, 'metal', NEG);
  // yellow banner on the side fence, facing the shop forecourt
  caja(6.34, 6.4, 1.45, 2.45, 0.7, 3.5, 'liso', 0xc9b93c);
  caja(6.36, 6.46, 1.9, 1.96, 0.7, 3.5, 'metal', NEG);
  for (let i = 0; i < 8; i++) {
    const z = 0.8 + i * 0.33;
    pano('izq', z, z + 0.24, 1.58 + (i % 2) * 0.1, 2.2 + (i % 3) * 0.07, 6.33, 'liso', [0x5f7f35, 0xe0d060, 0x4b5a4a][i % 3]);
  }
  // steakhouse sign over the gate
  caja(6.5, 9.74, 2.6, 3.85, 0.08, 0.24, 'liso', 0x9c2430);
  aviso('frente', 6.7, 9.54, 2.85, 3.65, 0.07, 'Cuernavaca', {fondo: 0xcfcac6, tinta: 0xa3202c});
  for (const m of [[6.75, 3.4], [7.5, 2.88], [8.5, 3.45], [9.2, 2.95]])
    cuad([m[0], m[1] + 0.08, 0.06], [m[0] + 0.12, m[1], 0.06], [m[0] + 0.3, m[1] + 0.07, 0.06], [m[0] + 0.16, m[1] + 0.18, 0.06], 'liso', NEG);
}
