export const medidas = { ancho: 20.0, fondo: 26.8, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9b9c9e, GRIS2 = 0x929396, JUNTA = 0x66686b, OSC = 0x55565a, JOSC = 0x3d3e42;
  const ALU = 0xb9c2c8, BLANCO = 0xd3d5d6, VID = 0x5e8cab, VOSC = 0x2b3a47;
  const XG0 = 5.6, XG1 = 19.0, NC = 12, DX = (XG1 - XG0) / NC, XB = XG0 + 9 * DX;
  const YB = 3.0, YG = 4.1, YT = 12.6, YP = 14.3, YR = 13.8, ZC = 1.6, ZF = 26.5, XD = 19.88;

  // ---------- main volumes ----------
  caja(0, XD, 0, YB, 0.9, ZF, 'liso', OSC);
  caja(0, XD, YB, YR, ZC, ZF, 'liso', GRIS2);
  caja(0, 20, YB, YG, 0, ZC, 'liso', GRIS);
  caja(0, 20, YT, YR, 0, ZC, 'liso', GRIS);
  caja(0, 20, YR, YP, 0, 0.35, 'liso', GRIS);
  caja(0, 0.25, YR, YP, 0.35, ZF, 'liso', GRIS2);
  caja(XD - 0.25, XD, YR, YP, 0.35, ZF, 'liso', BLANCO);
  caja(0.25, XD - 0.25, YR, YP, ZF - 0.25, ZF, 'liso', GRIS2);
  techo(0.25, XD - 0.25, 0.35, ZF - 0.25, YR + 0.015, 'concreto', 0x8b8a86);
  // underside of the overhang
  cuad([0, YB - 0.005, 0], [20, YB - 0.005, 0], [20, YB - 0.005, 0.9], [0, YB - 0.005, 0.9], 'liso', 0x77787b);

  // ---------- curtain wall ----------
  caja(XG0, XB, YG, YT, 0.12, ZC, 'liso', 0x3c5262);
  caja(XB, XG1, YG, 9.44, 0.12, ZC, 'liso', 0x3c5262);
  const filas = [4.1, 5.14, 6.22, 7.29, 8.09, 9.44, 10.42, 11.2, 12.6];
  const tonos = [0x4a7189, 0x5d8aa3, 0x608fa9, 0x5684a1, 0x6393b0, 0x5987a6, 0x6090b0, 0x4f7f9f];
  for (let j = 0; j < 8; j++) {
    const cols = j < 5 ? NC : 9;
    for (let i = 0; i < cols; i++) {
      const t = tonos[j] + (((i * 5 + j * 3) % 4) * 0x020202);
      pano('frente', XG0 + i * DX, XG0 + (i + 1) * DX, filas[j], filas[j + 1], 0.1, 'vidrio', t);
    }
  }
  for (let j = 0; j <= 8; j++) {
    const x1 = j <= 5 ? XG1 : XB;
    const y = Math.min(Math.max(filas[j], YG + 0.03), YT - 0.03);
    caja(XG0, x1, y - 0.03, y + 0.03, 0.03, 0.12, 'metal', ALU);
  }
  for (let i = 0; i <= NC; i++) {
    const x = Math.min(Math.max(XG0 + i * DX, XG0 + 0.02), XG1 - 0.02);
    caja(x - 0.02, x + 0.02, YG, i <= 9 ? YT : 9.44, 0.05, 0.12, 'metal', 0x8fa1ad);
  }

  // ---------- right pier, upper balcony ----------
  caja(XG1, 20, YG, 9.44, 0, ZC, 'liso', GRIS);
  caja(XB, 20, 9.44, 10.9, 0, ZC, 'liso', GRIS);
  caja(19.7, 20, 10.9, YT, 0, ZC, 'liso', GRIS);
  cuad([XB, YT - 0.01, 0.02], [19.7, YT - 0.01, 0.02], [19.7, YT - 0.01, ZC], [XB, YT - 0.01, ZC], 'liso', 0x7d7f82);
  ventana('frente', XB + 0.1, 19.65, 10.92, YT - 0.08, ZC, {vidrio: 0x3e5a6e, marco: ALU, nx: 4, ny: 1});
  baranda('frente', XB + 0.05, 19.7, 10.9, 0.12, {alto: 0.6, color: ALU, vidrio: 0x8fa9b5});

  // ---------- left column with three openings ----------
  const hueco = (y0, y1, a0, a1, h0, h1, d) => {
    caja(0, a0, y0, y1, 0, ZC, 'liso', GRIS);
    caja(a1, XG0, y0, y1, 0, ZC, 'liso', GRIS);
    caja(a0, a1, y0, h0, 0, ZC, 'liso', GRIS);
    caja(a0, a1, h1, y1, 0, ZC, 'liso', GRIS);
    if (d < ZC) caja(a0, a1, h0, h1, d, ZC, 'liso', 0x4a4c50);
    cuad([a0, h1 - 0.01, 0.01], [a1, h1 - 0.01, 0.01], [a1, h1 - 0.01, d], [a0, h1 - 0.01, d], 'liso', 0x77797c);
  };
  hueco(YG, 6.7, 1.85, 4.65, 4.2, 5.95, 0.3);
  hueco(6.7, 9.9, 1.15, 5.2, 7.4, 9.2, ZC);
  hueco(9.9, YT, 1.85, 4.6, 10.7, 12.4, 0.3);
  ventana('frente', 1.87, 4.63, 4.22, 5.93, 0.3, {vidrio: 0x46687f, marco: 0xcfd4d7, nx: 3, ny: 1});
  ventana('frente', 1.87, 4.58, 10.72, 12.38, 0.3, {vidrio: 0x557f9c, marco: 0xcfd4d7, nx: 3, ny: 1});
  ventana('frente', 1.2, 5.15, 7.42, 9.15, ZC, {vidrio: 0x34495a, marco: ALU, nx: 4, ny: 1});
  baranda('frente', 1.17, 5.18, 7.4, 0.12, {alto: 0.85, color: ALU, vidrio: 0x7d97a3});

  // ---------- cladding joints ----------
  const jv = (x, y0, y1) => pano('frente', x - 0.015, x + 0.015, y0, y1, -0.012, 'liso', JUNTA);
  const jh = (x0, x1, y) => pano('frente', x0, x1, y - 0.015, y + 0.015, -0.012, 'liso', JUNTA);
  for (let i = -4; i <= NC; i++) {
    const x = XG0 + i * DX;
    jv(x, YT, YP);
    jv(x, YB, YG);
  }
  jh(0, 20, YT);
  jh(0, 20, YG);
  [5.95, 7.4, 9.2, 10.7].forEach(y => {
    jh(0, 1.1, y);
    jh(5.25, XG0, y);
  });
  [[5.95, 7.4], [9.2, 10.7]].forEach(r => {
    jh(1.1, 5.25, r[0]);
    jh(1.1, 5.25, r[1]);
    [1.17, 2.28, 3.38, 4.49].forEach(x => jv(x, r[0], r[1]));
  });
  [5.2, 6.6, 8.1, 9.44].forEach(y => jh(XG1, 20, y));
  jh(XB, XG1, 9.46);
  for (let i = 10; i <= 12; i++) jv(XG0 + i * DX, 9.44, 10.9);

  // ---------- ground floor ----------
  const G = 0.9;
  const libre = x => !(x > 0.9 && x < 5.0) && !(x > 10.3 && x < 14.4);
  for (let i = 0; i <= 17; i++) {
    const x = 0.45 + i * 1.12;
    if (libre(x)) pano('frente', x - 0.015, x + 0.015, 0, YB, G - 0.012, 'liso', JOSC);
  }
  [[0, 0.9], [5.0, 10.3], [14.4, XD]].forEach(r => {
    [1.15, 2.3].forEach(y => pano('frente', r[0], r[1], y - 0.015, y + 0.015, G - 0.012, 'liso', JOSC));
  });
  // entrance
  ventana('frente', 0.95, 1.6, 0.05, 2.9, G, {vidrio: VOSC, marco: 0x3a3c40, nx: 1, ny: 2});
  caja(1.6, 2.05, 0, YB, 0.65, G, 'liso', 0x66676b);
  caja(3.75, 4.15, 0, YB, 0.65, G, 'liso', 0x66676b);
  caja(2.05, 3.75, 2.45, YB, 0.65, G, 'liso', 0x66676b);
  ventana('frente', 2.07, 3.73, 0.03, 2.43, G, {vidrio: VOSC, marco: 0x9aa0a4, nx: 2, ny: 1});
  caja(2.8, 2.84, 0.8, 1.6, 0.78, G, 'metal', 0xd0d3d5);
  caja(2.96, 3.0, 0.8, 1.6, 0.78, G, 'metal', 0xd0d3d5);
  ventana('frente', 4.17, 4.95, 0.05, 2.9, G, {vidrio: VOSC, marco: 0x3a3c40, nx: 1, ny: 2});
  aviso('frente', 1.85, 3.95, 2.56, 2.84, 0.635, 'Av Calle 116 Nº 70D 63', {fondo: 0x66676b, tinta: 0xe8e8e8});
  // high slit windows
  ventana('frente', 5.9, 8.7, 2.45, 2.85, G, {vidrio: VOSC, marco: 0x44464a, nx: 3, ny: 1});
  ventana('frente', 15.4, 18.4, 2.45, 2.85, G, {vidrio: VOSC, marco: 0x44464a, nx: 3, ny: 1});
  // garage shutter
  caja(10.4, 14.3, 0, 2.92, 0.84, G, 'metal', 0xd6d6d2);
  for (let k = 1; k < 15; k++) {
    pano('frente', 10.4, 14.3, k * 0.195 - 0.012, k * 0.195 + 0.012, 0.828, 'liso', 0xaeb0ae);
  }
  caja(10.3, 10.4, 0, YB, 0.8, G, 'metal', 0x77797c);
  caja(14.3, 14.4, 0, YB, 0.8, G, 'metal', 0x77797c);

  // ---------- right side: pale lined party wall ----------
  pano('der', ZC, ZF, YB, YP, XD + 0.015, 'liso', BLANCO);
  for (let y = 3.5; y < YP; y += 0.45) {
    pano('der', ZC, ZF, y - 0.012, y + 0.012, XD + 0.03, 'liso', 0xb2b5b7);
  }

  // ---------- back ----------
  rejilla(0.8, 19.1, 4.0, 13.3, 5, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.5, y1 - 0.4, ZF, {vidrio: 0x4d6d82, marco: ALU, nx: 3, ny: 1});
  }, {margenX: 0.4, margenY: 0.1});
  [YG, 7.1, 10.2].forEach(y => pano('fondo', 0, XD, y - 0.02, y + 0.02, ZF + 0.012, 'liso', JUNTA));
  caja(3, 4.2, 0, 2.3, ZF, ZF + 0.06, 'metal', 0x77797c);
  ventana('fondo', 7, 11, 1.2, 2.5, ZF, {vidrio: VOSC, marco: 0x77797c, nx: 4, ny: 1});

  // ---------- rooftop pavilion with curved canopy ----------
  const Z0 = 2.4, Z1 = 7.2, ZP = 3.6, CAN = 0x8d9194;
  const xs = [7.5, 8.5, 9.5, 10.5, 11.5, 12.5, 13.5];
  const ys = [16.18, 16.36, 16.4, 16.33, 16.16, 15.9, 15.55];
  const caida = z => (z - Z0) * 0.13;
  caja(8.5, 12.5, YR, 15.2, ZP, 6.8, 'liso', 0x7b7e82);
  for (let i = 0; i < 6; i++) {
    const a = xs[i], b = xs[i + 1], ya = ys[i], yb = ys[i + 1];
    const ab = i === 0 ? a - 0.8 : a;
    const c = caida(Z1);
    cuad([a, ya + 0.12, Z0], [b, yb + 0.12, Z0], [b, yb + 0.12 - c, Z1], [ab, ya + 0.12 - c, Z1], 'metal', 0xa3a7aa);
    cuad([a, ya, Z0], [b, yb, Z0], [b, yb - c, Z1], [ab, ya - c, Z1], 'metal', CAN);
    cuad([a, ya, Z0], [b, yb, Z0], [b, yb + 0.12, Z0], [a, ya + 0.12, Z0], 'metal', 0x6f7478);
    cuad([ab, ya - c, Z1], [b, yb - c, Z1], [b, yb + 0.12 - c, Z1], [ab, ya + 0.12 - c, Z1], 'metal', 0x6f7478);
    // ribs under the canopy
    cuad([b, yb, Z0], [b, yb - 0.16, Z0 + 0.15], [b, yb - 0.16 - c, Z1], [b, yb - c, Z1], 'metal', 0x5d6266);
    if (i > 0 && i < 5) {
      const d = caida(ZP), e = caida(6.8);
      cuad([a, YR + 0.5, ZP - 0.02], [b, YR + 0.5, ZP - 0.02], [b, yb - d, ZP - 0.02], [a, ya - d, ZP - 0.02], 'vidrio', 0x4f7f9f);
      cuad([a, 15.2, 6.8], [b, 15.2, 6.8], [b, yb - e, 6.8], [a, ya - e, 6.8], 'vidrio', 0x4f7f9f);
    }
    if (i < 5) caja(b - 0.04, b + 0.04, YR, yb - caida(ZP), ZP - 0.08, ZP, 'metal', ALU);
  }
  {
    const c = caida(Z1), d = caida(ZP), e = caida(6.8);
    cuad([7.5, 16.18, Z0], [6.7, 16.18 - c, Z1], [6.7, 16.3 - c, Z1], [7.5, 16.3, Z0], 'metal', 0x6f7478);
    cuad([13.5, 15.55, Z0], [13.5, 15.55 - c, Z1], [13.5, 15.67 - c, Z1], [13.5, 15.67, Z0], 'metal', 0x6f7478);
    cuad([8.48, YR + 0.5, ZP], [8.48, YR + 0.5, 6.8], [8.48, 16.36 - e, 6.8], [8.48, 16.36 - d, ZP], 'vidrio', 0x4f7f9f);
    cuad([12.52, YR + 0.5, ZP], [12.52, YR + 0.5, 6.8], [12.52, 15.9 - e, 6.8], [12.52, 15.9 - d, ZP], 'vidrio', 0x4f7f9f);
  }
  // other rooftop volumes
  caja(2.6, 5.6, YR, 14.65, 2.6, 6.0, 'liso', 0xc4c6c6);
  caja(14.5, 18, YR, 15.3, 17, 21, 'liso', 0xb0b2b3);
  caja(4, 5.6, YR, 14.8, 14, 15.4, 'metal', 0xb8bbbb);
  caja(6.4, 8, YR, 14.8, 14, 15.4, 'metal', 0xb8bbbb);
}
