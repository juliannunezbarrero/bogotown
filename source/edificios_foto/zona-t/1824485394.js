export const medidas = { ancho: 10, fondo: 27, alto: 7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const RED = 0x7a1f2e, DRED = 0x5c1622, WHITE = 0xe6e3df, DARK = 0x2a2524;
  const GLASS = 0x2f393c, WALL = 0xb9b2a6, ROOF = 0x77746f, BEIGE = 0xb5a78f;
  const PLANTER = 0x3a2824, CREAM = 0xf0e4cc;

  // ---------- main volumes, following the L-shaped lot with its side patio ----------
  caja(0, 10, 0, 5.5, 2.6, 15.6, 'concreto', WALL);
  caja(6.9, 10, 0, 4.4, 15.6, 20.6, 'concreto', WALL);
  caja(0, 10, 0, 5, 20.6, 26.4, 'concreto', WALL);
  techo(0.15, 9.85, 2.75, 15.45, 5.52, 'concreto', ROOF);
  techo(7.05, 9.85, 15.6, 20.6, 4.42, 'concreto', ROOF);
  techo(0.15, 9.85, 20.75, 26.25, 5.02, 'concreto', ROOF);

  // low roof parapets
  caja(0, 0.15, 5.5, 5.85, 2.7, 15.6, 'concreto', WALL);
  caja(9.85, 10, 5.5, 5.85, 2.7, 15.6, 'concreto', WALL);
  caja(0.15, 9.85, 5.5, 5.85, 15.45, 15.6, 'concreto', WALL);
  caja(9.85, 10, 4.4, 4.7, 15.6, 20.6, 'concreto', WALL);
  caja(6.9, 7.05, 4.4, 4.7, 15.6, 20.6, 'concreto', WALL);
  caja(0, 10, 5, 5.3, 20.6, 20.75, 'concreto', WALL);
  caja(0, 10, 5, 5.3, 26.25, 26.4, 'concreto', WALL);
  caja(0, 0.15, 5, 5.3, 20.75, 26.25, 'concreto', WALL);
  caja(9.85, 10, 5, 5.3, 20.75, 26.25, 'concreto', WALL);

  // skylights and kitchen extraction
  for (let i = 0; i < 3; i++) {
    const z = 5 + i * 3;
    caja(3, 7, 5.5, 5.75, z, z + 1.5, 'metal', 0x8b8e90);
    techo(3.1, 6.9, z + 0.1, z + 1.4, 5.77, 'vidrio', 0x71868d);
  }
  caja(7.8, 9, 5, 5.8, 22.5, 23.8, 'metal', 0x969a9c);
  caja(2, 2.5, 5, 6.2, 23, 23.5, 'metal', 0x85898b);

  // ---------- burgundy sign wall ----------
  caja(0, 10, 4.6, 6.6, 2.45, 2.7, 'liso', RED);
  caja(0, 10, 6.6, 6.65, 2.42, 2.73, 'metal', DRED);
  for (const x of [2.5, 5, 7.5]) {
    pano('frente', x - 0.01, x + 0.01, 4.95, 6.6, 2.44, 'liso', DRED);
  }
  aviso('frente', 4.25, 5.9, 5.88, 6.34, 2.42, 'VIA DEL', {fondo: RED, tinta: CREAM});
  aviso('frente', 4.0, 6.1, 5.2, 5.88, 2.42, 'CUORE', {fondo: RED, tinta: CREAM});

  // lamps on top of the sign wall
  for (const x of [1.3, 2.7, 7.4, 8.7]) {
    caja(x - 0.02, x + 0.02, 6.62, 6.95, 2.5, 2.54, 'metal', DARK);
    caja(x - 0.07, x + 0.07, 6.78, 6.9, 2.28, 2.52, 'metal', DARK);
    caja(x - 0.14, x + 0.14, 6.7, 6.79, 2.2, 2.48, 'metal', DARK);
  }

  // ---------- glazed ground floor below the awning ----------
  caja(0, 4.1, 0, 3.4, 0.8, 2.6, 'liso', DARK);
  caja(5.7, 10, 0, 3.4, 0.8, 2.6, 'liso', DARK);
  caja(4.1, 5.7, 2.75, 3.4, 0.8, 2.6, 'liso', DARK);

  // left dining room
  rejilla(0.15, 4.0, 0.7, 3.15, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.8, {vidrio: GLASS, marco: 0x211d1c, grosor: 0.06});
  }, {margenX: 0.03, margenY: 0});

  // right dining room
  const right = [[5.8, 7.2], [7.25, 8.65], [8.7, 9.85]];
  for (const [a, b] of right) {
    ventana('frente', a, b, 0.7, 3.15, 0.8, {vidrio: GLASS, marco: 0x211d1c, grosor: 0.06});
  }

  // Pasta Fresca sign and its row of small bulbs
  caja(6.25, 8.55, 2.36, 2.68, 0.66, 0.8, 'liso', RED);
  aviso('frente', 6.3, 8.5, 2.39, 2.65, 0.64, 'Pasta Fresca', {fondo: RED, tinta: CREAM});
  caja(6.25, 8.55, 2.31, 2.36, 0.68, 0.8, 'metal', DARK);
  for (let i = 0; i < 10; i++) {
    const x = 6.36 + i * 0.23;
    caja(x - 0.025, x + 0.025, 2.25, 2.32, 0.7, 0.75, 'liso', 0xffdf9a);
  }

  // recessed entrance
  caja(4.1, 5.7, 0, 0.05, 0.6, 2.6, 'liso', 0x65262b);
  pano('frente', 4.1, 5.7, 0.05, 2.75, 2.58, 'liso', BEIGE);
  for (const y of [0.7, 1.4, 2.1]) {
    pano('frente', 4.1, 4.85, y, y + 0.025, 2.565, 'liso', 0x8c806d);
  }
  ventana('frente', 4.9, 5.65, 0.05, 2.5, 2.58, {vidrio: 0x252b2c, marco: 0x30201b, grosor: 0.1});
  caja(5.02, 5.06, 0.9, 1.4, 2.46, 2.58, 'metal', 0xb59a62);
  caja(4.02, 4.14, 0, 3.4, 0.72, 0.85, 'metal', DARK);
  caja(5.66, 5.78, 0, 3.4, 0.72, 0.85, 'metal', DARK);
  caja(4.25, 4.75, 2.25, 2.45, 2.5, 2.6, 'liso', 0xd8cbb0);

  // ---------- planters with low hedge ----------
  const planters = [[0.05, 2.4], [2.43, 3.95], [5.45, 6.6], [6.63, 9.95]];
  for (const [a, b] of planters) {
    caja(a, b, 0, 0.7, 0.2, 0.8, 'metal', PLANTER);
    caja(a, b, 0.67, 0.73, 0.18, 0.8, 'metal', 0x4a342e);
    const n = Math.round((b - a) / 0.38);
    const w = (b - a - 0.1) / n;
    for (let i = 0; i < n; i++) {
      const h = 0.27 + ((i * 7 + 3) % 5) * 0.055;
      const x = a + 0.05 + i * w;
      caja(x, x + w, 0.7, 0.7 + h, 0.27 + (i % 2) * 0.05, 0.7,
        'liso', i % 2 ? 0x486039 : 0x3b5230);
    }
  }
  // taller shrubs beside the entrance and at the right corner
  for (const [x, h] of [[3.45, 1.15], [5.85, 1.25], [9.4, 1.15]]) {
    caja(x - 0.36, x + 0.36, 0.7, 0.7 + h * 0.75, 0.25, 0.72, 'liso', 0x465e36);
    caja(x - 0.24, x + 0.24, 0.7 + h * 0.7, 0.7 + h, 0.32, 0.67, 'liso', 0x567044);
  }

  // ---------- striped awning ----------
  const N = 19, W = 10 / N;
  const zf = -0.35, yf = 3.6, zm = 1.95, ym = 4.68, zb = 2.46, yb = 4.94;
  for (let i = 0; i < N; i++) {
    const c = i % 2 ? WHITE : 0x8b2435;
    const a = i * W, b = (i + 1) * W;
    inclinado(a, b, yf, zf, ym, zm, 'liso', c);
    inclinado(a, b, ym + 0.05, zm - 0.04, yb, zb, 'liso', c);
    pano('frente', a, b, ym - 0.03, ym + 0.05, zm - 0.04, 'liso', c);
  }
  // underside and closed ends
  cuad([0, yf - 0.04, zf], [10, yf - 0.04, zf], [10, yb - 0.08, zb], [0, yb - 0.08, zb], 'liso', DRED);
  for (const x of [0.01, 9.99]) {
    cuad([x, yf - 0.02, zf], [x, yf - 0.02, zb], [x, yb, zb], [x, ym, zm], 'liso', RED);
  }
  // hanging valance
  caja(0, 10, 3.0, 3.6, zf - 0.05, zf, 'liso', RED);
  caja(0, 0.05, 3.0, 3.6, zf, 0.85, 'liso', RED);
  caja(9.95, 10, 3.0, 3.6, zf, 0.85, 'liso', RED);
  caja(0, 10, 3.57, 3.63, zf - 0.08, zf + 0.02, 'metal', 0xb9aaa6);
  aviso('frente', 0.85, 2.8, 3.12, 3.48, zf - 0.07, 'VIA DEL CUORE', {fondo: RED, tinta: CREAM});
  aviso('frente', 7.2, 8.8, 3.12, 3.48, zf - 0.07, 'PIZZA BAR', {fondo: RED, tinta: CREAM});

  // burgundy end frames and awning arms
  caja(0, 0.1, 0, 3.6, 0.62, 0.82, 'metal', DRED);
  caja(9.9, 10, 0, 3.6, 0.62, 0.82, 'metal', DRED);
  for (const x of [2.5, 5, 7.5]) {
    caja(x - 0.025, x + 0.025, 3.3, 3.36, zf, 0.82, 'metal', DARK);
  }

  // ---------- patio and rear elevations ----------
  rejilla(0.5, 6.5, 0.3, 2.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 15.6, {vidrio: 0x53656b, marco: DARK, nx: 2});
  }, {margenX: 0.15, margenY: 0});
  rejilla(16, 20.2, 0.9, 2.6, 2, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 6.9, {vidrio: 0x53656b, marco: DARK, nx: 2});
  }, {margenX: 0.2, margenY: 0});
  rejilla(0.5, 6.5, 0.9, 2.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 20.6, {vidrio: 0x53656b, marco: DARK, nx: 2});
  }, {margenX: 0.25, margenY: 0});
  rejilla(0.8, 7.4, 1.2, 2.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 26.4, {vidrio: 0x53656b, marco: 0x55585a, nx: 2});
  }, {margenX: 0.3, margenY: 0});
  caja(8.1, 9.1, 0, 2.3, 26.38, 26.46, 'metal', 0x55585a);
}
