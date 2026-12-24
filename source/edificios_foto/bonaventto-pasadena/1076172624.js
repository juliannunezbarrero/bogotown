export const medidas = { ancho: 12.4, fondo: 19.0, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TERRA = 0xa8624e, TERRA2 = 0x945443, BLANCO = 0xdedcd5, ESTUCO = 0xc9c1b5;
  const TEJA = 0x8e5f48, NEGRO = 0x211c1a, VERDE = 0x3f5a47;
  const tejas = [0xa8765a, 0x9c684e, 0xb28467, 0x8f5d47, 0xa56f55];

  // Clay tile slope with raised ribs
  function tejado(x0, x1, y0, z0, y1, z1, paso) {
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', TEJA);
    const n = Math.max(1, Math.round((x1 - x0) / paso));
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + w * 0.12, b = x0 + (i + 1) * w - w * 0.12, m = (a + b) / 2;
      const c = tejas[(i * 7 + (i % 3)) % 5];
      cuad([a, y0, z0], [m, y0 + 0.08, z0], [m, y1 + 0.08, z1], [a, y1, z1], 'liso', c);
      cuad([m, y0 + 0.08, z0], [b, y0, z0], [b, y1, z1], [m, y1 + 0.08, z1], 'liso', c);
    }
  }
  function hastial(x, z0, z1, y, zc, yc, mat, color) {
    cuad([x, y, z0], [x, yc, zc], [x, y, z1], [x, y, (z0 + z1) / 2], mat, color);
  }

  // ---------- Street wall ----------
  caja(0.1, 12.2, 0, 2.75, 0, 0.25, 'concreto', TERRA);
  pano('frente', 0.1, 12.2, 0, 0.22, -0.01, 'concreto', TERRA2);
  caja(0.1, 0.35, 0, 2.75, 0.25, 2.4, 'concreto', TERRA);

  // White corrugated sheet over the front passage
  cuad([0.1, 2.78, -0.15], [7.7, 2.78, -0.15], [7.7, 3.05, 2.4], [0.1, 3.05, 2.4], 'metal', 0xb9b4aa);
  caja(0.1, 7.7, 2.73, 2.79, -0.14, 0.1, 'liso', 0xd8d5cc);
  for (let i = 0; i < 38; i++) {
    const a = 0.12 + i * 0.2;
    cuad([a, 2.79, -0.16], [a + 0.1, 2.84, -0.16], [a + 0.1, 3.1, 2.4], [a, 3.05, 2.4], 'liso', 0xe2dfd7);
  }

  // Barred window with its little tile hood
  ventana('frente', 10.1, 11.5, 1.5, 2.35, 0, {vidrio: 0x4b5550, marco: VERDE, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1});
  for (let i = 0; i <= 9; i++) {
    const a = 10.1 + i * 0.152;
    caja(a, a + 0.025, 1.45, 2.4, -0.12, -0.09, 'metal', VERDE);
  }
  for (let j = 0; j < 4; j++) {
    const y = 1.47 + j * 0.29;
    caja(10.06, 11.54, y, y + 0.03, -0.12, 0, 'metal', VERDE);
  }
  tejado(9.9, 11.7, 2.44, -0.32, 2.62, 0, 0.2);
  caja(9.95, 11.65, 2.4, 2.45, -0.26, 0, 'liso', 0x5a3a2e);

  // Number plate and meter box
  pano('frente', 11.75, 12.05, 2.3, 2.45, -0.02, 'liso', 0xcfc9b8);
  caja(0.25, 0.85, 0.15, 0.75, -0.04, 0, 'metal', 0xc9c8c2);
  pano('frente', 0.35, 0.75, 0.25, 0.65, -0.05, 'liso', 0x77736d);

  // Graffiti: polylines on the wall
  function trazo(pts, g, color) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      cuad([a[0] + nx, a[1] + ny, -0.018], [b[0] + nx, b[1] + ny, -0.018],
           [b[0] - nx, b[1] - ny, -0.018], [a[0] - nx, a[1] - ny, -0.018], 'liso', color);
    }
  }
  const G1 = 0x2c2323, G2 = 0xd3cdd0, G3 = 0x3f4a40;
  trazo([[5.0, 2.3], [5.35, 1.7], [5.7, 2.4], [5.35, 1.7], [5.2, 1.1]], 0.09, G1);
  trazo([[6.2, 2.35], [5.8, 2.2], [5.85, 1.45], [6.3, 1.5]], 0.09, G1);
  trazo([[5.8, 1.9], [6.25, 1.95]], 0.08, G1);
  trazo([[6.35, 2.3], [7.0, 2.4]], 0.09, G1);
  trazo([[6.7, 2.35], [6.55, 1.5], [7.1, 1.3]], 0.09, G1);
  trazo([[5.0, 1.5], [5.9, 1.25], [7.2, 1.35]], 0.06, G1);
  trazo([[7.6, 1.75], [8.2, 1.9], [7.9, 1.55], [8.4, 1.65]], 0.07, G2);
  trazo([[8.1, 2.15], [8.3, 1.6], [8.55, 2.0], [8.65, 1.6]], 0.07, G2);
  trazo([[8.8, 2.0], [8.75, 1.6], [9.05, 1.62]], 0.07, G2);
  trazo([[9.15, 2.0], [9.2, 1.6], [9.45, 1.65], [9.5, 2.0]], 0.07, G2);
  trazo([[9.65, 1.55], [9.75, 1.9], [9.95, 1.55]], 0.07, G2);
  trazo([[7.9, 1.45], [9.9, 1.5]], 0.05, G2);
  trazo([[8.5, 1.15], [8.55, 1.38], [8.68, 1.2], [8.8, 1.38], [8.85, 1.15]], 0.05, G2);
  trazo([[8.98, 1.15], [9.1, 1.38], [9.22, 1.15]], 0.05, G2);
  trazo([[6.5, 1.0], [6.7, 0.4], [6.9, 1.0], [7.1, 0.5], [7.3, 1.0]], 0.05, G3);
  trazo([[7.4, 0.9], [7.8, 0.75], [7.45, 0.55], [7.9, 0.35]], 0.05, G3);
  trazo([[7.2, 1.2], [7.35, 1.5], [7.5, 1.2], [7.17, 1.4], [7.53, 1.4], [7.2, 1.2]], 0.05, G3);
  trazo([[1.2, 1.75], [1.45, 2.15], [1.7, 1.75], [1.2, 1.75]], 0.04, G1);
  for (let i = 0; i < 9; i++) {
    const a = 0.95 + i * 0.2;
    trazo([[a, 1.45], [a + (i % 2 ? 0.1 : 0.02), 1.65]], 0.035, G1);
    if (i % 3) trazo([[a, 1.47], [a + 0.13, 1.5]], 0.035, G1);
  }
  trazo([[1.3, 1.25], [1.65, 1.1], [1.4, 0.9], [1.7, 0.75], [1.35, 0.65]], 0.045, G1);
  trazo([[2.9, 1.6], [3.1, 2.2], [3.3, 1.7], [3.5, 2.2], [3.6, 1.6]], 0.05, G1);
  trazo([[2.9, 2.25], [3.8, 2.1], [3.7, 1.5], [4.0, 1.9]], 0.05, G1);

  // ---------- Main two-storey house, set back ----------
  const X0 = 0.5, X1 = 8.6, Z0 = 2.4, Z1 = 11.9, YE = 4.9, ZR = 7.15, YR = 6.3;
  caja(X0, X1, 0, YE, Z0, Z1, 'liso', BLANCO);
  pano('der', Z0, Z1, 2.6, YE, X1 + 0.012, 'concreto', ESTUCO);
  hastial(X0, Z0, Z1, YE, ZR, YR, 'liso', BLANCO);
  hastial(X1, Z0, Z1, YE, ZR, YR, 'concreto', ESTUCO);

  const m = (YR - YE) / (ZR - Z0);
  const yAl = YE - m * 0.6 + 0.05;
  tejado(0.15, 8.8, yAl, Z0 - 0.6, YR + 0.05, ZR, 0.24);
  tejado(0.15, 8.8, YE - m * 0.1 + 0.05, Z1 + 0.1, YR + 0.05, ZR, 0.24);
  caja(0.15, 8.8, YR + 0.02, YR + 0.17, ZR - 0.12, ZR + 0.12, 'liso', 0x9c684e);

  // Dark timber eaves with exposed rafters
  caja(0.2, 8.75, yAl - 0.1, yAl - 0.01, Z0 - 0.55, Z0 - 0.47, 'liso', NEGRO);
  for (let i = 0; i < 19; i++) {
    const a = 0.3 + i * 0.455;
    caja(a, a + 0.12, yAl - 0.14, yAl + 0.01, Z0 - 0.5, Z0, 'liso', NEGRO);
  }
  caja(X0, X1, 4.62, 4.78, Z0 - 0.06, Z0, 'liso', NEGRO);

  // Large black-framed upper windows, pale curtains behind
  const vanos = [[0.9, 3.9], [5.5, 8.15]];
  for (const v of vanos) {
    ventana('frente', v[0], v[1], 3.2, 4.6, Z0, {vidrio: 0x5d554d, marco: NEGRO, grosor: 0.13, saliente: 0.09, nx: 4, ny: 1});
    caja(v[0] - 0.06, v[1] + 0.06, 3.1, 3.22, Z0 - 0.14, Z0, 'liso', NEGRO);
    const w = (v[1] - v[0]) / 4;
    for (let k = 0; k < 4; k++) {
      for (let q = 1; q < 4; q++) {
        const a = v[0] + k * w + q * w / 4;
        caja(a - 0.012, a + 0.012, 3.3, 4.5, Z0 - 0.05, Z0, 'liso', 0x3a322d);
      }
    }
  }
  // Small floodlight beside the right window
  caja(7.75, 8.0, 3.02, 3.14, Z0 - 0.3, Z0, 'metal', 0xe6e6e2);

  // ---------- Left side: arched window and small tile awning ----------
  function arco(zc, r, y0, ys, x, mat, color) {
    pano('izq', zc - r, zc + r, y0, ys, x, mat, color);
    const p = (t) => [x, ys + r * Math.sin(t), zc + r * Math.cos(t)];
    for (let i = 0; i < 4; i++) {
      const t = i * Math.PI / 4;
      cuad([x, ys, zc], p(t), p(t + Math.PI / 8), p(t + Math.PI / 4), mat, color);
    }
  }
  arco(6.6, 0.57, 3.2, 3.95, X0 - 0.015, 'liso', NEGRO);
  arco(6.6, 0.47, 3.3, 3.95, X0 - 0.03, 'vidrio', 0x39434a);
  caja(X0 - 0.05, X0, 3.3, 4.42, 6.58, 6.62, 'liso', NEGRO);
  caja(X0 - 0.05, X0, 3.92, 3.97, 6.13, 7.07, 'liso', NEGRO);
  ventana('izq', 9.0, 10.3, 3.3, 4.4, X0, {vidrio: 0x47525a, marco: NEGRO, nx: 2, ny: 1});
  ventana('izq', 4.0, 5.4, 0.9, 2.1, X0, {vidrio: 0x47525a, marco: NEGRO, nx: 2, ny: 1});
  ventana('izq', 8.4, 9.8, 0.9, 2.1, X0, {vidrio: 0x47525a, marco: NEGRO, nx: 2, ny: 1});
  cuad([0.12, 2.6, 2.4], [0.12, 2.6, 11.9], [X0, 2.85, 11.9], [X0, 2.85, 2.4], 'liso', TEJA);
  for (let i = 0; i < 38; i++) {
    const a = 2.42 + i * 0.25;
    cuad([0.12, 2.6, a], [0.12, 2.68, a + 0.1], [X0, 2.93, a + 0.1], [X0, 2.85, a], 'liso', tejas[(i * 3) % 5]);
    cuad([0.12, 2.68, a + 0.1], [0.12, 2.6, a + 0.2], [X0, 2.85, a + 0.2], [X0, 2.93, a + 0.1], 'liso', tejas[(i * 3) % 5]);
  }

  // ---------- Right single-storey wing ----------
  caja(8.6, 12.2, 0, 2.75, 0.25, 12.0, 'concreto', TERRA);
  tejado(7.7, 12.2, 2.76, -0.28, 3.45, 2.4, 0.24);
  tejado(8.62, 12.2, 2.78, 5.0, 3.45, 2.4, 0.24);
  caja(8.6, 12.2, 3.42, 3.56, 2.3, 2.5, 'liso', 0x9c684e);
  cuad([7.7, 2.75, 0], [7.7, 3.43, 2.4], [7.7, 2.75, 2.4], [7.7, 2.75, 1.2], 'concreto', TERRA);
  hastial(12.19, 0, 5.0, 2.75, 2.4, 3.43, 'concreto', TERRA);
  techo(8.6, 12.2, 5.0, 12.0, 2.76, 'concreto', 0x8f8a82);
  caja(12.05, 12.2, 2.75, 3.2, 5.0, 12.0, 'concreto', TERRA2);
  caja(8.6, 12.2, 2.75, 3.2, 11.85, 12.0, 'concreto', TERRA2);
  caja(9.6, 11.0, 2.75, 2.95, 7.4, 9.4, 'metal', 0x8b8f90);
  techo(9.7, 10.9, 7.5, 9.3, 2.97, 'vidrio', 0x9fb0b5);
  ventana('der', 8.6, 10.0, 3.4, 4.5, X1 + 0.012, {vidrio: 0x47525a, marco: NEGRO, nx: 2, ny: 1});
  ventana('fondo', 9.4, 11.2, 0.9, 2.1, 12.0, {vidrio: 0x47525a, marco: 0x4a4541, nx: 3, ny: 1});

  // ---------- Rear stepped wings ----------
  caja(0.1, 8.0, 0, 2.85, 11.9, 14.6, 'concreto', 0xcfcac0);
  tejado(0.1, 8.0, 2.87, 14.6, 3.4, 11.9, 0.27);
  for (const x of [0.11, 7.99]) {
    cuad([x, 2.85, 14.6], [x, 3.38, 11.9], [x, 2.85, 11.9], [x, 2.85, 13.2], 'concreto', 0xcfcac0);
  }
  caja(0.1, 4.6, 0, 2.6, 14.6, 19.0, 'concreto', 0xcfcac0);
  techo(0.1, 4.6, 14.6, 19.0, 2.61, 'concreto', 0x8f8a82);
  caja(0.1, 4.6, 2.6, 2.8, 18.85, 19.0, 'concreto', 0xbcb6ab);
  caja(0.1, 0.25, 2.6, 2.8, 14.6, 18.85, 'concreto', 0xbcb6ab);
  caja(4.45, 4.6, 2.6, 2.8, 14.6, 18.85, 'concreto', 0xbcb6ab);
  ventana('fondo', 5.3, 7.3, 0.2, 2.2, 14.6, {vidrio: 0x47525a, marco: NEGRO, nx: 3, ny: 1});
  ventana('der', 15.8, 17.6, 0.9, 2.1, 4.6, {vidrio: 0x47525a, marco: NEGRO, nx: 2, ny: 1});
  ventana('fondo', 1.4, 3.0, 3.6, 4.5, Z1, {vidrio: 0x47525a, marco: NEGRO, nx: 2, ny: 1});
  ventana('fondo', 5.6, 7.2, 3.6, 4.5, Z1, {vidrio: 0x47525a, marco: NEGRO, nx: 2, ny: 1});

  // Chimney
  caja(6.6, 7.2, 5.4, 6.7, 8.2, 8.8, 'liso', 0xcfcac0);
  caja(6.52, 7.28, 6.7, 6.82, 8.12, 8.88, 'liso', 0x9c684e);
}
