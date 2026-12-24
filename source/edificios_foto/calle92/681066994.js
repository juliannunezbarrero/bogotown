export const medidas = { ancho: 19, fondo: 26, alto: 17.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa0694f, BR2 = 0x935d46, BRD = 0x7d4c3a, CAP = 0x86604c;
  const CON = 0xb3a08c, ROJO = 0x7e3230, MARCO = 0x2b2522, VID = 0x46505a;
  const VIDD = 0x30363b, PERS = 0x8b8379, BLANCO = 0xd9d6cf, NEGRO = 0x1d1c1d;
  const L = 3.7, R = 15.1, F = 0.1, B = 10.6;

  // ---------- Main tower ----------
  // body starts behind the wrap-around corner windows
  caja(L, R, 2.75, 14.1, 0.9, B, 'ladrillo', BR);
  // glazing core behind the ribbon windows
  caja(L + 0.2, R - 0.2, 2.75, 14.1, 0.32, 0.9, 'liso', 0x4a3d36);

  const base = [4.0, 6.75, 9.5, 12.25];
  const HV = 1.55;
  // brick spandrels
  caja(L, R, 2.75, base[0], F, 0.9, 'ladrillo', BR2);
  for (let i = 0; i < 3; i++) {
    caja(L, R, base[i] + HV, base[i + 1], F, 0.9, 'ladrillo', BR2);
  }
  for (let i = 0; i < 4; i++) {
    // thin sill
    caja(L, R, base[i] - 0.06, base[i], F - 0.04, 0.9, 'ladrillo', BRD);
  }

  // ribbon windows with irregular rhythm
  const cortes = [0, 0.15, 0.30, 0.345, 0.50, 0.555, 0.71, 0.855, 1];
  const wx0 = L + 0.2, wx1 = R - 0.2, W = wx1 - wx0;
  for (let i = 0; i < 4; i++) {
    const y0 = base[i], y1 = base[i] + HV;
    for (let k = 0; k < 8; k++) {
      const a0 = wx0 + W * cortes[k], a1 = wx0 + W * cortes[k + 1];
      let v = (k + i) % 3 === 0 ? VIDD : VID;
      if (i < 2 && k >= 6) v = PERS;
      if (i === 0 && k === 5) v = PERS;
      if (i === 0 && k === 2) {
        pano('frente', a0, a1, y0, y1, 0.29, 'liso', 0xb9ab99);
      } else {
        ventana('frente', a0, a1, y0, y1, 0.32, { vidrio: v, marco: MARCO, grosor: 0.06 });
      }
    }
    if (i === 0) pano('frente', wx0 + 0.07, wx0 + 0.4, y0 + 0.06, y1 - 0.06, 0.24, 'liso', 0xb9ab99);
    // corner returns
    ventana('der', 0.32, 0.9, y0, y1, wx1, { vidrio: i < 2 ? PERS : VID, marco: MARCO, grosor: 0.06 });
    ventana('izq', 0.32, 0.9, y0, y1, wx0, { vidrio: VID, marco: MARCO, grosor: 0.06 });
    // narrow slit windows on the side walls
    ventana('der', 5.0, 6.7, y0 + 0.75, y0 + 1.25, R, { vidrio: VIDD, marco: 0x1f1c1b, nx: 3 });
    ventana('izq', 3.4, 4.6, y0 + 0.5, y0 + 1.3, L + 0.02, { vidrio: VIDD, marco: 0x1f1c1b, nx: 2, saliente: 0.03 });
    ventana('izq', 7.2, 8.8, y0 + 0.3, y0 + 1.4, L, { vidrio: VIDD, marco: 0x1f1c1b, nx: 2 });
    // rear of the tower, facing the light well
    ventana('fondo', 11.2, 14.2, y0, y0 + 1.4, B, { vidrio: VID, marco: MARCO, nx: 3, saliente: 0.04 });
  }

  // ---------- Crown: pale soffit, projecting parapet, terrace ----------
  caja(L, 15.35, 13.8, 14.08, -0.08, 0.95, 'concreto', CON);
  caja(R - 0.1, 15.35, 13.95, 14.1, 0.9, 4.8, 'concreto', CON);
  caja(L, 6.2, 14.08, 14.85, -0.12, B, 'ladrillo', BR2);
  caja(6.2, 15.38, 14.08, 15.5, -0.12, 4.8, 'ladrillo', BR2);
  caja(6.2, R, 14.08, 15.5, 4.8, B, 'ladrillo', BR);
  techo(6.4, 15.2, 0.1, 4.6, 15.52, 'concreto', 0x8f8378);
  techo(L + 0.1, 6.1, 0.1, B - 0.1, 14.87, 'concreto', 0x8f8378);
  // planter with greenery behind the railing
  caja(6.5, 15.0, 15.5, 15.75, 0.15, 0.6, 'ladrillo', BRD);
  for (let k = 0; k < 14; k++) {
    const x = 6.55 + k * 0.6;
    const h = 0.35 + ((k * 5) % 7) * 0.09;
    caja(x, x + 0.5, 15.74, 15.74 + h, 0.2, 0.55, 'liso', k % 2 ? 0x5d7a3a : 0x48652f);
  }
  for (let k = 0; k < 5; k++) {
    const z = 0.8 + k * 0.7;
    caja(14.7, 15.1, 15.5, 15.95 + ((k * 3) % 4) * 0.13, z, z + 0.55, 'liso', k % 2 ? 0x6b8a3e : 0x4d6b32);
  }
  baranda('frente', 6.3, 15.3, 15.5, 0.0, { alto: 0.95, color: NEGRO, vidrio: 0xa9bcc0 });
  baranda('der', 0.0, 4.6, 15.5, 15.28, { alto: 0.95, color: NEGRO, vidrio: 0xa9bcc0 });
  baranda('izq', 0.0, 4.6, 15.5, 6.32, { alto: 0.95, color: NEGRO, vidrio: 0xa9bcc0 });
  // raised dark steel frame at the corner
  for (const x of [9.6, 12.4, 15.2]) caja(x, x + 0.1, 15.5, 17.0, 0.02, 0.12, 'metal', NEGRO);
  caja(9.6, 15.3, 16.9, 17.03, 0.0, 0.14, 'metal', NEGRO);
  caja(15.17, 15.3, 16.9, 17.03, 0.0, 4.9, 'metal', NEGRO);
  caja(9.6, 9.73, 16.9, 17.03, 0.0, 4.9, 'metal', NEGRO);

  // ---------- Penthouse set back ----------
  caja(5.6, R, 15.5, 17.2, 4.8, B, 'ladrillo', BR);
  caja(5.6, 6.2, 14.85, 15.5, 4.8, B, 'ladrillo', BR);
  ventana('frente', 6.4, 14.2, 15.55, 17.0, 4.8, { vidrio: VID, marco: MARCO, nx: 6 });
  caja(5.3, 15.6, 17.15, 17.25, 4.5, B, 'concreto', CON);
  caja(5.3, 15.65, 17.25, 17.75, 4.45, B, 'ladrillo', CAP);
  techo(5.4, 15.55, 4.55, B - 0.1, 17.77, 'concreto', 0x82766b);

  // ---------- Ground floor of the tower ----------
  const G = 1.2, P = 0.3;
  caja(5.4, R, 0, 2.75, G, B, 'ladrillo', BR2);
  caja(L, 5.4, 0, 2.75, 5.0, B, 'ladrillo', BR2);
  // red terrace and step
  caja(L, R, 0, P, F, 5.0, 'concreto', ROJO);
  caja(L, 15.35, 0, 0.15, -1.4, F, 'concreto', 0x8a3b37);
  // recessed entrance on the left, red columns, flower planter
  ventana('frente', 4.0, 5.2, P, 2.6, 5.0, { vidrio: VIDD, marco: 0x3a2a24, nx: 2 });
  caja(3.85, 4.15, P, 2.75, 0.4, 0.7, 'liso', ROJO);
  caja(3.75, 4.05, P, 2.75, 3.0, 3.3, 'liso', ROJO);
  caja(L, 3.98, P, 1.0, 0.75, 5.0, 'ladrillo', BR);
  for (let k = 0; k < 6; k++) {
    caja(3.72, 3.96, 1.0, 1.17 + (k % 2) * 0.08, 0.9 + k * 0.65, 1.35 + k * 0.65, 'liso', k % 2 ? 0x9b2f35 : 0x4f6335);
  }

  // Hair salon: mural, glass door, gate, display window
  caja(5.4, 10.55, P, 2.75, G - 0.06, G, 'liso', BLANCO);
  pano('frente', 5.5, 7.05, P + 0.05, 2.65, G - 0.08, 'liso', 0xcfc4b6);
  cuad([5.55, 0.4, 1.1], [6.1, 0.4, 1.1], [6.25, 1.5, 1.1], [5.95, 1.6, 1.1], 'liso', 0xc3a08c);
  cuad([6.0, 0.4, 1.09], [6.6, 0.4, 1.09], [6.45, 1.75, 1.09], [6.15, 1.75, 1.09], 'liso', 0xe6e0da);
  cuad([6.5, 0.5, 1.1], [7.0, 0.5, 1.1], [6.95, 2.2, 1.1], [6.6, 2.1, 1.1], 'liso', 0xb06a5c);
  pano('frente', 6.15, 6.45, 1.75, 2.1, 1.08, 'liso', 0x5a3a2c);
  pano('frente', 6.6, 6.9, 2.15, 2.5, 1.08, 'liso', 0x4a2e24);
  ventana('frente', 7.15, 8.05, P, 2.6, G - 0.06, { vidrio: VIDD, marco: 0xe4e2dc, grosor: 0.1, nx: 2 });
  ventana('frente', 8.2, 9.05, P, 2.65, G - 0.06, { vidrio: 0x25282a, marco: 0x4a4744, nx: 2, ny: 3 });
  ventana('frente', 9.15, 10.5, P + 0.1, 2.6, G - 0.06, { vidrio: 0x5a6366, marco: 0xe4e2dc, grosor: 0.1 });
  aviso('frente', 9.35, 10.3, 1.0, 1.25, G - 0.14, 'CEPILLADO $15.000', { fondo: 0x4a5154, tinta: 0xffffff });
  aviso('frente', 9.35, 10.3, 0.72, 0.97, G - 0.14, 'MANICURE $15.000', { fondo: 0x4a5154, tinta: 0xffffff });

  // Tiempos Futuros shop
  caja(10.55, R, P, 2.75, G - 0.06, G, 'liso', 0x3b2c27);
  ventana('frente', 10.65, 12.2, P + 0.05, 2.65, G - 0.06, { vidrio: VIDD, marco: MARCO });
  ventana('frente', 12.25, 14.75, P, 2.65, G - 0.06, { vidrio: 0x24282b, marco: MARCO, nx: 3 });
  const col = [0xd9a441, 0xc9564a, 0x6f9a55, 0xd98a3a, 0xe0c25a];
  for (let k = 0; k < 5; k++) {
    const x = 10.85 + k * 0.25, y = 2.2 - (k % 2) * 0.12 - (k === 4 ? 0.15 : 0);
    pano('frente', x, x + 0.18, y, y + 0.24, G - 0.14, 'liso', col[k]);
    pano('frente', x, x + 0.2, 0.6, 1.0 + (k % 3) * 0.12, G - 0.14, 'liso', [0x7a4a35, 0x9a7b4a, 0x5b6b4a][k % 3]);
  }
  aviso('frente', 12.45, 13.0, 1.7, 1.9, G - 0.14, 'La Classe', { fondo: 0x24282b, tinta: 0xe8e4dc });
  caja(14.8, R, P, 2.75, 0.5, G, 'ladrillo', BR2);

  // signs on the brick band
  caja(6.9, 9.7, 2.85, 3.42, 0.02, F, 'metal', 0xc9c6c0);
  aviso('frente', 6.92, 9.68, 2.87, 3.4, 0.0, 'Mechas y Color Peluquería', { fondo: 0xdedbd6, tinta: 0x2c2f55 });
  caja(11.0, 13.6, 2.85, 3.45, 0.02, F, 'metal', 0xc9c6c0);
  aviso('frente', 11.02, 11.65, 2.87, 3.43, 0.0, 'La Classe', { fondo: 0xe2dfdc, tinta: 0x2f4f9a });
  aviso('frente', 11.65, 12.95, 2.87, 3.43, 0.0, 'TIEMPOS FUTUROS', { fondo: 0xe2dfdc, tinta: 0x222222 });
  aviso('frente', 12.95, 13.58, 2.87, 3.43, 0.0, 'La Librairie', { fondo: 0xe2dfdc, tinta: 0xd0573f });
  aviso('frente', 13.8, 14.3, 3.0, 3.25, 0.06, 'SALIDA', { fondo: 0x1f7a4a, tinta: 0xffffff });
  aviso('frente', 4.4, 5.1, 2.95, 3.15, 0.07, '11A-10', { fondo: BR2, tinta: 0x3a2620 });

  // ---------- Right single-storey annex: La Librairie ----------
  const AZ = 1.68;
  caja(R, 18.95, 0, 3.75, AZ, 10.55, 'ladrillo', BR);
  caja(R, 18.97, 3.75, 3.87, AZ - 0.03, 10.57, 'ladrillo', BRD);
  techo(R, 18.9, AZ + 0.1, 10.45, 3.89, 'concreto', 0x8a8178);
  caja(15.45, 18.55, 0.3, 2.75, AZ - 0.04, AZ, 'liso', NEGRO);
  ventana('frente', 15.5, 17.0, 0.4, 2.7, AZ - 0.04, { vidrio: 0x2b2d30, marco: NEGRO });
  ventana('frente', 17.0, 18.5, 0.4, 2.7, AZ - 0.04, { vidrio: 0x222528, marco: NEGRO });
  // portraits, book shelves and tricolour
  for (let k = 0; k < 4; k++) pano('frente', 15.6, 15.88, 0.6 + k * 0.5, 1.0 + k * 0.5, 1.56, 'liso', k % 2 ? 0x8f8d8a : 0xc6c3be);
  rejilla(16.0, 16.9, 1.2, 2.5, 5, 4, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 1.56, 'liso', [0x8a4a3a, 0xb59a6a, 0x5a6a7a, 0xc8bda8, 0x6e3b35][(i * 2 + j * 3) % 5]);
  }, { margenX: 0.03, margenY: 0.05 });
  rejilla(15.98, 16.9, 0.5, 1.12, 2, 2, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 1.56, 'liso', 0x8fa9bd);
  }, { margenX: 0.04, margenY: 0.04 });
  aviso('frente', 17.12, 18.4, 1.6, 2.1, 1.56, 'La Librairie', { fondo: 0x222528, tinta: 0xffffff });
  pano('frente', 17.1, 17.5, 0.5, 1.3, 1.56, 'liso', 0x35466e);
  pano('frente', 17.5, 17.95, 0.5, 1.3, 1.56, 'liso', 0xc9c8c8);
  pano('frente', 17.95, 18.4, 0.5, 1.3, 1.56, 'liso', 0x9a3336);
  // security railing over the annex
  baranda('frente', R + 0.05, 18.85, 3.87, 1.8, { alto: 1.25, color: NEGRO, cada: 0.2 });
  baranda('der', 1.8, 10.4, 3.87, 18.85, { alto: 1.25, color: NEGRO, cada: 0.2 });
  baranda('fondo', R + 0.05, 18.85, 3.87, 10.4, { alto: 1.25, color: NEGRO, cada: 0.3 });

  // ---------- Left low wing over the garage ----------
  const LX = 0.25, LZ = 6.6;
  caja(LX, L, 0, 3.6, LZ, 25.9, 'ladrillo', BR2);
  techo(LX + 0.05, L, LZ + 0.05, 25.8, 3.62, 'concreto', 0x8a8178);
  caja(LX + 0.2, L - 0.1, 1.0, 1.2, LZ - 0.05, LZ, 'concreto', CON);
  pano('frente', LX + 0.2, L - 0.1, 0, 1.0, LZ - 0.03, 'metal', 0x1c1a1a);
  for (let k = 0; k < 9; k++) {
    caja(LX + 0.35 + k * 0.36, LX + 0.39 + k * 0.36, 0, 1.0, LZ - 0.06, LZ, 'metal', 0x3a3634);
  }
  ventana('frente', LX + 0.2, L - 0.1, 1.25, 2.8, LZ, { vidrio: VIDD, marco: MARCO, nx: 3 });
  baranda('frente', LX + 0.05, L, 3.6, LZ + 0.08, { alto: 1.2, color: NEGRO, cada: 0.2 });
  baranda('izq', LZ + 0.08, 25.8, 3.6, LX + 0.08, { alto: 1.2, color: NEGRO, cada: 0.35 });

  // ---------- Connector beside the light well ----------
  caja(L, 10.15, 0, 15.2, B, 15.75, 'ladrillo', BR);
  techo(L + 0.1, 10.05, B, 15.75, 15.22, 'concreto', 0x82766b);
  for (let i = 0; i < 4; i++) {
    ventana('der', 11.6, 14.6, base[i], base[i] + 1.4, 10.15, { vidrio: VID, marco: MARCO, nx: 3, saliente: 0.03 });
    ventana('izq', 12.2, 14.2, base[i] + 0.2, base[i] + 1.4, L, { vidrio: VIDD, marco: MARCO, nx: 2 });
  }

  // ---------- Rear block ----------
  const BX0 = 2.9, BX1 = 15.1, BZ0 = 15.75, BZ1 = 25.85;
  caja(BX0, BX1, 0, 17.1, BZ0, BZ1, 'ladrillo', BR);
  caja(BX0 - 0.2, 15.42, 17.1, 17.65, BZ0, 25.95, 'ladrillo', CAP);
  techo(BX0, 15.3, BZ0 + 0.1, 25.8, 17.67, 'concreto', 0x82766b);
  const yb = [1.2, 4.0, 6.75, 9.5, 12.25, 15.0];
  for (let i = 0; i < 6; i++) {
    const y0 = yb[i], y1 = y0 + 1.45;
    ventana('frente', 10.9, 12.5, y0, y1, BZ0, { vidrio: VID, marco: MARCO, nx: 2, ny: 2, saliente: 0.04 });
    ventana('frente', 13.1, 14.7, y0, y1, BZ0, { vidrio: VID, marco: MARCO, nx: 2, ny: 2, saliente: 0.04 });
    ventana('fondo', 3.5, 8.6, y0, y1, BZ1, { vidrio: VID, marco: MARCO, nx: 5 });
    ventana('fondo', 9.4, 14.5, y0, y1, BZ1, { vidrio: VID, marco: MARCO, nx: 5 });
    if (i < 4) ventana('der', 18.6, 20.0, y0 + 0.7, y0 + 1.2, BX1, { vidrio: VIDD, marco: 0x1f1c1b, nx: 2 });
    if (i > 0) ventana('izq', 18.0, 20.0, y0 + 0.2, y1, BX0, { vidrio: VIDD, marco: MARCO, nx: 2 });
  }
  // projecting side bay on the upper floors
  caja(BX1, 15.38, 11.5, 12.25, 17.0, 20.4, 'ladrillo', BR2);
  caja(BX1, 15.32, 12.25, 14.0, 17.05, 20.35, 'liso', 0x3a302c);
  ventana('der', 17.05, 20.35, 12.25, 14.0, 15.32, { vidrio: VID, marco: MARCO, nx: 4 });
  caja(BX1, 15.38, 14.0, 14.2, 17.0, 20.4, 'concreto', CON);
}
