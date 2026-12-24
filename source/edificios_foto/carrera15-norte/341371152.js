export const medidas = { ancho: 20.3, fondo: 28.4, alto: 24 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e6e8, W2 = 0xd3d6d9, LIN = 0xb9bdc1, SOF = 0x9d9c99, GR = 0x8b8984;
  const NEG = 0x1c1e22, VID = 0x2c3644, SPA = 0x1a212c, VCL = 0x46525f, ROOF = 0x86857f;
  const L = 0.05, R = 20.05, YS = 5.8, YT = 20.8, Y0 = 7.3, P = 2.65, HV = 1.5, B = 28.3;

  // ---------- Lower volumes (ground floor + mezzanine, set back) ----------
  caja(4.7, R, 0, YS, 1.75, 9, 'liso', W);
  caja(L, 4.7, 0, YS, 6.5, 9, 'liso', W2);
  caja(L, 17.7, 0, YS, 9, 11.4, 'liso', W2);
  caja(1.5, 17.7, 0, YS, 11.4, 14.4, 'liso', W2);
  caja(L, R, 0, YS, 14.4, B, 'liso', W2);
  caja(L, 0.3, 0, YS, 1.3, 6.5, 'liso', W2);

  // ---------- Upper volumes ----------
  caja(L, R, YS, YT, 0.8, 9, 'liso', W);
  caja(L, 5.8, YS, YT, 0, 0.8, 'liso', W);
  caja(12.3, R, YS, YT, 0, 0.8, 'liso', W);
  caja(L, 17.7, YS, YT, 9, 11.4, 'liso', W2);
  caja(1.5, 17.7, YS, YT, 11.4, 14.4, 'liso', W2);
  caja(L, R, YS, YT, 14.4, B, 'liso', W2);

  // oblique transitions between the bays and the recessed centre
  cuad([5.8, YS, 0], [6.5, YS, 0.8], [6.5, YT, 0.8], [5.8, YT, 0], 'liso', W2);
  cuad([11.6, YS, 0.8], [12.3, YS, 0], [12.3, YT, 0], [11.6, YT, 0.8], 'liso', W2);
  for (const y of [YS - 0.02, YT]) {
    const c = y < 10 ? SOF : W;
    cuad([5.8, y, 0], [6.15, y, 0.4], [6.5, y, 0.8], [5.8, y, 0.8], 'liso', c);
    cuad([12.3, y, 0], [11.95, y, 0.4], [11.6, y, 0.8], [12.3, y, 0.8], 'liso', c);
  }

  // soffit of the overhang and of the driveway passage
  const sofito = (x0, x1, z0, z1) =>
    cuad([x0, YS - 0.02, z0], [x1, YS - 0.02, z0], [x1, YS - 0.02, z1], [x0, YS - 0.02, z1], 'liso', SOF);
  sofito(L, 5.8, 0, 0.8);
  sofito(12.3, R, 0, 0.8);
  sofito(L, R, 0.8, 1.75);
  sofito(L, 4.7, 1.75, 6.5);
  for (const x of [2.8, 7.5, 10.5, 14.5, 17.5])
    cuad([x, YS - 0.04, 0.95], [x + 0.25, YS - 0.04, 0.95], [x + 0.25, YS - 0.04, 1.15], [x, YS - 0.04, 1.15], 'liso', 0xf6f3e6);

  // ---------- Party walls: grey cement on the left ----------
  pano('izq', 0.8, 11.4, YS, YT, 0.03, 'concreto', GR);
  pano('izq', 14.4, B, 0, YT, 0.03, 'concreto', GR);
  pano('der', 0.8, 9, YS, YT, 20.07, 'concreto', 0xbcbcb9);
  pano('der', 14.4, B, 0, YT, 20.07, 'concreto', 0xbcbcb9);

  // ---------- Panel joints on the white cladding ----------
  for (const y of [6.3, 6.8, 19.85, 20.3]) {
    pano('frente', L, 5.8, y, y + 0.025, -0.012, 'liso', LIN);
    pano('frente', 12.3, R, y, y + 0.025, -0.012, 'liso', LIN);
    pano('frente', 6.5, 11.6, y, y + 0.025, 0.788, 'liso', LIN);
  }
  for (let i = 0; i < 4; i++)
    for (const d of [1.88, 2.28])
      pano('frente', 6.5, 11.6, Y0 + i * P + d, Y0 + i * P + d + 0.025, 0.788, 'liso', LIN);

  // ---------- Dark curtain walls on both bays ----------
  const YC = Y0 + 4 * P + HV;
  const cortina = (a0, a1, finos) => {
    for (let i = 0; i < 5; i++) {
      const y = Y0 + i * P;
      pano('frente', a0, a1, y, y + HV, -0.03, 'vidrio', i === 1 || i === 3 ? VCL : VID);
      caja(a0, a1, y - 0.03, y + 0.03, -0.08, 0, 'metal', NEG);
      caja(a0, a1, y + HV - 0.03, y + HV + 0.03, -0.08, 0, 'metal', NEG);
      if (i < 4) pano('frente', a0, a1, y + HV, y + P, -0.03, 'vidrio', SPA);
    }
    for (const f of finos)
      caja(a0 + f - 0.035, a0 + f + 0.035, Y0 - 0.32, YC + 0.03, -0.17, 0, 'metal', NEG);
  };
  cortina(0.2, 5.75, [0.04, 0.4, 2.3, 2.7, 3.08, 5.12, 5.51]);
  cortina(12.4, 19.95, [0.04, 0.45, 3.2, 3.65, 4.15, 7.05, 7.51]);

  // small opening casements
  const abierta = (x, i, c) => {
    const y = Y0 + i * P + 0.08;
    cuad([x, y, -0.03], [x + 0.4, y, -0.38], [x + 0.4, y + 1.3, -0.38], [x, y + 1.3, -0.03], 'vidrio', c);
  };
  abierta(2.9, 2, 0xcfc6ad);
  abierta(0.25, 2, 0x3a4048);
  abierta(12.45, 2, 0x20242a);
  abierta(15.6, 4, 0x6c7580);

  // ---------- Paired windows in the recessed centre ----------
  for (let i = 0; i < 5; i++) {
    const y = Y0 + i * P, o = { vidrio: i % 2 ? 0x59616a : 0x353e49, marco: 0x2b2826, grosor: 0.06 };
    ventana('frente', 6.65, 8.95, y, y + 1.42, 0.8, o);
    ventana('frente', 9.13, 11.43, y, y + 1.42, 0.8, o);
    caja(7.02, 7.08, y, y + 1.42, 0.73, 0.8, 'metal', 0x2b2826);
    caja(11.0, 11.06, y, y + 1.42, 0.73, 0.8, 'metal', 0x2b2826);
  }

  // ---------- For sale / for rent signs on the glass ----------
  aviso('frente', 13.5, 15.1, 12.95, 13.75, -0.06, 'SE ARRIENDA 3028586134', { fondo: 0xe9e3e3, tinta: 0xb3303a });
  aviso('frente', 17.3, 18.5, 15.6, 16.4, -0.06, 'SE VENDE', { fondo: 0xd8c4c6, tinta: 0xb3303a });
  aviso('frente', 17.35, 18.2, 13.15, 13.65, -0.06, 'SE VENDE', { fondo: 0xe0d2d4, tinta: 0xb3303a });
  aviso('frente', 18.4, 19.25, 13.15, 13.65, -0.06, 'SE ARRIENDA', { fondo: 0xe0d2d4, tinta: 0xb3303a });

  // ---------- Ground floor: columns and intermediate band ----------
  caja(L, 1.0, 0, YS, 0.5, 1.4, 'liso', W);
  caja(4.65, 5.6, 0, YS, 0.9, 1.8, 'liso', W);
  caja(12.45, 13.4, 0, YS, 0.9, 1.8, 'liso', W);
  caja(19.0, R, 0, YS, 0.9, 1.8, 'liso', W);
  for (const [a, b] of [[5.6, 12.45], [13.4, 19.0]]) {
    caja(a, b, 2.75, 3.85, 1.2, 1.8, 'liso', W);
    cuad([a, 2.74, 1.2], [b, 2.74, 1.2], [b, 2.74, 1.75], [a, 2.74, 1.75], 'liso', SOF);
    pano('frente', a, b, 3.28, 3.305, 1.188, 'liso', LIN);
    caja(a, b, 5.45, YS, 1.45, 1.8, 'liso', W2);
  }
  // mezzanine windows
  const mz = { vidrio: 0x2a2c2f, marco: 0xa9acae, grosor: 0.06, nx: 2 };
  ventana('frente', 5.65, 12.4, 3.87, 5.44, 1.75, mz);
  ventana('frente', 13.45, 18.95, 3.87, 5.44, 1.75, mz);

  // entrance 104-30 and left shop
  const sh = { vidrio: 0x2f383b, marco: 0xb4b8ba, grosor: 0.06 };
  ventana('frente', 5.65, 7.15, 0.02, 2.72, 1.75, { vidrio: 0x1d2022, marco: 0x4a4c4e, nx: 2 });
  caja(7.15, 7.35, 0, 2.75, 1.4, 1.75, 'liso', W);
  caja(7.35, 12.45, 0, 0.2, 1.4, 1.75, 'liso', W);
  ventana('frente', 7.4, 12.4, 0.2, 2.72, 1.75, { ...sh, nx: 2 });
  // entrance 104-26 with glass doors and right shop
  ventana('frente', 13.45, 15.8, 0.02, 2.72, 1.75, { vidrio: 0x4b5553, marco: 0x8f9496, grosor: 0.05, nx: 3 });
  caja(14.55, 14.59, 0.9, 1.5, 1.62, 1.75, 'metal', 0xc8cbcd);
  caja(14.7, 14.74, 0.9, 1.5, 1.62, 1.75, 'metal', 0xc8cbcd);
  caja(15.85, 19.0, 0, 0.2, 1.4, 1.75, 'liso', W);
  ventana('frente', 15.85, 18.95, 0.2, 2.72, 1.75, sh);

  aviso('frente', 7.6, 9.75, 1.55, 2.68, 1.66, 'VENDO 297 M² 311 532 2117', { fondo: 0xf4f5f6, tinta: 0x22262e });
  aviso('frente', 15.95, 18.2, 1.55, 2.68, 1.66, 'VENDO 297 M² 311 532 2117', { fondo: 0xf4f5f6, tinta: 0x22262e });
  aviso('frente', 4.78, 5.48, 2.65, 2.93, 0.88, '104-30', { fondo: W, tinta: 0x25272a });
  aviso('frente', 12.57, 13.27, 2.3, 2.58, 0.88, '104-26', { fondo: W, tinta: 0x25272a });

  // ---------- Driveway passage on the left ----------
  pano('frente', 0.9, 4.4, 0, 2.65, 6.48, 'liso', 0x25262a);
  for (let k = 0; k < 5; k++)
    caja(0.9, 4.4, 0.5 + k * 0.5, 0.54 + k * 0.5, 6.44, 6.5, 'metal', 0x494b50);
  ventana('frente', 0.9, 3.6, 3.9, 5.3, 6.5, { vidrio: 0x2a2c2f, marco: 0x55585a, nx: 2 });
  ventana('izq', 2.6, 5.0, 3.9, 5.3, 4.7, { vidrio: 0x2a2c2f, marco: 0x55585a, nx: 2 });
  ventana('izq', 2.6, 5.0, 0.95, 2.5, 4.7, { vidrio: 0x2a2c2f, marco: 0x55585a, nx: 2 });
  caja(4.2, 4.7, 0, 0.7, 2.4, 5.2, 'liso', W2);
  caja(4.27, 4.65, 0.7, 0.95, 2.5, 5.1, 'liso', 0x4c6a36);

  // ---------- Set-back top floor with sloping glazing following the bays ----------
  const perfil = [[L, 0], [5.8, 0], [6.5, 0.8], [11.6, 0.8], [12.3, 0], [R, 0]];
  const YA = 22.6, YB = 23.1, D0 = 0.25, D1 = 0.95;
  caja(L, R, YT, YB, 1.8, 9, 'liso', W2);
  for (let i = 0; i < 5; i++) {
    const [xa, za] = perfil[i], [xb, zb] = perfil[i + 1];
    cuad([xa, YT, za + D0], [xb, YT, zb + D0], [xb, YA, zb + D1], [xa, YA, za + D1], 'vidrio', 0x3a434d);
    cuad([xa, YA, za + D1 - 0.12], [xb, YA, zb + D1 - 0.12], [xb, YB, zb + D1 - 0.12], [xa, YB, za + D1 - 0.12], 'liso', W2);
    cuad([xa, YA, za + D1 - 0.12], [xb, YA, zb + D1 - 0.12], [xb, YA, zb + D1 + 0.05], [xa, YA, za + D1 + 0.05], 'liso', SOF);
    cuad([xa, YB, za + D1 - 0.12], [xb, YB, zb + D1 - 0.12], [xb, YB, 1.82], [xa, YB, 1.82], 'liso', ROOF);
    const n = Math.max(1, Math.round((xb - xa) / 1.3));
    for (let k = 0; k <= n; k++) {
      const x = Math.min(R - 0.06, xa + (xb - xa) * k / n), z = za + (zb - za) * k / n;
      cuad([x, YT, z + D0 - 0.03], [x + 0.06, YT, z + D0 - 0.03], [x + 0.06, YA, z + D1 - 0.03], [x, YA, z + D1 - 0.03], 'metal', 0x767b80);
    }
  }
  for (const x of [L, R]) {
    cuad([x, YT, D0], [x, YT, 1.8], [x, YA, 1.8], [x, YA, D1], 'liso', W2);
    cuad([x, YA, D1 - 0.12], [x, YA, 1.8], [x, YB, 1.8], [x, YB, D1 - 0.12], 'liso', W2);
  }
  techo(L, R, 1.8, 9, YB + 0.02, 'concreto', ROOF);
  for (let k = 0; k < 4; k++)
    ventana('fondo', k < 2 ? 1 + k * 2.8 : 7 + k * 2.8, k < 2 ? 3 + k * 2.8 : 9 + k * 2.8, 21.4, 22.6, 9, { vidrio: VID, marco: NEG, nx: 2 });

  // ---------- Rear roof, parapets and lift/stair core ----------
  techo(1.5, 17.7, 9, 14.4, YT + 0.02, 'concreto', ROOF);
  techo(L, R, 14.4, B, YT + 0.02, 'concreto', ROOF);
  caja(L, 0.25, YT, 21.5, 14.4, B, 'liso', W2);
  caja(R - 0.2, R, YT, 21.5, 14.4, B, 'liso', W2);
  caja(0.25, R - 0.2, YT, 21.5, B - 0.2, B, 'liso', W2);
  caja(L, 0.25, YT, 21.5, 9, 11.4, 'liso', W2);
  caja(L, 1.5, YT, 21.5, 11.2, 11.4, 'liso', W2);
  caja(1.5, 1.7, YT, 21.5, 11.4, 14.4, 'liso', W2);
  caja(17.5, 17.7, YT, 21.5, 9, 14.4, 'liso', W2);
  caja(7.6, 12.2, YT, 23.9, 9, 13.6, 'liso', W2);
  techo(7.6, 12.2, 9, 13.6, 23.92, 'concreto', ROOF);
  pano('fondo', 9.4, 10.3, YT + 0.03, 22.9, 13.62, 'metal', 0x5a5e62);

  // ---------- Light wells and rear facade ----------
  for (let i = 0; i < 5; i++) {
    const y = Y0 + i * P, o = { vidrio: 0x3a4550, marco: 0x2b2826, nx: 2 };
    ventana('izq', 12.0, 13.8, y, y + 1.4, 1.5, o);
    ventana('der', 9.8, 11.3, y, y + 1.4, 17.7, o);
    ventana('der', 11.9, 13.4, y, y + 1.4, 17.7, o);
    rejilla(0.8, 19.4, y, y + 1.42, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, B, o);
    }, { margenX: 0.35, margenY: 0 });
    pano('fondo', L, R, y - 0.5, y - 0.47, B + 0.01, 'liso', LIN);
  }
  rejilla(0.8, 19.4, 3.9, 5.3, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, { vidrio: 0x3a4550, marco: 0x2b2826, nx: 2 });
  }, { margenX: 0.35, margenY: 0 });
  rejilla(3.9, 19.4, 0.9, 2.5, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, { vidrio: 0x3a4550, marco: 0x2b2826, nx: 2 });
  }, { margenX: 0.35, margenY: 0 });
  pano('fondo', 1.6, 2.7, 0, 2.3, B + 0.02, 'metal', 0x5a5e62);
}
