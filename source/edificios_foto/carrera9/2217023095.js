export const medidas = { ancho: 31.3, fondo: 7.5, alto: 8.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const REVOQUE = 0x9c9283, REVOQUE_OSC = 0x7d7468, CREMA = 0xd6ccb0, NARANJA = 0xb8704c;
  const ROJO = 0x7c4a3d, TEJA = 0xb5694a, ZINC = 0x77797a, VID = 0x46535c, CORTINA = 0xa9adab;
  const CAFE = 0x5b4836, BLANCO = 0xe2e0d8, REJA = 0xc9c8c0;

  // corrugated sheet roof with visible ridges
  function zinc(x0, x1, z0, z1, y, color){
    caja(x0, x1, y, y + 0.07, z0, z1, 'metal', color);
    const n = Math.max(2, Math.round((x1 - x0) / 0.3));
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      caja(x0 + i * w + w * 0.25, x0 + i * w + w * 0.75, y + 0.06, y + 0.12, z0, z1, 'metal', color);
    }
  }
  // window with security bars
  function enrejada(a0, a1, y0, y1, p, nx, vidrio, marco){
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vidrio, marco: marco, nx: nx, ny: 1});
    const n = Math.round((a1 - a0) / 0.17);
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.025) * i / n;
      caja(x, x + 0.025, y0, y1, p - 0.1, p + 0.01, 'metal', REJA);
    }
    for (let j = 0; j < 3; j++) {
      const y = y0 + (y1 - y0 - 0.035) * j / 2;
      caja(a0, a1, y, y + 0.035, p - 0.11, p + 0.01, 'metal', REJA);
    }
  }

  // ===== LEFT HOUSE: plastered ground floor, raw brick upper floor =====
  const F = 0.25;
  caja(0.5, 12.9, 0, 3.0, F, 7.45, 'concreto', REVOQUE);
  caja(0.5, 12.9, 0, 0.45, F - 0.03, F + 0.05, 'concreto', REVOQUE_OSC);
  caja(0.5, 12.9, 2.9, 3.04, F - 0.05, 7.45, 'concreto', 0x8b8378);

  // ground floor openings
  enrejada(1.2, 3.4, 1.0, 2.5, F, 3, CORTINA, 0x6f7d74);
  enrejada(5.4, 8.6, 0.95, 2.55, F, 4, CORTINA, 0x6f7d74);
  // cream metal door
  caja(8.95, 10.55, 0, 2.6, F - 0.05, F + 0.05, 'metal', 0xa79e87);
  caja(9.03, 10.47, 0.04, 2.52, F - 0.08, F, 'metal', CREMA);
  for (let i = 1; i < 6; i++) {
    const x = 9.03 + 1.44 * i / 6;
    caja(x - 0.012, x + 0.012, 0.04, 2.52, F - 0.1, F, 'metal', 0xb3a98f);
  }
  caja(10.25, 10.33, 1.1, 1.25, F - 0.13, F, 'metal', 0x4a4a48);

  // upper floor: glazed volume with cream columns
  caja(0.5, 4.8, 3.0, 5.85, 0.45, 7.45, 'liso', CREMA);
  ventana('frente', 0.75, 4.35, 3.75, 5.6, 0.45, {vidrio: VID, marco: 0x4b4d4a, nx: 4, ny: 2});
  caja(4.45, 4.8, 3.0, 5.85, 0.36, 0.5, 'liso', 0xcabd9c);
  caja(0.5, 0.7, 3.0, 5.85, 0.36, 0.5, 'liso', 0xcabd9c);
  caja(0.5, 4.95, 5.75, 5.92, 0.2, 7.45, 'metal', 0xb9bab5);
  zinc(0.5, 4.95, 0.15, 7.45, 5.92, ZINC);

  // upper floor: taller brick part
  caja(4.8, 9.1, 3.0, 5.7, 0.8, 7.45, 'ladrillo', NARANJA);
  caja(6.5, 8.4, 3.9, 5.1, 0.77, 0.85, 'ladrillo', 0x9a604a);
  caja(6.3, 6.5, 3.0, 5.7, 0.76, 0.85, 'concreto', 0xa28f7d);
  caja(8.9, 9.1, 3.0, 5.7, 0.76, 0.85, 'concreto', 0xa28f7d);
  zinc(4.8, 9.35, 0.45, 7.45, 5.7, 0x5e5d5a);

  // upper floor: lower brick part with small window
  caja(9.1, 12.8, 3.0, 5.0, 0.95, 7.45, 'ladrillo', 0xbd7550);
  ventana('frente', 9.5, 10.9, 3.35, 4.6, 0.95, {vidrio: CORTINA, marco: 0x55483d, nx: 2, ny: 1});
  caja(9.4, 11.0, 4.6, 4.74, 0.9, 1.0, 'concreto', 0x9b8d7e);
  zinc(9.1, 12.9, 0.65, 7.45, 5.0, 0x5e5d5a);

  // rear and side windows of the left house
  for (let i = 0; i < 3; i++) {
    const x = 1.6 + i * 4;
    ventana('fondo', x, x + 1.5, 1.1, 2.3, 7.45, {vidrio: VID, marco: CAFE, nx: 2, ny: 1});
    ventana('fondo', x, x + 1.5, 3.5, 4.6, 7.45, {vidrio: VID, marco: CAFE, nx: 2, ny: 1});
  }

  // ===== MIDDLE: set-back wall with clay-tile coping =====
  const M = 2.95;
  caja(12.9, 25.15, 0, 2.9, M, 3.2, 'concreto', REVOQUE);
  caja(12.9, 25.15, 0, 0.5, M - 0.03, M + 0.05, 'concreto', REVOQUE_OSC);
  caja(12.9, 25.15, 2.88, 2.98, 2.85, 3.32, 'liso', 0x9d583e);
  const nt = 46, wt = 12.25 / nt;
  for (let i = 0; i < nt; i++) {
    const x = 12.9 + i * wt;
    caja(x + 0.04, x + wt - 0.04, 2.95, 3.07, 2.81, 3.35, 'liso', i % 3 === 0 ? 0xc27a58 : TEJA);
  }
  // pedestrian gate in the wall
  caja(22.9, 24.1, 0, 2.2, M - 0.05, M + 0.05, 'metal', 0x6d6f6b);
  caja(22.98, 24.02, 0.04, 2.12, M - 0.08, M, 'metal', 0x8a8c86);

  // low rooms behind the wall
  caja(12.9, 25.15, 0, 2.65, 3.2, 7.45, 'concreto', 0x8f867a);
  zinc(12.9, 25.15, 3.35, 7.45, 2.65, ZINC);
  // rear brick volume with sloping top
  caja(15.0, 23.0, 2.6, 3.7, 5.0, 7.45, 'ladrillo', 0xa9654a);
  cuad([15.0, 3.7, 5.0], [23.0, 3.7, 5.0], [23.0, 4.5, 5.0], [15.0, 3.8, 5.0], 'ladrillo', 0xa9654a);
  cuad([15.0, 3.7, 7.45], [23.0, 3.7, 7.45], [23.0, 4.5, 7.45], [15.0, 3.8, 7.45], 'ladrillo', 0xa9654a);
  cuad([23.0, 3.7, 5.0], [23.0, 3.7, 7.45], [23.0, 4.5, 7.45], [23.0, 4.5, 5.0], 'ladrillo', 0xa9654a);
  cuad([15.0, 3.7, 5.0], [15.0, 3.7, 7.45], [15.0, 3.8, 7.45], [15.0, 3.8, 5.0], 'ladrillo', 0xa9654a);
  cuad([14.9, 3.8, 4.8], [23.1, 4.52, 4.8], [23.1, 4.52, 7.45], [14.9, 3.8, 7.45], 'metal', 0x6b625b);
  ventana('fondo', 16.2, 17.8, 1.1, 2.2, 7.45, {vidrio: VID, marco: CAFE, nx: 2, ny: 1});
  ventana('fondo', 20.0, 21.6, 1.1, 2.2, 7.45, {vidrio: VID, marco: CAFE, nx: 2, ny: 1});

  // cylindrical water tank on its base
  caja(23.3, 24.9, 2.6, 4.3, 5.3, 6.9, 'concreto', 0x91897d);
  const cx = 24.1, cz = 6.1, r = 0.62, N = 12;
  for (let i = 0; i < N; i++) {
    const a = 2 * Math.PI * i / N, b = 2 * Math.PI * (i + 1) / N;
    const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
    const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
    cuad([xa, 4.28, za], [xb, 4.28, zb], [xb, 5.4, zb], [xa, 5.4, za], 'concreto', 0xaaa59a);
    cuad([xa, 5.4, za], [xb, 5.4, zb], [cx, 5.52, cz], [cx, 5.52, cz + 0.001], 'concreto', 0x8e8a82);
  }

  // ===== RIGHT BLOCK: three storeys, dark red brick with cream slab bands =====
  const R = 0.05, X0 = 25.15, X1 = 30.78, H = 8.0;
  caja(X0, X1, 0, H, R, 7.45, 'ladrillo', ROJO);
  // oblique right-hand party wall
  cuad([X1, 0, R], [31.28, 0, R], [31.28, H, R], [X1, H, R], 'ladrillo', ROJO);
  cuad([31.28, 0, R], [X1, 0, 7.45], [X1, H, 7.45], [31.28, H, R], 'ladrillo', 0x85513f);
  cuad([X1, H, R], [31.28, H, R], [X1, H, 7.45], [X1, H, 7.44], 'concreto', 0x8a857b);

  // slab bands
  caja(X0, 31.28, 2.65, 2.9, -0.15, R + 0.05, 'liso', CREMA);
  caja(X0, 31.28, 5.25, 5.5, -0.15, R + 0.05, 'liso', CREMA);
  caja(X0, 31.28, 7.8, 8.05, -0.2, R + 0.05, 'liso', CREMA);
  // ground floor
  caja(X0, 31.28, 0, 0.4, R - 0.04, R + 0.05, 'concreto', REVOQUE_OSC);
  caja(25.6, 28.1, 0, 2.4, R - 0.06, R + 0.05, 'metal', 0x8b8a80);
  for (let i = 0; i < 8; i++) {
    caja(25.68 + i * 0.295, 25.93 + i * 0.295, 0.06, 2.32, R - 0.09, R, 'metal', 0xb8b3a2);
  }
  enrejada(28.7, 30.6, 0.95, 2.3, R, 2, VID, CAFE);

  // second floor and white balcony
  ventana('frente', 25.65, 27.75, 3.55, 5.0, R, {vidrio: CORTINA, marco: CAFE, nx: 3, ny: 1});
  ventana('frente', 28.65, 30.65, 3.55, 5.0, R, {vidrio: CORTINA, marco: CAFE, nx: 3, ny: 1});
  // third floor
  ventana('frente', 25.65, 27.75, 6.4, 7.6, R, {vidrio: VID, marco: CAFE, nx: 3, ny: 1});
  ventana('frente', 28.65, 30.65, 5.55, 7.6, R, {vidrio: VID, marco: CAFE, nx: 3, ny: 1});
  caja(28.35, 30.95, 5.3, 5.5, -0.7, R + 0.05, 'liso', CREMA);
  baranda('frente', 28.4, 30.9, 5.5, -0.66, {alto: 0.9, color: BLANCO, cada: 0.16});
  baranda('izq', -0.66, R, 5.5, 28.4, {alto: 0.9, color: BLANCO, cada: 0.16});
  baranda('der', -0.66, R, 5.5, 30.9, {alto: 0.9, color: BLANCO, cada: 0.16});
  // window sills
  caja(25.55, 27.85, 3.45, 3.55, R - 0.1, R + 0.03, 'liso', CREMA);
  caja(28.55, 30.75, 3.45, 3.55, R - 0.1, R + 0.03, 'liso', CREMA);
  caja(25.55, 27.85, 6.3, 6.4, R - 0.1, R + 0.03, 'liso', CREMA);

  // exposed left side and rear
  for (let f = 0; f < 2; f++) {
    const y = 3.6 + f * 2.65;
    ventana('izq', 1.0, 2.3, y, y + 1.2, X0, {vidrio: VID, marco: CAFE, nx: 2, ny: 1});
    caja(X0 - 0.05, X0 + 0.02, 2.65 + f * 2.6, 2.9 + f * 2.6, R, 7.45, 'liso', CREMA);
  }
  for (let f = 0; f < 3; f++) {
    const y = 0.95 + f * 2.65;
    ventana('fondo', 25.8, 27.3, y, y + 1.2, 7.45, {vidrio: VID, marco: CAFE, nx: 2, ny: 1});
    ventana('fondo', 28.5, 30.0, y, y + 1.2, 7.45, {vidrio: VID, marco: CAFE, nx: 2, ny: 1});
  }

  // roof terrace and orange-brick parapet
  techo(X0, X1, R, 7.45, 8.01, 'concreto', 0x8a857b);
  caja(X0, X1, 7.95, 8.38, 0.1, 0.25, 'ladrillo', NARANJA);
  caja(X0, X1, 7.95, 8.38, 7.3, 7.45, 'ladrillo', NARANJA);
  caja(X0, X0 + 0.15, 7.95, 8.38, 0.25, 7.3, 'ladrillo', NARANJA);
  caja(X1 - 0.15, X1, 7.95, 8.38, 0.25, 7.3, 'ladrillo', NARANJA);
  caja(X0, X1, 8.37, 8.45, 0.07, 0.28, 'concreto', 0xa39b8d);
}
