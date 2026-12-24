export const medidas = { ancho: 15.9, fondo: 32.3, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694c, BR2 = 0x8f573f, NEG = 0x25262a, BLA = 0xe4e2dc, GRIS = 0x8b8d8e;
  const VID = 0x5d6b72, VOSC = 0x2c3338, TEJA = 0x8a4437, CON = 0x9c978d, COP = 0xc2a78a;
  const zi = 0.2, zc = 1.4, zd = 0.5, zf = 27.6;

  // ---------- MAIN VOLUMES ----------
  caja(0, 5.6, 3.9, 11.9, zi, zf, 'ladrillo', BR);
  caja(5.6, 10, 3.9, 11.9, zc, zf, 'ladrillo', BR);
  caja(10, 15.9, 3.9, 11.9, zd, zf, 'ladrillo', BR);
  caja(0, 5.6, 0, 3.9, 0.7, zf, 'ladrillo', BR);
  caja(5.6, 10, 0, 3.9, 2.6, zf, 'ladrillo', BR);
  caja(10, 15.9, 0, 3.9, 0.95, zf, 'ladrillo', BR);
  // low rear annex
  caja(5.3, 11.0, 0, 3.4, zf, 32.1, 'ladrillo', BR2);
  techo(5.3, 11.0, zf, 32.1, 3.42, 'concreto', CON);
  // soffits
  const sof = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  sof(0, 5.6, zi, 0.7, 3.89, NEG);
  sof(5.6, 10, 0.3, 2.6, 3.89, 0xb9b5ac);
  sof(10, 15.9, zd, 0.95, 3.89, 0x5a5048);

  // ---------- GROUND FLOOR: SHOP (left) ----------
  caja(0, 0.25, 0, 3.9, zi, 0.7, 'ladrillo', BR);
  caja(2.15, 2.65, 0, 2.75, zi, 0.7, 'ladrillo', BR);
  caja(5.0, 5.6, 0, 3.9, zi, 0.7, 'ladrillo', BR);
  caja(0.05, 5.15, 2.75, 3.9, 0.08, 0.7, 'liso', NEG);
  sof(0.05, 5.15, 0.08, 0.7, 2.74, NEG);
  aviso('frente', 1.7, 3.5, 3.0, 3.7, 0.06, 'glucio', { fondo: NEG, tinta: 0xf2f2f2 });
  pano('frente', 0.25, 2.15, 0, 2.75, 0.69, 'liso', NEG);
  aviso('frente', 0.3, 0.95, 0.35, 2.3, 0.64, 'glucio', { fondo: 0xa82a2c, tinta: 0xffffff });
  ventana('frente', 1.0, 2.1, 0.05, 2.6, 0.69, { vidrio: VOSC, marco: 0x35363a, nx: 2, ny: 1 });
  ventana('frente', 2.7, 4.95, 0.45, 2.65, 0.69, { vidrio: VOSC, marco: 0x35363a, nx: 3, ny: 1 });
  caja(2.65, 5.0, 0, 0.42, 0.45, 0.7, 'ladrillo', BR2);
  // small round-looking projecting sign
  caja(5.2, 5.27, 3.28, 3.38, -0.3, zi, 'metal', NEG);
  caja(5.15, 5.32, 3.08, 3.6, -0.55, -0.15, 'liso', 0xf0f0ee);

  // ---------- RAISED ENTRANCE (centre) ----------
  caja(5.6, 7.4, 0, 3.9, 0.9, 2.6, 'ladrillo', BR);
  ventana('frente', 5.7, 7.3, 2.6, 3.8, 0.9, { vidrio: 0xaeb4ae, marco: GRIS, nx: 2 });
  caja(7.4, 10, 0, 1.6, zc, 2.6, 'concreto', CON);
  pano('frente', 7.4, 10, 1.6, 3.9, 2.58, 'liso', 0x3a3533);
  ventana('frente', 7.6, 9.8, 1.62, 3.65, 2.56, { vidrio: 0xb9c1c2, marco: BLA, grosor: 0.1, nx: 2 });
  caja(8.62, 8.66, 2.35, 2.9, 2.42, 2.56, 'metal', 0x4a4a4a);
  caja(8.74, 8.78, 2.35, 2.9, 2.42, 2.56, 'metal', 0x4a4a4a);
  const n = 9, paso = 2.7 / n;
  for (let i = 0; i < n; i++) {
    const z0 = -1.3 + i * paso;
    caja(7.7, 9.8, 0, 1.6 * (i + 1) / n, z0, zc, 'ladrillo', i % 2 ? 0x855443 : 0x91604c);
  }
  // sloping brick stair walls with pale coping
  const muro = (x0, x1) => {
    const za = -1.4, zb = zc, ya = 0.85, yb = 2.45;
    for (const x of [x0, x1])
      cuad([x, 0, za], [x, 0, zb], [x, yb, zb], [x, ya, za], 'ladrillo', BR);
    pano('frente', x0, x1, 0, ya, za, 'ladrillo', BR);
    inclinado(x0, x1, ya, za, yb, zb, 'concreto', COP);
    caja(x0, x1, 0, yb, zb, 2.6, 'ladrillo', BR);
    techo(x0, x1, zb, 2.6, yb + 0.01, 'concreto', COP);
  };
  muro(7.4, 7.7);
  muro(9.8, 10.1);

  // ---------- CAFE OVER GARAGE (right) ----------
  caja(10.1, 12.8, 0, 1.5, 0.2, 0.95, 'ladrillo', BR);
  caja(15.4, 15.9, 0, 3.9, 0.5, 0.95, 'ladrillo', BR);
  caja(10.1, 15.9, 1.5, 2.1, 0.2, 0.95, 'ladrillo', BR);
  caja(10.1, 15.9, 2.1, 2.16, 0.15, 0.95, 'concreto', COP);
  sof(12.8, 15.4, 0.2, 0.95, 1.49, 0x4a3a33);
  caja(12.55, 12.85, 2.1, 3.9, 0.55, 0.95, 'ladrillo', BR);
  ventana('frente', 10.15, 12.5, 2.2, 3.8, 0.93, { vidrio: VOSC, marco: 0x2f2b2a, nx: 3 });
  ventana('frente', 12.9, 15.35, 2.2, 3.8, 0.93, { vidrio: VOSC, marco: 0x2f2b2a, nx: 3 });
  pano('frente', 12.8, 15.4, 0, 1.5, 0.93, 'metal', 0x5e3c30);
  for (let i = 1; i < 6; i++)
    caja(12.8, 15.4, i * 0.25 - 0.015, i * 0.25 + 0.015, 0.9, 0.94, 'metal', 0x452b23);
  // brick planter
  caja(10.1, 12.6, 0, 0.6, -0.7, 0.2, 'ladrillo', BR2);
  techo(10.2, 12.5, -0.6, 0.15, 0.62, 'liso', 0x6d7a36);

  // ---------- UPPER STOREYS, FRONT ----------
  const pisos = [4.85, 7.5, 10.1];
  pisos.forEach((y, k) => {
    // left brick tower
    ventana('frente', 1.75, 4.6, y, y + 1.55, zi, { vidrio: VID, marco: 0x4b4541, nx: 3 });
    caja(1.65, 4.7, y - 0.1, y, 0.12, zi, 'ladrillo', BR2);
    // projecting glazed bay in the centre
    caja(5.6, 7.55, y - 0.95, y + 1.65, 0.6, zc, 'ladrillo', BR);
    ventana('frente', 5.65, 7.5, y, y + 1.6, 0.6, { vidrio: 0x7c8a90, marco: BLA, nx: 2 });
    ventana('der', 0.68, 1.35, y, y + 1.6, 7.55, { vidrio: 0x7c8a90, marco: BLA });
    // recessed balcony
    ventana('frente', 7.75, 9.8, y - 0.75, y + 1.5, zc, { vidrio: VOSC, marco: 0x4b4541, nx: 2 });
    if (k === 0) {
      caja(5.6, 10, 3.9, 4.08, 0.3, zc, 'concreto', GRIS);
      baranda('frente', 5.6, 10, 4.08, 0.34, { alto: 0.95, color: 0x55585a, vidrio: 0x7d8688 });
    } else {
      caja(7.55, 10, y - 0.95, y - 0.8, 0.3, zc, 'concreto', CON);
      caja(7.55, 10, y - 0.95, y - 0.02, 0.3, 0.45, 'ladrillo', BR);
      caja(5.6, 7.55, y - 0.95, y - 0.02, 0.3, 0.6, 'ladrillo', BR);
      sof(5.6, 10, 0.3, zc, y - 0.96, CON);
    }
    // right wing
    ventana('frente', 10.6, 12.75, y, y + 1.55, zd, { vidrio: VID, marco: BLA, nx: 3 });
    ventana('frente', 13.15, 15.3, y, y + 1.55, zd, { vidrio: VID, marco: BLA, nx: 3 });
    caja(10.5, 15.4, y - 0.1, y, 0.42, zd, 'ladrillo', BR2);
  });

  // ---------- CONTINUOUS TOP BRICK BAND / TERRACES ----------
  caja(0, 10, 11.75, 12.9, zi, 0.45, 'ladrillo', BR);
  caja(5.6, 10, 11.75, 11.9, 0.45, zc, 'concreto', CON);
  sof(5.6, 10, zi, zc, 11.74, CON);
  caja(10, 15.9, 11.9, 12.6, zd, 0.75, 'ladrillo', BR);
  caja(9.8, 10, 11.9, 12.9, 0.45, 3, 'ladrillo', BR);
  caja(0, 10, 12.9, 12.96, 0.16, 0.49, 'concreto', COP);
  baranda('frente', 10, 15.9, 12.6, 0.62, { alto: 0.55, color: 0x3a3b3d, cada: 0.35 });
  caja(0, 0.25, 11.9, 13.6, 0.45, 22, 'ladrillo', BR);
  caja(0, 0.25, 11.9, 12.9, 22, zf, 'ladrillo', BR);
  caja(15.65, 15.9, 11.9, 12.6, 0.75, zf, 'ladrillo', BR);
  caja(0.25, 15.65, 11.9, 12.9, 27.35, zf, 'ladrillo', BR);
  techo(0.25, 15.65, 22, 27.35, 11.93, 'concreto', CON);
  techo(10, 15.65, 0.75, 3, 11.93, 'concreto', CON);

  // ---------- SET-BACK ATTIC ----------
  caja(0.25, 9.8, 11.9, 13.4, 1.5, 22, 'ladrillo', BR2);
  caja(9.8, 15.6, 11.9, 13.4, 3, 22, 'ladrillo', BR);
  caja(0, 9.9, 13.4, 13.65, 0.35, 22.1, 'liso', NEG);
  caja(9.9, 15.8, 13.4, 13.65, 2.5, 22.1, 'liso', NEG);
  sof(0, 9.9, 0.35, 1.5, 13.39, NEG);
  sof(9.9, 15.8, 2.5, 3, 13.39, NEG);
  techo(0.1, 9.8, 0.5, 22, 13.67, 'concreto', 0x77736c);
  techo(9.9, 15.7, 2.6, 22, 13.67, 'concreto', 0x77736c);
  rejilla(0.5, 7.7, 12.1, 13.35, 4, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 1.5, { vidrio: VID, marco: 0x3b3431, nx: 2 }), { margenX: 0.12, margenY: 0.02 });
  rejilla(10.1, 15.4, 12.0, 13.35, 3, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 3, { vidrio: VID, marco: 0x3b3431, nx: 2 }), { margenX: 0.12, margenY: 0.02 });
  rejilla(0.6, 15.3, 12.0, 13.3, 5, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 22, { vidrio: VID, marco: 0x3b3431, nx: 2 }), { margenX: 0.4, margenY: 0.05 });

  // clay-tile pitched roof
  const tx0 = 4.5, tx1 = 9.9;
  inclinado(tx0, tx1, 13.65, 0.35, 14.75, 4.6, 'ladrillo', TEJA);
  inclinado(tx0, tx1, 14.75, 4.6, 13.65, 8.85, 'ladrillo', TEJA);
  for (const x of [tx0, tx1])
    cuad([x, 13.65, 0.35], [x, 13.65, 8.85], [x, 14.75, 4.6], [x, 14.75, 4.6], 'ladrillo', BR);
  for (let x = tx0; x < tx1 - 0.1; x += 0.36)
    cuad([x, 13.68, 0.35], [x + 0.07, 13.68, 0.35], [x + 0.07, 14.78, 4.6], [x, 14.78, 4.6], 'liso', 0x6f342b);
  caja(tx0, tx1, 14.65, 14.82, 4.5, 4.7, 'liso', 0x6f342b);

  // chimneys
  caja(7.8, 9.25, 11.9, 14.95, 0.95, 1.95, 'ladrillo', BR);
  caja(7.72, 9.33, 14.75, 14.87, 0.87, 2.03, 'ladrillo', BR2);
  caja(7.85, 8.4, 14.95, 15.45, 1.05, 1.85, 'ladrillo', BR);
  caja(8.65, 9.2, 14.95, 15.45, 1.05, 1.85, 'ladrillo', BR);
  for (const x of [7.8, 8.6]) {
    caja(x, x + 0.65, 15.45, 15.55, 1.0, 1.9, 'concreto', 0x7a5546);
    pano('frente', x + 0.17, x + 0.47, 15.08, 15.35, 1.04, 'liso', 0x2a201d);
  }
  caja(0.25, 1.0, 13.6, 14.4, 1.3, 2.1, 'ladrillo', BR);
  caja(0.2, 1.05, 14.4, 14.5, 1.25, 2.15, 'concreto', 0x7a5546);
  pano('frente', 0.45, 0.8, 14.02, 14.28, 1.29, 'liso', 0x2a201d);
  // lift and stair housing
  caja(10.6, 13.6, 13.65, 15.1, 12, 16, 'concreto', 0xb5b1a8);
  techo(10.6, 13.6, 12, 16, 15.12, 'concreto', CON);

  // ---------- SIDES: mostly blank party walls ----------
  pisos.forEach(y => {
    for (const z of [11, 17.5]) {
      ventana('izq', z, z + 1.1, y + 0.3, y + 1.4, 0, { vidrio: VID, marco: BLA, saliente: 0.03 });
      ventana('der', z, z + 1.1, y + 0.3, y + 1.4, 15.9, { vidrio: VID, marco: BLA, saliente: 0.03 });
    }
    // back facade
    rejilla(0.5, 15.4, y, y + 1.5, 5, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, zf, { vidrio: VID, marco: BLA, nx: 2 }), { margenX: 0.4, margenY: 0 });
    caja(0, 15.9, y - 1.0, y - 0.85, zf - 0.05, zf + 0.06, 'concreto', CON);
  });
  ventana('fondo', 1.2, 4.2, 1.0, 2.6, zf, { vidrio: VID, marco: BLA, nx: 3 });
  ventana('fondo', 12.0, 15.0, 1.0, 2.6, zf, { vidrio: VID, marco: BLA, nx: 3 });
  ventana('fondo', 6.0, 8.2, 0.9, 2.5, 32.1, { vidrio: VID, marco: BLA, nx: 2 });
  pano('fondo', 9.0, 10.0, 0, 2.2, 32.12, 'metal', 0x54504b);
}
