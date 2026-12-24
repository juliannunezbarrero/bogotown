export const medidas = { ancho: 10, fondo: 22.1, alto: 5.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e2dc, W2 = 0xd3d0c8, NEGRO = 0x1b1b1d, NEGRO2 = 0x29292c;
  const GRIS = 0x8a8b89, VID = 0x4a5c63, VOSC = 0x20272b, CREMA = 0xd9d4c8;
  const F = 4.8; // set-back facade plane

  // ---------- MAIN VOLUMES ----------
  caja(0, 2.85, 0, 5.0, F, 13.3, 'liso', W);
  caja(2.85, 5.4, 0, 4.9, F, 13.3, 'liso', W);
  caja(5.4, 10, 0, 4.75, F, 13.3, 'liso', CREMA);
  caja(5.5, 10, 0, 4.75, 13.3, 22.05, 'liso', CREMA);

  // ---------- ROOFS ----------
  inclinado(0, 5.4, 5.0, F, 5.65, 9.05, 'concreto', 0xb9b5ab);
  inclinado(0, 5.4, 5.65, 9.05, 5.0, 13.3, 'concreto', 0xb9b5ab);
  for (const x of [0.01, 5.39]) {
    cuad([x, 4.88, F], [x, 5.0, F], [x, 5.65, 9.05], [x, 4.88, 9.05], 'liso', W2);
    cuad([x, 4.88, 9.05], [x, 5.65, 9.05], [x, 5.0, 13.3], [x, 4.88, 13.3], 'liso', W2);
  }
  caja(0, 5.4, 5.6, 5.7, 8.95, 9.15, 'concreto', 0xa7a298);
  techo(5.4, 10, F, 22.05, 4.77, 'concreto', 0x85837d);
  caja(9.85, 10, 4.75, 5.05, F, 22.05, 'liso', W2);
  caja(5.5, 9.85, 4.75, 5.05, 21.9, 22.05, 'liso', W2);
  caja(5.5, 5.65, 4.75, 5.05, 13.3, 21.9, 'liso', W2);
  caja(7.2, 8.6, 4.75, 5.15, 15, 16.6, 'metal', 0x9a9c9c);
  techo(7.3, 8.5, 15.1, 16.5, 5.17, 'vidrio', VID);

  // White tiled eave
  caja(0, 2.95, 4.93, 5.02, 4.5, F, 'liso', W2);
  for (let i = 0; i < 16; i++) {
    const x = 0.03 + i * 0.182;
    caja(x, x + 0.11, 5.0, 5.07, 4.46, 4.95, 'liso', 0xefeee9);
  }
  caja(2.95, 5.1, 4.83, 4.92, 4.45, F, 'liso', 0xefeee9);
  caja(5.1, 7.7, 4.62, 4.78, 4.3, F, 'metal', 0x2b2725);

  // ---------- UPPER FLOOR ----------
  pano('frente', 0, 2.8, 4.42, 4.93, F - 0.02, 'ladrillo', 0xeceae5);
  pano('frente', 0, 0.24, 2.6, 4.42, F - 0.02, 'ladrillo', 0xeceae5);
  caja(2.74, 2.93, 2.6, 4.9, F - 0.1, F, 'liso', 0xefeee9);
  caja(0, 5.05, 2.55, 2.75, F - 0.12, F, 'liso', W2);
  const op = { vidrio: VID, marco: 0xf0efea, grosor: 0.05, saliente: 0.06 };
  ventana('frente', 0.25, 1.1, 2.77, 4.4, F - 0.02, op);
  ventana('frente', 1.1, 1.86, 2.77, 4.03, F - 0.02, op);
  ventana('frente', 1.1, 1.86, 4.03, 4.4, F - 0.02, op);
  ventana('frente', 1.86, 2.73, 2.77, 4.4, F - 0.02, { ...op, vidrio: 0x55757c });
  const os = { ...op, vidrio: 0x353c3e };
  ventana('frente', 2.95, 3.63, 2.77, 4.42, F - 0.02, os);
  ventana('frente', 3.63, 4.32, 2.77, 4.42, F - 0.02, os);
  ventana('frente', 4.32, 5.02, 2.77, 4.0, F - 0.02, os);
  ventana('frente', 4.32, 5.02, 4.0, 4.42, F - 0.02, os);
  // Tilted hopper pane
  cuad([4.36, 4.4, F - 0.06], [4.98, 4.4, F - 0.06], [4.98, 4.06, F - 0.24], [4.36, 4.06, F - 0.24], 'vidrio', 0x7d8c90);
  caja(4.34, 5.0, 4.03, 4.07, F - 0.26, F, 'liso', 0xf0efea);

  // Arched window
  const cx = 6.12, r = 0.95, yb = 2.75, ys = 3.35, n = 14;
  const px = (k, R) => cx - R * Math.cos(Math.PI * k / n);
  const py = (k, R) => ys + R * Math.sin(Math.PI * k / n);
  for (let k = 0; k < n; k++) {
    const x0 = px(k, r), x1 = px(k + 1, r), y0 = py(k, r), y1 = py(k + 1, r);
    cuad([x0, yb, F - 0.02], [x1, yb, F - 0.02], [x1, y1, F - 0.02], [x0, y0, F - 0.02], 'vidrio', 0x77705c);
    const X0 = px(k, r + 0.12), X1 = px(k + 1, r + 0.12), Y0 = py(k, r + 0.12), Y1 = py(k + 1, r + 0.12);
    cuad([x0, y0, F - 0.1], [x1, y1, F - 0.1], [X1, Y1, F - 0.1], [X0, Y0, F - 0.1], 'liso', 0xefeee9);
    cuad([x0, y0, F - 0.1], [x1, y1, F - 0.1], [x1, y1, F], [x0, y0, F], 'liso', W2);
    cuad([X0, Y0, F - 0.1], [X1, Y1, F - 0.1], [X1, Y1, F], [X0, Y0, F], 'liso', W2);
  }
  for (const x of [5.68, 6.12, 6.56]) {
    const h = ys + Math.sqrt(r * r - (x - cx) * (x - cx));
    caja(x - 0.025, x + 0.025, yb, h, F - 0.07, F, 'liso', CREMA);
  }
  caja(cx - r, cx + r, 3.6, 3.65, F - 0.07, F, 'liso', CREMA);
  caja(cx - r - 0.1, cx + r + 0.1, yb - 0.1, yb, F - 0.12, F, 'liso', W2);

  // ---------- GROUND FLOOR, SET BACK ----------
  ventana('frente', 0.2, 1.15, 0.5, 2.4, F, { vidrio: VOSC, marco: NEGRO, nx: 3, ny: 5 });
  ventana('frente', 1.2, 2.2, 0.08, 2.4, F, { vidrio: VOSC, marco: NEGRO, nx: 2, ny: 4 });
  ventana('frente', 2.25, 3.3, 0.5, 2.4, F, { vidrio: VOSC, marco: NEGRO, nx: 3, ny: 5 });
  ventana('frente', 3.7, 4.75, 0.3, 2.4, F, { vidrio: VOSC, marco: 0xe8e7e2, nx: 2 });
  ventana('frente', 4.95, 5.8, 0.06, 2.25, F, { vidrio: 0xa9b3b3, marco: NEGRO, grosor: 0.09 });
  pano('frente', 5.95, 7, 0, 2.5, F - 0.02, 'liso', 0xc9c5bb);
  aviso('frente', 1.55, 1.78, 1.95, 2.2, F - 0.09, '!', { fondo: 0xd8a020, tinta: 0x222222 });
  // White sloping parapet of the entrance ramp
  cuad([3.4, 0, 1.4], [3.4, 0.5, 1.4], [3.4, 1.35, F], [3.4, 0, F], 'liso', W);

  // Floors
  caja(0, 3.6, 0, 0.05, 0.12, F, 'concreto', 0x56585a);
  caja(3.6, 7, 0, 0.05, 0.12, F, 'concreto', 0x6b6e70);
  for (let i = 1; i < 8; i++) pano('frente', 3.6, 7, 0.0, 0.05, 0.115, 'liso', 0x3a3c3e);
  for (let i = 1; i < 8; i++) techo(3.65, 6.95, 0.12 + i * 0.58, 0.14 + i * 0.58, 0.056, 'liso', 0x4c4f51);
  for (let i = 1; i < 6; i++) techo(3.6 + i * 0.57, 3.62 + i * 0.57, 0.12, F - 0.02, 0.057, 'liso', 0x4c4f51);

  // ---------- BLACK GATE 83 31 ----------
  const z0 = 0.13, z1 = 0.23;
  for (const x of [0, 0.88, 1.72, 2.58, 3.48])
    caja(x, x + 0.1, 0, 2.7, z0, z1, 'metal', NEGRO);
  caja(0, 3.6, 2.5, 2.7, z0 - 0.02, z1 + 0.04, 'metal', NEGRO);
  caja(0, 3.6, 2.78, 2.84, z0 - 0.02, z1 + 0.04, 'metal', NEGRO);
  for (const x of [0, 0.88, 1.72, 2.58, 3.5]) caja(x, x + 0.06, 2.7, 2.78, z0, z1, 'metal', NEGRO);
  for (const y of [0.08, 1.05, 2.15])
    caja(0, 3.6, y, y + 0.05, z0 + 0.02, z1 - 0.02, 'metal', NEGRO);
  for (let i = 1; i < 28; i++) {
    const x = i * 0.128;
    caja(x - 0.01, x + 0.01, 0.05, 2.5, 0.17, 0.19, 'metal', NEGRO2);
  }
  caja(0.98, 1.72, 0.1, 1.05, 0.155, 0.205, 'metal', 0x303234);
  caja(1.82, 2.58, 0.1, 1.05, 0.155, 0.205, 'metal', 0x303234);
  caja(2.7, 3.16, 0.06, 1.02, 0.155, 0.205, 'liso', 0x75624e);
  // Floral cut-out panels
  for (const c of [0.5, 1.33, 2.16, 2.96]) {
    caja(c - 0.16, c + 0.16, 1.1, 2.12, 0.14, 0.2, 'metal', 0x252528);
    const zf = 0.132;
    for (let k = 0; k < 8; k++) {
      const y = 1.24 + k * 0.095, s = k % 2 ? 1 : -1, xx = c + s * 0.015;
      cuad([xx, y, zf], [xx + s * 0.05, y + 0.01, zf], [xx + s * 0.095, y + 0.085, zf], [xx + s * 0.025, y + 0.06, zf], 'liso', 0xb9bdbd);
    }
    pano('frente', c - 0.008, c + 0.008, 1.2, 2.0, zf, 'liso', 0xb9bdbd);
  }
  aviso('frente', 1.38, 1.98, 2.52, 2.68, z0 - 0.03, '83 31', { fondo: NEGRO, tinta: 0xf2f2f2 });
  // Side railing and open top frame
  for (const z of [1.3, 2.45, 3.6]) caja(3.52, 3.6, 0, 2.7, z, z + 0.08, 'metal', NEGRO);
  for (const y of [0.1, 1.05, 2.6]) caja(3.53, 3.59, y, y + 0.06, z1, F, 'metal', NEGRO);
  for (let i = 1; i < 30; i++) {
    const z = 0.2 + i * 0.152;
    caja(3.55, 3.57, 0.05, 2.62, z, z + 0.02, 'metal', NEGRO2);
  }
  caja(0, 0.07, 2.6, 2.7, z1, F, 'metal', NEGRO);
  caja(0, 0.06, 0, 2.6, z1, F, 'liso', 0xb8b6b0);
  // Planters behind the gate
  for (const [a, b] of [[0.12, 0.88], [2.62, 3.36]]) {
    caja(a, b, 0.04, 0.6, 0.35, 0.8, 'concreto', 0x77766f);
    for (let k = 0; k < 9; k++) {
      const x = a + 0.05 + k * 0.075, h = 1.05 + ((k * 5) % 4) * 0.12, z = 0.45 + (k % 3) * 0.1, d = ((k % 3) - 1) * 0.05;
      cuad([x - 0.025, 0.58, z], [x + 0.025, 0.58, z], [x + 0.01 + d, h, z], [x - 0.01 + d, h, z], 'liso', k % 2 ? 0x4d6038 : 0x6d7c4a);
    }
  }
  // Red wreaths under the lintel
  for (const x of [0.9, 1.42, 2.1]) caja(x, x + 0.18, 2.4, 2.5, 0.12, 0.17, 'liso', 0xa82a2a);

  // Round projecting sign
  caja(3.5, 3.56, 2.6, 2.66, -0.3, 0.15, 'metal', NEGRO);
  const disco = (x, R, col) => {
    const N = 16, p = k => [x, 2.8 + R * Math.sin(2 * Math.PI * k / N), -0.32 + R * Math.cos(2 * Math.PI * k / N)];
    for (let k = 0; k < N; k += 2) cuad([x, 2.8, -0.32], p(k), p(k + 1), p(k + 2), 'liso', col);
  };
  for (let k = 0; k < 16; k++) {
    const a = Math.PI * k / 8, b = Math.PI * (k + 1) / 8, R = 0.36;
    const ya = 2.8 + R * Math.sin(a), za = -0.32 + R * Math.cos(a), yc = 2.8 + R * Math.sin(b), zc = -0.32 + R * Math.cos(b);
    cuad([3.49, ya, za], [3.57, ya, za], [3.57, yc, zc], [3.49, yc, zc], 'metal', NEGRO);
  }
  for (const s of [-1, 1]) {
    disco(3.53 + s * 0.04, 0.36, 0x17130f);
    disco(3.53 + s * 0.046, 0.31, 0xc9b48c);
    disco(3.53 + s * 0.052, 0.28, 0x3a2016);
    const x = 3.53 + s * 0.058;
    cuad([x, 2.83, -0.5], [x, 2.98, -0.32], [x, 2.83, -0.14], [x, 2.8, -0.32], 'liso', 0xd9713a);
    pano(s < 0 ? 'izq' : 'der', -0.44, -0.2, 2.68, 2.84, x, 'liso', 0xd9713a);
  }

  // ---------- JOHANA CANO SIGN OVER THE PATIO ----------
  caja(3.6, 7.02, 2.56, 2.64, 2.5, 2.6, 'metal', NEGRO);
  caja(3.98, 6.98, 2.6, 3.36, 2.46, 2.56, 'liso', 0xb8257f);
  aviso('frente', 4.0, 6.96, 2.88, 3.34, 2.45, 'Johana Cano', { fondo: 0xc92a8c, tinta: 0xffffff });
  aviso('frente', 4.0, 6.96, 2.62, 2.88, 2.45, 'woman boutique', { fondo: 0xc92a8c, tinta: 0xffffff });

  // ---------- STAR CLUB FRONT ANNEX ----------
  caja(7, 10, 0, 2.55, 0.3, F, 'liso', NEGRO2);
  caja(7, 10, 2.5, 3.2, 0.14, F, 'liso', W);
  caja(7, 10, 3.2, 3.26, 0.11, F, 'liso', 0xf0efea);
  caja(7, 7.12, 0, 2.5, 0.12, 0.3, 'metal', NEGRO);
  caja(9.78, 10, 0, 2.5, 0.12, 0.3, 'liso', W);
  caja(7.12, 9.78, 0, 0.1, 0.12, 0.3, 'concreto', 0x6a6865);
  const paso = 2.66 / 4;
  for (let i = 0; i < 4; i++) {
    const a = 7.12 + i * paso;
    ventana('frente', a, a + paso, 0.1, 2.5, 0.29, { vidrio: 0x14181b, marco: i === 1 || i === 2 ? 0xaaa59c : 0x4a4947, grosor: 0.07, saliente: 0.07 });
  }
  aviso('frente', 7.82, 8.42, 1.72, 1.88, 0.2, 'CLUB', { fondo: 0x14181b, tinta: 0xe8e8e8 });
  aviso('frente', 7.24, 9.62, 1.12, 1.68, 0.19, 'STAR', { fondo: 0x14181b, tinta: 0xd59a45 });
  // Black mesh fence on the patio side
  for (let i = 0; i < 6; i++) {
    const z = 0.3 + i * 0.88;
    caja(6.94, 7, 0, 2.55, z, z + 0.06, 'metal', 0x111113);
  }
  for (const y of [0.08, 1.3, 2.48]) caja(6.95, 7, y, y + 0.05, 0.3, F, 'metal', 0x111113);
  for (let i = 0; i < 2; i++) {
    const a = 0.4 + i * 0.88;
    cuad([6.97, 0.12, a], [6.97, 0.18, a], [6.97, 2.48, a + 0.82], [6.97, 2.42, a + 0.82], 'metal', 0x454549);
    cuad([6.96, 2.42, a], [6.96, 2.48, a], [6.96, 0.18, a + 0.82], [6.96, 0.12, a + 0.82], 'metal', 0x454549);
  }

  // ---------- REAR AND INNER SIDE ----------
  const ot = { vidrio: VID, marco: W, nx: 2 };
  for (const y of [1.0, 3.2]) {
    ventana('fondo', 0.7, 2.2, y, y + 1.2, 13.3, ot);
    ventana('fondo', 3.0, 4.5, y, y + 1.2, 13.3, ot);
    ventana('fondo', 8.0, 9.4, y, y + 1.2, 22.05, ot);
    ventana('izq', 14.6, 16.2, y, y + 1.2, 5.5, ot);
    ventana('izq', 18.2, 19.8, y, y + 1.2, 5.5, ot);
  }
  ventana('fondo', 6.0, 7.4, 3.2, 4.4, 22.05, ot);
  ventana('fondo', 6.2, 7.2, 0.05, 2.2, 22.05, { vidrio: VOSC, marco: GRIS });
}
