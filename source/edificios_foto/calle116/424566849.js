export const medidas = { ancho: 19.1, fondo: 28.0, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TERRA = 0x914f44, TERRA2 = 0x7c4138, GRIS = 0x9a978d, NEGRO = 0x2b2c30, PERS = 0x1c1d21,
        BLANCO = 0xe9e8e3, LONA = 0xe2dccd, MADERA = 0x70402c, VID = 0x2a3236, CUB = 0x77756f, CONC = 0xb5b1a6;

  // Volume with a flat roof sunk behind parapets
  function volumen(x0, x1, z0, z1, h, mat, col){
    const r = h - 0.4, t = 0.2;
    caja(x0, x1, 0, r, z0, z1, mat, col);
    caja(x0, x1, r, h, z0, z0 + t, mat, col);
    caja(x0, x1, r, h, z1 - t, z1, mat, col);
    caja(x0, x0 + t, r, h, z0 + t, z1 - t, mat, col);
    caja(x1 - t, x1, r, h, z0 + t, z1 - t, mat, col);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, r + 0.02, 'concreto', CUB);
  }
  // Roller shutter with horizontal slats
  function persiana(a0, a1, y0, y1, p){
    pano('frente', a0, a1, y0, y1, p - 0.02, 'metal', PERS);
    const n = Math.round((y1 - y0) / 0.17), d = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      caja(a0, a1, y0 + i * d + 0.03, y0 + (i + 1) * d - 0.03, p - 0.06, p, 'metal', 0x2d2e33);
  }

  // ---------- MASSING ----------
  volumen(0.4, 8.6, 3.5, 21.5, 5.9, 'liso', TERRA);
  volumen(0.45, 8.55, 21.5, 25.7, 4.6, 'liso', TERRA);
  caja(3.5, 8.5, 0, 3.6, 25.7, 27.8, 'liso', TERRA2);
  techo(3.5, 8.5, 25.7, 27.8, 3.62, 'concreto', CUB);
  volumen(8.6, 14.0, 3.6, 21.4, 5.7, 'liso', GRIS);
  volumen(14.0, 19.1, 2.7, 19.5, 6.1, 'liso', 0xdcdcd8);
  caja(14.0, 17.6, 0, 4.6, 19.5, 21.4, 'liso', GRIS);
  techo(14.0, 17.6, 19.5, 21.4, 4.62, 'concreto', CUB);

  // ---------- LA TAQUERIA: facade ----------
  caja(0.4, 8.6, 4.5, 6.6, 3.42, 3.75, 'liso', TERRA);
  caja(0.38, 8.62, 6.6, 6.67, 3.38, 3.8, 'liso', TERRA2);
  aviso('frente', 1.9, 7.1, 5.1, 6.05, 3.39, 'LA TAQUERÍA', {fondo: TERRA, tinta: 0xf3efe4});
  caja(0.55, 1.35, 4.95, 5.45, 3.38, 3.43, 'liso', 0xc99a8c);
  caja(0.1, 8.6, 0, 0.15, 0.42, 3.5, 'concreto', 0x9d8b7d);
  // columns
  for (const x of [0.4, 5.6, 8.2]) caja(x, x + 0.35, 0.15, 4.5, 3.3, 3.5, 'liso', TERRA2);
  // tiled wall below the windows
  caja(0.75, 5.6, 0.15, 1.25, 3.4, 3.5, 'liso', 0xd3cdbb);
  rejilla(0.75, 5.6, 0.2, 1.2, 24, 5, (a0, a1, y0, y1, i, j) => {
    if ((i * 3 + j * 5) % 4 === 0) pano('frente', a0 + 0.02, a1 - 0.02, y0 + 0.02, y1 - 0.02, 3.385, 'liso', 0x6f7369);
  }, {margenX: 0, margenY: 0});
  caja(0.75, 5.6, 1.25, 1.33, 3.3, 3.5, 'liso', MADERA);
  for (let i = 0; i < 4; i++) {
    const a = 0.8 + i * 1.2;
    ventana('frente', a, a + 1.15, 1.35, 3.55, 3.5, {vidrio: VID, marco: MADERA, grosor: 0.1, saliente: 0.08, nx: 1, ny: 1});
  }
  baranda('frente', 0.75, 5.6, 1.33, 3.32, {alto: 0.5, color: 0x3a2a24, cada: 0.4});
  // entrance
  ventana('frente', 5.98, 8.17, 0.15, 2.55, 3.5, {vidrio: 0x1d2224, marco: MADERA, grosor: 0.1, saliente: 0.08, nx: 3, ny: 1});
  caja(5.95, 8.2, 2.65, 3.7, 3.4, 3.5, 'liso', 0xcfc8b6);
  rejilla(5.95, 8.2, 2.7, 3.65, 11, 5, (a0, a1, y0, y1, i, j) => {
    if ((i * 2 + j * 3) % 4 === 0) pano('frente', a0 + 0.02, a1 - 0.02, y0 + 0.02, y1 - 0.02, 3.385, 'liso', 0x75675c);
  }, {margenX: 0, margenY: 0});

  // ---------- PERGOLA ----------
  for (const x of [0.12, 4.2, 8.36]) {
    caja(x, x + 0.14, 0, 3.85, 0.42, 0.56, 'metal', BLANCO);
    caja(x, x + 0.14, 3.7, 3.85, 0.56, 3.5, 'metal', BLANCO);
  }
  caja(0.1, 8.52, 3.7, 3.88, 0.4, 0.56, 'metal', BLANCO);
  caja(0.4, 8.52, 3.7, 3.85, 3.36, 3.5, 'metal', BLANCO);
  // sagging canvas between bars
  const nb = 14, w = 8.36 / nb, sag = [0, -0.16, -0.22, -0.16, 0];
  for (let i = 0; i < nb; i++) for (let k = 0; k < 4; k++) {
    const a = 0.13 + (i + k / 4) * w, b = a + w / 4, ya = 3.7 + sag[k], yb = 3.7 + sag[k + 1];
    cuad([a, ya, 0.42], [b, yb, 0.42], [b, yb, 3.42], [a, ya, 3.42], 'liso', LONA);
    cuad([a, 3.72, 0.41], [b, 3.72, 0.41], [b, yb, 0.41], [a, ya, 0.41], 'liso', 0xeeeae0);
  }
  // striped awning
  const ns = 28, ws = 8.1 / ns;
  for (let i = 0; i < ns; i++) {
    const c = i % 2 ? 0x6b3c35 : 0xf0ede6, a = 0.42 + i * ws;
    inclinado(a, a + ws, 3.9, 0.5, 4.65, 3.42, 'liso', c);
    pano('frente', a, a + ws, 3.72, 3.92, 0.39, 'liso', c);
  }
  // tilted white panel on the middle post
  caja(4.22, 4.32, 3.85, 4.2, 0.46, 0.56, 'metal', BLANCO);
  cuad([3.8, 4.12, 0.4], [4.75, 4.12, 0.4], [4.75, 4.32, 1.1], [3.8, 4.32, 1.1], 'metal', 0xe4e6e6);

  // right side enclosure: low dark wall, framed glazing
  caja(8.4, 8.58, 0, 1.0, 0.56, 3.4, 'liso', NEGRO);
  pano('der', 0.56, 3.4, 1.0, 3.7, 8.45, 'vidrio', 0x9fb0b4);
  for (const z of [1.45, 2.4]) caja(8.41, 8.49, 1.0, 3.7, z, z + 0.07, 'metal', BLANCO);
  caja(8.41, 8.49, 2.3, 2.37, 0.56, 3.4, 'metal', BLANCO);

  // planter, hedge and glass screen
  for (let i = 0; i < 5; i++) {
    const a = 0.1 + i * 1.14;
    caja(a, a + 1.12, 0, 0.55, 0.32, 0.95, 'concreto', CONC);
  }
  for (let i = 0; i < 19; i++) {
    const a = 0.14 + i * 0.295, h = 0.85 + ((i * 7) % 5) * 0.08;
    caja(a, a + 0.29, 0.5, h, 0.34 + ((i * 3) % 4) * 0.03, 0.92, 'liso', [0x4c6530, 0x5d7638, 0x3f5829][i % 3]);
  }
  baranda('frente', 0.12, 5.8, 0.15, 1.02, {alto: 1.65, color: 0x3b3a38, vidrio: 0x8fa09c});

  // white perforated gate
  const g0 = 5.95, g1 = 8.3, gz = 0.38;
  for (const x of [g0, g1 - 0.08]) caja(x, x + 0.08, 0, 2.3, gz, gz + 0.08, 'metal', BLANCO);
  caja(7.09, 7.15, 0.1, 2.3, gz, gz + 0.08, 'metal', BLANCO);
  for (const y of [0.1, 0.9, 2.2]) caja(g0, g1, y, y + 0.1, gz, gz + 0.08, 'metal', BLANCO);
  for (let i = 1; i < 24; i++) {
    const x = g0 + i * (g1 - g0) / 24;
    caja(x - 0.015, x + 0.015, 0.12, 2.25, gz + 0.03, gz + 0.05, 'metal', 0xd9d9d5);
  }
  for (let j = 1; j < 20; j++) {
    const y = 0.12 + j * 0.107;
    caja(g0, g1, y - 0.015, y + 0.015, gz + 0.03, gz + 0.05, 'metal', 0xd9d9d5);
  }

  // ---------- GREY CENTRAL SECTION ----------
  caja(8.6, 14.0, 3.3, 5.7, 3.2, 3.62, 'liso', GRIS);
  caja(8.6, 14.0, 5.7, 5.77, 3.15, 3.82, 'liso', 0x77756e);
  caja(8.6, 11.3, 0, 3.3, 3.2, 3.62, 'liso', NEGRO);
  persiana(11.3, 14.0, 0.5, 3.3, 3.58);
  caja(11.3, 14.0, 0, 0.27, 2.35, 3.6, 'concreto', 0x8f8c83);
  caja(11.3, 14.0, 0.27, 0.5, 2.85, 3.6, 'concreto', 0x99968c);
  // small black portal
  caja(8.62, 8.95, 0, 3.7, 2.6, 3.2, 'liso', NEGRO);
  caja(10.7, 11.3, 0, 3.7, 2.6, 3.2, 'liso', NEGRO);
  caja(8.95, 10.7, 3.05, 3.7, 2.6, 3.2, 'liso', NEGRO);
  caja(8.95, 10.7, 0, 0.3, 2.6, 3.2, 'liso', NEGRO);
  persiana(8.95, 10.7, 0.3, 3.05, 3.18);

  // ---------- LARGE BLACK PORTAL ----------
  caja(14.0, 14.9, 0, 6.15, 2.2, 2.92, 'liso', NEGRO);
  caja(18.7, 19.1, 0, 6.15, 2.2, 2.7, 'liso', NEGRO);
  caja(14.9, 18.7, 5.65, 6.15, 2.2, 2.7, 'liso', NEGRO);
  caja(14.9, 18.7, 0, 0.4, 2.2, 2.7, 'liso', NEGRO);
  caja(14.8, 18.8, 3.7, 4.0, 2.05, 2.7, 'liso', 0x232428);
  persiana(14.9, 18.7, 0.4, 3.7, 2.68);
  persiana(14.9, 18.7, 4.0, 5.65, 2.68);
  // panel joints on the cladding
  for (let y = 0.95; y < 6; y += 0.95) {
    pano('frente', 14.0, 14.9, y, y + 0.02, 2.19, 'liso', 0x15161a);
    pano('frente', 18.7, 19.1, y, y + 0.02, 2.19, 'liso', 0x15161a);
  }
  // low dark platform in front
  caja(14.9, 19.1, 0, 0.38, 0.95, 2.2, 'liso', NEGRO);
  techo(14.9, 19.1, 0.95, 2.2, 0.39, 'concreto', 0x8f8c83);

  // white party wall: faint panel joints
  for (let z = 5.5; z < 19; z += 2.8) caja(19.07, 19.1, 0, 5.7, z, z + 0.03, 'liso', 0xbfc0bd);

  // ---------- BACK ----------
  ventana('fondo', 4.1, 5.5, 1.1, 2.4, 27.8, {vidrio: VID, marco: 0x55524c, nx: 2});
  ventana('fondo', 6.4, 7.8, 1.1, 2.4, 27.8, {vidrio: VID, marco: 0x55524c, nx: 2});
  ventana('fondo', 1.2, 2.7, 1.1, 2.4, 25.7, {vidrio: VID, marco: 0x55524c, nx: 2});
  for (const x of [9.4, 11.7]) ventana('fondo', x, x + 1.5, 3.0, 4.1, 21.4, {vidrio: VID, marco: 0x55524c, nx: 2});
  pano('fondo', 14.8, 15.8, 0, 2.2, 21.43, 'metal', 0x55575a);

  // ---------- ROOF ----------
  for (const z of [8, 13]) {
    caja(10.2, 12.2, 5.3, 5.6, z, z + 1.6, 'metal', 0x9a9c9c);
    techo(10.3, 12.1, z + 0.1, z + 1.5, 5.62, 'vidrio', 0x9fb4bd);
  }
  caja(3.0, 4.4, 5.5, 6.3, 12, 13.2, 'metal', 0xa8aaa9);
  caja(6.0, 6.5, 5.5, 6.5, 16, 16.5, 'metal', 0x8b8d8d);
  caja(16.0, 17.4, 5.7, 6.4, 11, 12.2, 'metal', 0xa8aaa9);
}
