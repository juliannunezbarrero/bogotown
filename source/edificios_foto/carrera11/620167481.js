export const medidas = { ancho: 7.4, fondo: 20.3, alto: 6.78 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.4, D = 20.3;
  const NEGRO = 0x24262a, GRIS = 0x35383e, LADR = 0x9c5f45, LADR2 = 0x84503b;
  const NARANJA = 0xe0622f, BLANCO = 0xf2efe9, MURO = 0x8d8a84, VID = 0x27323a;

  // ---------- Main massing ----------
  caja(0, W, 0, 6.1, 1.0, D, 'concreto', MURO);
  // dark slab over the recessed ground floor, backing the green wall
  caja(0, W, 3.6, 5.8, 0, 1.0, 'liso', NEGRO);
  techo(0, W, 0, 1.0, 5.81, 'liso', GRIS);
  // dark upper parapet, set back behind the green wall
  caja(0, W, 5.8, 6.68, 0.9, 1.2, 'liso', GRIS);
  caja(0, W, 6.68, 6.78, 0.8, 1.3, 'metal', 0x292b30);
  for (let i = 1; i < 5; i++) {
    const x = i * W / 5;
    pano('frente', x - 0.012, x + 0.012, 5.82, 6.68, 0.89, 'liso', 0x202226);
  }

  // ---------- Roof ----------
  techo(0.18, W - 0.18, 1.2, D - 0.18, 6.12, 'concreto', 0x77756f);
  caja(0, 0.18, 6.1, 6.5, 1.2, D, 'concreto', MURO);
  caja(W - 0.18, W, 6.1, 6.5, 1.2, D, 'concreto', MURO);
  caja(0.18, W - 0.18, 6.1, 6.5, D - 0.18, D, 'concreto', MURO);
  for (let i = 0; i < 3; i++) {
    const z = 5 + i * 4.6;
    caja(2.7, 4.7, 6.1, 6.32, z, z + 1.5, 'metal', 0xa7aaab);
    techo(2.8, 4.6, z + 0.1, z + 1.4, 6.34, 'vidrio', 0x7f98a3);
  }
  caja(5.6, 6.5, 6.1, 6.65, 8, 8.8, 'metal', 0xbfc1bf);
  caja(5.6, 6.5, 6.1, 6.65, 9.2, 10, 'metal', 0xbfc1bf);

  // ---------- Ground floor: brick piers ----------
  const pilares = [[0, 0.9], [2.55, 3.2], [4.35, 5.0], [6.5, 7.4]];
  for (const [a, b] of pilares) {
    caja(a, b, 0, 3.6, 0, 1.0, 'ladrillo', LADR);
    caja(a, b, 0, 0.12, -0.02, 0, 'ladrillo', LADR2);
  }
  // brick steps under the recessed bays
  caja(0.9, 2.55, 0, 0.16, 0.25, 1.0, 'ladrillo', LADR2);
  caja(3.2, 4.35, 0, 0.08, 0.2, 1.0, 'ladrillo', LADR2);
  caja(5.0, 6.5, 0, 0.16, 0.25, 1.0, 'ladrillo', LADR2);

  // recessed bays: dark background, shopfront glass, upper lights
  const vanos = [[0.9, 2.55], [5.0, 6.5]];
  for (const [a, b] of vanos) {
    caja(a, b, 0.16, 3.6, 0.92, 1.0, 'liso', NEGRO);
    ventana('frente', a + 0.04, b - 0.04, 0.2, 2.72, 0.91,
      { vidrio: VID, marco: 0x17191c, grosor: 0.07, saliente: 0.06 });
    ventana('frente', a + 0.04, b - 0.04, 2.78, 3.54, 0.91,
      { vidrio: VID, marco: 0x17191c, grosor: 0.06, saliente: 0.06, nx: 2 });
    // window vinyls
    const m = (a + b) / 2;
    aviso('frente', m - 0.42, m + 0.42, 2.12, 2.42, 0.87, 'Kanú', { fondo: 0x20262a, tinta: 0xffffff });
    aviso('frente', m - 0.52, m + 0.52, 1.88, 2.08, 0.87, 'Consulta', { fondo: 0x20262a, tinta: 0xf0d9c4 });
    aviso('frente', m - 0.52, m + 0.52, 1.67, 1.87, 0.87, 'Veterinaria', { fondo: 0x20262a, tinta: 0xf0d9c4 });
    aviso('frente', m - 0.52, m + 0.52, 1.46, 1.66, 0.87, 'Peluquería', { fondo: 0x20262a, tinta: 0xf0d9c4 });
    // product photo strip
    const tonos = [0x7fa08a, 0xc9b79a, 0x6f8fa8, 0xb98a5e];
    for (let i = 0; i < 4; i++) {
      const x = m - 0.48 + i * 0.24;
      pano('frente', x, x + 0.22, 1.02, 1.36, 0.87, 'liso', tonos[i]);
    }
  }

  // central entrance
  caja(3.2, 4.35, 0.08, 3.6, 0.92, 1.0, 'liso', NEGRO);
  ventana('frente', 3.24, 4.31, 0.1, 2.5, 0.91,
    { vidrio: VID, marco: 0x15171a, grosor: 0.08, saliente: 0.06, nx: 2 });
  caja(3.68, 3.71, 0.95, 1.5, 0.81, 0.92, 'metal', 0xc4c6c6);
  caja(3.84, 3.87, 0.95, 1.5, 0.81, 0.92, 'metal', 0xc4c6c6);
  caja(3.2, 4.35, 2.55, 3.6, 0.55, 0.92, 'liso', 0x1c1e21);
  aviso('frente', 3.26, 4.29, 2.88, 3.14, 0.53, 'www.kanu.pet', { fondo: 0x1c1e21, tinta: 0xe9e9e6 });

  // ---------- Projecting green wall ----------
  const G0 = 3.6, G1 = 5.8, ZG = -0.42;
  caja(0, W, G0, G1, ZG, 0, 'liso', 0x24281f);
  const verdes = [0x2f4a22, 0x3b5a2a, 0x274019, 0x466632, 0x34522a, 0x2b451f];
  const SX0 = 1.55, SX1 = 5.35, SY0 = 4.0, SY1 = 5.4;
  rejilla(0.02, W - 0.02, G0 + 0.02, G1 - 0.05, 40, 13, (a0, a1, y0, y1, i, j) => {
    // skip foliage fully covered by the sign
    if (a0 > SX0 + 0.1 && a1 < SX1 - 0.1 && y0 > SY0 + 0.1 && y1 < SY1 - 0.1) return;
    const h = (i * 37 + j * 61 + i * j * 13) % 29;
    const sal = 0.03 + (h % 7) * 0.012;
    caja(a0, a1, y0, y1, ZG - sal, ZG, 'liso', verdes[h % 6]);
  }, { margenX: 0, margenY: 0 });
  // pale trim along the top and dark soffit edge
  caja(0, W, G1, G1 + 0.05, ZG - 0.1, 0.02, 'metal', 0xb9bab5);
  caja(0, W, G0 - 0.06, G0, ZG - 0.04, 0, 'metal', 0x1d1f21);

  // ---------- Orange Kanú sign, with stepped rounded corners ----------
  const ZS = -0.62;
  caja(SX0 + 0.1, SX1 - 0.1, SY0, SY1, ZS, ZG, 'liso', NARANJA);
  caja(SX0, SX0 + 0.1, SY0 + 0.1, SY1 - 0.1, ZS, ZG, 'liso', NARANJA);
  caja(SX1 - 0.1, SX1, SY0 + 0.1, SY1 - 0.1, ZS, ZG, 'liso', NARANJA);
  for (const [x, s] of [[SX0 + 0.1, -1], [SX1 - 0.1, 1]]) {
    for (const [y, t] of [[SY0 + 0.1, -1], [SY1 - 0.1, 1]]) {
      cuad([x, y, ZS], [x + s * 0.1, y, ZS], [x + s * 0.07, y + t * 0.07, ZS], [x, y + t * 0.1, ZS], 'liso', NARANJA);
    }
  }
  aviso('frente', SX0 + 0.2, SX1 - 0.2, 4.4, 5.34, ZS - 0.02, 'Kanú', { fondo: NARANJA, tinta: BLANCO });
  aviso('frente', 4.2, 5.1, 4.05, 4.39, ZS - 0.02, 'pet', { fondo: NARANJA, tinta: BLANCO });

  // ---------- Back facade (inferred) ----------
  rejilla(0.5, W - 0.5, 3.6, 5.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, { vidrio: 0x4a5a62, marco: 0x3a3c3f, saliente: 0, nx: 2 });
  }, { margenX: 0.25, margenY: 0.1 });
  pano('fondo', 0.9, 1.9, 0, 2.2, D - 0.0, 'metal', 0x55585b);
  ventana('fondo', 3.0, 6.4, 1.0, 2.4, D, { vidrio: 0x4a5a62, marco: 0x3a3c3f, saliente: 0, nx: 3 });
}
