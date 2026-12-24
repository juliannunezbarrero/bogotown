export const medidas = { ancho: 32, fondo: 23.2, alto: 18.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e4e2, W2 = 0xd6d8d8, G = 0xb4b8b8, AZ = 0x1d3f9e, DK = 0x23282b, VD = 0x2a3436;
  const ORO = 0xf0b93a, LAMA = 0x5c6063, MET = 0xc9cccd, JUNTA = 0xb9bcbc;
  const L = 0.7, R = 31.95, B = 23;

  // ---------- MASSING ----------
  caja(L, R, 3.5, 10.9, 0.5, B, 'liso', W);
  caja(3.7, 28, 0, 3.5, 1.7, B, 'liso', W2);
  caja(L, 3.7, 0, 3.5, 6, B, 'liso', W);
  caja(28, R, 0, 3.5, 6, B, 'liso', W);
  // side walls and lintels of the two vehicle/service openings
  caja(L, 1.1, 0, 3.5, 1.7, 6, 'liso', W);
  caja(31.2, R, 0, 3.5, 1.7, 6, 'liso', W);
  caja(1.1, 3.7, 3.05, 3.5, 1.7, 2.0, 'liso', W2);
  caja(28, 31.2, 3.05, 3.5, 1.7, 2.0, 'liso', W2);
  pano('frente', 1.1, 3.7, 0, 3.5, 5.97, 'metal', 0x3b4044);
  pano('frente', 28, 31.2, 0, 3.5, 5.97, 'metal', 0x3b4044);
  for (let i = 1; i < 7; i++) {
    pano('frente', 1.1, 3.7, i * 0.45, i * 0.45 + 0.05, 5.95, 'metal', DK);
    pano('frente', 28, 31.2, i * 0.45, i * 0.45 + 0.05, 5.95, 'metal', DK);
  }
  // soffit of the overhang
  cuad([L, 3.5, 0], [R, 3.5, 0], [R, 3.5, 6], [L, 3.5, 6], 'liso', 0xc8caca);

  // ---------- WHITE FRONT FRAME ----------
  caja(L, 1.5, 3.5, 12.2, 0, 0.5, 'liso', W);
  caja(31, R, 3.5, 12.2, 0, 0.5, 'liso', W);
  caja(1.5, 31, 3.5, 4.5, 0, 0.5, 'liso', W);
  caja(1.5, 8, 11.9, 12.2, 0, 0.5, 'liso', W);
  caja(8, 31, 11.4, 12.2, 0, 0.5, 'liso', W);
  caja(L, R, 10.9, 12.2, 0.5, 1.0, 'liso', W);

  // ---------- LOUVRES ----------
  function lamas(a0, a1, y0, y1, n, postes) {
    pano('frente', a0, a1, y0, y1, 0.47, 'liso', 0x26292b);
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      caja(a0, a1, y0 + i * h + h * 0.25, y0 + i * h + h * 0.8, 0.22, 0.42, 'metal', LAMA);
    }
    for (let i = 0; i <= postes; i++) {
      const x = a0 + (a1 - a0 - 0.08) * i / postes;
      caja(x, x + 0.08, y0, y1, 0.3, 0.5, 'metal', 0x45494c);
    }
  }
  lamas(1.5, 5.3, 7.4, 11.9, 18, 2);
  lamas(21.3, 31, 10.1, 11.4, 6, 5);

  // ---------- OUTLET PREMIUM BANNER ----------
  const BA = 0x1f6db3;
  caja(1.5, 6.7, 4.5, 7.4, 0.3, 0.5, 'liso', BA);
  aviso('frente', 1.9, 6.4, 5.95, 7.15, 0.28, 'OUTLET', {fondo: BA, tinta: 0xffffff});
  aviso('frente', 1.9, 6.4, 4.75, 5.9, 0.28, 'PREMIUM', {fondo: BA, tinta: 0xffffff});
  caja(6.7, 8.5, 4.5, 7.4, 0.3, 0.5, 'liso', 0xb9c6cb);
  const lista = [['Camas', 0x1f5fa8], ['Muebles', 0x3f9fd0], ['Colchones', 0xd9c94a], ['Almohadas', 0xd9c94a]];
  for (let i = 0; i < 4; i++) {
    const y = 6.82 - i * 0.7;
    aviso('frente', 6.82, 8.2, y, y + 0.44, 0.28, lista[i][0], {fondo: lista[i][1], tinta: 0xffffff});
    cuad([8.2, y, 0.28], [8.4, y + 0.22, 0.28], [8.4, y + 0.22, 0.28], [8.2, y + 0.44, 0.28], 'liso', lista[i][1]);
  }

  // ---------- UPPER RIBBON GLAZING ----------
  const vo = {vidrio: VD, marco: 0x4a4f52, grosor: 0.05, saliente: 0.05};
  ventana('frente', 8.5, 10.0, 4.5, 7.5, 0.45, vo);
  caja(10.0, 10.32, 4.5, 7.5, 0.25, 0.5, 'liso', G);
  for (let i = 0; i < 4; i++) {
    const w = (19.8 - 10.32) / 4;
    ventana('frente', 10.32 + i * w, 10.32 + (i + 1) * w, 4.5, 7.5, 0.45, vo);
  }
  caja(19.8, 20.12, 4.5, 7.5, 0.25, 0.5, 'liso', G);
  ventana('frente', 20.12, 21.2, 4.5, 7.5, 0.45, vo);
  ventana('frente', 21.2, 22.2, 4.5, 10.1, 0.45, vo);
  ventana('frente', 28.6, 29.7, 4.5, 10.1, 0.45, vo);
  ventana('frente', 29.7, 31, 4.5, 10.1, 0.45, vo);

  // ---------- PRINTED POSTER ON THE GLASS ----------
  caja(22.2, 28.6, 4.5, 10.1, 0.38, 0.5, 'liso', 0xa9a7a3);
  const P = (a0, a1, y0, y1, k, c) => pano('frente', a0, a1, y0, y1, 0.38 - k * 0.012, 'liso', c);
  const Q = (a, b, c, d, k, col) => {
    const z = 0.38 - k * 0.012;
    cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  };
  P(22.2, 28.6, 4.5, 6.1, 1, 0xbdb8b0);
  P(23.1, 28.0, 8.3, 9.5, 1, 0x85776d);
  P(22.4, 28.5, 7.5, 8.5, 2, 0xd3d3d3);
  P(22.4, 28.5, 6.1, 7.5, 2, 0x73757a);
  Q([23.4, 8.4], [24.6, 8.4], [24.5, 9.1], [23.5, 9.1], 3, 0xdedede);
  Q([26.7, 8.4], [27.9, 8.4], [27.8, 9.1], [26.8, 9.1], 3, 0xdedede);
  Q([25.2, 7.9], [26.9, 7.7], [26.6, 9.0], [25.5, 9.15], 4, 0x2d3a50);
  Q([25.3, 9.1], [25.85, 9.05], [25.8, 9.65], [25.35, 9.65], 5, 0xb58d75);
  P(25.3, 25.85, 9.5, 9.75, 6, 0x33271f);
  Q([24.4, 7.7], [25.5, 7.7], [25.3, 8.75], [24.6, 8.75], 5, 0x9aa3ad);
  Q([24.35, 8.6], [24.95, 8.5], [24.9, 9.2], [24.4, 9.2], 6, 0x6b4a38);
  P(24.55, 24.85, 8.65, 9.0, 7, 0xc49a80);
  Q([23.0, 5.7], [24.5, 5.7], [24.9, 7.7], [24.0, 7.7], 6, 0xd9d0c0);
  Q([24.0, 7.5], [25.0, 7.4], [24.8, 8.15], [24.2, 8.2], 7, 0xe2dacb);
  Q([26.4, 5.7], [27.7, 5.7], [27.4, 7.2], [26.8, 7.2], 5, 0x8d8790);
  Q([26.7, 6.6], [27.5, 6.4], [27.3, 7.8], [26.8, 7.8], 6, 0x5a4033);
  Q([25.8, 8.0], [26.0, 8.0], [27.0, 6.9], [26.7, 6.8], 7, 0xc49a80);
  Q([26.1, 5.0], [28.3, 5.1], [28.2, 5.6], [26.5, 5.8], 6, 0xa58aa6);
  Q([22.8, 4.9], [26.0, 4.8], [26.3, 5.7], [23.1, 6.0], 7, 0x27344c);
  Q([23.3, 5.45], [25.8, 5.35], [25.9, 5.6], [23.4, 5.8], 8, 0x67707d);

  // ---------- BIG PROJECTING BLUE SIGN ----------
  const S0 = 4.9, S1 = 21.6, ZS = -1.1;
  caja(S0, S1, 7.4, 13.2, ZS, 0.5, 'liso', AZ);
  cuad([S0, 7.4, ZS], [S1, 7.4, ZS], [S1, 7.4, 0.5], [S0, 7.4, 0.5], 'liso', 0x15296a);
  caja(S0, S1, 13.2, 13.25, ZS, 0.5, 'metal', 0x183180);
  for (let i = 1; i < 7; i++) {
    const x = S0 + i * (S1 - S0) / 7;
    pano('frente', x, x + 0.025, 7.4, 13.2, ZS - 0.008, 'liso', 0x1a3990);
  }
  aviso('frente', 7.4, 13.8, 11.78, 12.25, ZS - 0.03, 'C O L C H O N E S', {fondo: AZ, tinta: ORO});
  aviso('frente', 6.2, 15.6, 10.15, 11.77, ZS - 0.03, 'ELDORADO', {fondo: AZ, tinta: ORO});
  aviso('frente', 10.6, 15.6, 8.6, 9.65, ZS - 0.03, 'BedTime', {fondo: AZ, tinta: 0xf2f2f2});
  aviso('frente', 14.7, 15.7, 9.66, 10.1, ZS - 0.03, 'zzz', {fondo: AZ, tinta: 0xf2f2f2});

  // Sealy plate
  caja(16.9, 20.0, 9.95, 12.55, -1.24, ZS, 'metal', 0xa9afb5);
  const zq = -1.255;
  cuad([17.4, 10.75, zq], [18.45, 10.9, zq], [18.45, 12.0, zq], [17.4, 12.15, zq], 'liso', 0x1f4596);
  cuad([18.45, 10.9, zq], [19.5, 10.75, zq], [19.5, 12.15, zq], [18.45, 12.0, zq], 'liso', 0x1f4596);
  const zw = -1.27;
  cuad([17.45, 11.45, zw], [18.0, 11.08, zw], [18.0, 11.82, zw], [17.45, 11.45, zw], 'liso', 0xf4f4f4);
  cuad([18.0, 11.08, zw], [18.45, 10.95, zw], [18.45, 11.95, zw], [18.0, 11.82, zw], 'liso', 0xf4f4f4);
  cuad([18.45, 10.95, zw], [18.9, 11.08, zw], [18.9, 11.82, zw], [18.45, 11.95, zw], 'liso', 0xf4f4f4);
  cuad([18.9, 11.08, zw], [19.45, 11.45, zw], [19.45, 11.45, zw], [18.9, 11.82, zw], 'liso', 0xf4f4f4);
  aviso('frente', 17.85, 19.05, 11.18, 11.72, -1.285, 'Sealy', {fondo: 0xf4f4f4, tinta: 0x1b2b50});
  aviso('frente', 17.6, 19.3, 10.2, 10.52, -1.26, 'COLOMBIA', {fondo: 0xa9afb5, tinta: 0xffffff});

  // sign floodlights, above and below
  const lx = [7.5, 11.1, 14.8, 18.7];
  for (let i = 0; i < 4; i++) {
    const x = lx[i];
    caja(x - 0.03, x + 0.03, 13.2, 13.75, -0.85, -0.79, 'metal', 0x555a5e);
    caja(x - 0.03, x + 0.03, 13.69, 13.75, -1.4, -0.79, 'metal', 0x555a5e);
    caja(x - 0.14, x + 0.14, 13.6, 13.72, -1.48, -1.2, 'metal', 0x8b9094);
    const u = x + 0.4;
    caja(u - 0.03, u + 0.03, 8.02, 8.08, -1.4, ZS, 'metal', 0x15181c);
    caja(u - 0.16, u + 0.16, 8.0, 8.2, -1.48, -1.3, 'metal', 0x15181c);
  }

  // ---------- GROUND FLOOR SHOPFRONT ----------
  const ZG = 1.68;
  const vt = {vidrio: 0x1f2a2c, marco: 0x33383b, grosor: 0.06, saliente: 0.06};
  const cortes = [4.6, 7.8, 11.0, 14.2];
  for (let i = 0; i < 3; i++) ventana('frente', cortes[i], cortes[i + 1], 0.25, 3.25, ZG, vt);
  const cortes2 = [17.0, 20.3, 23.6, 27.0];
  for (let i = 0; i < 3; i++) ventana('frente', cortes2[i], cortes2[i + 1], 0.25, 3.25, ZG, vt);
  ventana('frente', 14.2, 17.0, 2.6, 3.25, ZG, vt);
  ventana('frente', 14.2, 15.6, 0.05, 2.6, ZG, vt);
  ventana('frente', 15.6, 17.0, 0.05, 2.6, ZG, vt);
  caja(15.42, 15.47, 0.9, 1.7, 1.55, 1.7, 'metal', MET);
  caja(15.73, 15.78, 0.9, 1.7, 1.55, 1.7, 'metal', MET);
  caja(3.7, 14.2, 0, 0.25, 1.45, 1.7, 'concreto', 0x7b7f80);
  caja(17.0, 28, 0, 0.25, 1.45, 1.7, 'concreto', 0x7b7f80);
  caja(4.5, 27.1, 3.25, 3.5, 1.5, 1.7, 'liso', W);
  // side piers of the shopfront
  caja(3.7, 4.6, 0.25, 3.5, 1.5, 1.7, 'liso', G);
  caja(27.0, 28, 0.25, 3.5, 1.5, 1.7, 'liso', G);
  // vinyls on the glass
  aviso('frente', 7.95, 10.0, 1.95, 2.45, 1.6, 'A PRECIOS DEL', {fondo: 0x4aa3c8, tinta: 0xffffff});
  aviso('frente', 7.95, 10.0, 1.4, 1.95, 1.6, '2025', {fondo: 0x2f86b4, tinta: 0xffffff});
  aviso('frente', 13.4, 14.0, 0.9, 1.9, 1.6, 'BedTime', {fondo: 0x2a63ad, tinta: 0xffffff});
  aviso('frente', 0.74, 1.08, 0.5, 1.2, 1.67, 'P', {fondo: 0x1d3f9e, tinta: 0xffffff});

  // ---------- SIDE FACADES: panelled blank walls ----------
  const caras = [['izq', L - 0.015], ['der', R + 0.015]];
  for (let k = 0; k < 2; k++) {
    const c = caras[k][0], p = caras[k][1];
    for (let i = 1; i < 6; i++) {
      const z = 1 + i * 3.67;
      pano(c, z, z + 0.05, 0, 11.7, p, 'liso', JUNTA);
    }
    pano(c, 1.7, B, 3.5, 3.55, p, 'liso', JUNTA);
    pano(c, 0.5, B, 7.4, 7.45, p, 'liso', JUNTA);
  }
  // black vent at the top of the right side
  pano('der', 1.05, 2.1, 10.4, 11.6, R + 0.02, 'metal', 0x25292b);
  for (let i = 0; i < 5; i++) {
    pano('der', 1.05, 2.1, 10.5 + i * 0.22, 10.6 + i * 0.22, R + 0.03, 'metal', LAMA);
  }

  // ---------- BACK ----------
  rejilla(2, 30.6, 8.2, 9.6, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VD, marco: 0x5a5f62, nx: 3});
  }, {margenX: 0.8, margenY: 0.1});
  pano('fondo', L, R, 3.5, 3.56, B + 0.015, 'liso', JUNTA);
  pano('fondo', L, R, 7.4, 7.46, B + 0.015, 'liso', JUNTA);
  pano('fondo', 4, 8, 0, 3.2, B + 0.03, 'metal', 0x7d8386);
  for (let i = 1; i < 8; i++) pano('fondo', 4, 8, i * 0.4, i * 0.4 + 0.04, B + 0.045, 'metal', 0x5b6063);
  pano('fondo', 24, 25.1, 0, 2.2, B + 0.03, 'metal', 0x5b6063);

  // ---------- ROOF ----------
  caja(L, L + 0.25, 10.9, 11.7, 1.0, B, 'liso', W);
  caja(R - 0.25, R, 10.9, 11.7, 1.0, B, 'liso', W);
  caja(L + 0.25, R - 0.25, 10.9, 11.7, B - 0.25, B, 'liso', W);
  inclinado(L + 0.25, R - 0.25, 10.95, 1.0, 11.5, 12, 'metal', 0xaeb3b5);
  inclinado(L + 0.25, R - 0.25, 11.5, 12, 10.95, B - 0.25, 'metal', 0xa6abad);
  caja(L + 0.25, R - 0.25, 11.42, 11.56, 11.8, 12.2, 'metal', 0x8f9597);
  caja(8, 10, 10.9, 12.1, 16, 17.6, 'metal', 0xb7bbbd);
  caja(11, 13, 10.9, 12.1, 16, 17.6, 'metal', 0xb7bbbd);
  techo(8.3, 9.7, 16.2, 17.4, 12.11, 'metal', 0x4a4f52);
  techo(11.3, 12.7, 16.2, 17.4, 12.11, 'metal', 0x4a4f52);

  // ---------- STEEL MAST WITH BARE SIGN FRAME (left corner) ----------
  caja(0.12, 0.54, 0, 14.5, 2.4, 2.82, 'metal', 0xd4d6d7);
  for (let i = 0; i < 3; i++) caja(0.3, 0.75, 3.8 + i * 3.4, 4.0 + i * 3.4, 2.5, 2.72, 'metal', MET);
  caja(0.05, 0.2, 14.5, 14.75, -1.45, 7.0, 'metal', 0xdcdedf);
  caja(0.5, 0.65, 14.5, 14.75, -1.45, 7.0, 'metal', 0xdcdedf);
  for (let i = 0; i < 9; i++) {
    const z = -1.45 + i * 1.045;
    caja(0.05, 0.65, 14.55, 14.7, z, z + 0.09, 'metal', MET);
  }
  for (let i = 0; i < 8; i++) {
    const z = -1.4 + i * 1.17;
    caja(0.1, 0.15, 14.7, 18.05, z, z + 0.05, 'metal', MET);
    caja(0.55, 0.6, 14.7, 18.05, z, z + 0.05, 'metal', MET);
    for (let j = 0; j < 7; j++) {
      const y = 15.1 + j * 0.48;
      caja(0.1, 0.6, y, y + 0.04, z, z + 0.05, 'metal', MET);
    }
  }
  // ladder rails on the mast
  caja(0.02, 0.06, 2.5, 14.5, 2.45, 2.49, 'metal', MET);
  caja(0.02, 0.06, 2.5, 14.5, 2.73, 2.77, 'metal', MET);
  for (let i = 0; i < 20; i++) {
    const y = 2.7 + i * 0.6;
    caja(0.02, 0.14, y, y + 0.04, 2.45, 2.77, 'metal', MET);
  }
}
