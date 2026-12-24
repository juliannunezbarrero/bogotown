export const medidas = { ancho: 7.0, fondo: 17.3, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe3e1da, BLANCO2 = 0xd6d3ca, MADERA = 0x3a2822, MADERA2 = 0x4b342b;
  const ZOCALO = 0x4a3b36, NEGRO = 0x1d1b1b, VID = 0x39434a;
  const TEJAS = [0xa9654c, 0xb47258, 0x9c5a45, 0xb06a50];
  const TEJAS2 = [0x8d4a40, 0x96524a, 0x834238, 0x9a564a];

  // clay tile slope: from (y0,z0) low edge to (y1,z1) high edge
  function tejado(x0, x1, y0, z0, y1, z1, paso, filas, cols) {
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', cols[2]);
    const n = Math.max(1, Math.round((x1 - x0) / paso));
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, m = a + w / 2, b = a + w;
      for (let j = 0; j < filas; j++) {
        const t0 = j / filas, t1 = (j + 1) / filas;
        const ya = y0 + (y1 - y0) * t0, yb = y0 + (y1 - y0) * t1;
        const za = z0 + (z1 - z0) * t0, zb = z0 + (z1 - z0) * t1;
        const c = cols[(i * 3 + j * 5 + ((i * j) % 3)) % cols.length];
        cuad([a, ya + 0.01, za], [m, ya + 0.08, za], [m, yb + 0.06, zb], [a, yb + 0.01, zb], 'liso', c);
        cuad([m, ya + 0.08, za], [b, ya + 0.01, za], [b, yb + 0.01, zb], [m, yb + 0.06, zb], 'liso', c);
      }
    }
  }
  // gable infill on a plane x = p
  function hastial(p, yb, z0, y0, zc, yc, z1, y1, col) {
    cuad([p, yb, z0], [p, yb, zc], [p, yc, zc], [p, y0, z0], 'concreto', col);
    cuad([p, yb, zc], [p, yb, z1], [p, y1, z1], [p, yc, zc], 'concreto', col);
  }
  function rejas(a0, a1, y0, y1, z, n) {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, z, z + 0.1, 'metal', NEGRO);
    }
    for (const y of [y0 + 0.1, (y0 + y1) / 2, y1 - 0.1])
      caja(a0, a1, y - 0.015, y + 0.015, z, z + 0.1, 'metal', NEGRO);
  }

  // ---------- FRONT SINGLE-STOREY BODY ----------
  const Z = 0.15;
  caja(3.8, 5.5, 0, 2.65, Z, 8.4, 'concreto', BLANCO);
  caja(5.5, 7.0, 0, 2.65, 0.5, 8.4, 'concreto', BLANCO);
  caja(6.9, 7.0, 0, 2.65, Z, 0.5, 'concreto', BLANCO);
  caja(5.5, 6.9, 2.28, 2.65, Z, 0.5, 'liso', MADERA);
  caja(3.8, 5.5, 0, 0.16, Z - 0.03, Z, 'liso', ZOCALO);
  techo(3.8, 7.0, 1.4, 8.4, 2.66, 'concreto', 0x9a7365);

  // tiled coping over the street wall
  tejado(3.75, 7.0, 2.58, -0.15, 3.12, 0.85, 0.2, 3, TEJAS2);
  tejado(3.75, 7.0, 2.66, 1.6, 3.12, 0.85, 0.2, 2, TEJAS2);
  hastial(3.8, 2.6, Z, 2.72, 0.85, 3.12, 1.6, 2.66, BLANCO);
  hastial(6.99, 2.6, Z, 2.72, 0.85, 3.12, 1.6, 2.66, BLANCO);
  caja(3.8, 7.0, 2.5, 2.6, -0.08, Z, 'liso', MADERA2);

  // arched barred window
  const ax0 = 3.98, ax1 = 4.52, ay = 1.95, ar = 0.27, ac = 4.25;
  ventana('frente', ax0, ax1, 0.95, ay, Z, {vidrio: 0x2a2c2e, marco: MADERA, nx: 2, ny: 2});
  for (let i = 0; i < 6; i++) {
    const t0 = Math.PI * i / 6, t1 = Math.PI * (i + 1) / 6;
    const xa = ac + ar * Math.cos(t0), xb = ac + ar * Math.cos(t1);
    cuad([xa, ay, Z - 0.03], [xa, ay + ar * Math.sin(t0), Z - 0.03],
      [xb, ay + ar * Math.sin(t1), Z - 0.03], [xb, ay, Z - 0.03], 'liso', 0x2a2422);
  }
  rejas(ax0, ax1, 0.95, 2.02, Z - 0.1, 6);
  caja(ax0 - 0.05, ax1 + 0.05, 0.87, 0.95, Z - 0.1, Z, 'concreto', BLANCO2);

  // narrow barred window, meters, vents
  ventana('frente', 5.0, 5.2, 1.3, 2.02, Z, {vidrio: 0x4a4d4e, marco: NEGRO, grosor: 0.03});
  rejas(5.0, 5.2, 1.3, 2.02, Z - 0.1, 3);
  caja(5.28, 5.42, 1.35, 1.65, Z - 0.05, Z, 'metal', 0x35363a);
  caja(4.7, 4.79, 1.75, 2.25, Z - 0.05, Z, 'metal', 0xb9b6ae);
  caja(4.62, 4.78, 0.42, 0.8, Z - 0.03, Z, 'metal', 0xa3a29c);
  caja(5.12, 5.36, 0.18, 0.68, Z - 0.03, Z, 'metal', 0x34302e);
  rejilla(5.14, 5.34, 0.2, 0.66, 2, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, Z - 0.035, 'metal', 0x5a5450);
  }, {margenX: 0.02, margenY: 0.02});

  // recessed timber garage door
  caja(5.5, 6.9, 0.03, 2.28, 0.4, 0.5, 'liso', MADERA);
  rejilla(5.52, 6.88, 0.08, 2.25, 7, 5, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.36, 0.4, 'liso', MADERA2);
  }, {margenX: 0.025, margenY: 0.035});
  caja(6.17, 6.23, 0.03, 2.28, 0.33, 0.4, 'liso', NEGRO);
  caja(5.5, 6.9, 0, 0.05, Z, 0.5, 'concreto', 0x8a5648);

  // patio side of the front body
  caja(3.77, 3.8, 0, 0.16, Z, 8.4, 'liso', ZOCALO);
  ventana('izq', 2.2, 3.4, 1.0, 2.1, 3.8, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('izq', 4.8, 6.0, 1.0, 2.1, 3.8, {vidrio: VID, marco: MADERA, nx: 2});

  // ---------- MAIN TWO-STOREY HOUSE ----------
  const F = 8.4, B = 16.9;
  caja(0.1, 7.0, 0, 5.2, F, B, 'concreto', BLANCO);
  caja(0.1, 3.8, 0, 0.18, F - 0.03, F, 'liso', ZOCALO);

  // ground floor behind the patio
  caja(0.45, 1.45, 0, 2.2, F - 0.06, F, 'liso', MADERA);
  rejilla(0.5, 1.4, 0.08, 2.15, 2, 4, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, F - 0.09, F - 0.06, 'liso', MADERA2);
  }, {margenX: 0.04, margenY: 0.04});
  ventana('frente', 1.85, 3.45, 0.85, 2.2, F, {vidrio: VID, marco: MADERA, nx: 3, ny: 2});

  // upper timber glazed balcony
  const V = 8.0;
  caja(0.25, 3.55, 2.65, 5.1, V, F, 'liso', MADERA);
  caja(0.2, 3.6, 2.6, 2.75, V - 0.03, F, 'liso', MADERA2);
  rejilla(0.35, 3.45, 3.5, 4.85, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, V, {vidrio: VID, marco: MADERA2, saliente: 0.04, nx: 2});
  }, {margenX: 0.05, margenY: 0});
  for (let i = 0; i < 17; i++) {
    const x = 0.37 + i * 0.185;
    caja(x, x + 0.09, 2.8, 3.32, V - 0.05, V, 'liso', 0xe6e3dc);
  }
  caja(0.3, 3.5, 3.32, 3.42, V - 0.06, V, 'liso', 0xe6e3dc);
  caja(0.3, 3.5, 2.75, 2.81, V - 0.06, V, 'liso', 0xe6e3dc);

  // upper right windows
  for (const x of [4.15, 5.65]) {
    ventana('frente', x, x + 0.85, 3.6, 4.7, F, {vidrio: VID, marco: MADERA, nx: 2, ny: 2});
    caja(x - 0.06, x + 0.91, 3.52, 3.6, F - 0.1, F, 'concreto', BLANCO2);
  }
  caja(3.75, 3.82, 2.66, 5.15, F - 0.07, F, 'metal', 0x4a4442);

  // eaves and main roof
  caja(0.1, 7.0, 5.08, 5.2, 8.0, F, 'liso', MADERA2);
  tejado(0.1, 7.0, 5.2, 7.95, 7.0, 12.6, 0.25, 7, TEJAS);
  tejado(0.1, 7.0, 5.2, 16.98, 7.0, 12.6, 0.25, 5, TEJAS);
  hastial(0.12, 5.18, F, 5.37, 12.6, 7.0, B, 5.23, BLANCO2);
  hastial(6.98, 5.18, F, 5.37, 12.6, 7.0, B, 5.23, BLANCO2);
  caja(0.1, 7.0, 6.97, 7.1, 12.5, 12.7, 'liso', 0x9c5a45);

  // ---------- ATTIC VOLUME ----------
  const A = 9.7;
  caja(0.3, 3.3, 5.1, 7.12, A, 14.2, 'concreto', BLANCO);
  ventana('frente', 0.6, 1.45, 6.0, 6.95, A, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('frente', 1.95, 2.8, 6.0, 6.95, A, {vidrio: VID, marco: MADERA, nx: 2});
  ventana('fondo', 1.1, 2.4, 6.4, 7.0, 14.2, {vidrio: VID, marco: MADERA, nx: 2});
  hastial(0.31, 7.1, A, 7.19, 12.4, 7.85, 14.2, 7.15, BLANCO);
  hastial(3.29, 7.1, A, 7.19, 12.4, 7.85, 14.2, 7.15, BLANCO);
  tejado(0.2, 3.4, 7.12, 9.4, 7.85, 12.4, 0.25, 4, TEJAS);
  tejado(0.2, 3.4, 7.1, 14.35, 7.85, 12.4, 0.25, 3, TEJAS);
  caja(0.25, 3.35, 7.02, 7.12, 9.5, A, 'liso', MADERA2);

  // ---------- CHIMNEYS ----------
  function chimenea(x, z, y0, y1) {
    caja(x, x + 0.5, y0, y1, z, z + 0.5, 'concreto', BLANCO);
    caja(x - 0.05, x + 0.55, y1, y1 + 0.07, z - 0.05, z + 0.55, 'concreto', BLANCO2);
    caja(x + 0.08, x + 0.42, y1 + 0.07, y1 + 0.2, z + 0.08, z + 0.42, 'liso', 0x3b302c);
    caja(x - 0.02, x + 0.52, y1 + 0.2, y1 + 0.27, z - 0.02, z + 0.52, 'liso', 0x8f5543);
  }
  chimenea(3.6, 9.2, 5.3, 6.65);
  chimenea(5.9, 10.6, 5.8, 7.25);

  // ---------- BACK ----------
  caja(0.1, 7.0, 0, 0.18, B, B + 0.03, 'liso', ZOCALO);
  ventana('fondo', 0.8, 2.6, 0.9, 2.2, B, {vidrio: VID, marco: MADERA, nx: 3});
  caja(3.2, 4.1, 0, 2.15, B, B + 0.05, 'liso', MADERA);
  ventana('fondo', 4.7, 6.3, 0.9, 2.2, B, {vidrio: VID, marco: MADERA, nx: 3});
  for (const x of [0.8, 3.0, 5.0])
    ventana('fondo', x, x + 1.3, 3.5, 4.7, B, {vidrio: VID, marco: MADERA, nx: 2});
}
