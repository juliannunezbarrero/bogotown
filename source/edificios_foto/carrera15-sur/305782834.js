export const medidas = { ancho: 12.4, fondo: 34.8, alto: 10.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e4, AZUL = 0x2348a0, AZULC = 0x4468b4, AZULO = 0x1b3780;
  const ROJO = 0xc0332c, OSCURO = 0x34373b, VID = 0x2b3a45, MARCO = 0x1d2023;
  const LADO = 0xcfcdc6, LOSA = 0x8f8f8b;
  const W = 12.4;

  // underside that closes projecting boxes
  const sofito = (x0, x1, y, z0, z1, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- MASSING ----------
  caja(0, W, 2.95, 9.6, 0.2, 24, 'concreto', LADO);      // upper storeys
  caja(0, W, 0, 2.95, 2.0, 24, 'concreto', LADO);        // ground floor, main body
  caja(0, W, 0, 6.4, 24, 33.8, 'concreto', 0xc4c1b9);    // lower rear volume
  // ground floor front, leaving two recessed entrances
  caja(0, 0.35, 0, 2.95, 0.15, 2.0, 'liso', OSCURO);
  caja(0.35, 2.5, 0, 2.95, 1.2, 2.0, 'liso', 0x23304f);
  caja(2.5, 4.7, 0, 2.95, 0.6, 2.0, 'liso', BLANCO);
  caja(6.45, W, 0, 2.95, 0.6, 2.0, 'liso', BLANCO);
  sofito(0, W, 2.93, 0.2, 2.0, 0xb9b9b6);

  // ---------- UPPER FACADE ----------
  caja(0, W, 3.65, 4.4, 0, 0.2, 'liso', BLANCO);
  caja(0, W, 5.95, 7.4, 0, 0.2, 'liso', BLANCO);
  caja(0, W, 9.05, 9.6, 0, 0.2, 'liso', BLANCO);
  sofito(0, W, 5.95, 0, 0.2, BLANCO);
  sofito(0, W, 9.05, 0, 0.2, BLANCO);

  const vanos = [[0.35, 3.7], [4.15, 7.7], [8.15, 12.02]];
  const pisos = [[4.4, 5.95], [7.4, 9.05]];
  for (const [y0, y1] of pisos) {
    caja(0, 0.35, y0, y1, 0, 0.2, 'liso', OSCURO);
    caja(12.02, W, y0, y1, 0, 0.2, 'liso', OSCURO);
    caja(3.7, 4.15, y0, y1, 0, 0.2, 'liso', BLANCO);
    caja(7.7, 8.15, y0, y1, 0, 0.2, 'liso', BLANCO);
    for (const [a, b] of vanos) {
      ventana('frente', a, b, y0, y1, 0.2, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.06, nx: 3, ny: 1});
      caja(a, b, y1 - 0.38, y1 - 0.32, 0.13, 0.2, 'metal', MARCO); // upper transom
    }
  }

  // ---------- BLUE RIBBED METAL BANDS ----------
  const faja = (x0, x1, y0, y1, zf) => {
    caja(x0, x1, y0, y1 - 0.15, zf, 0.1, 'metal', AZUL);
    caja(x0, x1, y1 - 0.15, y1, zf - 0.06, 0.2, 'metal', AZULC);
    sofito(x0, x1, y0, zf, 0.1, AZULO);
    sofito(x0, x1, y1 - 0.15, zf - 0.06, zf, AZULO);
    const n = Math.round((x1 - x0) / 0.28), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const x = x0 + (i + 0.5) * d;
      caja(x - 0.022, x + 0.022, y0 + 0.02, y1 - 0.15, zf - 0.025, zf, 'metal', AZULO);
    }
  };
  faja(0, W, 6.0, 6.8, -0.4);
  faja(0, W, 9.25, 10.15, -0.4);
  faja(0, 2.8, 2.88, 3.65, -0.5);

  // ---------- RED FASCIA ----------
  caja(2.8, W, 2.9, 3.65, -0.45, 0.2, 'liso', ROJO);
  caja(2.8, W, 3.6, 3.68, -0.49, 0.1, 'metal', 0xa32a25);
  sofito(2.8, W, 2.9, -0.45, 0.2, 0x8f2622);
  // small cameras / lamps on top of the fascia
  for (const x of [3.0, 9.8, 10.9]) {
    caja(x, x + 0.06, 3.68, 3.8, -0.4, -0.34, 'metal', MARCO);
    caja(x - 0.06, x + 0.16, 3.78, 3.88, -0.48, -0.3, 'metal', MARCO);
  }

  // ---------- LEFT ENTRANCE (offices) ----------
  ventana('frente', 0.55, 2.4, 0.05, 2.3, 1.2, {vidrio: 0x39444c, marco: 0x8b8178, grosor: 0.09, nx: 4, ny: 1});
  caja(0.35, 2.5, 2.38, 2.93, 1.05, 1.2, 'liso', 0x1d2c55);
  pano('frente', 1.0, 1.35, 2.52, 2.72, 1.03, 'liso', 0xdedede);
  pano('frente', 1.65, 2.0, 2.52, 2.72, 1.03, 'liso', 0xdedede);
  caja(0.35, 2.5, 0, 0.06, 0.6, 1.2, 'concreto', 0x9a9a96);
  caja(2.42, 2.58, 0, 2.93, 0.25, 0.6, 'liso', 0x1d2f66);
  caja(2.58, 2.95, 0, 2.93, 0.2, 0.6, 'liso', ROJO);

  // ---------- ROLL-UP SHUTTERS ----------
  for (const [a, b] of [[3.05, 3.65], [3.9, 4.6]]) {
    pano('frente', a, b, 0.05, 2.85, 0.58, 'metal', 0xc9c8c2);
    for (let i = 0; i < 18; i++) {
      const y = 0.12 + i * 0.152;
      caja(a, b, y, y + 0.05, 0.54, 0.6, 'metal', 0xaaa9a3);
    }
  }
  caja(3.67, 3.88, 0, 2.93, 0.45, 0.6, 'liso', BLANCO);
  // graffiti strokes on the white pier
  cuad([3.71, 1.95, 0.44], [3.84, 2.05, 0.44], [3.84, 2.09, 0.44], [3.71, 1.99, 0.44], 'liso', 0x5a4038);
  cuad([3.76, 1.55, 0.44], [3.79, 1.55, 0.44], [3.81, 2.0, 0.44], [3.78, 2.0, 0.44], 'liso', 0x5a4038);

  // ---------- STORE ENTRANCE (open, recessed) ----------
  ventana('frente', 4.8, 6.35, 0.08, 2.4, 2.0, {vidrio: 0x20272b, marco: 0x55585a, grosor: 0.06, nx: 2, ny: 1});
  pano('der', 0.6, 2.0, 0, 2.93, 4.71, 'liso', 0x77787a);
  pano('izq', 0.6, 2.0, 0, 2.93, 6.44, 'liso', 0x77787a);
  caja(4.7, 6.45, 2.45, 2.93, 0.5, 0.72, 'metal', 0xd2d1cc);
  sofito(4.7, 6.45, 2.45, 0.5, 0.72, 0x888888);
  for (let i = 0; i < 8; i++) {
    const x = 4.85 + i * 0.19, s = (i % 3) * 0.05;
    cuad([x, 2.55 + s, 0.49], [x + 0.03, 2.55 + s, 0.49], [x + 0.13, 2.8 - s, 0.49], [x + 0.1, 2.8 - s, 0.49], 'liso', 0x50423e);
  }
  caja(4.7, 6.45, 0, 0.05, 0.6, 2.0, 'concreto', 0x8a8a86);
  caja(4.6, 4.72, 0, 2.93, 0.45, 0.6, 'liso', BLANCO);
  caja(6.38, 6.55, 0, 2.93, 0.45, 0.65, 'liso', BLANCO);

  // ---------- DISPLAY WINDOWS ----------
  const vit = {vidrio: 0x46545a, marco: 0xdcdcd8, grosor: 0.07, saliente: 0.07};
  ventana('frente', 6.6, 7.65, 0.2, 2.85, 0.6, {...vit, nx: 1, ny: 1});
  ventana('frente', 7.8, 11.8, 0.2, 2.85, 0.6, {...vit, nx: 3, ny: 1});
  caja(6.55, 11.85, 0, 0.18, 0.5, 0.6, 'liso', 0xc8c8c4);
  // red lower shelving strip visible at the glass
  caja(6.7, 7.55, 0.75, 1.0, 0.55, 0.6, 'liso', 0xb5322c);
  // promotional posters
  const cartel = (a, b, y0, y1, fondo, c1, c2) => {
    caja(a, b, y0, y1, 0.53, 0.6, 'liso', 0xf0f0ea);
    pano('frente', a + 0.04, b - 0.04, y0 + 0.04, y1 - 0.04, 0.522, 'liso', fondo);
    const h = y1 - y0, w = b - a;
    pano('frente', a + 0.1, b - 0.1, y1 - 0.3, y1 - 0.12, 0.514, 'liso', c1);
    pano('frente', a + 0.1, a + w * 0.48, y0 + 0.12, y0 + h * 0.6, 0.514, 'liso', c2);
    pano('frente', a + w * 0.55, b - 0.1, y0 + 0.2, y0 + h * 0.55, 0.514, 'liso', c1);
  };
  cartel(6.72, 7.52, 1.5, 2.65, 0x4f9fca, 0xe6d84a, 0x63b04e);
  cartel(8.05, 8.9, 1.5, 2.65, 0x6fb4d6, 0xe8e4ee, 0xd14f7c);
  cartel(9.5, 10.4, 1.5, 2.65, 0xd7d13f, 0x5bad55, 0xe07b2f);

  // red end column
  caja(11.88, W, 0, 2.93, 0.1, 0.6, 'liso', ROJO);
  pano('frente', 12.05, 12.22, 1.1, 2.3, 0.09, 'liso', 0xd8685f);

  // ---------- D1 SIGN ----------
  const sx = 6.6, sy = 2.8, S = 1.55, zs = -0.72;
  caja(sx, sx + S, sy, sy + S, zs, 0.05, 'liso', 0xe6e6e2);
  sofito(sx, sx + S, sy, zs, 0.05, 0xbababa);
  pano('frente', sx + 0.06, sx + S - 0.06, sy + 0.06, sy + S - 0.06, zs - 0.01, 'liso', 0xcf2a27);
  const ang = 0.42, ca = Math.cos(ang), sa = Math.sin(ang);
  const cx = sx + 0.64, cy = sy + 0.7;
  const P = (u, v) => [cx + u * ca - v * sa, cy + u * sa + v * ca, zs - 0.02];
  cuad(P(-0.4, -0.5), P(-0.1, -0.5), P(-0.1, 0.5), P(-0.4, 0.5), 'liso', 0xffffff);
  const N = 12;
  for (let i = 0; i < N; i++) {
    const t0 = -Math.PI / 2 + Math.PI * i / N, t1 = -Math.PI / 2 + Math.PI * (i + 1) / N;
    cuad(
      P(-0.1 + 0.13 * Math.cos(t0), 0.22 * Math.sin(t0)),
      P(-0.1 + 0.5 * Math.cos(t0), 0.5 * Math.sin(t0)),
      P(-0.1 + 0.5 * Math.cos(t1), 0.5 * Math.sin(t1)),
      P(-0.1 + 0.13 * Math.cos(t1), 0.22 * Math.sin(t1)),
      'liso', 0xffffff);
  }
  const kx = sx + 1.1, ky = sy + 1.07, r = 0.29;
  const C = (t) => [kx + r * Math.cos(t), ky + r * Math.sin(t), zs - 0.032];
  for (let i = 0; i < 10; i++) {
    const t = i * Math.PI / 5, d = Math.PI / 10;
    cuad([kx, ky, zs - 0.032], C(t), C(t + d), C(t + 2 * d), 'liso', 0xf4bd2c);
  }
  const zu = zs - 0.044;
  cuad([kx - 0.02, ky - 0.18, zu], [kx + 0.08, ky - 0.18, zu], [kx + 0.08, ky + 0.19, zu], [kx - 0.02, ky + 0.19, zu], 'liso', 0x24479c);
  cuad([kx - 0.12, ky + 0.04, zu], [kx - 0.02, ky + 0.07, zu], [kx - 0.02, ky + 0.19, zu], [kx - 0.12, ky + 0.12, zu], 'liso', 0x24479c);

  // ---------- ROOF ----------
  techo(0.2, W - 0.2, 0.2, 23.8, 9.62, 'concreto', LOSA);
  caja(0, 0.2, 9.6, 9.95, 0.2, 24, 'concreto', LADO);
  caja(W - 0.2, W, 9.6, 9.95, 0.2, 24, 'concreto', LADO);
  caja(0.2, W - 0.2, 9.6, 9.95, 23.8, 24, 'concreto', LADO);
  caja(4.2, 8.2, 9.6, 9.85, 9, 13, 'concreto', 0xbdbbb4);
  techo(4.35, 8.05, 9.15, 12.85, 9.87, 'vidrio', 0x6d8690);
  for (let i = 1; i < 4; i++) {
    const x = 4.2 + i;
    caja(x - 0.03, x + 0.03, 9.85, 9.91, 9, 13, 'metal', 0x8b8f92);
  }
  caja(1.5, 2.5, 9.6, 10.1, 17, 18, 'metal', 0xb4b7b8);
  caja(3.0, 4.0, 9.6, 10.1, 17, 18, 'metal', 0xb4b7b8);

  // rear lower roof
  techo(0.2, W - 0.2, 24, 33.6, 6.42, 'concreto', 0x85847f);
  caja(0, 0.2, 6.4, 6.75, 24, 33.8, 'concreto', LADO);
  caja(W - 0.2, W, 6.4, 6.75, 24, 33.8, 'concreto', LADO);
  caja(0.2, W - 0.2, 6.4, 6.75, 33.6, 33.8, 'concreto', LADO);

  // ---------- BACK FACADES ----------
  for (const [a, b] of vanos) {
    ventana('fondo', a + 0.4, b - 0.4, 7.5, 8.9, 24, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('fondo', a + 0.4, b - 0.4, 4.2, 5.6, 33.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }
  ventana('fondo', 0.8, 3.4, 1.1, 2.4, 33.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('fondo', 8.6, 11.6, 1.1, 2.4, 33.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  caja(5.0, 7.4, 0, 2.6, 33.8, 33.88, 'metal', 0x6e7376);
}
