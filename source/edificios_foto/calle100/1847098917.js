export const medidas = { ancho: 8.8, fondo: 21.6, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.8, H = 7.5, R = 0.6, ZB = 17;
  const NAR = 0xb5673a, ROJO = 0x96382c, BLANCO = 0xe6e4dc, VID = 0x3c464a;
  const AMA = 0xe3bd48, LAT = 0xa87050, GRIS = 0x8c8a84, OSC = 0x2e2826;

  // ---------- massing ----------
  caja(0, W, 0, 6.95, R, ZB, 'liso', LAT);
  // front layer, leaving the two recessed entrances open
  caja(0, 3.2, 0, 6.95, 0, R, 'liso', NAR);
  caja(3.2, 4.9, 3.0, 6.95, 0, R, 'liso', NAR);
  caja(4.9, 6.2, 0, 6.95, 0, R, 'liso', NAR);
  caja(6.2, 8.3, 3.0, 6.95, 0, R, 'liso', NAR);
  caja(8.3, W, 0, 6.95, 0, R, 'liso', NAR);
  // parapets
  caja(0, W, 6.95, H, 0, 0.2, 'liso', NAR);
  caja(0, 0.18, 6.95, 7.3, 0.2, ZB, 'liso', LAT);
  caja(W - 0.18, W, 6.95, 7.3, 0.2, ZB, 'liso', LAT);
  caja(0.18, W - 0.18, 6.95, 7.2, ZB - 0.18, ZB, 'liso', LAT);
  // red coping
  caja(0, W, H - 0.1, 7.6, -0.08, 0.26, 'liso', ROJO);
  // rear single-storey volume
  caja(0, W, 0, 3.3, ZB, 21.6, 'liso', LAT);
  techo(0, W, ZB, 21.6, 3.32, 'concreto', GRIS);
  // main roof
  techo(0.18, W - 0.18, 0.2, ZB - 0.18, 6.98, 'concreto', GRIS);
  caja(5.6, 7.4, 6.95, 7.45, 9, 11.4, 'concreto', 0x9a958c);
  techo(5.7, 7.3, 9.1, 11.3, 7.47, 'vidrio', 0x7d8b90);
  caja(1.6, 2.6, 6.95, 7.5, 12.5, 13.5, 'liso', 0x55595c);

  // ---------- upper windows ----------
  const sup = [[0.66, 2.5], [3.26, 5.12], [5.9, 7.95]];
  for (const [a, b] of sup) {
    ventana('frente', a, b, 4.78, 5.95, 0, {vidrio: VID, marco: BLANCO, grosor: 0.07, saliente: 0.06, nx: 1, ny: 1});
    // wide centre pane with narrow side panes
    const q = (b - a) * 0.24;
    caja(a + q - 0.03, a + q + 0.03, 4.8, 5.93, -0.06, 0, 'liso', BLANCO);
    caja(b - q - 0.03, b - q + 0.03, 4.8, 5.93, -0.06, 0, 'liso', BLANCO);
    // dark security bars
    const n = 10;
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.01, x + 0.01, 4.8, 5.93, -0.045, 0, 'metal', 0x5b5d5c);
    }
    caja(a - 0.05, b + 0.05, 4.7, 4.78, -0.1, 0, 'liso', 0xa65a33);
  }

  // ---------- ground floor left window ----------
  ventana('frente', 0.75, 2.12, 1.2, 3.0, 0, {vidrio: VID, marco: BLANCO, grosor: 0.07, saliente: 0.06});
  pano('frente', 0.82, 1.2, 1.27, 2.93, -0.03, 'vidrio', 0x2f7a58);
  caja(1.18, 1.25, 1.22, 2.98, -0.07, 0, 'liso', BLANCO);
  for (let i = 1; i < 8; i++) {
    const x = 1.25 + 0.8 * i / 8;
    caja(x - 0.014, x + 0.014, 1.22, 2.98, -0.08, 0, 'liso', BLANCO);
  }
  for (const y of [1.65, 2.1, 2.55]) caja(1.25, 2.06, y - 0.015, y + 0.015, -0.085, 0, 'liso', BLANCO);
  caja(0.7, 2.17, 1.12, 1.2, -0.1, 0, 'liso', 0xa65a33);

  // ---------- red arch ----------
  const cx = 4.05, cy = 3.3, ro = 1.25, ri = 0.85, zf = -0.14;
  caja(cx - ro, cx - ri, 0, cy, zf, 0, 'liso', ROJO);
  caja(cx + ri, cx + ro, 0, cy, zf, 0, 'liso', ROJO);
  pano('frente', cx - ri, cx + ri, 3.0, cy, -0.015, 'liso', 0xa94a30);
  const N = 18;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * i / N, t1 = Math.PI * (i + 1) / N;
    const P = (r, t, z) => [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
    cuad(P(ri, t0, zf), P(ro, t0, zf), P(ro, t1, zf), P(ri, t1, zf), 'liso', ROJO);
    cuad(P(ro, t0, zf), P(ro, t0, 0), P(ro, t1, 0), P(ro, t1, zf), 'liso', ROJO);
    cuad(P(ri, t0, zf), P(ri, t0, 0), P(ri, t1, 0), P(ri, t1, zf), 'liso', 0x7c2d24);
    // tympanum
    const xa = cx + ri * Math.cos(t0), xb = cx + ri * Math.cos(t1);
    cuad([xa, cy, -0.015], [xa, cy + ri * Math.sin(t0), -0.015],
         [xb, cy + ri * Math.sin(t1), -0.015], [xb, cy, -0.015], 'liso', 0xa94a30);
  }
  // recessed glazed door in the arch
  ventana('frente', 3.2, 4.9, 0.08, 3.0, R, {vidrio: 0x39342f, marco: 0x5a3026, grosor: 0.09, saliente: 0.07, nx: 3, ny: 1});
  caja(3.2, 4.9, 2.25, 2.35, R - 0.08, R, 'liso', 0x5a3026);
  caja(3.2, 4.9, 0, 0.08, 0.02, R, 'concreto', 0x85796c);

  // ---------- restaurant entrance ----------
  caja(6.2, 8.3, 0, 0.06, 0.02, R, 'concreto', 0x85796c);
  pano('frente', 6.2, 8.3, 0.06, 3.0, R - 0.01, 'liso', OSC);
  ventana('frente', 6.25, 6.8, 0.1, 2.9, R - 0.01, {vidrio: 0x3a3029, marco: 0x8a6a3c, ny: 2});
  ventana('frente', 6.85, 7.75, 0.08, 2.9, R - 0.01, {vidrio: 0x241f1d, marco: 0x8a6a3c, nx: 2});
  ventana('frente', 7.8, 8.25, 0.1, 2.9, R - 0.01, {vidrio: 0x3a3029, marco: 0x8a6a3c, ny: 2});
  // red jambs
  caja(5.98, 6.2, 0, 3.0, -0.06, 0, 'liso', 0xa52e27);
  caja(8.3, 8.46, 0, 3.0, -0.06, 0, 'liso', 0xa52e27);

  // yellow awning
  const ax0 = 5.6, ax1 = 8.5, az = -0.9;
  caja(ax0, ax1, 3.06, 3.12, az, 0, 'liso', 0xb8943c);
  inclinado(ax0, ax1, 3.2, az, 3.5, 0, 'liso', AMA);
  caja(ax0, ax1, 2.98, 3.2, az - 0.03, az, 'liso', AMA);
  for (const x of [ax0, ax1])
    cuad([x, 3.06, az], [x, 3.06, 0], [x, 3.5, 0], [x, 3.2, az], 'liso', 0xcaa53e);

  // lanterns hanging from the awning
  for (const x of [6.7, 8.2]) {
    const z = -0.55;
    caja(x - 0.015, x + 0.015, 2.75, 3.08, z - 0.015, z + 0.015, 'metal', 0x6b2a20);
    caja(x - 0.12, x + 0.12, 2.7, 2.77, z - 0.12, z + 0.12, 'liso', 0xd8a53a);
    caja(x - 0.19, x + 0.19, 2.6, 2.7, z - 0.19, z + 0.19, 'liso', 0xc4261f);
    caja(x - 0.25, x + 0.25, 2.38, 2.6, z - 0.2, z + 0.2, 'liso', 0xd12b22);
    caja(x - 0.2, x + 0.2, 2.38, 2.6, z - 0.25, z + 0.25, 'liso', 0xd12b22);
    caja(x - 0.19, x + 0.19, 2.28, 2.38, z - 0.19, z + 0.19, 'liso', 0xc4261f);
    caja(x - 0.1, x + 0.1, 2.22, 2.28, z - 0.1, z + 0.1, 'liso', 0xd8a53a);
    caja(x - 0.04, x + 0.04, 1.98, 2.22, z - 0.04, z + 0.04, 'liso', 0xc4261f);
  }

  // ---------- signs ----------
  const CREMA = 0xf0e6d6, TINTA = 0xc0251f;
  caja(5.34, 7.95, 3.52, 4.68, -0.1, 0, 'liso', CREMA);
  aviso('frente', 5.38, 7.91, 4.3, 4.64, -0.115, 'RESTAURANTE CHINO', {fondo: CREMA, tinta: TINTA});
  aviso('frente', 5.75, 7.55, 3.92, 4.3, -0.115, 'PHOENIX', {fondo: CREMA, tinta: TINTA});
  aviso('frente', 5.75, 7.55, 3.56, 3.92, -0.115, 'DORADO', {fondo: CREMA, tinta: TINTA});
  // small dish pictures at the sign ends
  pano('frente', 5.42, 5.7, 3.62, 4.2, -0.115, 'liso', 0xd99a4a);
  pano('frente', 7.6, 7.88, 3.62, 4.2, -0.115, 'liso', 0x7f9a58);

  // vertical sign at the right edge
  caja(8.2, 8.72, 6.05, 7.3, -0.12, 0, 'liso', AMA);
  aviso('frente', 8.23, 8.69, 6.7, 7.22, -0.135, '中', {fondo: AMA, tinta: 0x2f6b3c});
  aviso('frente', 8.23, 8.69, 6.12, 6.64, -0.135, '餐', {fondo: AMA, tinta: 0x2f6b3c});
  const letras = ['金', '凰', '樓'];
  for (let i = 0; i < 3; i++) {
    const y = 5.35 - i * 0.68;
    aviso('frente', 8.18, 8.74, y, y + 0.58, -0.02, letras[i], {fondo: NAR, tinta: 0xe8c040});
  }

  // menu boards between the arch and the entrance
  caja(4.96, 5.92, 0.95, 2.85, -0.19, 0, 'liso', 0xe2c25a);
  rejilla(4.99, 5.89, 1.0, 2.5, 3, 4, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, -0.2, 'liso', (i + j) % 2 ? 0xa8693a : 0xf0e3b0);
  }, {margenX: 0.04, margenY: 0.05});
  aviso('frente', 5.0, 5.88, 2.54, 2.81, -0.2, 'MENÚ', {fondo: 0xe2c25a, tinta: TINTA});
  // narrow menu on the right pier
  caja(8.48, 8.76, 1.0, 2.3, -0.06, 0, 'liso', 0xe6cf7a);
  for (let j = 0; j < 3; j++)
    pano('frente', 8.51, 8.73, 1.08 + j * 0.4, 1.4 + j * 0.4, -0.07, 'liso', j % 2 ? 0xf2e8c8 : 0xb06a3a);

  // small lamp high on the facade
  caja(3.85, 4.0, 6.75, 6.87, -0.16, 0, 'metal', 0xd8d8d2);

  // ---------- back (inferred) ----------
  for (const [a, b] of [[0.8, 2.6], [3.5, 5.3], [6.2, 8.0]])
    ventana('fondo', a, b, 4.6, 5.9, ZB, {vidrio: VID, marco: BLANCO, nx: 3});
  ventana('fondo', 0.9, 2.7, 1.1, 2.4, 21.6, {vidrio: VID, marco: BLANCO, nx: 3, saliente: 0});
  ventana('fondo', 5.8, 7.6, 1.1, 2.4, 21.6, {vidrio: VID, marco: BLANCO, nx: 3, saliente: 0});
  pano('fondo', 3.8, 4.8, 0, 2.2, 21.6, 'metal', 0x6a6f70);
}
