export const medidas = { ancho: 18.9, fondo: 38.6, alto: 23.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2c2e, MADERA = 0x8a5236, CONC = 0xb5b0a6, BRONCE = 0x5b534c, JUNTA = 0x2c2826;
  const MARCO = 0x59636a, OSCURO = 0x2a2724, VID = 0x46524f;
  const GX = 4.4;            // long glass facade plane
  const ZA = 7.7, ZB = 35;   // glass tower, front to back
  const Y0 = 4.6, FH = 3.35, YT = 22.2;
  const YM = 18.7;           // top of the lower bronze volume

  // ---------- MASSING ----------
  caja(5.6, 13.9, 0, Y0, 4, ZB, 'concreto', 0x77736d);
  caja(GX, 13.9, Y0, YT - 0.1, ZA, ZB, 'liso', 0x707b81);
  caja(4.75, 13.9, 3.5, YM - 0.35, 4.6, ZA, 'liso', 0x3b3c3e);
  caja(4.2, 13.9, 3.5, YM, 4, 4.6, 'metal', BRONCE);
  // low volumes at the right and at the back
  caja(13.9, 18.9, 0, 5.6, 11, 38.6, 'liso', 0x464443);
  caja(4.4, 13.9, 0, 5.5, ZB, 38.6, 'ladrillo', 0xa39a8b);

  // ---------- BRONZE FRONT ----------
  for (const f of [0.035, 0.26, 0.5, 0.735, 0.97]) {
    const x = 4.2 + 9.7 * f;
    pano('frente', x - 0.025, x + 0.025, 3.6, YM - 0.05, 3.975, 'liso', JUNTA);
  }
  for (let i = 1; i < 17; i++) {
    const y = 3.6 + i * 0.89;
    pano('frente', 4.2, 13.9, y - 0.012, y + 0.012, 3.985, 'liso', 0x443e39);
    pano('izq', 4, 4.6, y - 0.012, y + 0.012, 4.185, 'liso', 0x443e39);
  }
  caja(4.18, 13.9, YM, YM + 0.06, 3.96, 4.64, 'metal', 0x4a443f);
  pano('der', 4.6, ZA, 3.6, YM - 0.35, 13.9, 'metal', BRONCE);

  // louvred bay between the bronze slab and the glass
  for (let y = 4.4; y < YM - 0.4; y += 0.2)
    caja(4.5, 4.77, y, y + 0.085, 4.6, ZA, 'metal', 0xc6cbce);
  caja(4.47, 4.76, 4.2, YM - 0.35, 6.1, 6.16, 'metal', 0x8f9598);

  // terrace over the front volume
  techo(4.75, 13.9, 4.6, ZA, YM - 0.34, 'concreto', 0x8e8a83);
  baranda('izq', 4.6, ZA, YM - 0.35, 4.82, {alto: 1, color: NEGRO, cada: 0.3});
  baranda('der', 4.6, ZA, YM - 0.35, 13.82, {alto: 1, color: NEGRO, cada: 0.3});
  caja(6, 12, YM - 0.35, YM + 0.1, 4.6, 5.1, 'liso', 0x55683d);

  // ---------- LONG GLASS FACADE: 12 modules x 5 floors ----------
  const N = 12, M = (ZB - ZA) / N;
  const abiertas = {1: [2, 4, 6, 8, 10], 2: [2, 4, 10], 3: [2, 6], 4: [8]};
  for (let f = 0; f < 5; f++) {
    const y = Y0 + f * FH, ya = y + 1.45, yb = y + 2.35, yc = y + FH;
    for (let k = 0; k < N; k++) {
      const z1 = ZB - k * M, z0 = z1 - M, zm = z0 + M / 2;
      const t = (k * 3 + f * 5) % 3;
      pano('izq', z0, z1, y, ya, GX - 0.015, 'vidrio', [0x8d999e, 0x929ea3, 0x87949a][t]);
      pano('izq', z0, z1, ya, yb, GX - 0.015, 'vidrio', [0x69777e, 0x6f7d84, 0x647279][t]);
      pano('izq', zm, z1, yb, yc, GX - 0.015, 'vidrio', [0x586870, 0x617078, 0x536169][t]);
      caja(GX - 0.05, GX, yb, yc, zm - 0.02, zm + 0.02, 'metal', MARCO);
      const abierta = (abiertas[f] || []).indexOf(k) >= 0;
      if (abierta) {
        pano('izq', z0, zm, yb, yc, GX - 0.015, 'liso', 0x20272a);
        const a = z0 + 0.06, b = zm - 0.05, xo = GX - 0.37, yo = yb + 0.12;
        cuad([GX - 0.03, yc - 0.03, a], [GX - 0.03, yc - 0.03, b], [xo, yo, b], [xo, yo, a], 'vidrio', 0x8b989d);
        caja(xo - 0.01, xo + 0.04, yo - 0.03, yo + 0.03, a, b, 'metal', 0x33393c);
        for (const zz of [a, b])
          cuad([GX - 0.03, yc - 0.03, zz], [xo, yo, zz], [xo + 0.05, yo - 0.03, zz], [GX - 0.02, yc - 0.12, zz], 'metal', 0x33393c);
      } else if (k % 2 === 0) {
        ventana('izq', z0 + 0.03, zm - 0.02, yb + 0.03, yc - 0.03, GX - 0.015,
          {vidrio: 0x5f6e76, marco: 0x465057, grosor: 0.05, saliente: 0.05});
      } else {
        pano('izq', z0, zm, yb, yc, GX - 0.015, 'vidrio', 0x5c6b73);
      }
    }
    for (const h of [y, ya, yb])
      caja(GX - 0.05, GX, h - 0.022, h + 0.022, ZA, ZB, 'metal', MARCO);
  }
  const YP = Y0 + 5 * FH;
  for (let k = 0; k < N; k++)
    pano('izq', ZB - (k + 1) * M, ZB - k * M, YP, YT - 0.1, GX - 0.015, 'vidrio', 0x8d999e);
  caja(GX - 0.05, GX, YP - 0.022, YP + 0.022, ZA, ZB, 'metal', MARCO);
  for (let k = 0; k <= N; k++) {
    const z = Math.min(ZB - 0.03, Math.max(ZA + 0.03, ZB - k * M));
    caja(GX - 0.07, GX, Y0, YT - 0.1, z - 0.025, z + 0.025, 'metal', MARCO);
  }

  // ---------- BACK FACE ----------
  const MB = (13.9 - GX) / 4;
  for (let f = 0; f < 5; f++) {
    const y = Y0 + f * FH;
    for (let k = 0; k < 4; k++) {
      const a = GX + k * MB;
      if (f > 0) pano('fondo', a, a + MB, y, y + 1.45, ZB + 0.015, 'vidrio', 0x8d999e);
      ventana('fondo', a + 0.03, a + MB - 0.03, y + 1.47, y + FH - 0.03, ZB + 0.01,
        {vidrio: 0x5f6e76, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 2});
    }
  }
  pano('fondo', GX, 13.9, YP, YT - 0.1, ZB + 0.015, 'vidrio', 0x8d999e);

  // ---------- RIGHT FACE (inferred): panelled wall with small windows ----------
  pano('der', ZA, ZB, 5.6, YT - 0.1, 13.9, 'concreto', 0x918e88);
  for (let f = 0; f < 5; f++) {
    const y = Y0 + f * FH;
    for (let k = 0; k < 6; k++) {
      const a = ZA + 1.2 + k * 4.4;
      ventana('der', a, a + 2.8, y + 1.5, y + 3.0, 13.9, {vidrio: 0x5f6e76, marco: MARCO, nx: 2});
    }
    if (f > 0) pano('der', ZA, ZB, y - 0.02, y + 0.02, 13.915 - 0.03 + 0.025, 'liso', 0x65625d);
  }
  // upper part of the front of the glass tower, above the terrace
  for (let k = 0; k < 4; k++)
    ventana('frente', GX + k * MB + 0.04, GX + (k + 1) * MB - 0.04, YM - 0.3, YT - 0.8, ZA,
      {vidrio: 0x66757c, marco: MARCO, nx: 2});

  // ---------- ROOF ----------
  techo(GX, 13.9, ZA, ZB, YT - 0.09, 'concreto', 0x8b8883);
  caja(GX - 0.07, GX + 0.15, YT - 0.1, YT + 0.12, ZA, ZB, 'metal', 0x737d82);
  caja(13.72, 13.9, YT - 0.1, YT + 0.12, ZA, ZB, 'metal', 0x737d82);
  caja(GX, 13.9, YT - 0.1, YT + 0.12, ZA, ZA + 0.18, 'metal', 0x737d82);
  caja(GX, 13.9, YT - 0.1, YT + 0.12, ZB - 0.18, ZB, 'metal', 0x737d82);
  caja(8.6, 12.6, YT - 0.1, 23.8, 14, 20, 'concreto', 0x9a968f);
  caja(8.6, 10.6, YT - 0.1, 23.1, 24, 26, 'metal', 0x9da3a5);
  caja(11, 12.6, YT - 0.1, 23.1, 24, 26, 'metal', 0x9da3a5);

  // ---------- PERGOLAS / GROUND FLOOR SHOPS ----------
  // Side pergola facing x=0
  function pergolaLado(z0, z1, h, postes, base) {
    caja(0.62, 5.6, 0, h - 0.18, z0 + 0.12, z1 - 0.12, 'liso', OSCURO);
    caja(0.12, 5.6, h - 0.06, h, z0, z1, 'metal', 0x4a4c4d);
    cuad([0.12, h - 0.065, z0], [5.6, h - 0.065, z0], [5.6, h - 0.065, z1], [0.12, h - 0.065, z1], 'liso', 0x6b4631);
    caja(0.12, 0.28, h - 0.24, h + 0.02, z0, z1, 'metal', NEGRO);
    const n = Math.floor((z1 - z0 - 0.2) / 0.34);
    for (let i = 0; i <= n; i++) {
      const z = z0 + 0.08 + i * 0.34;
      caja(0.2, 0.66, h - 0.32, h - 0.06, z, z + 0.07, 'liso', MADERA);
    }
    for (const z of postes) caja(0.36, 0.54, 0, h - 0.06, z - 0.09, z + 0.09, 'metal', NEGRO);
    for (let i = 0; i < postes.length - 1; i++)
      ventana('izq', postes[i] + 0.1, postes[i + 1] - 0.1, base, h - 0.35, 0.6,
        {vidrio: VID, marco: 0x4b4f50, grosor: 0.035, saliente: 0.03, nx: 3});
  }

  // Azahar, side wing
  const HA = 4.1;
  pergolaLado(4, 13.6, HA, [4.3, 7.4, 10.5, 13.4], 0.8);
  caja(0.2, 0.75, 0, 0.8, 4, 13.55, 'concreto', 0xcbc8c0);
  ventana('fondo', 0.75, 4.2, 0.6, HA - 0.35, 13.49, {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.04, nx: 3});

  // Insurgentes + Pura Vida
  pergolaLado(28.02, 38.6, HA, [28.9, 32.3, 35.8, 38.4], 0.62);
  ventana('frente', 0.75, 5.4, 0.6, HA - 0.35, 28.13, {vidrio: VID, marco: NEGRO, grosor: 0.05, saliente: 0.04, nx: 3});
  caja(0.15, 0.7, 0, 0.75, 28.1, 34.0, 'concreto', CONC);
  caja(0.15, 0.7, 0, 0.62, 36.0, 38.5, 'concreto', CONC);
  caja(0.1, 0.7, 0, 0.2, 34.0, 36.0, 'concreto', 0xa9a49a);
  caja(0.26, 0.7, 0.2, 0.41, 34.0, 36.0, 'concreto', 0xb3aea4);
  caja(0.42, 0.7, 0.41, 0.6, 34.0, 36.0, 'liso', 0xb29a7c);
  for (const z of [29.7, 31.2, 32.9])
    caja(0.2, 0.62, 0.75, 1.15, z - 0.6, z + 0.6, 'liso', 0x4f6b38);
  caja(0.2, 0.6, 0.62, 0.9, 36.5, 38.2, 'liso', 0x6c8540);
  const T = 0x2c312f;
  aviso('izq', 30.0, 31.9, 2.9, 3.08, 0.54, 'TORTILLAS Y TIANGUIS', {fondo: T, tinta: 0xc9a553});
  aviso('izq', 29.8, 32.0, 2.42, 2.86, 0.54, 'INSURGENTES', {fondo: T, tinta: 0xe2452f});
  aviso('izq', 29.8, 30.8, 2.22, 2.4, 0.54, 'DEL PARQUE', {fondo: T, tinta: 0xc9a553});
  aviso('izq', 30.0, 31.8, 1.8, 2.06, 0.54, 'TORTILLAS Y TOTOPOS', {fondo: T, tinta: 0xe2452f});
  aviso('izq', 30.3, 31.5, 1.42, 1.76, 0.54, 'LIBRE', {fondo: T, tinta: 0xe2452f});
  aviso('izq', 33.6, 34.4, 2.2, 2.7, 0.54, 'Pura Vida', {fondo: 0x4a4335, tinta: 0xffffff});
  aviso('izq', 36.3, 37.7, 2.35, 2.62, 0.54, 'WILD AND FREE', {fondo: T, tinta: 0xffffff});
  aviso('izq', 36.3, 37.7, 2.05, 2.32, 0.54, 'JUST LIKE', {fondo: T, tinta: 0xffffff});
  aviso('izq', 36.3, 37.7, 1.75, 2.02, 0.54, 'THE SEA', {fondo: T, tinta: 0xffffff});
  // round wall signs reduced to a small stacked pair
  caja(0.45, 0.62, 2.3, 2.8, 35.95, 36.2, 'liso', 0xb03a3a);

  // Azahar, main street front (slightly lower pergola)
  const HF = 3.6;
  caja(0.62, 13.6, 0, HF - 0.18, 0.92, 4, 'liso', OSCURO);
  caja(0.12, 13.88, HF - 0.06, HF, 0.15, 4, 'metal', 0x9b9a94);
  cuad([0.12, HF - 0.065, 0.15], [13.88, HF - 0.065, 0.15], [13.88, HF - 0.065, 4], [0.12, HF - 0.065, 4], 'liso', 0x6b4631);
  caja(0.12, 13.88, HF - 0.24, HF - 0.03, 0.17, 0.32, 'metal', NEGRO);
  caja(0.12, 0.28, HF - 0.24, HF - 0.03, 0.17, 4, 'metal', NEGRO);
  caja(13.72, 13.88, HF - 0.24, HF - 0.03, 0.17, 4, 'metal', NEGRO);
  for (let i = 0; i < 40; i++) {
    const x = 0.3 + i * 0.34;
    caja(x, x + 0.07, HF - 0.34, HF - 0.06, 0.25, 0.96, 'liso', MADERA);
  }
  const PX = [0.5, 2.2, 5.4, 8.7, 11.2, 13.5];
  for (const x of PX) caja(x - 0.08, x + 0.08, 0, HF - 0.06, 0.66, 0.84, 'metal', NEGRO);
  for (let i = 0; i < PX.length - 1; i++) {
    if (i === 2) continue;
    ventana('frente', PX[i] + 0.1, PX[i + 1] - 0.1, 0.65, HF - 0.36, 0.9,
      {vidrio: VID, marco: 0x4b4f50, grosor: 0.035, saliente: 0.03, nx: i === 0 ? 1 : 3});
  }
  // entrance: glass doors, transom with the sign, steps
  ventana('frente', 5.5, 8.6, 0.6, 2.75, 0.9, {vidrio: 0x54534c, marco: NEGRO, grosor: 0.05, saliente: 0.04, nx: 4});
  caja(5.5, 8.6, 2.75, 2.87, 0.8, 0.94, 'metal', NEGRO);
  aviso('frente', 6.3, 7.8, 2.9, 3.2, 0.86, 'AZAHAR Café', {fondo: 0x35302c, tinta: 0xe0533f});
  for (const x of [6.95, 7.15]) caja(x - 0.015, x + 0.015, 1.2, 2.1, 0.8, 0.9, 'metal', 0xc8cbcc);
  caja(5.6, 8.6, 0, 0.2, 0.08, 0.95, 'concreto', 0xa8a69e);
  caja(5.6, 8.6, 0.2, 0.4, 0.32, 0.95, 'concreto', 0xb0aea6);
  caja(5.6, 8.6, 0.4, 0.6, 0.56, 0.95, 'concreto', 0xb8b6ae);
  caja(0.2, 5.6, 0, 0.6, 0.15, 0.95, 'concreto', 0xc2bfb6);
  caja(8.6, 13.88, 0, 0.6, 0.15, 0.95, 'concreto', 0xc2bfb6);
  for (const [a, b] of [[0.8, 2.0], [2.5, 3.6], [4.0, 5.2], [8.9, 10.4], [10.7, 11.9], [12.2, 13.3]]) {
    caja(a, b, 0.6, 1.05, 0.2, 0.62, 'liso', 0x232427);
    caja(a + 0.06, b - 0.06, 1.05, 1.5, 0.25, 0.6, 'liso', 0x4b6839);
  }
  // front wing returns
  caja(0.2, 0.75, 0, 0.6, 0.15, 4, 'concreto', 0xc2bfb6);
  ventana('izq', 1.0, 3.9, 0.65, HF - 0.36, 0.6, {vidrio: VID, marco: 0x4b4f50, grosor: 0.035, saliente: 0.03, nx: 3});
  ventana('der', 1.0, 3.9, 0.65, HF - 0.36, 13.62, {vidrio: VID, marco: 0x4b4f50, grosor: 0.035, saliente: 0.03, nx: 3});

  // ---------- RECESSED OFFICE ENTRANCE (MERIDIANO) ----------
  cuad([GX, Y0 - 0.01, 13.6], [5.6, Y0 - 0.01, 13.6], [5.6, Y0 - 0.01, 28.02], [GX, Y0 - 0.01, 28.02], 'liso', 0x3a3a3a);
  caja(5.3, 5.6, 0, 3.75, 14.9, 23, 'concreto', 0xaaa59b);
  for (let i = 0; i < 5; i++)
    caja(5.35, 5.6, 3.8 + i * 0.16, 3.9 + i * 0.16, 13.6, 28, 'metal', 0x35332f);
  ventana('izq', 13.65, 14.85, 0.45, 3.7, 5.58, {vidrio: VID, marco: NEGRO, nx: 2});
  ventana('izq', 23.1, 25.6, 0.45, 3.7, 5.58, {vidrio: 0x3b4444, marco: NEGRO, nx: 2});
  ventana('izq', 25.7, 27.9, 0.45, 3.7, 5.58, {vidrio: VID, marco: NEGRO, nx: 2});
  aviso('izq', 16.2, 19.5, 2.2, 2.75, 5.28, 'MERIDIANO', {fondo: 0xaaa59b, tinta: 0x4d2f29});
  caja(5.22, 5.3, 2.08, 2.18, 15.6, 20.1, 'metal', 0x5a3a32);
  aviso('izq', 16.9, 19.0, 1.84, 2.06, 5.28, 'CENTRO DE NEGOCIOS', {fondo: 0x6a4a40, tinta: 0xd8cfc4});
  // timber steps and planters inside the lot line
  caja(4.05, 5.6, 0, 0.15, 21.5, 27.9, 'liso', 0x5b4638);
  caja(4.45, 5.6, 0.15, 0.3, 21.5, 27.9, 'liso', 0x64503f);
  caja(4.85, 5.6, 0.3, 0.45, 21.5, 27.9, 'liso', 0x6c5745);
  caja(4.05, 5.3, 0, 0.45, 15.6, 21.5, 'concreto', CONC);
  caja(4.15, 5.2, 0.45, 0.8, 15.8, 21.3, 'liso', 0x7d9440);
  caja(4.05, 5.6, 0, 0.3, 13.6, 15.6, 'concreto', 0xc4b695);

  // ---------- BACK TERRACE VOLUME ----------
  caja(7.2, 18.9, 5.5, 8.0, 35.02, 38.6, 'ladrillo', 0x9a9184);
  ventana('izq', 35.4, 38.2, 5.7, 7.6, 7.2, {vidrio: 0x66757c, marco: NEGRO, nx: 3});
  caja(5.0, 7.4, 7.85, 8.0, 35.02, 38.6, 'metal', 0x4b423b);
  caja(5.05, 5.15, 5.5, 7.85, 38.35, 38.45, 'metal', NEGRO);
  caja(5.05, 5.15, 5.5, 7.85, 35.1, 35.2, 'metal', NEGRO);
  baranda('izq', 35.05, 38.55, 5.5, 4.5, {alto: 1, color: NEGRO, cada: 0.25});
  caja(4.6, 4.95, 5.5, 6.1, 35.2, 38.4, 'liso', 0x5d6f40);
  for (const x of [8.5, 11.5, 14.5])
    ventana('fondo', x, x + 1.8, 5.9, 7.4, 38.53, {vidrio: 0x5f6e76, marco: NEGRO, nx: 2, saliente: 0.05});

  // right-hand annex roof edge
  techo(13.9, 18.9, 11, 35.02, 5.61, 'concreto', 0x7d7a75);
  caja(13.9, 18.9, 5.6, 5.85, 11, 11.2, 'liso', 0x3a3837);
  caja(18.7, 18.9, 5.6, 5.85, 11, 35.02, 'liso', 0x3a3837);
  ventana('frente', 14.6, 18.2, 0.5, 3.2, 11.0, {vidrio: VID, marco: NEGRO, nx: 3});
}
