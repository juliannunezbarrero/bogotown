export const medidas = { ancho: 16.2, fondo: 29.0, alto: 18.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb06a48, LAD2 = 0x9c5a3e, BLANCO = 0xe6e4de, CONC = 0xb3aea4, OSC = 0x2a2c2e;
  const ESC = 0x8c4f40, HUELLA = 0xa98478, MARCO = 0xe9e9e6, MET = 0xb9bdbf, REV = 0xc2b8a8;
  const VID = 0x4d5a60, PERS = 0xd3d5d2, CORT = 0x9a9c94;
  const W = 16.0, B = 1.36, S = 4.6, R = 14.1, P = 14.7;

  // ---- Main volumes (side light well left open) ----
  caja(0, W, 0, B, 0.6, 9.85, 'concreto', CONC);
  caja(0, W, B, S, 2.0, 9.85, 'liso', 0x55504a);
  caja(0, W, S, R, 0, 9.85, 'ladrillo', LAD);
  caja(6.35, W, 0, R, 9.85, 13.35, 'liso', REV);
  caja(0, W, 0, R, 13.35, 28.7, 'liso', REV);
  // soffit over the recessed ground floor
  cuad([0, S - 0.01, 0], [W, S - 0.01, 0], [W, S - 0.01, 2.0], [0, S - 0.01, 2.0], 'liso', 0xcfccc4);

  // ---- Roof and parapets ----
  techo(0.2, W - 0.2, 0.2, 9.85, R + 0.02, 'concreto', 0x8f8b84);
  techo(6.55, W - 0.2, 9.85, 13.35, R + 0.02, 'concreto', 0x8f8b84);
  techo(0.2, W - 0.2, 13.35, 28.5, R + 0.02, 'concreto', 0x8f8b84);
  const muro = (x0, x1, z0, z1, mat, col) => {
    caja(x0, x1, R, P, z0, z1, mat, col);
    caja(x0, x1, P, P + 0.08, z0, z1, 'concreto', 0xc4b5a4);
  };
  muro(0, W, 0, 0.22, 'ladrillo', LAD);
  muro(0, 0.2, 0.22, 9.85, 'ladrillo', LAD2);
  muro(W - 0.2, W, 0.22, 28.5, 'ladrillo', LAD2);
  muro(0.2, 6.35, 9.65, 9.85, 'ladrillo', LAD2);
  muro(6.35, 6.55, 9.65, 13.55, 'ladrillo', LAD2);
  muro(0, 6.35, 13.35, 13.55, 'ladrillo', LAD2);
  muro(0, 0.2, 13.55, 28.5, 'ladrillo', LAD2);
  muro(0, W, 28.5, 28.7, 'ladrillo', LAD2);

  // ---- Set-back top floor, chimney, stair tower ----
  caja(1.2, 15.0, R, 16.8, 3.0, 9.4, 'ladrillo', LAD);
  caja(1.1, 15.1, 16.8, 16.98, 2.85, 9.5, 'concreto', 0xb9a796);
  caja(8.1, 9.3, R, 18.15, 2.5, 3.7, 'ladrillo', LAD2);
  caja(8.0, 9.4, 18.15, 18.3, 2.4, 3.8, 'concreto', 0xb39a86);
  caja(9.6, 13.4, R, 17.3, 9.4, 13.2, 'ladrillo', LAD2);
  techo(9.7, 13.3, 9.5, 13.1, 17.31, 'concreto', 0x8f8b84);
  ventana('frente', 1.9, 4.5, 14.8, 16.4, 3.0, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 5.1, 7.7, 14.8, 16.4, 3.0, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 9.8, 14.3, 14.8, 16.4, 3.0, {vidrio: VID, marco: MARCO, nx: 4});

  // ---- Upper windows: wide fixed pane with narrow sashes ----
  const vent = (a0, a1, y0, y1, color, cortes) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: color, marco: MARCO, grosor: 0.08});
    for (const f of cortes) {
      const x = a0 + (a1 - a0) * f;
      caja(x - 0.03, x + 0.03, y0 + 0.05, y1 - 0.05, -0.06, 0.02, 'metal', MARCO);
    }
  };
  const izqCol = [PERS, VID, PERS];
  const bCol = [PERS, VID, VID];
  const cCol = [CORT, VID, VID];
  const dCol = [CORT, VID, PERS];
  for (let k = 0; k < 3; k++) {
    const y = 4.6 + k * 2.85;
    // projecting white fascia
    const xf = k === 0 ? 12.3 : 11.9;
    caja(3.9, xf, y, y + 1.15, -0.6, 0.05, 'liso', BLANCO);
    cuad([3.9, y, -0.6], [xf, y, -0.6], [xf, y, 0], [3.9, y, 0], 'liso', 0xbdbab3);
    // side bays in brick
    vent(0.35, 3.6, y + 1.35, y + 2.8, izqCol[k], [0.14, 0.86]);
    vent(12.2, 15.6, y + 1.35, y + 2.8, dCol[k], [0.2, 0.8]);
    caja(0.25, 3.7, y + 1.27, y + 1.35, -0.1, 0.02, 'concreto', 0xc9b6a4);
    caja(12.1, 15.7, y + 1.27, y + 1.35, -0.1, 0.02, 'concreto', 0xc9b6a4);
    // central bays above the fascia
    const yt = k === 2 ? y + 2.8 : y + 2.83;
    vent(4.1, 7.3, y + 1.17, yt, bCol[k], [0.68, 0.84]);
    vent(7.8, 11.05, y + 1.17, yt, cCol[k], [0.18, 0.82]);
  }
  // light lintel beam over the right-hand shop
  caja(12.3, W, S, S + 0.75, -0.08, 0.02, 'liso', 0xd2cdc4);

  // ---- Ground floor: piers ----
  caja(0, 0.4, B, S, 0, 2.0, 'ladrillo', LAD);
  caja(3.85, 4.4, B, S, 0, 2.0, 'ladrillo', LAD);
  caja(11.5, 11.95, B, S, 0.6, 2.0, 'liso', 0xbcb6ac);
  caja(15.6, W, B, S, 0, 2.0, 'ladrillo', LAD);
  caja(0, 0.4, 0, B, 0, 0.6, 'ladrillo', LAD);
  caja(15.6, W, 0, B, 0, 0.6, 'ladrillo', LAD);

  // Left shop: Bogotana de Belleza
  caja(0.4, 3.85, B, S, 1.0, 2.0, 'liso', OSC);
  ventana('frente', 0.5, 2.3, B + 0.35, 3.55, 1.0, {vidrio: 0x26323c, marco: 0x3b3f44, nx: 2});
  ventana('frente', 2.4, 3.75, B + 0.03, 3.55, 1.0, {vidrio: 0x26323c, marco: 0x3b3f44, nx: 2});
  aviso('frente', 0.6, 2.2, 3.05, 3.45, 0.9, 'BELLEZA', {fondo: 0x18222e, tinta: 0xffffff});
  pano('frente', 0.6, 2.2, 3.05, 3.45, 0.91, 'liso', 0x18222e);
  caja(0.6, 2.2, 3.05, 3.45, 0.92, 1.02, 'liso', 0x18222e);
  caja(0.3, 3.85, 4.2, 4.85, -0.14, 0.05, 'liso', 0x1d3f8f);
  aviso('frente', 0.35, 3.8, 4.24, 4.81, -0.16, 'BOGOTANA DE BELLEZA', {fondo: 0x1d3f8f, tinta: 0xffffff});

  // Residential entrance and central shopfront
  ventana('frente', 4.5, 6.2, B + 0.03, 4.2, 2.0, {vidrio: 0x2f383b, marco: 0x4a4541, nx: 2});
  caja(6.25, 6.5, B, S, 1.7, 2.0, 'ladrillo', LAD2);
  ventana('frente', 6.55, 11.45, B + 0.2, 4.35, 2.0, {vidrio: 0x46565a, marco: 0x8b9092, nx: 4});
  aviso('frente', 4.3, 6.7, 4.95, 5.3, -0.62, 'EDIFICIO', {fondo: BLANCO, tinta: 0x55524d});
  // Right shop
  ventana('frente', 12.0, 15.55, B + 0.1, 4.35, 2.0, {vidrio: 0x46565a, marco: 0x8b9092, nx: 3});
  caja(13.3, 14.4, 2.95, 3.55, 1.91, 2.0, 'liso', 0xf0c81e);
  aviso('frente', 13.3, 14.4, 2.95, 3.55, 1.89, 'ARRIENDO', {fondo: 0xf0c81e, tinta: 0x1c1c1c});

  // ---- Front stairs ----
  const escalera = (x0, x1) => {
    for (let i = 0; i < 8; i++) {
      const z = -1.45 + i * 0.28, y = (i + 1) * 0.17;
      caja(x0, x1, 0, y, z, 0.6, 'ladrillo', ESC);
      techo(x0, x1, z, Math.min(z + 0.28, 0.6), y + 0.006, 'concreto', HUELLA);
    }
  };
  escalera(0.25, 6.9);
  escalera(10.2, 15.75);
  techo(0.4, 15.6, 0.6, 2.0, B + 0.008, 'concreto', 0xa39c92);

  // sloping concrete side walls
  const alfajia = (x0, x1) => {
    const za = -1.48, zb = 0.6, y0 = 0.6, y1 = 1.7;
    caja(x0, x1, 0, y0, za, zb, 'concreto', CONC);
    for (const x of [x0, x1]) {
      cuad([x, y0 - 0.02, za], [x, y0 - 0.02, zb], [x, y1, zb], [x, y0 + 0.02, za], 'concreto', CONC);
    }
    inclinado(x0, x1, y0 + 0.02, za, y1, zb, 'concreto', 0xc4bfb5);
    cuad([x0, B - 0.05, zb], [x1, B - 0.05, zb], [x1, y1, zb], [x0, y1, zb], 'concreto', CONC);
  };
  alfajia(0, 0.25);
  alfajia(6.9, 7.2);
  alfajia(9.9, 10.2);
  alfajia(15.75, W);

  // ---- Semi-basement garage with white barred gate ----
  pano('frente', 7.2, 9.9, 0, 1.32, 0.58, 'liso', 0x1b1c1d);
  caja(7.2, 9.9, 1.3, 1.7, -0.25, 0.65, 'concreto', CONC);
  cuad([7.2, 1.3, -0.25], [9.9, 1.3, -0.25], [9.9, 1.3, 0.6], [7.2, 1.3, 0.6], 'concreto', 0x77736c);
  for (let i = 0; i <= 18; i++) {
    const x = 7.22 + i * 0.146;
    caja(x - 0.02, x + 0.02, 0, 1.31, -0.14, -0.1, 'metal', 0xe8e8e6);
  }
  for (const y of [0.08, 0.65, 1.2]) caja(7.2, 9.9, y, y + 0.06, -0.15, -0.09, 'metal', 0xe8e8e6);
  caja(8.35, 8.85, 0.72, 1.0, -0.17, -0.13, 'liso', 0xd9b84a);

  // ---- Brick planter within the stairs ----
  caja(3.4, 4.6, 0, 1.55, -0.95, 0.6, 'ladrillo', LAD);
  caja(3.36, 4.64, 1.55, 1.63, -0.99, 0.64, 'concreto', 0xb9a08c);
  caja(3.55, 4.45, 1.63, 1.95, -0.8, 0.45, 'liso', 0x6f8538);
  caja(3.75, 4.25, 1.95, 2.15, -0.55, 0.2, 'liso', 0x8c9c3c);

  // ---- Steel handrails following the stairs ----
  const pasamanos = (x) => {
    const za = -1.35, zb = 0.6;
    const base = z => 0.17 + (z - za) / (zb - za) * (B - 0.17);
    for (let i = 0; i < 4; i++) {
      const z = za + i * (zb - za) / 3;
      caja(x - 0.025, x + 0.025, 0, base(z) + 0.92, z - 0.025, z + 0.025, 'metal', MET);
    }
    for (const h of [0.35, 0.62, 0.89]) {
      cuad([x, base(za) + h, za], [x, base(zb) + h, zb], [x, base(zb) + h + 0.05, zb], [x, base(za) + h + 0.05, za], 'metal', MET);
      inclinado(x - 0.025, x + 0.025, base(za) + h + 0.05, za, base(zb) + h + 0.05, zb, 'metal', MET);
    }
  };
  pasamanos(5.0);
  pasamanos(6.4);
  pasamanos(12.9);

  // ---- Rear facade (inferred, same rhythm) ----
  for (let k = 0; k < 4; k++) {
    const y = k === 0 ? 2.3 : 5.95 + (k - 1) * 2.85;
    rejilla(0.4, 15.6, y, y + 1.45, 4, 1, (a0, a1, y0, y1, i) => {
      ventana('fondo', a0, a1, y0, y1, 28.7, {vidrio: (i + k) % 3 === 0 ? CORT : VID, marco: MARCO, nx: 3});
    }, {margenX: 0.35, margenY: 0});
    if (k > 0) caja(0, W, y - 1.4, y - 1.2, 28.68, 28.75, 'concreto', CONC);
  }

  // ---- Windows onto the side light well ----
  for (let k = 0; k < 3; k++) {
    const y = 5.95 + k * 2.85;
    ventana('fondo', 1.2, 2.8, y, y + 1.4, 9.85, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', 3.8, 5.4, y, y + 1.4, 9.85, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 10.7, 12.5, y, y + 1.4, 6.35, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.04});
  }
}
