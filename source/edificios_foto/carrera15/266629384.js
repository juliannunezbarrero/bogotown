export const medidas = { ancho: 19.3, fondo: 29.0, alto: 32.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0.1, R = 19.2, B = 28.9;      // side and back planes
  const XF = 6.0, ZF = 0.95, ZL = 0.35;   // the facade folds inward at XF
  const ZC = 1.0;                         // front of the solid cores
  const ZG = 2.3;                         // recessed ground-floor glazing plane
  const NEGRO = 0x25282b, PIEDRA = 0x6c6c71, PIEDRA_OSC = 0x44464b, SOFITO = 0xb5aaa2;
  const MARCO = 0x2f3638;

  const zf = x => x <= XF ? ZL + (ZF - ZL) * (x - L) / (XF - L)
                          : ZF * (R - x) / (R - XF);

  // vertical strip following the folded facade
  const piel = (x0, x1, y0, y1, off, mat, col) => {
    if (x0 < XF - 1e-6 && x1 > XF + 1e-6) {
      piel(x0, XF, y0, y1, off, mat, col);
      piel(XF, x1, y0, y1, off, mat, col);
      return;
    }
    const a = zf(x0) + off, b = zf(x1) + off;
    cuad([x0, y0, a], [x1, y0, b], [x1, y1, b], [x0, y1, a], mat, col);
  };
  // horizontal surface from the folded facade back to depth zb
  const plano = (y, zb, mat, col) => {
    cuad([L, y, zf(L)], [XF, y, ZF], [XF, y, zb], [L, y, zb], mat, col);
    cuad([XF, y, ZF], [R, y, zf(R)], [R, y, zb], [XF, y, zb], mat, col);
  };
  // side returns between the folded skin and the core
  const retorno = (y0, y1, mat, col) => {
    for (const x of [L, R]) {
      const z = zf(x);
      cuad([x, y0, z], [x, y0, ZC], [x, y1, ZC], [x, y1, z], mat, col);
    }
  };
  // subdivisions which respect the fold
  const cortes = (nIzq, nDer) => {
    const c = [];
    for (let i = 0; i < nIzq; i++) c.push(L + (XF - L) * i / nIzq);
    for (let i = 0; i <= nDer; i++) c.push(XF + (R - XF) * i / nDer);
    return c;
  };
  const cPiedra = cortes(6, 14), cVidrio = cortes(4, 8);

  // ---------- SOLID VOLUMES ----------
  caja(L, R, 0, 7, ZG, B, 'liso', PIEDRA_OSC);
  caja(L, R, 7, 18.7, ZC, B, 'concreto', PIEDRA);
  caja(0.8, 18.5, 18.7, 19.7, 2.0, 28.2, 'liso', NEGRO);
  caja(L, R, 19.7, 30.2, ZC, B, 'vidrio', 0x2f656a);

  // ---------- GROUND FLOORS ----------
  caja(L, R, 0, 0.15, 0.6, ZG, 'concreto', 0xa59c92);
  const bays = [L, 1.9, 4.1, 6.1, 8.1, 10.3, 12.3, 14.3, 15.1, 17.6];
  const bajos = [0x8fa0a2, 0x5d6f73, 0xa9b4b4, 0x39474c, 0xb4bdbc, 0x7f8d8f, 0x8c9b9c, 0x55656a, 0x262d30];
  const altos = [0xa3adad, 0x55646a, 0x98a4a5, 0x7b898c, 0x46565d, 0x6d8290, 0x526771, 0x5e727b, 0x4b5b62];
  for (let i = 0; i < 9; i++) {
    const a = bays[i], b = bays[i + 1];
    const puerta = i === 3 || i === 6 || i === 8 || i === 0;
    ventana('frente', a, b, 0.15, 2.9, ZG, {vidrio: bajos[i], marco: MARCO, grosor: 0.06, nx: puerta ? 2 : 1, ny: 1});
    pano('frente', a, b, 3.45, 4.65, ZG - 0.03, 'liso', i % 2 ? 0xd3d9d6 : 0xdde1de);
    ventana('frente', a, b, 4.68, 6.7, ZG, {vidrio: altos[i], marco: MARCO, grosor: 0.06, nx: 1, ny: 1});
  }
  for (let i = 0; i < bays.length; i++) {
    const x = bays[i];
    const a = i === 0 ? x : x - 0.035;
    caja(a, a + 0.07, 0.15, 6.75, ZG - 0.12, ZG, 'metal', MARCO);
  }
  // louvre strip between the shopfront and the sign band
  pano('frente', L, 17.6, 2.9, 3.45, ZG - 0.02, 'metal', 0x50575a);
  for (let k = 0; k < 5; k++) {
    const y = 2.93 + k * 0.105;
    caja(L, 17.6, y, y + 0.05, ZG - 0.1, ZG, 'metal', 0x747b7d);
  }
  caja(L, 17.6, 4.62, 4.7, ZG - 0.1, ZG, 'metal', MARCO);
  caja(L, 17.6, 6.7, 7, ZG - 0.1, ZG, 'metal', 0x3a3e41);

  // frosted band and automatic door
  pano('frente', 4.2, 6.0, 0.8, 1.5, ZG - 0.075, 'liso', 0x89979a);
  pano('frente', 8.2, 10.2, 1.1, 2.7, ZG - 0.075, 'liso', 0xc6cdcc);
  aviso('frente', 12.4, 14.2, 1.45, 1.68, ZG - 0.08, 'PUERTA AUTOMATICA', {fondo: 0x8c9b9c, tinta: 0x22282b});

  // logos
  aviso('frente', 4.75, 6.0, 3.6, 4.5, ZG - 0.13, 'ar', {fondo: 0xdde1de, tinta: 0xd8262f});
  aviso('frente', 6.2, 8.0, 3.75, 4.35, ZG - 0.13, 'centro de servicio al cliente', {fondo: 0xd3d9d6, tinta: 0x34383a});
  aviso('frente', 15.18, 17.5, 3.82, 4.55, ZG - 0.13, 'Juan Valdez', {fondo: 0xdde1de, tinta: 0xb51f2c});
  aviso('frente', 16.7, 17.5, 3.55, 3.8, ZG - 0.13, 'CAFÉ', {fondo: 0xdde1de, tinta: 0xb51f2c});

  // dark stone pier at the right end
  caja(17.6, R, 0, 7, 1.9, ZG, 'liso', 0x4b4d53);
  for (let k = 1; k < 7; k++) pano('frente', 17.6, R, k, k + 0.025, 1.885, 'liso', NEGRO);
  pano('frente', 18.4, 18.425, 0, 7, 1.885, 'liso', NEGRO);

  // pale soffit below the overhang
  plano(7, ZG, 'liso', SOFITO);

  // ---------- STONE AND GLASS BANDS ----------
  const piedra = [[7, 8.8], [10.5, 12.1], [13.8, 15.4], [17.1, 18.7]];
  const vanos = [[8.8, 10.5], [12.1, 13.8], [15.4, 17.1]];
  const grises = [0x6c6c71, 0x737378, 0x66666b, 0x707075, 0x69696f];
  piedra.forEach(([y0, y1], j) => {
    for (let i = 0; i < cPiedra.length - 1; i++) {
      piel(cPiedra[i], cPiedra[i + 1], y0, y1, 0, 'liso', grises[(i * 3 + j * 2) % 5]);
      if (i > 0) piel(cPiedra[i] - 0.012, cPiedra[i] + 0.012, y0, y1, -0.012, 'liso', 0x4a4a4f);
    }
    piel(L, R, y0, y0 + 0.06, -0.015, 'metal', 0x3b3d41);
    retorno(y0, y1, 'liso', PIEDRA);
    plano(y1, ZC, 'liso', 0x5b5b60);
    if (j > 0) plano(y0, ZC, 'liso', 0x4c4c50);
  });
  const verdes = [0x3e7076, 0x5a8d8e, 0x2f5c69, 0x4a7f83, 0x67999a, 0x376671];
  vanos.forEach(([y0, y1], j) => {
    for (let i = 0; i < cVidrio.length - 1; i++) {
      piel(cVidrio[i], cVidrio[i + 1], y0, y1, 0.05, 'vidrio', verdes[(i * 5 + j * 2 + (i >> 1)) % 6]);
    }
    for (let i = 0; i < cVidrio.length; i++) {
      const x = cVidrio[i];
      piel(Math.max(L, x - 0.025), Math.min(R, x + 0.025), y0, y1, 0.03, 'metal', 0x24383c);
    }
    piel(L, R, y0, y0 + 0.06, 0.028, 'metal', 0x24383c);
    piel(L, R, y1 - 0.06, y1, 0.028, 'metal', 0x24383c);
    retorno(y0, y1, 'vidrio', 0x3e7076);
  });

  // ---------- UPPER GLASS BOX ----------
  const filas = [19.7, 20.7, 23.1, 24.1, 26.5, 27.5, 29.9, 31.4];
  const cristal = [0x2f686c, 0x35716f, 0x2b6067, 0x3a7776];
  const antepecho = [0x417b79, 0x3b7473];
  for (let j = 0; j < filas.length - 1; j++) {
    for (let i = 0; i < cVidrio.length - 1; i++) {
      const col = j % 2 === 0 ? antepecho[(i + j / 2) % 2] : cristal[(i * 3 + j) % 4];
      piel(cVidrio[i], cVidrio[i + 1], filas[j], filas[j + 1], 0, 'vidrio', col);
    }
    if (j > 0) piel(L, R, filas[j] - 0.02, filas[j] + 0.02, -0.015, 'metal', 0x1f4447);
  }
  for (let i = 0; i < cVidrio.length; i++) {
    const x = cVidrio[i];
    piel(Math.max(L, x - 0.02), Math.min(R, x + 0.02), 19.7, 31.4, -0.017, 'metal', 0x25494c);
  }
  piel(L, R, 19.7, 19.85, -0.02, 'metal', 0x23383b);
  piel(L, R, 31.3, 31.4, -0.02, 'metal', 0x38575a);
  retorno(19.7, 31.4, 'vidrio', 0x2f686c);
  // underside above the shadow gap
  plano(19.7, ZC, 'liso', 0x3d4245);
  cuad([L, 19.7, ZC], [R, 19.7, ZC], [R, 19.7, B], [L, 19.7, B], 'liso', 0x3d4245);

  // glass parapet on the sides and back
  cuad([L, 30.2, ZC], [L, 30.2, B], [L, 31.4, B], [L, 31.4, ZC], 'vidrio', 0x35716f);
  cuad([R, 30.2, ZC], [R, 30.2, B], [R, 31.4, B], [R, 31.4, ZC], 'vidrio', 0x35716f);
  cuad([L, 30.2, B], [R, 30.2, B], [R, 31.4, B], [L, 31.4, B], 'vidrio', 0x35716f);

  // curtain wall grid on the sides and back
  for (const [cara, p] of [['izq', L - 0.02], ['der', R + 0.02]]) {
    const z0 = cara === 'izq' ? ZL : 0;
    for (let j = 1; j < filas.length - 1; j++) pano(cara, z0, B, filas[j] - 0.025, filas[j] + 0.025, p, 'metal', 0x1f4447);
    for (let k = 0; k <= 17; k++) {
      const z = ZC + (B - ZC - 0.05) * k / 17;
      pano(cara, z, z + 0.05, 19.7, 31.4, p, 'metal', 0x25494c);
    }
    pano(cara, z0, B, 19.7, 19.85, p, 'metal', 0x23383b);
    pano(cara, z0, B, 31.3, 31.4, p, 'metal', 0x38575a);
  }
  for (let j = 1; j < filas.length - 1; j++) pano('fondo', L, R, filas[j] - 0.025, filas[j] + 0.025, B + 0.02, 'metal', 0x1f4447);
  for (let k = 0; k <= 12; k++) {
    const x = L + (R - L - 0.05) * k / 12;
    pano('fondo', x, x + 0.05, 19.7, 31.4, B + 0.02, 'metal', 0x25494c);
  }

  // green rooftop-level logo on the left wing
  aviso('frente', 0.6, 2.8, 27.9, 29.3, 0.36, 'PayU', {fondo: 0x2f686c, tinta: 0x62e04a});

  // ---------- SIDES AND BACK, LOWER BODY ----------
  for (const [cara, p] of [['izq', L], ['der', R]]) {
    for (const [y0, y1] of vanos) {
      rejilla(2, 27.8, y0, y1, 7, 1, (a, b, c, d) => {
        ventana(cara, a, b, c, d, p, {vidrio: 0x355f69, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});
      }, {margenX: 0.2, margenY: 0});
    }
    const q = cara === 'izq' ? p - 0.02 : p + 0.02;
    for (const [y0] of piedra) pano(cara, ZC, B, y0, y0 + 0.05, q, 'liso', 0x3b3d41);
    // dark service louvres
    for (let k = 0; k < 16; k++) {
      const y = 0.3 + k * 0.4;
      pano(cara, 3, 11, y, y + 0.2, q, 'metal', 0x2a2d31);
    }
  }
  for (const [y0, y1] of vanos) {
    rejilla(L, R, y0, y1, 6, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, B, {vidrio: 0x416f75, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});
    }, {margenX: 0.05, margenY: 0});
  }
  rejilla(L, R, 4.6, 6.5, 6, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, B, {vidrio: 0x4c6469, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.15, margenY: 0});
  rejilla(L, R, 0.2, 3, 6, 1, (a, b, c, d, i) => {
    if (i === 2) pano('fondo', a, b, 0, d, B + 0.03, 'metal', 0x5a6063);
    else ventana('fondo', a, b, i === 4 ? c : 1, d, B, {vidrio: 0x4c6469, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.25, margenY: 0});

  // ---------- ROOF ----------
  plano(30.21, ZC, 'concreto', 0x8d8d8a);
  techo(L, R, ZC, B, 30.22, 'concreto', 0x8d8d8a);
  caja(6.5, 13, 30.2, 32.4, 13, 20, 'concreto', 0x85878a);
  pano('frente', 7.2, 8.2, 30.25, 32.1, 12.97, 'metal', 0x4c5255);
  for (let k = 0; k < 5; k++) pano('frente', 9, 12.4, 30.7 + k * 0.28, 30.84 + k * 0.28, 12.97, 'metal', 0x565c5f);
  for (let k = 0; k < 3; k++) {
    caja(3 + k * 5, 5.2 + k * 5, 30.2, 31.3, 23, 25, 'metal', 0x9a9fa1);
    techo(3.4 + k * 5, 4.8 + k * 5, 23.3, 24.7, 31.32, 'metal', 0x3a3f42);
  }
}
