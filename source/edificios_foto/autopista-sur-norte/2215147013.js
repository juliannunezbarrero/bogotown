export const medidas = { ancho: 35.6, fondo: 25.0, alto: 10.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e5e3, GRISCL = 0xc3c6c8, LILA = 0xb3b8c9, LILAOSC = 0x8d93a6;
  const NEGRO = 0x2b2c31, AZUL = 0x1f5fb4, GRIS = 0x969390, MORADO = 0x5b2fa0;
  const VID = 0x4f5e60, VIDC = 0x71868a, VIDO = 0x37434a, LETRA = 0x4a70cf;
  const ZB = 24.7; // back plane

  // ---------- LEFT SHOWROOM (x 0..17.8) ----------
  const L = 17.8;
  caja(0, L, 0, 6.3, 0.3, ZB, 'concreto', 0xb9b8b2);
  caja(0, L, 6.3, 6.8, 0, ZB, 'liso', GRISCL);
  cuad([0, 6.3, 0], [L, 6.3, 0], [L, 6.3, 0.3], [0, 6.3, 0.3], 'liso', GRISCL);
  caja(0, L, 0, 0.12, 0.05, 0.3, 'concreto', 0x9a8a80);
  // end pilasters
  caja(0, 0.4, 0.12, 6.3, 0, 0.3, 'liso', BLANCO);
  caja(17.3, L, 0.12, 6.3, 0, 0.3, 'liso', BLANCO);
  // beam between lower and upper glazing
  caja(0.4, 17.3, 3.2, 3.5, 0.08, 0.3, 'metal', GRISCL);
  // lower glazing
  const m = [0.4, 1.9, 3.6, 5.3, 7.4, 10.7, 13.7, 15.7, 17.3];
  for (let i = 0; i < m.length - 1; i++) {
    ventana('frente', m[i], m[i + 1], 0.12, 3.2, 0.3, {vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.08});
    // frosted dotted strip
    pano('frente', m[i] + 0.07, m[i + 1] - 0.07, 1.05, 1.4, 0.27, 'liso', 0xa9b0b0);
  }
  caja(5.2, 5.42, 0.12, 3.2, 0.06, 0.3, 'liso', BLANCO);
  // entrance: transom and handles
  caja(1.9, 5.2, 2.4, 2.48, 0.17, 0.3, 'metal', BLANCO);
  caja(3.4, 3.45, 0.9, 1.7, 0.14, 0.3, 'metal', 0xd0d3d4);
  caja(3.75, 3.8, 0.9, 1.7, 0.14, 0.3, 'metal', 0xd0d3d4);
  // upper glazing, mostly covered by the banner
  ventana('frente', 0.4, 17.3, 3.5, 6.3, 0.3, {vidrio: VIDO, marco: GRISCL, nx: 8, ny: 1, saliente: 0.08});
  // banner
  caja(1.1, 17.2, 3.45, 6.0, 0.02, 0.3, 'liso', 0xe9e9ec);
  aviso('frente', 4.4, 13.9, 4.75, 5.95, 0, 'NOS TRASLADAMOS', {fondo: 0xe9e9ec, tinta: 0x3b3a42});
  aviso('frente', 1.2, 17.1, 3.5, 4.75, 0, 'AUTOPISTA NORTE 166 / 3176684559', {fondo: 0xe9e9ec, tinta: 0x3b3a42});
  // recessed clerestory with white posts
  caja(0, L, 6.8, 7.7, 0.6, ZB, 'metal', 0x8b9092);
  for (let i = 0; i <= 22; i++) {
    const x = 0.05 + i * (L - 0.2) / 22;
    caja(x, x + 0.08, 6.8, 7.7, 0.5, 0.6, 'metal', BLANCO);
  }
  caja(0, L, 7.62, 7.74, 0.42, 0.7, 'metal', BLANCO);
  // low gable metal roof
  inclinado(0, L, 7.72, 0.6, 8.6, 12.6, 'metal', 0x9da3a3);
  inclinado(0, L, 7.72, ZB, 8.6, 12.6, 'metal', 0x969c9c);
  cuad([0.01, 7.7, 0.6], [0.01, 8.6, 12.6], [0.01, 7.7, ZB], [0.01, 7.69, 12.6], 'metal', 0x9da3a3);
  for (let i = 1; i < 12; i++) {
    const x = i * L / 12;
    cuad([x, 7.76, 0.6], [x + 0.08, 7.76, 0.6], [x + 0.08, 8.64, 12.6], [x, 8.64, 12.6], 'metal', 0x858b8b);
  }

  // ---------- LILAC CLAD PIER (x 17.8..20.2) ----------
  const P = 20.2;
  caja(L, P, 0, 8.8, -0.1, ZB, 'liso', LILA);
  for (let i = 1; i < 22; i++) {
    pano('frente', L, P, i * 0.4, i * 0.4 + 0.035, -0.12, 'liso', LILAOSC);
  }
  caja(L, P, 8.8, 8.88, -0.14, ZB, 'metal', GRISCL);

  // ---------- CORNER BUILDING (x 20.2..35.6) ----------
  const XG = 35.0, XS = 35.5, ZG = 0.4;
  caja(P, XG, 0, 5.2, ZG, ZB, 'concreto', 0xcfcfca);
  caja(P, 35.4, 0, 0.15, 0, ZB, 'concreto', 0xa59a92);

  // front ground floor
  const cf = [P, 24.9, 30.0, 34.9];
  caja(24.7, 25.1, 0.15, 5.2, 0, ZG, 'liso', BLANCO);
  caja(29.8, 30.2, 0.15, 5.2, 0, ZG, 'liso', BLANCO);
  caja(34.8, 35.4, 0.15, 5.2, 0, 0.6, 'liso', BLANCO);
  for (let i = 0; i < 3; i++) {
    const a = cf[i] + (i ? 0.2 : 0), b = cf[i + 1] - (i === 2 ? 0.1 : 0.2);
    ventana('frente', a, b, 0.15, 3.5, ZG, {vidrio: VID, marco: BLANCO, nx: i === 2 ? 2 : 3, ny: 1});
    ventana('frente', a, b, 3.7, 5.2, ZG, {vidrio: VIDC, marco: BLANCO, nx: 2, ny: 1});
    caja(a, b, 3.5, 3.7, 0.15, ZG, 'liso', BLANCO);
  }
  pano('frente', 20.4, 24.6, 1.1, 1.35, 0.36, 'liso', 0xa9b0b0);
  aviso('frente', 31.0, 32.7, 2.0, 2.9, 0.33, 'SUEÑOS', {fondo: 0x1d2a38, tinta: 0xf2f2f2});

  // right side ground floor
  const cs = [0.3, 8.2, 16.2, 21.0, 24.45];
  for (let i = 1; i < 5; i++) {
    caja(XG, 35.4, 0.15, 5.2, cs[i] - 0.25, cs[i] + 0.25, 'liso', BLANCO);
  }
  const div = [4, 4, 3, 2];
  for (let i = 0; i < 4; i++) {
    const a = cs[i] + (i ? 0.25 : 0.3), b = cs[i + 1] - 0.25;
    ventana('der', a, b, 0.15, 3.5, XG, {vidrio: VID, marco: BLANCO, nx: div[i], ny: 1});
    ventana('der', a, b, 3.7, 5.2, XG, {vidrio: VIDC, marco: BLANCO, nx: div[i], ny: 1});
    caja(XG, 35.25, 3.5, 3.7, a, b, 'liso', BLANCO);
  }
  // white double door on the side
  ventana('der', 9.4, 11.2, 0.15, 2.7, 35.08, {vidrio: VIDC, marco: 0xf2f2f0, grosor: 0.12, nx: 2, ny: 3});

  // sign band / terrace slab
  const XE = 29.2, ZF = -0.3;
  caja(P, XE, 5.2, 6.5, ZF, ZB, 'liso', GRIS);
  caja(XE, XS, 5.2, 6.5, ZF, ZB, 'liso', AZUL);
  cuad([P, 5.2, ZF], [XS, 5.2, ZF], [XS, 5.2, ZG], [P, 5.2, ZG], 'liso', 0xd5d6d4);
  cuad([XG, 5.2, ZG], [XS, 5.2, ZG], [XS, 5.2, ZB], [XG, 5.2, ZB], 'liso', 0xd5d6d4);
  techo(P, XS, ZF, ZB, 6.52, 'concreto', 0xa3a19c);
  // Euro Mattress
  aviso('frente', 21.3, 23.5, 5.3, 6.4, ZF - 0.03, 'Euro', {fondo: GRIS, tinta: 0xb3262b});
  aviso('frente', 23.5, 28.0, 5.3, 6.4, ZF - 0.03, 'Mattress', {fondo: GRIS, tinta: 0xffffff});
  // Americana de Colchones: emblem and lettering
  function americanaFrente(a) {
    const p = ZF - 0.03;
    pano('frente', a, a + 0.95, 5.38, 6.33, p, 'liso', 0xe8eef6);
    cuad([a + 0.12, 5.48, p - 0.02], [a + 0.3, 5.48, p - 0.02], [a + 0.55, 6.23, p - 0.02], [a + 0.4, 6.23, p - 0.02], 'liso', AZUL);
    cuad([a + 0.65, 5.48, p - 0.02], [a + 0.83, 5.48, p - 0.02], [a + 0.55, 6.23, p - 0.02], [a + 0.4, 6.23, p - 0.02], 'liso', AZUL);
    aviso('frente', a + 1.1, a + 3.9, 5.83, 6.38, p, 'AMERICANA', {fondo: AZUL, tinta: 0xffffff});
    aviso('frente', a + 1.1, a + 3.9, 5.36, 5.83, p, 'DE COLCHONES', {fondo: AZUL, tinta: 0xffffff});
  }
  function americanaLado(a) {
    const p = XS + 0.03;
    pano('der', a, a + 0.95, 5.38, 6.33, p, 'liso', 0xe8eef6);
    cuad([p + 0.02, 5.48, a + 0.12], [p + 0.02, 5.48, a + 0.3], [p + 0.02, 6.23, a + 0.55], [p + 0.02, 6.23, a + 0.4], 'liso', AZUL);
    cuad([p + 0.02, 5.48, a + 0.65], [p + 0.02, 5.48, a + 0.83], [p + 0.02, 6.23, a + 0.55], [p + 0.02, 6.23, a + 0.4], 'liso', AZUL);
    aviso('der', a + 1.1, a + 4.1, 5.83, 6.38, p, 'AMERICANA', {fondo: AZUL, tinta: 0xffffff});
    aviso('der', a + 1.1, a + 4.1, 5.36, 5.83, p, 'DE COLCHONES', {fondo: AZUL, tinta: 0xffffff});
  }
  americanaFrente(30.4);
  americanaLado(3.4);
  americanaLado(15.4);

  // upper storey, set back behind the terrace
  const UX = 34.3, UZ = 1.2;
  caja(P, UX, 6.5, 8.6, UZ, ZB, 'liso', 0x34363b);
  const nf = 6, wf = (UX - P - 0.3) / nf;
  for (let i = 0; i < nf; i++) {
    const a = P + 0.15 + i * wf;
    ventana('frente', a + 0.12, a + wf - 0.12, 6.6, 8.5, UZ, {vidrio: VIDC, marco: GRISCL, nx: 2, ny: 1});
  }
  const ns = 7, ws = (ZB - UZ - 0.4) / ns;
  for (let i = 0; i < ns; i++) {
    const a = UZ + 0.2 + i * ws;
    ventana('der', a + 0.15, a + ws - 0.15, 6.6, 8.5, UX, {vidrio: i === 5 ? VIDO : VIDC, marco: GRISCL, nx: 2, ny: 1});
  }

  // black fascia volume
  const DX = 34.9, DZ = 0.5;
  caja(P, DX, 8.6, 10.4, DZ, ZB, 'liso', NEGRO);
  cuad([P, 8.6, DZ], [DX, 8.6, DZ], [DX, 8.6, UZ], [P, 8.6, UZ], 'liso', 0x3a3b40);
  cuad([UX, 8.6, UZ], [DX, 8.6, UZ], [DX, 8.6, ZB], [UX, 8.6, ZB], 'liso', 0x3a3b40);
  // parapet and roof
  caja(P, DX, 10.4, 10.8, DZ, DZ + 0.2, 'liso', NEGRO);
  caja(P, DX, 10.4, 10.8, ZB - 0.2, ZB, 'liso', NEGRO);
  caja(P, P + 0.2, 10.4, 10.8, DZ + 0.2, ZB - 0.2, 'liso', NEGRO);
  caja(DX - 0.2, DX, 10.4, 10.8, DZ + 0.2, ZB - 0.2, 'liso', NEGRO);
  techo(P + 0.2, DX - 0.2, DZ + 0.2, ZB - 0.2, 10.42, 'concreto', 0x85847f);
  // cladding joints
  for (let i = 1; i < 4; i++) {
    const y = 8.6 + i * 0.55;
    pano('frente', P, DX, y, y + 0.025, DZ - 0.012, 'liso', 0x1d1e22);
    pano('der', DZ, ZB, y, y + 0.025, DX + 0.012, 'liso', 0x1d1e22);
  }
  // Love & pole signs
  aviso('frente', 24.6, 29.0, 9.3, 10.55, DZ - 0.04, 'Love&pole', {fondo: NEGRO, tinta: LETRA});
  aviso('frente', 25.0, 28.6, 8.95, 9.2, DZ - 0.04, 'THE BEST POLE DANCE STUDIO', {fondo: NEGRO, tinta: LETRA});
  aviso('frente', 31.4, 34.4, 9.2, 9.65, DZ - 0.04, 'LOVEANDPOLE', {fondo: NEGRO, tinta: LETRA});
  aviso('frente', 31.4, 34.4, 8.75, 9.2, DZ - 0.04, '301 322 2969', {fondo: NEGRO, tinta: LETRA});
  aviso('der', 9.0, 14.2, 9.3, 10.6, DX + 0.04, 'Love&pole', {fondo: NEGRO, tinta: LETRA});
  aviso('der', 9.6, 13.6, 8.95, 9.2, DX + 0.04, 'THE BEST POLE DANCE STUDIO', {fondo: NEGRO, tinta: LETRA});
  aviso('der', 1.6, 5.0, 9.2, 9.65, DX + 0.04, 'LOVEANDPOLE', {fondo: NEGRO, tinta: LETRA});
  aviso('der', 1.6, 5.0, 8.75, 9.2, DX + 0.04, '301 322 2969', {fondo: NEGRO, tinta: LETRA});

  // black awning over the rear terrace
  cuad([UX, 8.55, 17.8], [UX, 8.55, 22.6], [35.35, 7.75, 22.6], [35.35, 7.75, 17.8], 'liso', 0x1f2024);
  cuad([35.35, 7.75, 17.8], [35.35, 7.75, 22.6], [35.35, 7.55, 22.6], [35.35, 7.55, 17.8], 'liso', 0x1f2024);

  // glass balustrade with purple panels
  const BZ = -0.18, BX = 35.38;
  baranda('frente', P, BX, 6.5, BZ, {alto: 0.95, color: 0xc9ccd0, vidrio: 0x9fb0b8});
  baranda('der', BZ, ZB, 6.5, BX, {alto: 0.95, color: 0xc9ccd0, vidrio: 0x9fb0b8});
  for (let i = 0; i < 8; i++) {
    const a = 21.0 + i * 1.82, p = BZ - 0.05;
    pano('frente', a, a + 0.85, 6.52, 7.37, p, 'liso', MORADO);
    // simple pole dancer silhouette
    pano('frente', a + 0.4, a + 0.44, 6.58, 7.31, p - 0.015, 'liso', 0xe6dcf5);
    cuad([a + 0.44, 6.95, p - 0.015], [a + 0.7, 6.72, p - 0.015], [a + 0.74, 6.8, p - 0.015], [a + 0.44, 7.12, p - 0.015], 'liso', 0xe6dcf5);
  }
  for (let i = 0; i < 9; i++) {
    const a = 1.2 + i * 2.6, p = BX + 0.05;
    pano('der', a, a + 0.95, 6.52, 7.37, p, 'liso', MORADO);
    pano('der', a + 0.45, a + 0.49, 6.58, 7.31, p + 0.015, 'liso', 0xe6dcf5);
    cuad([p + 0.015, 6.95, a + 0.49], [p + 0.015, 6.72, a + 0.77], [p + 0.015, 6.8, a + 0.81], [p + 0.015, 7.12, a + 0.49], 'liso', 0xe6dcf5);
  }

  // ---------- BACK (inferred) ----------
  rejilla(1, 17, 3.8, 5.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.6, a1 - 0.6, y0, y1, ZB, {vidrio: VIDO, marco: GRISCL, nx: 2});
  }, {margenX: 0, margenY: 0});
  rejilla(20.8, 34, 6.9, 8.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.5, a1 - 0.5, y0, y1, ZB, {vidrio: VIDO, marco: GRISCL, nx: 2});
  }, {margenX: 0, margenY: 0});
  pano('fondo', 22, 24.4, 0, 2.6, ZB + 0.03, 'metal', 0x7b8083);
  pano('fondo', 8, 11, 0, 3, ZB + 0.03, 'metal', 0x7b8083);

  // rooftop equipment on the corner building
  caja(23, 24.6, 10.4, 10.78, 17, 18.4, 'metal', 0xb4b7b8);
  caja(26, 27.6, 10.4, 10.78, 17, 18.4, 'metal', 0xb4b7b8);
}
