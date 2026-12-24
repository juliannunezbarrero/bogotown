export const medidas = { ancho: 9.8, fondo: 23.3, alto: 8.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9cba4, BLANCO = 0xdedfdd, MARCO = 0x4b3a33, VERDE = 0x1f2d27;
  const MADERA = 0x5a4031, VID = 0x6f7672, TEJA = 0xa8765c;
  const TEJAS = [0xb08068, 0xa3705a, 0xb98b72, 0x9a6a55, 0xad7a60];
  const X0 = 0.08, X1 = 9.68, ZR = 4.5, ZB = 9.0, YE = 5.15, YR = 7.2;
  const m = (YR - YE) / ZR;
  const yRoof = z => z <= ZR ? YE + m * z : YR - m * (z - ZR);

  // ---------- main two-storey volume ----------
  caja(X0, X1, 0, 5.08, 0, ZB, 'concreto', CREMA);
  // slightly projecting right half of the upper floor
  caja(5.0, X1, 2.75, 5.0, -0.25, 0.02, 'concreto', CREMA);
  // base course
  caja(3.7, X1, 0, 0.25, -0.05, 0.02, 'concreto', 0xa39a86);

  // white party walls with gables
  for (const s of [0, 1]) {
    const x = s ? X1 + 0.01 : X0 - 0.01;
    pano(s ? 'der' : 'izq', 0, ZB, 0, 5.08, x, 'concreto', BLANCO);
    cuad([x, 5.05, 0], [x, 5.05, ZR], [x, YR, ZR], [x, YE, 0], 'concreto', BLANCO);
    cuad([x, 5.05, ZR], [x, 5.05, ZB], [x, YE, ZB], [x, YR, ZR], 'concreto', BLANCO);
  }

  // ---------- barrel-tile roofing ----------
  // rows of raised tiles between (ya,za) at the eave and (yb,zb) at the top
  function tejado(x0, x1, ya, za, yb, zb, cols, rows) {
    cuad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb], 'liso', 0x7d5545);
    const w = (x1 - x0) / cols;
    for (let j = 0; j < rows; j++) {
      const t0 = j / rows, t1 = (j + 1) / rows;
      const y0 = ya + (yb - ya) * t0 + 0.045, y1 = ya + (yb - ya) * t1 + 0.015;
      const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
      for (let i = 0; i < cols; i++) {
        const a = x0 + i * w, c = a + w / 2, b = a + w;
        const col = TEJAS[(i * 7 + j * 3 + ((i * j) % 4)) % 5];
        cuad([a, y0, z0], [c, y0 + 0.08, z0], [c, y1 + 0.08, z1], [a, y1, z1], 'liso', col);
        cuad([c, y0 + 0.08, z0], [b, y0, z0], [b, y1, z1], [c, y1 + 0.08, z1], 'liso', col);
      }
    }
  }
  const RX0 = 0.0, RX1 = 9.74;
  tejado(RX0, RX1, yRoof(-0.65), -0.65, YR, ZR, 38, 13);
  tejado(RX0, RX1, yRoof(ZB + 0.4), ZB + 0.4, YR, ZR, 38, 3);
  caja(RX0, RX1, YR - 0.05, YR + 0.14, ZR - 0.12, ZR + 0.12, 'liso', TEJA);

  // eaves: fascia and rafter tails
  caja(RX0, RX1, 4.78, 4.88, -0.62, -0.56, 'liso', MADERA);
  for (let i = 0; i <= 18; i++) {
    const x = 0.12 + i * 0.525;
    caja(x, x + 0.08, 4.79, 4.89, -0.58, 0.02, 'liso', MADERA);
  }

  // ---------- upper-floor windows ----------
  function reja(a0, a1, y0, y1, p) {
    const n = Math.round((a1 - a0) / 0.16);
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.008, x + 0.008, y0, y1, p - 0.13, p - 0.114, 'metal', 0x6b5a4e);
    }
    for (const y of [y0, (y0 + y1) / 2, y1 - 0.02])
      caja(a0, a1, y, y + 0.02, p - 0.13, p - 0.11, 'metal', 0x5a4a40);
    for (const x of [a0, a1 - 0.02])
      for (const y of [y0, y1 - 0.02])
        caja(x, x + 0.02, y, y + 0.02, p - 0.13, p + 0.01, 'metal', 0x5a4a40);
  }
  // left window: narrow side leaf plus wide pane
  ventana('frente', 0.95, 1.4, 3.5, 4.7, 0, {vidrio: VID, marco: MARCO, ny: 3});
  ventana('frente', 1.4, 3.2, 3.5, 4.7, 0, {vidrio: VID, marco: MARCO});
  caja(0.88, 3.27, 3.41, 3.5, -0.12, 0.02, 'concreto', 0xa8987a);
  reja(0.92, 3.23, 3.5, 4.72, 0);
  // right window: two wide panes and a narrow leaf
  ventana('frente', 5.3, 6.65, 3.5, 4.7, -0.25, {vidrio: VID, marco: MARCO});
  caja(6.65, 6.8, 3.5, 4.7, -0.32, -0.24, 'liso', MARCO);
  ventana('frente', 6.8, 7.85, 3.5, 4.7, -0.25, {vidrio: VID, marco: MARCO});
  ventana('frente', 7.85, 8.25, 3.5, 4.7, -0.25, {vidrio: VID, marco: MARCO, ny: 3});
  caja(5.2, 8.35, 3.41, 3.5, -0.37, -0.24, 'concreto', 0xa8987a);
  reja(5.27, 8.28, 3.5, 4.72, -0.25);

  // ---------- ground floor ----------
  // dark green glazed entrance / garage front
  ventana('frente', 0.35, 1.8, 0.05, 2.65, 0, {vidrio: 0x2b3733, marco: VERDE, nx: 5, ny: 2});
  ventana('frente', 1.8, 3.35, 0.05, 2.65, 0, {vidrio: 0x2b3733, marco: VERDE, nx: 5, ny: 2});
  for (let i = 0; i <= 20; i++) {
    const x = 0.38 + i * 0.146;
    caja(x, x + 0.025, 0.05, 2.62, -0.1, 0.01, 'metal', VERDE);
  }
  caja(0.35, 3.35, 1.15, 1.27, -0.11, 0.01, 'metal', VERDE);
  caja(1.88, 2.1, 1.3, 1.36, -0.15, 0.01, 'metal', 0x8d908c);
  aviso('frente', 1.95, 2.3, 2.69, 2.81, -0.03, '116', {fondo: 0x2d3532, tinta: 0xe8e8e0});
  caja(1.93, 2.32, 2.67, 2.83, -0.025, 0.01, 'liso', 0x2d3532);

  // tiled canopy over the entrance
  tejado(0.02, 3.65, 2.86, -0.85, 3.27, 0.0, 15, 3);
  caja(0.05, 3.62, 2.76, 2.85, -0.82, -0.74, 'liso', MADERA);
  for (const x of [0.1, 1.2, 2.35, 3.48]) {
    caja(x, x + 0.09, 2.76, 2.86, -0.8, 0.02, 'liso', MADERA);
  }
  for (const x of [0.1, 3.48]) {
    cuad([x + 0.045, 2.78, -0.65], [x + 0.045, 2.78, -0.52],
         [x + 0.045, 2.3, 0.0], [x + 0.045, 2.18, 0.0], 'liso', MADERA);
  }

  // living-room windows behind the garden
  ventana('frente', 5.3, 7.1, 0.3, 2.6, 0, {vidrio: VID, marco: MARCO, nx: 3});
  reja(5.3, 7.1, 0.3, 2.6, 0);
  ventana('frente', 7.45, 9.0, 1.15, 2.6, 0, {vidrio: VID, marco: MARCO, nx: 3});
  caja(7.38, 9.07, 1.06, 1.15, -0.12, 0.02, 'concreto', 0xa8987a);
  reja(7.45, 9.0, 1.15, 2.6, 0);

  // ---------- rear of the main volume ----------
  ventana('fondo', 1.0, 3.0, 3.6, 4.7, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 4.4, 5.3, 3.9, 4.7, ZB, {vidrio: VID, marco: MARCO});
  ventana('fondo', 6.7, 8.7, 3.6, 4.7, ZB, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- low rear extension around the patio ----------
  caja(X0, X1, 0, 2.8, ZB - 0.02, 16.85, 'concreto', BLANCO);
  caja(X0, 3.65, 0, 2.8, 16.83, 23.2, 'concreto', BLANCO);
  caja(6.65, X1, 0, 2.8, 16.83, 23.2, 'concreto', BLANCO);
  techo(X0 + 0.1, X1 - 0.1, ZB, 16.75, 2.83, 'concreto', 0x8f8a82);
  techo(X0 + 0.1, 3.55, 16.75, 23.1, 2.83, 'concreto', 0x8f8a82);
  techo(6.75, X1 - 0.1, 16.75, 23.1, 2.83, 'concreto', 0x8f8a82);
  // parapets
  caja(X0, X0 + 0.12, 2.78, 3.05, ZB, 23.2, 'concreto', BLANCO);
  caja(X1 - 0.12, X1, 2.78, 3.05, ZB, 23.2, 'concreto', BLANCO);
  caja(X0, 3.65, 2.78, 3.05, 23.08, 23.2, 'concreto', BLANCO);
  caja(6.65, X1, 2.78, 3.05, 23.08, 23.2, 'concreto', BLANCO);
  caja(3.53, 3.65, 2.78, 3.05, 16.85, 23.1, 'concreto', BLANCO);
  caja(6.65, 6.77, 2.78, 3.05, 16.85, 23.1, 'concreto', BLANCO);
  caja(3.53, 6.77, 2.78, 3.05, 16.73, 16.85, 'concreto', BLANCO);
  // patio and back openings
  ventana('fondo', 4.1, 6.2, 0.1, 2.3, 16.85, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('der', 18.2, 20.2, 1.0, 2.2, 3.65, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 18.2, 20.2, 1.0, 2.2, 6.65, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 1.1, 2.6, 1.1, 2.2, 23.2, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 7.4, 8.9, 1.1, 2.2, 23.2, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- TV antenna on the roof ----------
  const ax = 6.6, az = 3.2;
  caja(ax - 0.02, ax + 0.02, yRoof(az) - 0.05, 8.25, az - 0.02, az + 0.02, 'metal', 0x55524e);
  caja(ax - 0.6, ax + 0.6, 7.85, 7.88, az - 0.015, az + 0.015, 'metal', 0x55524e);
  for (let i = 0; i < 5; i++) {
    const x = ax - 0.55 + i * 0.27;
    caja(x, x + 0.02, 7.855, 7.875, az - 0.28, az + 0.28, 'metal', 0x55524e);
  }
}
