export const medidas = { ancho: 26.2, fondo: 17.8, alto: 45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OCRE = 0x93805f, OCRE2 = 0x857253, MURO = 0x7b6b52, BLANCO = 0xe6e5e0;
  const VID = 0x4b565c, MARCO = 0x3b3833, OSC = 0x4a4038, GRIS = 0x8d8a83;
  const N = 13, H = 2.65, Y0 = 7, YT = Y0 + N * H; // 41.45

  // box attached to a face, between planes p and q
  function bloque(cara, a0, a1, y0, y1, p, q, mat, col){
    const m = Math.min(p, q), n = Math.max(p, q);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, m, n, mat, col);
    else caja(m, n, y0, y1, a0, a1, mat, col);
  }

  // ---------- main volumes ----------
  caja(17.3, 25.4, 0, YT, 0.8, 15.6, 'concreto', MURO);
  caja(3.4, 17.3, 0, YT, 5.9, 15.1, 'concreto', MURO);
  caja(2.7, 3.4, 0, YT, 10.2, 15.1, 'concreto', MURO);
  caja(0.8, 2.7, 0, YT, 10.2, 16.5, 'concreto', MURO);
  // rear stair core
  caja(13.5, 16.35, 0, 43.6, 15.1, 17.7, 'concreto', OCRE2);

  // ---------- full-height columns ----------
  function columna(cara, a0, a1, p, q){
    bloque(cara, a0, a1, 0, YT, p, q, 'concreto', OCRE);
  }
  const colX = [[17.0, 17.9], [20.4, 21.3], [23.9, 24.9]];
  for (const c of colX) {
    columna('frente', c[0], c[1], 0.8, 0.08);
    columna('fondo', c[0], c[1], 15.6, 16.15);
  }
  columna('der', 4.4, 5.4, 25.4, 26.12);
  columna('der', 11.0, 12.0, 25.4, 26.12);
  caja(2.87, 3.8, 0, YT, 5.15, 6.1, 'concreto', OCRE);
  columna('frente', 7.5, 8.4, 5.9, 5.15);
  columna('frente', 12.1, 13.0, 5.9, 5.15);
  columna('fondo', 2.87, 3.8, 15.1, 15.72);
  columna('fondo', 8.0, 8.9, 15.1, 15.72);
  caja(0.3, 1.1, 0, YT, 9.75, 10.6, 'concreto', OCRE);
  caja(0.3, 1.1, 0, YT, 16.1, 16.95, 'concreto', OCRE);

  // ---------- typical floors ----------
  // face, start, end, wall plane, spandrel plane, mullions, framed window
  const tramos = [
    ['frente', 17.9, 20.4, 0.8, 0.22, 2, true],
    ['frente', 21.3, 23.9, 0.8, 0.22, 2, true],
    ['der', 5.4, 11.0, 25.4, 26.0, 4, true],
    ['frente', 3.8, 7.5, 5.9, 5.3, 3, true],
    ['frente', 8.4, 12.1, 5.9, 5.3, 3, true],
    ['frente', 13.0, 17.3, 5.9, 5.3, 3, true],
    ['izq', 6.1, 10.2, 3.4, 2.95, 3, true],
    ['frente', 1.1, 2.7, 10.2, 9.85, 1, true],
    ['izq', 10.6, 16.1, 0.8, 0.4, 3, true],
    ['fondo', 17.9, 20.4, 15.6, 16.05, 1, false],
    ['fondo', 21.3, 23.9, 15.6, 16.05, 1, false],
    ['fondo', 3.8, 8.0, 15.1, 15.6, 1, false],
    ['fondo', 8.9, 13.5, 15.1, 15.6, 1, false]
  ];

  // chamfered balcony wrapping a right-hand corner; f maps z for the rear one
  function esquina(y0, y1, f){
    const a = [25.4, 4.4], b = [26.0, 4.4], c = [26.0, 1.35], d = [24.9, 0.25], e = [24.9, 0.8], k = [25.4, 0.8];
    const P = (q, y) => [q[0], y, f(q[1])];
    cuad(P(b, y0), P(c, y0), P(c, y1), P(b, y1), 'liso', BLANCO);
    cuad(P(c, y0), P(d, y0), P(d, y1), P(c, y1), 'liso', BLANCO);
    for (const y of [y0, y1]) {
      cuad(P(a, y), P(b, y), P(c, y), P(k, y), 'liso', BLANCO);
      cuad(P(k, y), P(c, y), P(d, y), P(e, y), 'liso', BLANCO);
    }
  }
  const directo = z => z;
  const espejo = z => 16.4 - z;

  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H, ya = y + 1.25, yb = y + H - 0.08;
    for (const t of tramos) {
      bloque(t[0], t[1], t[2], y, ya, t[3], t[4], 'liso', BLANCO);
      if (t[6]) {
        ventana(t[0], t[1] + 0.03, t[2] - 0.03, ya, yb, t[3], {vidrio: VID, marco: MARCO, nx: t[5], ny: 1});
      } else {
        const s = t[0] === 'fondo' ? 0.03 : -0.03;
        pano(t[0], t[1] + 0.1, t[2] - 0.1, ya, yb, t[3] + s, 'vidrio', VID);
      }
    }
    esquina(y, ya, directo);
    esquina(y, ya, espejo);
    ventana('der', 0.86, 4.37, ya, yb, 25.4, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('der', 12.03, 15.54, ya, yb, 25.4, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    pano('frente', 24.92, 25.38, ya, yb, 0.77, 'vidrio', VID);
    pano('fondo', 24.92, 25.38, ya, yb, 15.63, 'vidrio', VID);
    // stair windows
    pano('fondo', 14.4, 15.4, y + 1.2, y + 2.0, 17.73, 'vidrio', VID);
    // return wall of the front volume
    pano('izq', 2.4, 4.0, ya, yb, 17.27, 'vidrio', VID);
  }

  // ---------- roof fascias, parapets and lower transfer beam ----------
  // footprint x0,x1,z0,z1 and wall core x0,x1,z0,z1
  const plantas = [
    [16.95, 26.15, 0.05, 16.18, 17.3, 25.4, 0.8, 15.6],
    [2.85, 16.95, 5.13, 15.75, 3.4, 17.3, 5.9, 15.1],
    [0.27, 2.75, 9.7, 17.0, 0.8, 2.7, 10.2, 16.5]
  ];
  for (const f of plantas) {
    const x0 = f[0], x1 = f[1], z0 = f[2], z1 = f[3];
    caja(x0, x1, YT, YT + 0.8, z0, z1, 'concreto', OCRE);
    techo(x0 + 0.2, x1 - 0.2, z0 + 0.2, z1 - 0.2, YT + 0.83, 'concreto', GRIS);
    const a = YT + 0.8, b = YT + 1.45;
    caja(x0, x1, a, b, z0, z0 + 0.2, 'concreto', OCRE);
    caja(x0, x1, a, b, z1 - 0.2, z1, 'concreto', OCRE);
    caja(x0, x0 + 0.2, a, b, z0 + 0.2, z1 - 0.2, 'concreto', OCRE);
    caja(x1 - 0.2, x1, a, b, z0 + 0.2, z1 - 0.2, 'concreto', OCRE);
    // transfer beam with sloped underside
    caja(x0, x1, 6.0, Y0, z0, z1, 'concreto', OCRE);
    const o = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
    const n = [[f[4], f[6]], [f[5], f[6]], [f[5], f[7]], [f[4], f[7]]];
    for (let k = 0; k < 4; k++) {
      const m = (k + 1) % 4;
      cuad([o[k][0], 6.0, o[k][1]], [o[m][0], 6.0, o[m][1]],
           [n[m][0], 5.2, n[m][1]], [n[k][0], 5.2, n[k][1]], 'concreto', OCRE2);
    }
  }
  // machine room and water tank, set back from the street
  caja(11.5, 18.5, YT + 0.8, 44.8, 8.5, 14.0, 'concreto', OCRE2);
  caja(11.3, 18.7, 44.8, 45, 8.3, 14.2, 'concreto', GRIS);
  pano('frente', 13, 14, YT + 0.85, 44.3, 8.47, 'metal', 0x5b5b58);

  // ---------- ground floor and mezzanine ----------
  const bajos = [
    ['frente', 17.9, 20.4, 0.8, 2],
    ['frente', 21.3, 23.9, 0.8, 2],
    ['der', 0.9, 4.4, 25.4, 3],
    ['der', 5.4, 11.0, 25.4, 4],
    ['der', 12.0, 15.5, 25.4, 3],
    ['frente', 3.8, 7.5, 5.9, 3],
    ['frente', 8.4, 12.1, 5.9, 3],
    ['frente', 13.0, 17.2, 5.9, 3]
  ];
  for (const b of bajos) {
    // low plinth, shopfront, mezzanine strip
    ventana(b[0], b[1] + 0.1, b[2] - 0.1, 0.25, 2.65, b[3], {vidrio: 0x38434a, marco: 0x2b2927, nx: b[4], ny: 1, grosor: 0.09});
    ventana(b[0], b[1] + 0.1, b[2] - 0.1, 3.6, 5.1, b[3], {vidrio: VID, marco: MARCO, nx: b[4], ny: 1});
  }
  // continuous low canopy
  caja(16.95, 26.15, 3.0, 3.4, -0.9, 0.8, 'concreto', OSC);
  caja(25.4, 26.15, 3.0, 3.4, 0.8, 16.18, 'concreto', OSC);
  caja(2.87, 16.95, 3.0, 3.4, 5.13, 5.9, 'concreto', OSC);
  caja(16.95, 26.15, 3.4, 3.5, -0.9, 0.8, 'concreto', GRIS);
  caja(25.4, 26.15, 3.4, 3.5, 0.8, 16.18, 'concreto', GRIS);
  caja(2.87, 16.95, 3.4, 3.5, 5.13, 5.9, 'concreto', GRIS);

  // doors
  pano('frente', 14.5, 15.7, 0, 2.5, 5.78, 'vidrio', 0x2c363c);
  pano('der', 7.6, 8.8, 0, 2.5, 25.52, 'vidrio', 0x2c363c);

  // shop signs hung under the canopy
  caja(25.85, 26.05, 2.45, 3.0, 5.6, 10.8, 'liso', 0x24211f);
  aviso('der', 5.7, 10.7, 2.5, 2.95, 26.08, 'RESTAURANTE', {fondo: 0x24211f, tinta: 0xf1ede2});
  caja(25.85, 26.05, 2.45, 3.0, 1.2, 4.2, 'liso', 0x24211f);
  aviso('der', 1.3, 4.1, 2.5, 2.95, 26.08, 'CAFÉ', {fondo: 0x24211f, tinta: 0xf1ede2});
  caja(18.2, 23.6, 2.45, 3.0, -0.7, -0.5, 'liso', 0x24211f);
  aviso('frente', 18.3, 23.5, 2.5, 2.95, -0.73, 'RESTAURANTE', {fondo: 0x24211f, tinta: 0xf1ede2});

  // rear and left-hand service openings
  for (const x of [4.6, 9.8]) {
    ventana('fondo', x, x + 2.4, 3.4, 4.9, 15.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    pano('fondo', x, x + 1.1, 0, 2.3, 15.13, 'metal', 0x5b5b58);
  }
  ventana('izq', 11.4, 15.3, 3.4, 4.9, 0.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('izq', 6.6, 9.4, 3.6, 5.0, 3.4, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
}
