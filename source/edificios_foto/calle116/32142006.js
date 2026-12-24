export const medidas = { ancho: 20.0, fondo: 36.5, alto: 7.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dadb, GRIS = 0xc3c7cd, VERDE = 0x2f4f1c, VERDE2 = 0x355820;
  const MARRON = 0x46362f, CORTINA = 0x39363a, LAMA = 0x4a474b, NEGRO = 0x1d1c1e;

  // ---------- main volumes ----------
  const zc = 0.62;
  caja(0, 20, 0, 5.6, zc, 34.4, 'liso', BLANCO);
  caja(0, 6, 0, 5.6, 34.4, 36.35, 'liso', BLANCO);
  caja(16, 20, 0, 5.6, 34.4, 36.35, 'liso', BLANCO);

  // roof finish
  techo(0.2, 19.8, 0.7, 34.2, 5.62, 'concreto', 0x8d8c88);
  techo(0.2, 5.8, 34.2, 36.15, 5.62, 'concreto', 0x8d8c88);
  techo(16.2, 19.8, 34.2, 36.15, 5.62, 'concreto', 0x8d8c88);

  // parapets
  caja(0, 0.2, 5.6, 6.1, 0.35, 36.35, 'liso', BLANCO);
  caja(19.8, 20, 5.6, 6.45, 0.35, 36.35, 'liso', BLANCO);
  caja(0.2, 6, 5.6, 6.1, 36.15, 36.35, 'liso', BLANCO);
  caja(16, 19.8, 5.6, 6.1, 36.15, 36.35, 'liso', BLANCO);
  caja(5.8, 16.2, 5.6, 6.1, 34.2, 34.4, 'liso', BLANCO);
  caja(5.8, 6, 5.6, 6.1, 34.4, 36.15, 'liso', BLANCO);
  caja(16, 16.2, 5.6, 6.1, 34.4, 36.15, 'liso', BLANCO);

  // white set-back rooftop volume
  caja(13.4, 19.6, 5.6, 7.35, 6, 12, 'liso', 0xe2e3e3);
  caja(13.3, 19.7, 7.35, 7.45, 5.9, 12.1, 'concreto', 0xb9b9b6);
  ventana('fondo', 14.2, 16.0, 6.1, 7.0, 12, {nx: 2});
  caja(17.4, 18.3, 5.65, 7.2, 12, 12.05, 'metal', 0x77797b);

  // skylights and roof equipment
  for (let i = 0; i < 4; i++) {
    const z = 15 + i * 4.6;
    caja(4, 7, 5.6, 5.85, z, z + 1.6, 'metal', 0x9a9d9f);
    techo(4.1, 6.9, z + 0.1, z + 1.5, 5.87, 'vidrio', 0x9fb4bd);
    caja(12, 15, 5.6, 5.85, z, z + 1.6, 'metal', 0x9a9d9f);
    techo(12.1, 14.9, z + 0.1, z + 1.5, 5.87, 'vidrio', 0x9fb4bd);
  }
  caja(8.6, 9.8, 5.6, 6.4, 20, 21, 'metal', 0xb4b6b6);
  caja(8.6, 9.8, 5.6, 6.4, 22, 23, 'metal', 0xb4b6b6);

  // ---------- ground floor: piers and lintels ----------
  const zf = 0.22;
  const pilares = [[0, 0.3], [5.6, 6.0], [10.6, 11.6], [13.6, 14.1], [16.6, 17.0], [19.5, 20]];
  for (const [a, b] of pilares) caja(a, b, 0, 3.3, zf, zc, 'liso', GRIS);
  caja(0.3, 5.6, 2.55, 3.3, zf, zc, 'liso', GRIS);
  caja(6.0, 10.6, 3.0, 3.3, zf, zc, 'liso', GRIS);
  caja(11.6, 13.6, 3.0, 3.3, zf, zc, 'liso', GRIS);
  caja(14.1, 16.6, 3.0, 3.3, zf, zc, 'liso', GRIS);
  caja(17.0, 19.5, 3.0, 3.3, zf, zc, 'liso', GRIS);
  // joint on the wide pier and small plaque
  pano('frente', 11.08, 11.11, 0, 3.3, zf - 0.01, 'liso', 0x8f9399);
  pano('frente', 11.25, 11.45, 1.5, 1.8, zf - 0.01, 'liso', 0x4f8a4a);

  // roller shutters
  function cortina(a0, a1, y1) {
    caja(a0, a1, 0, y1, 0.5, zc, 'metal', CORTINA);
    for (let y = 0.14; y < y1 - 0.25; y += 0.16)
      pano('frente', a0 + 0.05, a1 - 0.05, y, y + 0.035, 0.49, 'metal', LAMA);
    caja(a0, a1, y1 - 0.2, y1, 0.44, 0.5, 'metal', 0x2b292c);
    caja(a0, a0 + 0.06, 0, y1, 0.44, 0.5, 'metal', NEGRO);
    caja(a1 - 0.06, a1, 0, y1, 0.44, 0.5, 'metal', NEGRO);
    caja(a0, a1, 0, 0.09, 0.45, 0.5, 'metal', 0x565358);
  }
  cortina(0.3, 2.75, 2.55);
  cortina(2.75, 5.6, 2.55);
  cortina(6.0, 8.3, 3.0);
  cortina(8.3, 10.6, 3.0);
  cortina(14.1, 16.6, 3.0);
  pano('frente', 15.2, 15.5, 2.5, 2.68, 0.43, 'liso', 0xa33a35);

  // display windows with mannequins
  function vitrina(a0, a1, nx, ropa) {
    caja(a0, a1, 0, 0.25, 0.4, zc, 'liso', 0x4b4a4c);
    ventana('frente', a0, a1, 0.25, 3.0, zc, {vidrio: 0x2b3136, marco: NEGRO, grosor: 0.08, saliente: 0.08, nx: nx});
    const n = ropa.length, w = (a1 - a0) / n, p = zc - 0.05;
    for (let i = 0; i < n; i++) {
      const c = a0 + (i + 0.5) * w;
      const piel = 0xb9a79c;
      pano('frente', c - 0.08, c + 0.08, 1.92, 2.14, p, 'liso', piel);
      pano('frente', c - 0.19, c + 0.19, 1.3, 1.88, p, 'liso', ropa[i][0]);
      pano('frente', c - 0.17, c - 0.02, 0.5, 1.3, p, 'liso', ropa[i][1]);
      pano('frente', c + 0.02, c + 0.17, 0.5, 1.3, p, 'liso', ropa[i][1]);
      pano('frente', c - 0.27, c - 0.21, 1.2, 1.82, p, 'liso', piel);
      pano('frente', c + 0.21, c + 0.27, 1.2, 1.82, p, 'liso', piel);
    }
  }
  vitrina(11.6, 13.6, 2, [[0x8d9296, 0x55595e], [0xb5b7b5, 0x3f4449]]);
  vitrina(17.0, 19.5, 3, [[0x9c3a48, 0x6f2f3d], [0xa8434c, 0x3b3438], [0xc77a92, 0xb96680]]);

  // ---------- artificial-grass fascia ----------
  const zg = 0.0, yb = 3.3, yi = 6.2, yd = 6.7;
  caja(0, 5.9, yb, yi, zg, zc + 0.05, 'liso', VERDE);
  caja(5.9, 20, yb, yd, zg, zc + 0.05, 'liso', VERDE);
  // white return on the exposed right end
  pano('der', zg, zc + 0.05, yb, yd, 20, 'liso', BLANCO);
  // metal cappings
  caja(0, 5.9, yi, yi + 0.04, zg, zc + 0.05, 'metal', 0x4a4d45);
  caja(5.9, 20, yd, yd + 0.04, zg, zc + 0.05, 'metal', 0x4a4d45);
  // shadow line below the fascia
  caja(0, 20, yb - 0.04, yb, zg + 0.02, zf, 'liso', 0x3a3c38);

  // brown slatted panels
  function marron(a0, a1, y1) {
    caja(a0, a1, yb, y1, zg - 0.05, zg, 'liso', MARRON);
    for (let y = yb + 0.2; y < y1 - 0.05; y += 0.2)
      pano('frente', a0, a1, y, y + 0.025, zg - 0.06, 'liso', 0x33261f);
  }
  marron(0, 0.9, yi);
  marron(2.6, 3.4, yi);
  marron(5.0, 5.9, yi);
  marron(8.4, 10.1, yd);

  // subtle tone change between grass rolls
  const rollos = [[1.75, 2.6, yi], [4.2, 5.0, yi], [7.1, 8.4, yd], [11.1, 13.0, yd], [15.0, 17.0, yd], [18.9, 20, yd]];
  for (const [a, b, y] of rollos) pano('frente', a, b, yb, y, zg - 0.01, 'liso', VERDE2);

  // vertical strips of climbing foliage
  const hojas = [0x4f7f2e, 0x6a9a41, 0x3f6c27, 0x7fa955];
  const ejes = [12.1, 14.05, 16.0, 17.95];
  for (let k = 0; k < ejes.length; k++) {
    const c = ejes[k];
    pano('frente', c - 0.18, c + 0.18, yb, yd, zg - 0.02, 'liso', 0x426f2a);
    for (let i = 0; i < 48; i++) {
      const y = yb + 0.02 + i * 0.069;
      const d = (((i * 7 + k * 3) % 11) / 10 - 0.5) * 0.36;
      const w = 0.07 + ((i * 5 + k) % 4) * 0.018;
      const s = 0.05 + ((i * 3 + k) % 5) * 0.015;
      caja(c + d - w, c + d + w, y, y + 0.1, zg - s, zg, 'liso', hojas[(i * 3 + k + (i % 5)) % 4]);
    }
  }

  // ---------- Akitoki sign ----------
  const s0 = 8.45, s1 = 10.05, t0 = 4.1, t1 = 5.7, AM = 0xf2a51e, zs = -0.2;
  caja(s0 + 0.12, s1 - 0.12, t0, t1, zs, -0.05, 'liso', AM);
  caja(s0, s1, t0 + 0.12, t1 - 0.12, zs, -0.05, 'liso', AM);
  caja(s0 + 0.05, s1 - 0.05, t0 + 0.05, t1 - 0.05, zs, -0.05, 'liso', AM);
  const pl = zs - 0.012;
  // dark inner outline
  pano('frente', s0 + 0.16, s1 - 0.16, t1 - 0.1, t1 - 0.07, pl, 'liso', NEGRO);
  pano('frente', s0 + 0.16, s1 - 0.16, t0 + 0.07, t0 + 0.1, pl, 'liso', NEGRO);
  pano('frente', s0 + 0.07, s0 + 0.1, t0 + 0.16, t1 - 0.16, pl, 'liso', NEGRO);
  pano('frente', s1 - 0.1, s1 - 0.07, t0 + 0.16, t1 - 0.16, pl, 'liso', NEGRO);
  // shopping cart
  cuad([8.85, 5.4, pl], [9.72, 5.4, pl], [9.6, 4.98, pl], [8.97, 4.98, pl], 'liso', NEGRO);
  for (let i = 0; i < 3; i++)
    pano('frente', 9.05 + i * 0.19, 9.13 + i * 0.19, 5.07, 5.31, pl - 0.008, 'liso', AM);
  pano('frente', 9.68, 9.86, 5.42, 5.48, pl, 'liso', NEGRO);
  pano('frente', 8.98, 9.62, 4.86, 4.91, pl, 'liso', NEGRO);
  pano('frente', 9.02, 9.15, 4.7, 4.83, pl, 'liso', NEGRO);
  pano('frente', 9.43, 9.56, 4.7, 4.83, pl, 'liso', NEGRO);
  aviso('frente', s0 + 0.17, s1 - 0.17, 4.25, 4.64, pl, 'Akitoki', {fondo: AM, tinta: NEGRO});

  // ---------- back ----------
  ventana('fondo', 1.2, 4.8, 3.4, 4.7, 36.35, {nx: 3, marco: 0x6b6e70});
  ventana('fondo', 17.0, 19.0, 3.4, 4.7, 36.35, {nx: 2, marco: 0x6b6e70});
  rejilla(6.6, 15.4, 3.4, 4.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 34.4, {nx: 2, marco: 0x6b6e70});
  }, {margenX: 0.4, margenY: 0});
  caja(9.2, 12.4, 0, 2.7, 34.4, 34.46, 'metal', 0x6a6d70);
  for (let y = 0.3; y < 2.6; y += 0.3)
    pano('fondo', 9.25, 12.35, y, y + 0.03, 34.47, 'metal', 0x4c4f52);
  caja(17.5, 18.5, 0, 2.2, 36.35, 36.4, 'metal', 0x5a5d60);

  // ---------- party walls: base band and construction joints ----------
  pano('der', 0.7, 36.3, 0, 0.4, 20, 'concreto', 0xa9aaa8);
  pano('izq', 0.7, 36.3, 0, 0.4, 0, 'concreto', 0xa9aaa8);
}
