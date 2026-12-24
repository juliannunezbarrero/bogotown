export const medidas = { ancho: 15.6, fondo: 25.8, alto: 14.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb93a42, ROJO2 = 0x9c2f37, ROJOS = 0xc4242e, BLANCO = 0xeeeff0;
  const GRIS = 0x9b9d9d, GRISO = 0x7d8081, ALU = 0xb9bcbd, NEGRO = 0x26282a;
  const VID = 0x87949a, VIDPB = 0x3b4446, JUNTA = 0x3f484c;
  const W = 14.3, X = 14.9, F = 0.5, D = 25.8;
  const TV = 12.3, TB = 14.4, YS0 = 4.2, YS1 = 6.0;

  // relief bar on the front or right face
  function barra(cara, a0, a1, y0, y1, out, color, mat) {
    if (cara === 'frente') caja(a0, a1, y0, y1, F - out, F, mat || 'metal', color);
    else caja(W, W + out, y0, y1, a0, a1, mat || 'metal', color);
  }
  // offset plane in front of a face
  function pl(cara, d) { return cara === 'frente' ? F - d : W + d; }

  // ---------- massing ----------
  caja(0, W, 0, YS0, F, D, 'liso', 0x8f9192);
  caja(0, W, YS0, 13.2, F, D, 'liso', 0xc4c2bd);

  // ---------- red crown, overhanging the glass ----------
  caja(0, X, TV, TB, -0.1, F, 'liso', ROJO);
  caja(W, X, TV, TB, F, D, 'liso', ROJO);
  caja(0, 0.2, 13.2, TB, F, D - 0.25, 'liso', 0xb5b2ad);
  caja(0, W, 13.2, TB, D - 0.25, D, 'liso', ROJO);
  // dark coping
  caja(0, X, TB, TB + 0.05, -0.1, F, 'metal', 0x4a3436);
  caja(W, X, TB, TB + 0.05, F, D, 'metal', 0x4a3436);
  caja(0, 0.2, TB, TB + 0.05, F, D - 0.25, 'metal', 0x4a3436);
  caja(0, W, TB, TB + 0.05, D - 0.25, D, 'metal', 0x4a3436);
  // panel joints
  for (let i = 1; i < 9; i++) {
    const x = i * X / 9;
    pano('frente', x - 0.012, x + 0.012, TV, TB, -0.11, 'liso', ROJO2);
  }
  for (let i = 1; i < 16; i++) {
    const z = i * D / 16;
    pano('der', z - 0.012, z + 0.012, TV, TB, X - 0.0 + 0.01, 'liso', ROJO2);
  }
  // red frame leg at the far end of the side facade
  caja(W, X, 4.5, TV, 24.9, D, 'liso', ROJO);

  // ---------- upper curtain wall ----------
  const filas = [6.45, 8.8, 9.7, 10.5];
  pano('frente', 0, W, YS1, TV, F - 0.02, 'vidrio', VID);
  pano('der', F, 24.9, YS1, TV, W + 0.02, 'vidrio', VID);
  const pf = W / 9, zl = 24.9 - F, pd = zl / 16;
  for (let i = 0; i <= 9; i++) {
    const x = Math.min(Math.max(i * pf, 0.02), W - 0.02);
    barra('frente', x - 0.02, x + 0.02, YS1, TV, 0.045, JUNTA);
  }
  for (let i = 0; i <= 16; i++) {
    const z = Math.min(Math.max(F + i * pd, F + 0.02), 24.88);
    barra('der', z - 0.02, z + 0.02, YS1, TV, 0.045, JUNTA);
  }
  for (const y of filas) {
    barra('frente', 0, W, y - 0.015, y + 0.015, 0.04, JUNTA);
    barra('der', F, 24.9, y - 0.015, y + 0.015, 0.04, JUNTA);
  }
  // open top-hung sashes
  {
    const a = 3 * pf + 0.03, b = 4 * pf - 0.03;
    pano('frente', a, b, 9.72, 10.48, F - 0.03, 'liso', 0x25292b);
    cuad([a, 10.48, F - 0.04], [b, 10.48, F - 0.04], [b, 9.95, F - 0.5], [a, 9.95, F - 0.5], 'vidrio', 0x9aa5a9);
    caja(a, b, 9.91, 9.96, F - 0.52, F - 0.47, 'metal', NEGRO);
  }
  for (const k of [7, 9]) {
    const a = F + k * pd + 0.03, b = F + (k + 1) * pd - 0.03;
    pano('der', a, b, 9.72, 10.48, W + 0.03, 'liso', 0x25292b);
    cuad([W + 0.04, 10.48, a], [W + 0.04, 10.48, b], [W + 0.5, 9.95, b], [W + 0.5, 9.95, a], 'vidrio', 0x9aa5a9);
    caja(W + 0.47, W + 0.52, 9.91, 9.96, a, b, 'metal', NEGRO);
  }

  // ---------- wraparound sign box ----------
  const ZS = 22.4;
  caja(0, X, YS0, YS1, -0.4, F, 'liso', ROJOS);
  caja(W, X, YS0, YS1, F, ZS, 'liso', ROJOS);
  pano('frente', 0.08, X - 0.08, YS0 + 0.24, YS1 - 0.13, -0.42, 'liso', BLANCO);
  pano('der', -0.32, ZS - 0.08, YS0 + 0.24, YS1 - 0.13, X - 0.0 + 0.01, 'liso', BLANCO);
  // front lettering
  for (let i = 0; i < 3; i++) {
    const x = 0.6 + i * 0.2;
    cuad([x, 4.83, -0.44], [x + 0.13, 4.83, -0.44], [x + 0.38, 5.42, -0.44], [x + 0.25, 5.42, -0.44], 'liso', ROJOS);
  }
  aviso('frente', 1.42, 3.4, 4.7, 5.55, -0.44, 'ECHO', {fondo: BLANCO, tinta: 0x2a2a2c});
  aviso('frente', 3.85, 10.7, 4.52, 5.8, -0.44, 'Mecanelectro', {fondo: BLANCO, tinta: ROJOS});
  aviso('frente', 11.2, 14.3, 4.62, 5.68, -0.44, 'shindaiwa', {fondo: BLANCO, tinta: 0x2a2a2c});
  // side lettering
  const XL = X + 0.02;
  aviso('der', 0.1, 6.7, 4.52, 5.8, XL, 'Mecanelectro', {fondo: BLANCO, tinta: ROJOS});
  aviso('der', 7.1, 9.9, 4.62, 5.68, XL, 'shindaiwa', {fondo: BLANCO, tinta: 0x2a2a2c});
  // on the right face, left-to-right reading follows increasing z
  for (let i = 0; i < 3; i++) {
    const z = 10.4 + i * 0.2;
    cuad([XL, 4.83, z], [XL, 4.83, z + 0.13], [XL, 5.42, z + 0.38], [XL, 5.42, z + 0.25], 'liso', ROJOS);
  }
  aviso('der', 11.22, 13.2, 4.7, 5.55, XL, 'ECHO', {fondo: BLANCO, tinta: 0x2a2a2c});
  // low red canopy past the end of the sign
  caja(W, X, YS0, 4.5, ZS, D, 'liso', ROJOS);

  // ---------- roller shutter housings ----------
  barra('frente', 0, W, 3.52, YS0, 0.3, GRIS);
  barra('der', F, 19.9, 3.52, YS0, 0.3, GRIS);
  for (let k = 1; k < 5; k++) {
    const y = 3.52 + k * 0.136;
    pano('frente', 0, W, y - 0.012, y + 0.012, F - 0.31, 'metal', GRISO);
    pano('der', F, 19.9, y - 0.012, y + 0.012, W + 0.31, 'metal', GRISO);
  }

  // ---------- printed landscape shopfront ----------
  function paisaje(cara, a0, a1, cortes) {
    const p = pl(cara, 0.02), q = pl(cara, 0.03);
    pano(cara, a0, a1, 0.2, 0.72, p, 'liso', 0xcfc3a4);
    pano(cara, a0, a1, 0.72, 1.75, p, 'liso', 0x6f9a3c);
    pano(cara, a0, a1, 1.75, 2.25, p, 'liso', 0x3f5c30);
    pano(cara, a0, a1, 2.25, 2.9, p, 'liso', 0x7f9fb8);
    pano(cara, a0, a1, 2.9, 3.52, p, 'vidrio', 0x49687f);
    const w = a1 - a0;
    // big tree and products
    pano(cara, a0 + w * 0.05, a0 + w * 0.2, 1.6, 2.8, q, 'liso', 0x38502a);
    pano(cara, a0 + w * 0.08, a0 + w * 0.15, 0.72, 1.2, q, 'liso', 0xd8d6cf);
    pano(cara, a0 + w * 0.36, a0 + w * 0.46, 0.72, 1.25, q, 'liso', 0x3a2b22);
    pano(cara, a0 + w * 0.52, a0 + w * 0.6, 0.72, 1.1, q, 'liso', 0xb0342f);
    pano(cara, a0 + w * 0.76, a0 + w * 0.84, 0.72, 1.2, q, 'liso', 0xd8d6cf);
    aviso(cara, a0 + w * 0.26, a0 + w * 0.56, 0.26, 0.68, q, 'shindaiwa', {fondo: 0xcfc3a4, tinta: 0x3a3a3a});
    for (const c of cortes) barra(cara, c - 0.035, c + 0.035, 0.2, 3.52, 0.09, ALU);
    barra(cara, a0, a1, 2.87, 2.93, 0.08, ALU);
    barra(cara, a0, a1, 0.2, 0.27, 0.08, ALU);
  }
  const OP = {vidrio: VIDPB, marco: ALU, grosor: 0.06, saliente: 0.07};

  // ---------- front ground floor ----------
  barra('frente', 0, 7.0, 0, 0.2, 0.1, GRISO, 'concreto');
  barra('frente', 10.3, W, 0, 0.2, 0.1, GRISO, 'concreto');
  ventana('frente', 0.02, 0.6, 0.2, 3.5, F, OP);
  barra('frente', 0.6, 1.08, 0, 3.52, 0.25, GRIS, 'liso');
  paisaje('frente', 1.08, 6.85, [1.12, 2.9, 4.24, 5.6, 6.81]);
  pano('frente', 6.08, 6.74, 1.4, 2.45, F - 0.05, 'liso', 0xc23a3a);
  pano('frente', 6.14, 6.68, 2.08, 2.38, F - 0.06, 'liso', 0xe8e4de);
  barra('frente', 6.85, 7.15, 0, 3.52, 0.12, GRISO);
  // sliding entrance doors
  ventana('frente', 7.15, 8.7, 0.04, 2.8, F, OP);
  ventana('frente', 8.7, 10.28, 0.04, 2.8, F, OP);
  ventana('frente', 7.15, 8.7, 2.93, 3.5, F, OP);
  ventana('frente', 8.7, 10.28, 2.93, 3.5, F, OP);
  barra('frente', 7.15, 10.28, 2.8, 2.93, 0.14, ALU);
  barra('frente', 7.22, 8.63, 1.42, 1.66, 0.05, 0x9aa3a5, 'liso');
  barra('frente', 8.77, 10.2, 1.42, 1.66, 0.05, 0x9aa3a5, 'liso');
  barra('frente', 8.56, 8.6, 0.8, 1.35, 0.1, ALU);
  barra('frente', 8.8, 8.84, 0.8, 1.35, 0.1, ALU);
  pano('frente', 8.84, 9.1, 1.72, 2.05, F - 0.05, 'liso', 0xe6e6e2);
  aviso('frente', 7.75, 8.62, 3.03, 3.33, F - 0.08, 'AK 45', {fondo: 0x30383a, tinta: 0xd5d8d8});
  aviso('frente', 8.8, 9.95, 3.03, 3.33, F - 0.08, '127 B 85', {fondo: 0x30383a, tinta: 0xd5d8d8});
  // right-hand windows with the ABIERTO sign
  const cor = [10.34, 12.0, 13.72];
  for (let i = 0; i < 2; i++) {
    ventana('frente', cor[i], cor[i + 1], 0.2, 2.87, F, OP);
    ventana('frente', cor[i], cor[i + 1], 2.87, 3.5, F, OP);
  }
  aviso('frente', 10.52, 11.86, 2.03, 2.78, F - 0.08, 'ABIERTO', {fondo: 0xf2d92b, tinta: 0x1c1c1c});
  // corner pier
  barra('frente', 13.76, W, 0, 3.52, 0.25, GRIS, 'liso');

  // ---------- right side ground floor ----------
  barra('der', F, 19.9, 0, 0.2, 0.1, GRISO, 'concreto');
  for (const c of [[F, 0.95], [7.8, 8.25], [14.9, 15.35], [19.5, 19.95]])
    barra('der', c[0], c[1], 0, 3.52, 0.25, GRIS, 'liso');
  for (let i = 0; i < 4; i++) {
    const s = (7.8 - 0.95) / 4, a = 0.95 + i * s;
    ventana('der', a, a + s, 0.2, 2.87, W, OP);
    ventana('der', a, a + s, 2.87, 3.5, W, OP);
  }
  pano('der', 1.15, 1.85, 0.45, 2.5, W + 0.06, 'liso', 0xd9572f);
  paisaje('der', 8.25, 14.9, [8.29, 9.9, 11.55, 13.2, 14.86]);
  for (let i = 0; i < 3; i++) {
    const s = (19.5 - 15.35) / 3, a = 15.35 + i * s;
    ventana('der', a, a + s, 0.2, 2.87, W, OP);
    ventana('der', a, a + s, 2.87, 3.5, W, OP);
  }
  aviso('der', 16.95, 17.9, 2.05, 2.75, W + 0.08, 'ABIERTO', {fondo: 0xf2d92b, tinta: 0x1c1c1c});
  // service gate at the parking end
  pano('der', 20.4, 24.4, 0, 3.4, W + 0.02, 'metal', 0x5c6164);
  for (let k = 1; k < 12; k++)
    pano('der', 20.4, 24.4, k * 0.283 - 0.015, k * 0.283 + 0.015, W + 0.03, 'metal', 0x43484b);
  barra('der', 20.28, 20.4, 0, 3.52, 0.1, GRISO);
  barra('der', 24.4, 24.52, 0, 3.52, 0.1, GRISO);
  barra('der', 20.28, 24.52, 3.4, 3.52, 0.1, GRISO);

  // ---------- back (inferred) ----------
  const OB = {vidrio: 0x6d7a80, marco: 0x4a5053, nx: 2, saliente: 0.0};
  for (const y of [6.9, 10.0])
    rejilla(0.8, 13.5, y, y + 1.5, 5, 1, (a0, a1, y0, y1) => {
      // recess panes flush so nothing passes the lot line
      ventana('fondo', a0, a1, y0, y1, D - 0.0, OB);
    }, {margenX: 0.35, margenY: 0});

  // ---------- roof ----------
  techo(0.2, W, F, D - 0.25, 13.21, 'concreto', 0x8c8b87);
  for (let i = 0; i < 3; i++) {
    const z = 6 + i * 5;
    caja(4.5, 7.5, 13.2, 13.45, z, z + 1.6, 'metal', 0xa9adae);
    techo(4.6, 7.4, z + 0.1, z + 1.5, 13.46, 'vidrio', 0x9fb0b6);
  }
  caja(9.8, 11.4, 13.2, 14.2, 19, 20.4, 'metal', 0xb4b7b6);
  caja(9.8, 11.4, 13.2, 14.2, 21.2, 22.6, 'metal', 0xb4b7b6);
  caja(1.5, 3.7, 13.2, 14.3, 20.5, 23.2, 'liso', 0xbab7b1);
}
