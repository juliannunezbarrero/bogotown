export const medidas = { ancho: 10.0, fondo: 24.7, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e3, BLANCO2 = 0xd6d4cd, GRIS = 0xa9a69f, ROJO = 0xd3222a, AZUL = 0x1f4fc0;
  const NEGRO = 0x222325, MARCO = 0xe4e4e0, VID = 0x71828c, OSC = 0x2f383d;
  const X0 = 0.05, X1 = 9.65, ZF = 1.0, ZM = 16.6, ZB = 24.5, XB = 4.3, HR = 5.9;

  // ---- main volumes ----
  caja(X0, X1, 0, HR, ZF, ZM, 'liso', BLANCO);
  caja(X0, XB, 0, HR, ZM, ZB, 'liso', BLANCO2);

  // ---- front frame: side piers, floor slab, soffit and sign fascia ----
  caja(X0, 0.35, 0, 5.6, 0.12, ZF, 'liso', BLANCO);
  caja(9.4, X1, 0, 5.6, 0.12, ZF, 'liso', BLANCO);
  caja(0.35, 9.4, 2.95, 3.78, 0.12, ZF, 'liso', BLANCO);
  caja(X0, X1, 5.55, HR, 0.12, ZF, 'liso', BLANCO);
  caja(X0, X1, HR, 6.6, 0.12, 0.4, 'liso', BLANCO);
  caja(X0, X1, 6.6, 6.68, 0.06, 0.46, 'liso', BLANCO2);
  caja(X0, X1, 5.5, 5.57, 0.06, 0.3, 'liso', BLANCO2);

  // fascia lettering
  aviso('frente', 1.0, 5.7, 5.72, 6.5, 0.09, 'QUIROTERAPIA', {fondo: BLANCO, tinta: AZUL});
  aviso('frente', 5.85, 9.0, 5.72, 6.5, 0.09, 'Roy Ramírez', {fondo: BLANCO, tinta: AZUL});

  // ---- upper floor: three recessed windows ----
  const VY0 = 3.9, VY1 = 5.45;
  ventana('frente', 0.5, 2.25, VY0, VY1, ZF, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 2.8, 6.05, VY0, VY1, ZF, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 6.55, 9.3, VY0, VY1, ZF, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(0.35, 9.4, 3.78, 3.86, 0.8, ZF, 'liso', BLANCO2);

  // window posters
  const PZ = 0.93;
  pano('frente', 0.65, 2.1, 4.3, 5.3, PZ, 'liso', 0xc98a68);
  pano('frente', 0.85, 1.5, 4.5, 5.15, PZ - 0.01, 'liso', 0xe6c7a6);
  aviso('frente', 0.65, 2.1, 4.02, 4.3, PZ, '8528750', {fondo: 0x3d78b8, tinta: 0xffffff});
  pano('frente', 3.05, 5.9, 4.05, 5.05, PZ, 'liso', 0xd5e2e8);
  aviso('frente', 3.05, 5.9, 5.05, 5.33, PZ, 'CENTRO HOLÍSTICO DE SANACIÓN', {fondo: 0xe6edf0, tinta: 0x24508f});
  for (let i = 0; i < 5; i++) {
    pano('frente', 3.15, 3.8, 4.88 - i * 0.15, 4.95 - i * 0.15, PZ - 0.01, 'liso', 0x3f78b5);
  }
  pano('frente', 3.95, 4.4, 4.25, 4.95, PZ - 0.01, 'liso', 0xd9a47c);
  pano('frente', 4.5, 4.95, 4.25, 4.95, PZ - 0.01, 'liso', 0x86b27a);
  pano('frente', 5.1, 5.35, 4.3, 4.95, PZ - 0.01, 'liso', 0x3a69ad);
  pano('frente', 5.5, 5.75, 4.3, 4.95, PZ - 0.01, 'liso', 0xc9685a);
  aviso('frente', 4.6, 5.9, 4.05, 4.22, PZ - 0.01, 'CITAS', {fondo: 0xe6edf0, tinta: 0x24508f});
  pano('frente', 6.8, 9.05, 4.05, 5.0, PZ, 'liso', 0xb9cbd6);
  aviso('frente', 6.8, 9.05, 5.0, 5.32, PZ, 'Quiropraxia', {fondo: 0xd99a8c, tinta: 0xc02a2a});
  for (let i = 0; i < 5; i++) {
    pano('frente', 6.95, 8.1, 4.83 - i * 0.15, 4.9 - i * 0.15, PZ - 0.01, 'liso', 0x3f78b5);
  }
  pano('frente', 8.25, 8.95, 4.2, 4.9, PZ - 0.01, 'liso', 0xe2cdbb);

  // ---- red OXXO canopy ----
  caja(1.95, X1, 2.8, 3.68, -0.5, 0.12, 'liso', ROJO);
  caja(1.95, X1, 2.74, 2.8, -0.52, 0.12, 'metal', 0xb51a22);
  aviso('frente', 3.4, 5.0, 2.92, 3.56, -0.53, 'OXXO', {fondo: ROJO, tinta: 0xffffff});
  pano('frente', 3.4, 5.0, 3.56, 3.61, -0.53, 'liso', 0xf2b632);
  pano('frente', 3.4, 5.0, 2.87, 2.92, -0.53, 'liso', 0xf2b632);
  // small hanging OXXO sign
  caja(2.05, 3.05, 2.3, 2.76, -0.42, -0.32, 'liso', ROJO);
  aviso('frente', 2.1, 3.0, 2.35, 2.71, -0.44, 'OXXO', {fondo: ROJO, tinta: 0xffffff});

  // ---- round blue sign ----
  const cx = 1.08, cy = 3.3, r = 0.76, N = 24, zs = -0.02;
  const P = (i, rr, z) => {
    const a = i * Math.PI * 2 / N;
    return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, z];
  };
  for (let i = 0; i < N; i += 2) {
    cuad([cx, cy, zs], P(i, r, zs), P(i + 1, r, zs), P(i + 2, r, zs), 'liso', AZUL);
  }
  for (let i = 0; i < N; i++) {
    cuad(P(i, r, zs), P(i + 1, r, zs), P(i + 1, r, 0.13), P(i, r, 0.13), 'liso', 0x173c96);
  }
  pano('frente', 0.98, 1.18, 3.62, 3.88, zs - 0.015, 'liso', 0xe8eefb);
  aviso('frente', 0.65, 1.51, 3.42, 3.58, zs - 0.015, 'Roy Ramírez', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 0.39, 1.77, 3.18, 3.4, zs - 0.015, 'QUIROTERAPIA', {fondo: AZUL, tinta: 0xffffff});
  for (let i = 0; i < 3; i++) {
    pano('frente', 0.66 + i * 0.07, 1.5 - i * 0.07, 3.03 - i * 0.13, 3.08 - i * 0.13, zs - 0.015, 'liso', 0xc9d6f5);
  }

  // ---- ground floor, recessed ----
  caja(1.85, 2.1, 0, 2.95, 0.12, ZF, 'liso', BLANCO);
  // stair door to upper floor, with bars
  ventana('frente', 0.6, 1.65, 0.08, 2.5, ZF, {vidrio: OSC, marco: NEGRO, nx: 2, ny: 3});
  for (let i = 0; i < 6; i++) {
    const x = 0.72 + i * 0.155;
    caja(x, x + 0.03, 0.1, 2.45, 0.93, ZF, 'metal', NEGRO);
  }
  // shop entrance
  ventana('frente', 2.3, 3.1, 0.08, 2.7, ZF, {vidrio: OSC, marco: 0x8d9092, nx: 1, ny: 2});
  ventana('frente', 3.1, 4.75, 0.08, 2.7, ZF, {vidrio: 0x56656c, marco: 0x8d9092, nx: 2, ny: 1});
  caja(3.8, 3.84, 0.9, 1.5, 0.88, ZF, 'metal', 0xcfd2d3);
  caja(4.01, 4.05, 0.9, 1.5, 0.88, ZF, 'metal', 0xcfd2d3);
  caja(4.8, 5.0, 0, 2.95, 0.7, ZF, 'liso', ROJO);
  // shop window with advertising posters
  ventana('frente', 5.1, 9.3, 0.5, 2.7, ZF, {vidrio: VID, marco: 0x8d9092, nx: 4, ny: 1});
  caja(5.0, 9.4, 0, 0.48, 0.9, ZF, 'liso', 0x9c3029);
  const fondoP = [0xb3262b, 0xe0a43a, 0xc8392f, 0x6f9a48];
  const figP = [0x6d3a2a, 0xd9694a, 0xf0c75a, 0xe8d9b8];
  for (let i = 0; i < 4; i++) {
    const a = 5.22 + i * 1.03;
    pano('frente', a, a + 0.86, 0.75, 2.35, PZ, 'liso', fondoP[i]);
    pano('frente', a + 0.2, a + 0.66, 1.15, 1.95, PZ - 0.01, 'liso', figP[i]);
    pano('frente', a + 0.1, a + 0.76, 0.88, 1.0, PZ - 0.01, 'liso', 0xf4ede0);
  }
  // threshold
  caja(0.35, 9.4, 0, 0.06, 0.12, ZF, 'concreto', GRIS);

  // ---- roof ----
  techo(X0 + 0.15, X1 - 0.15, ZF, ZM - 0.15, HR + 0.02, 'concreto', 0x99968f);
  techo(X0 + 0.15, XB - 0.15, ZM, ZB - 0.15, HR + 0.02, 'concreto', 0x8f8c86);
  caja(X0, X0 + 0.15, HR, 6.25, 0.4, ZB, 'liso', BLANCO2);
  caja(X1 - 0.15, X1, HR, 6.25, 0.4, ZM, 'liso', BLANCO2);
  caja(XB, X1 - 0.15, HR, 6.25, ZM - 0.15, ZM, 'liso', BLANCO2);
  caja(XB - 0.15, XB, HR, 6.25, ZM, ZB, 'liso', BLANCO2);
  caja(X0 + 0.15, XB - 0.15, HR, 6.25, ZB - 0.15, ZB, 'liso', BLANCO2);
  // skylight over the middle of the plan
  caja(3.6, 6.0, HR, 6.2, 9, 12, 'liso', BLANCO2);
  techo(3.7, 5.9, 9.1, 11.9, 6.22, 'vidrio', 0x7d929c);

  // black water tank, right side
  caja(7.6, 9.0, HR, 6.2, 2.5, 3.9, 'concreto', GRIS);
  const tx = 8.3, tz = 3.2, M = 14;
  const T = (i, rr, y) => {
    const a = i * Math.PI * 2 / M;
    return [tx + Math.cos(a) * rr, y, tz + Math.sin(a) * rr];
  };
  for (let i = 0; i < M; i++) {
    cuad(T(i, 0.52, 6.2), T(i + 1, 0.52, 6.2), T(i + 1, 0.64, 7.1), T(i, 0.64, 7.1), 'liso', 0x27282a);
    cuad(T(i, 0.68, 7.1), T(i + 1, 0.68, 7.1), T(i + 1, 0.68, 7.2), T(i, 0.68, 7.2), 'liso', 0x1c1d1f);
    cuad(T(i, 0.68, 7.2), T(i + 1, 0.68, 7.2), T(i + 1, 0.2, 7.38), T(i, 0.2, 7.38), 'liso', 0x303133);
  }
  for (let i = 0; i < M; i += 2) {
    cuad([tx, 7.38, tz], T(i, 0.2, 7.38), T(i + 1, 0.2, 7.38), T(i + 2, 0.2, 7.38), 'liso', 0x303133);
  }

  // ---- rear facades (inferred) ----
  rejilla(4.8, 9.3, 3.9, 5.3, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZM, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 5.1, 6.1, 0.08, 2.3, ZM, {vidrio: OSC, marco: 0x8d9092, ny: 2});
  ventana('fondo', 6.8, 9.0, 1.0, 2.3, ZM, {vidrio: VID, marco: MARCO, nx: 3});
  for (let f = 0; f < 2; f++) {
    const y = f === 0 ? 1.0 : 4.0;
    ventana('fondo', 0.7, 1.9, y, y + 1.3, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 2.5, 3.7, y, y + 1.3, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    for (let k = 0; k < 3; k++) {
      const z = 17.4 + k * 2.4;
      ventana('der', z, z + 1.4, y, y + 1.3, XB, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }
}
