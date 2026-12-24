export const medidas = { ancho: 31.2, fondo: 27.4, alto: 16.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xc8a87c, BR2 = 0xb8966a, BRL = 0xd6bd98, SILL = 0xa98660;
  const TERRA = 0x8b5d52, GL = 0x1d2530, FR = 0x17181a, NEG = 0x232427;
  const CORTEN = 0x5e3a2a, ROJO = 0xd8402c, MAD = 0xb06a34, MADO = 0x8a4e24, ROOF = 0x8d8a84;
  const L0 = 0.05, L1 = 14.1, R0 = 18.35, R1 = 30.35, ZB = 23, SOF = 4.5, TOP = 14.8;
  const zF = 0.15, zM = 0.32, zC = 0.5, zG = 1.4, zR = 2.0;

  // ---------- massing ----------
  caja(L0, L1, 0, SOF, zG, 27.1, 'ladrillo', BR2);
  caja(L1, R0, 0, SOF, zR, 27.1, 'ladrillo', BR2);
  caja(R0, R1, 0, SOF, zG, 25.3, 'ladrillo', BR2);
  caja(R0, 30.1, 0, SOF, 25.3, 27.1, 'ladrillo', BR2);
  caja(0.5, L1, SOF, 14, zC, ZB, 'ladrillo', BR);
  caja(L0, 0.5, SOF, 13.9, zF, ZB, 'ladrillo', BR);
  caja(R0, 29.9, SOF, 14, zC, ZB, 'ladrillo', BR);
  caja(29.9, R1, SOF, 12.9, zF, ZB, 'ladrillo', BR);
  caja(L1, R0, SOF, 13.2, zR, ZB, 'ladrillo', BR);
  // undersides of the overhanging wings
  for (const [a, b] of [[L0, L1], [R0, R1]]) {
    cuad([a, SOF - 0.01, zF], [b, SOF - 0.01, zF], [b, SOF - 0.01, zG], [a, SOF - 0.01, zG], 'liso', 0x6f665a);
  }

  // ---------- upper brick facades with stepped openings ----------
  function capa(x0, x1, cs, h, e, z0, z1, col) {
    caja(x0, x1, SOF, 5.4 - e, z0, z1, 'ladrillo', col);
    caja(x0, x1, 10.1 + e, 11.6 - e, z0, z1, 'ladrillo', col);
    caja(x0, x1, 13.2 + e, TOP, z0, z1, 'ladrillo', col);
    for (let i = 0; i <= cs.length; i++) {
      const a = i === 0 ? x0 : cs[i - 1] + h;
      const b = i === cs.length ? x1 : cs[i] - h;
      caja(a, b, 5.4 - e, 10.1 + e, z0, z1, 'ladrillo', col);
      caja(a, b, 11.6 - e, 13.2 + e, z0, z1, 'ladrillo', col);
    }
  }
  function ala(x0, x1, cs) {
    capa(x0, x1, cs, 1.08, 0.13, zF, zM, BR);
    capa(x0, x1, cs, 0.9, 0, zM, zC, BR2);
    cs.forEach((c, i) => {
      for (const [y0, y1] of [[5.4, 7.1], [8.4, 10.1], [11.6, 13.2]]) {
        ventana('frente', c - 0.9, c + 0.9, y0, y1, zC, { vidrio: GL, marco: FR, grosor: 0.07, saliente: 0.06 });
        caja(c + 0.62, c + 0.67, y0, y1, zC - 0.06, zC, 'metal', FR);
      }
      caja(c - 0.9, c + 0.9, 7.1, 8.4, zC - 0.1, zC, 'liso', TERRA);
      // brick sills and lintels
      for (const y of [5.15, 11.35]) caja(c - 1.17, c + 1.17, y, y + 0.13, zF - 0.08, zF, 'ladrillo', SILL);
      for (const y of [10.23, 13.33]) caja(c - 1.12, c + 1.12, y, y + 0.1, zF - 0.04, zF, 'ladrillo', SILL);
      // joint between bays
      if (i < cs.length - 1) {
        const m = c + 1.325;
        pano('frente', m - 0.015, m + 0.015, 5.2, 13.4, zF - 0.012, 'liso', 0x8d7150);
      }
    });
    // soldier-course coping
    caja(x0, x1, TOP - 0.14, TOP + 0.02, zF - 0.04, zC, 'ladrillo', SILL);
  }
  const cL = [], cR = [];
  for (let i = 0; i < 5; i++) cL.push(2.1 + 2.65 * i);
  for (let i = 0; i < 4; i++) cR.push(20.35 + 2.65 * i);
  ala(0.5, L1, cL);
  ala(R0, 29.9, cR);

  // ---------- recessed central curtain wall ----------
  const g0 = 14.5, g1 = 18.25, gy0 = 4.55, gy1 = 13.0;
  pano('frente', g0, g1, gy0, gy1, zR - 0.04, 'vidrio', 0x202a35);
  for (const x of [g0, g0 + 1.0, g0 + 2.35, g1 - 0.07]) caja(x, x + 0.07, gy0, gy1, zR - 0.12, zR, 'metal', FR);
  for (const y of [4.55, 5.35, 6.35, 7.35, 7.95, 9.0, 10.1, 10.7, 11.7, 12.3, 12.93])
    caja(g0, g1, y, y + 0.06, zR - 0.11, zR, 'metal', FR);
  caja(L1, R0, 13.0, 13.9, zR - 0.15, zR + 0.2, 'ladrillo', BR);
  caja(L1, R0, 13.8, 13.94, zR - 0.19, zR + 0.2, 'ladrillo', SILL);

  // ---------- main entrance ----------
  caja(L1, R0, 3.25, SOF, zR - 0.3, zR, 'ladrillo', BR);
  const eb = 0xc3a275, et = 0x2e2419;
  aviso('frente', 15.5, 16.9, 4.08, 4.3, zR - 0.32, 'EDIFICIO', { fondo: eb, tinta: et });
  aviso('frente', 15.0, 17.4, 3.76, 4.06, zR - 0.32, 'CORRECOL P.H', { fondo: eb, tinta: et });
  aviso('frente', 15.0, 17.4, 3.5, 3.74, zR - 0.32, 'CALLE 93A Nº11-56', { fondo: eb, tinta: et });
  caja(L1, R0, 0, 0.12, 0.1, zR, 'liso', 0x5a4238);
  for (let i = 1; i < 9; i++) caja(L1, R0, 0.12, 0.13, 0.1 + i * 0.2, 0.115 + i * 0.2, 'liso', 0x3d2c25);
  caja(14.4, 17.9, 0.12, 3.25, zR - 0.1, zR, 'liso', MAD);
  for (const x of [14.4, 15.2, 17.02, 17.82]) caja(x, x + 0.09, 0.12, 3.25, zR - 0.18, zR - 0.1, 'liso', MADO);
  caja(14.4, 17.91, 2.5, 2.6, zR - 0.18, zR - 0.1, 'liso', MADO);
  caja(14.4, 17.91, 3.15, 3.25, zR - 0.18, zR - 0.1, 'liso', MADO);
  ventana('frente', 15.36, 16.96, 2.65, 3.1, zR - 0.1, { vidrio: GL, marco: MADO });
  for (const x of [14.55, 17.17]) {
    ventana('frente', x, x + 0.6, 0.35, 0.85, zR - 0.1, { vidrio: GL, marco: MADO });
    ventana('frente', x, x + 0.6, 1.0, 2.4, zR - 0.1, { vidrio: GL, marco: MADO });
    ventana('frente', x, x + 0.6, 2.65, 3.1, zR - 0.1, { vidrio: GL, marco: MADO });
  }
  for (const x of [15.34, 16.2]) {
    ventana('frente', x + 0.1, x + 0.7, 0.35, 0.85, zR - 0.1, { vidrio: GL, marco: MADO });
    caja(x + 0.1, x + 0.7, 1.0, 2.35, zR - 0.14, zR - 0.1, 'liso', 0xc27c42);
  }
  caja(16.14, 16.17, 0.12, 2.5, zR - 0.13, zR - 0.1, 'liso', 0x4a2a14);
  caja(16.03, 16.07, 1.1, 1.6, zR - 0.17, zR - 0.1, 'metal', 0xb89a58);

  // ---------- LONDON CALLING ----------
  caja(0.1, 7.2, 0, SOF - 0.02, zG - 0.1, zG, 'liso', 0x241a18);
  for (let i = 0; i < 4; i++)
    ventana('frente', 0.35 + i * 1.45, 1.65 + i * 1.45, 0.5, 2.6, zG - 0.1, { vidrio: 0x1b1718, marco: 0x4a1c18, nx: 2, ny: 2 });
  ventana('frente', 6.2, 7.1, 0.1, 2.6, zG - 0.1, { vidrio: 0x1b1718, marco: 0x4a1c18 });
  aviso('frente', 1.6, 5.6, 2.7, 3.15, zG - 0.12, 'LONDON CALLING', { fondo: 0x3a1512, tinta: 0xb8452f });
  const TO = 0x2c2d31;
  cuad([L0, 4.48, zF], [7.5, 4.48, zF], [7.5, 3.3, -1.4], [L0, 3.3, -1.4], 'liso', TO);
  caja(L0, 7.5, 2.98, 3.3, -1.42, -1.38, 'liso', 0x1d1e21);
  for (const x of [L0 + 0.01, 7.49])
    cuad([x, 4.48, zF], [x, 3.3, -1.4], [x, 2.98, -1.4], [x, 2.98, zF], 'liso', 0x26272a);
  for (let i = 1; i < 5; i++) {
    const x = L0 + i * 1.49;
    cuad([x - 0.012, 4.49, zF], [x + 0.012, 4.49, zF], [x + 0.012, 3.31, -1.4], [x - 0.012, 3.31, -1.4], 'liso', 0x46474c);
  }
  aviso('frente', 2.3, 5.2, 3.01, 3.27, -1.44, 'LONDON•CALLING', { fondo: 0x1d1e21, tinta: 0xf0eee8 });
  aviso('frente', 5.7, 7.2, 3.03, 3.23, -1.44, 'SINCE•2005', { fondo: 0x1d1e21, tinta: 0xf0eee8 });
  // corten terrace
  caja(L0, 6.1, 0, 0.08, -1.3, zG, 'liso', 0x55463c);
  caja(L0, 6.1, 0, 1.15, -1.35, -1.2, 'metal', CORTEN);
  caja(L0, 0.15, 0, 1.15, -1.2, zG, 'metal', CORTEN);
  caja(6.0, 6.1, 0, 2.1, -1.35, zG, 'metal', CORTEN);
  for (let i = 1; i < 4; i++) pano('frente', i * 1.52, i * 1.52 + 0.02, 0, 1.15, -1.36, 'metal', 0x3a231a);
  baranda('frente', L0, 6.0, 1.15, -1.27, { alto: 0.9, color: 0x3a3532, vidrio: 0x6d7d72 });
  for (const x of [0.1, 5.9]) caja(x, x + 0.08, 1.1, 3.35, -1.32, -1.24, 'metal', NEG);
  caja(6.1, 7.2, 0, 0.06, -1.3, zG, 'liso', 0xd8d2c8);
  caja(7.2, 7.5, 0, 3.0, -1.2, zG, 'ladrillo', 0x9a5c40);
  caja(7.2, 7.5, 3.0, SOF - 0.02, 0.2, zG, 'ladrillo', 0x9a5c40);

  // ---------- FITHUB ----------
  caja(7.5, L1 - 0.05, 3.35, SOF - 0.02, 0.75, zG, 'liso', 0x1e1f23);
  caja(8.6, 12.2, 3.55, 4.35, 0.67, 0.75, 'liso', ROJO);
  aviso('frente', 9.4, 11.4, 3.78, 4.28, 0.65, 'fithub', { fondo: ROJO, tinta: 0xf4e4dc });
  aviso('frente', 9.7, 11.1, 3.6, 3.76, 0.65, 'fithub.com.co', { fondo: ROJO, tinta: 0xf4e4dc });
  cuad([7.5, 3.4, 0.75], [L1, 3.4, 0.75], [L1, 3.12, -1.2], [7.5, 3.12, -1.2], 'metal', 0x45474b);
  caja(7.5, L1, 3.02, 3.14, -1.24, -1.18, 'metal', NEG);
  caja(7.6, 11.0, 2.55, 3.05, zG - 0.12, zG, 'liso', ROJO);
  aviso('frente', 8.2, 10.4, 2.62, 2.98, zG - 0.14, 'fithub', { fondo: ROJO, tinta: 0xf4e4dc });
  ventana('frente', 7.6, 9.7, 0.3, 2.5, zG, { vidrio: 0x3a3230, marco: 0xb9bbbb, nx: 2 });
  ventana('frente', 9.8, 11.0, 0.3, 2.5, zG, { vidrio: 0x3a3230, marco: 0xb9bbbb });
  aviso('frente', 12.3, 13.4, 2.2, 2.75, zG - 0.03, 'fithub', { fondo: ROJO, tinta: 0xf4e4dc });
  caja(7.5, 10.9, 0, 0.8, -1.25, -1.1, 'metal', CORTEN);
  caja(10.78, 10.9, 0, 0.8, -1.1, zG, 'metal', CORTEN);
  baranda('frente', 7.5, 10.9, 0.8, -1.18, { alto: 1.25, color: 0xb9bbbb, vidrio: 0x8fa09e });
  aviso('frente', 8.7, 9.7, 0.95, 2.0, -1.24, 'CHEESE', { fondo: 0xeeebe4, tinta: 0x2a2624 });
  caja(7.5, 10.8, 0, 0.3, -1.1, zG, 'liso', 0xa8a297);
  for (let i = 0; i < 3; i++) caja(10.9, 12.7, i * 0.1, (i + 1) * 0.1, -0.7 + i * 0.35, zG, 'concreto', 0xc4beb2);
  for (const x of [7.55, 10.8, 13.95]) caja(x, x + 0.07, 0, 3.14, -1.17, -1.1, 'metal', 0x9a9c9c);
  // perforated corten screens beside the entrance
  caja(12.7, L1, 0, 0.25, -0.75, zG, 'concreto', 0x77706a);
  for (let i = 0; i < 3; i++) {
    const x = 12.72 + i * 0.46;
    caja(x, x + 0.42, 0.2, 1.5 + i * 0.08, -0.7, -0.64, 'metal', CORTEN);
    for (let k = 0; k < 4; k++) {
      const u = x + 0.1 + (k % 2) * 0.13, v = 0.95 + k * 0.11;
      pano('frente', u, u + 0.06, v, v + 0.06, -0.715, 'liso', 0xb99a72);
    }
  }

  // ---------- BUFFALO WINGS ----------
  caja(19.8, 30.25, 3.35, SOF - 0.02, 0.8, zG, 'liso', 0x2b2c2f);
  aviso('frente', 20.6, 24.4, 3.5, 4.38, 0.78, 'BUFFALO', { fondo: 0x2b2c2f, tinta: 0xe28b4c });
  aviso('frente', 26.1, 29.3, 3.5, 4.38, 0.78, 'WINGS', { fondo: 0x2b2c2f, tinta: 0xe28b4c });
  // buffalo logo
  const bl = (a, b, c, d, col) => cuad([a[0], a[1], 0.77], [b[0], b[1], 0.77], [c[0], c[1], 0.77], [d[0], d[1], 0.77], 'liso', col);
  bl([24.65, 3.95], [25.0, 4.3], [25.75, 4.2], [25.7, 3.8], 0xb8402c);
  bl([24.65, 3.95], [25.7, 3.8], [25.1, 3.7], [24.75, 3.65], 0xb8402c);
  bl([25.35, 3.85], [25.72, 3.85], [25.72, 3.5], [25.5, 3.5], 0xb8402c);
  bl([24.6, 4.1], [24.78, 4.38], [24.86, 4.36], [24.78, 4.08], 0xe9d9c2);
  // red container front
  caja(20.0, 30.25, 0, 3.3, zG - 0.12, zG, 'liso', 0xb3201f);
  for (let i = 0; i < 24; i++) caja(25.3 + i * 0.2, 25.38 + i * 0.2, 0.1, 2.5, zG - 0.16, zG - 0.12, 'liso', 0x8f1717);
  ventana('frente', 20.2, 24.9, 0.9, 2.45, zG - 0.12, { vidrio: 0x1c1a1c, marco: 0x1a1a1a, nx: 3 });
  ventana('frente', 27.0, 29.4, 0.9, 2.3, zG - 0.16, { vidrio: 0x1c1a1c, marco: 0x1a1a1a, nx: 2 });
  aviso('frente', 21.8, 24.2, 2.55, 3.05, zG - 0.14, 'got wings?', { fondo: 0xb3201f, tinta: 0xf2ece6 });
  aviso('frente', 25.5, 26.5, 1.4, 2.1, zG - 0.18, 'BUFFALO WINGS', { fondo: 0x221c1a, tinta: 0xe28b4c });
  // translucent awning with ribs
  cuad([17.6, 3.35, 0.8], [30.3, 3.35, 0.8], [30.3, 2.95, -1.3], [17.6, 2.95, -1.3], 'liso', 0x8f9693);
  for (let i = 0; i <= 10; i++) {
    const x = 17.6 + i * 1.265;
    cuad([x, 3.37, 0.8], [x + 0.05, 3.37, 0.8], [x + 0.05, 2.97, -1.3], [x, 2.97, -1.3], 'metal', 0xd2d5d2);
  }
  caja(17.6, 30.3, 2.8, 2.97, -1.36, -1.28, 'metal', NEG);
  caja(17.6, 17.68, 2.8, 2.97, -1.28, zG + 0.4, 'metal', NEG);
  // terrace with dark slatted planters
  function jardinera(a, b) {
    caja(a, b, 0, 0.4, -1.35, -1.12, 'liso', 0x2c2d30);
    caja(a, b, 0.4, 1.2, -1.3, -1.12, 'liso', 0x222326);
    for (let k = 0; k < 6; k++) caja(a, b, 0.44 + k * 0.13, 0.53 + k * 0.13, -1.34, -1.3, 'liso', 0x34363a);
    baranda('frente', a, b, 1.2, -1.21, { alto: 0.8, color: 0x3a3c3e, vidrio: 0x74827f });
    for (const x of [a + 0.03, (a + b) / 2, b - 0.11]) caja(x, x + 0.08, 1.15, 2.85, -1.29, -1.21, 'metal', NEG);
  }
  jardinera(17.4, 23.7);
  jardinera(25.4, 30.3);
  caja(17.4, 17.55, 0, 1.2, -1.12, 0.3, 'liso', 0x222326);
  caja(30.15, 30.3, 0, 1.2, -1.12, zG, 'liso', 0x222326);
  caja(18.4, 30.2, 0, 0.12, -1.2, zG, 'liso', 0x4a3a34);
  caja(23.55, 23.62, 0.1, 2.1, -1.1, -1.03, 'metal', NEG);
  caja(22.75, 23.62, 1.25, 2.1, -1.12, -1.09, 'liso', 0x18191f);
  aviso('frente', 22.8, 23.57, 1.3, 2.05, -1.33, 'TE PREMIA', { fondo: 0x18191f, tinta: 0xe04a3a });
  caja(22.8, 23.57, 1.3, 2.05, -1.32, -1.1, 'liso', 0x18191f);

  // ---------- roof ----------
  techo(0.75, L1, zC, ZB, 14.02, 'concreto', ROOF);
  techo(R0, 29.65, zC, ZB, 14.02, 'concreto', ROOF);
  techo(L1, R0, zR + 0.2, ZB, 13.22, 'concreto', ROOF);
  caja(0.5, 0.75, 14, TOP, zC, ZB, 'ladrillo', BR);
  caja(L1 - 0.25, L1, 14, TOP, zC, ZB, 'ladrillo', BR);
  caja(R0, R0 + 0.25, 14, TOP, zC, ZB, 'ladrillo', BR);
  caja(29.65, 29.9, 14, TOP, zC, ZB, 'ladrillo', BR);
  caja(0.75, L1 - 0.25, 14, TOP, ZB - 0.25, ZB, 'ladrillo', BR);
  caja(R0 + 0.25, 29.65, 14, TOP, ZB - 0.25, ZB, 'ladrillo', BR);
  caja(L1, R0, 13.2, 14.2, ZB - 0.25, ZB, 'ladrillo', BR);
  caja(14.3, 18.1, 13.2, 15.7, 11, 16, 'ladrillo', BR2);
  techo(14.3, 18.1, 11, 16, 15.72, 'concreto', ROOF);
  caja(15.7, 16.6, 13.22, 15.2, 10.94, 11, 'metal', 0x55585a);
  caja(0.95, 1.15, 14, 15.35, 1.0, 1.2, 'metal', 0x8c8f90);
  caja(0.88, 1.22, 15.3, 15.5, 0.93, 1.27, 'metal', 0x8c8f90);
  for (const x of [24.6, 24.95]) caja(x, x + 0.08, 14, 16.0, 1.4, 1.48, 'metal', 0xb0b4b4);
  for (const [x, z] of [[5, 9], [9, 14], [22, 10], [26, 15]]) caja(x, x + 1.6, 14, 14.75, z, z + 1.1, 'metal', 0xa5a8a6);
  techo(L0, 30.1, ZB, 27.1, SOF + 0.02, 'concreto', ROOF);

  // ---------- back ----------
  const cb = cL.concat([16.2], cR);
  for (const c of cb) {
    for (const [y0, y1] of [[5.6, 7.1], [8.6, 10.1], [11.6, 13.0]]) {
      ventana('fondo', c - 0.8, c + 0.8, y0, y1, ZB, { vidrio: GL, marco: FR, nx: 2 });
      caja(c - 0.95, c + 0.95, y0 - 0.13, y0, ZB, ZB + 0.08, 'ladrillo', SILL);
    }
  }
  for (const c of [3, 8, 22, 27]) ventana('fondo', c - 0.9, c + 0.9, 1.6, 2.9, 27.1, { vidrio: GL, marco: FR, nx: 2 });
  caja(15.4, 17.0, 0, 2.6, 27.1, 27.16, 'metal', 0x4c4f52);

  // ---------- sides: mostly blank brick, small rear windows ----------
  for (const y of [5.7, 8.7, 11.3]) {
    for (const z of [13, 17, 20.5]) ventana('der', z - 0.6, z + 0.6, y, y + 1.3, R1, { vidrio: GL, marco: FR });
    ventana('izq', 18.4, 19.6, y, y + 1.3, L0, { vidrio: GL, marco: FR });
  }
}
