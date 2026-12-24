export const medidas = { ancho: 9.4, fondo: 35.7, alto: 29 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xb39c84, CON2 = 0xab947c, JUNTA = 0x85735f, GRIS = 0x77756f;
  const NEGRO = 0x191b1e, MARCO = 0x25282c, VID = 0x465260, VOSC = 0x1f252b, VALTO = 0x5d6b7c;
  const XL = 0.08, ZF = 0.3, ZM = 26.9, ZB = 35.1;
  // oblique right side and back of the lot, slightly inset
  const xr = z => z <= ZM ? 8.42 + 0.9 * (z - 0.3) / 26.6 : 9.32 - 0.6 * (z - ZM) / (ZB - ZM);
  const zb = x => 35.6 - 0.5 * x / 8.72;

  function muros(y0, y1, zf, mat, col, frente) {
    if (frente) pano('frente', XL, xr(zf), y0, y1, zf, mat, col);
    pano('izq', zf, zb(XL), y0, y1, XL, mat, col);
    cuad([xr(zf), y0, zf], [xr(ZM), y0, ZM], [xr(ZM), y1, ZM], [xr(zf), y1, zf], mat, col);
    cuad([xr(ZM), y0, ZM], [xr(ZB), y0, ZB], [xr(ZB), y1, ZB], [xr(ZM), y1, ZM], mat, col);
    cuad([XL, y0, zb(XL)], [xr(ZB), y0, ZB], [xr(ZB), y1, ZB], [XL, y1, zb(XL)], mat, col);
  }
  function tapa(y, zf, mat, col) {
    cuad([XL, y, zf], [xr(zf), y, zf], [xr(ZM), y, ZM], [XL, y, ZM], mat, col);
    cuad([XL, y, ZM], [xr(ZM), y, ZM], [xr(ZB), y, ZB], [XL, y, zb(XL)], mat, col);
  }
  function panoDer(z0, z1, y0, y1, d, mat, col) {
    cuad([xr(z0) + d, y0, z0], [xr(z1) + d, y0, z1], [xr(z1) + d, y1, z1], [xr(z0) + d, y1, z0], mat, col);
  }
  function panoFondo(x0, x1, y0, y1, d, mat, col) {
    cuad([x0, y0, zb(x0) + d], [x1, y0, zb(x1) + d], [x1, y1, zb(x1) + d], [x0, y1, zb(x0) + d], mat, col);
  }

  // ---------- volumes ----------
  const Y1 = 4.0, Y2 = 8.7, YT = 13.2, YU = 15.0, YR = 26.1, YP = 26.7;
  const ZG = 1.6, ZR = 3.4, ZU = 1.4;
  muros(0, Y1, ZG, 'concreto', 0x6b645b, true);
  muros(Y1, YT, ZF, 'concreto', CON, true);
  tapa(YT, ZF, 'concreto', 0x8a8780);
  muros(YT, YU, ZR, 'liso', 0x3a332d, true);
  muros(YU, YR, ZU, 'concreto', CON2, true);
  tapa(YR, ZU, 'concreto', 0x7d7b76);
  // dark soffits
  cuad([XL, Y1, ZF], [xr(ZF), Y1, ZF], [xr(ZG), Y1, ZG], [XL, Y1, ZG], 'liso', 0x24211f);
  cuad([XL, YU, ZU], [xr(ZU), YU, ZU], [xr(ZR), YU, ZR], [XL, YU, ZR], 'liso', 0x4a392c);

  // ---------- recessed ground floor ----------
  const gx1 = xr(ZG) - 0.05, gn = 6, gw = (gx1 - 0.15) / gn;
  for (let i = 0; i < gn; i++) {
    const a = 0.15 + i * gw;
    ventana('frente', a, a + gw, 0.12, 2.75, ZG, { vidrio: VOSC, marco: NEGRO, grosor: 0.05 });
    ventana('frente', a, a + gw, 2.75, 3.95, ZG, { vidrio: VOSC, marco: NEGRO, grosor: 0.05 });
  }
  // glazed double door
  caja(4.18, 5.62, 2.3, 2.4, ZG - 0.12, ZG, 'metal', 0x4b4f53);
  caja(4.84, 4.88, 0.8, 1.5, ZG - 0.13, ZG, 'metal', 0xa5a8aa);
  caja(4.96, 5.0, 0.8, 1.5, ZG - 0.13, ZG, 'metal', 0xa5a8aa);
  // concrete columns
  caja(7.1, 7.65, 0, Y1, 0.7, 1.2, 'concreto', 0x8d8579);
  caja(0.12, 0.5, 0, Y1, 0.7, 1.2, 'concreto', 0x59534b);

  // ---------- horizontal glazed strip: three rows ----------
  const bx0 = 0.1, bx1 = 8.4, bn = 6, bw = (bx1 - bx0) / bn;
  const filas = [4.15, 5.4, 6.7, 8.62];
  for (let i = 0; i < bn; i++) {
    for (let j = 0; j < 3; j++) {
      ventana('frente', bx0 + i * bw, bx0 + (i + 1) * bw, filas[j], filas[j + 1], ZF,
        { vidrio: j === 0 ? 0x303840 : VID, marco: MARCO, grosor: 0.045, saliente: 0.05 });
    }
  }
  caja(XL, 8.42, 3.88, 4.15, ZF - 0.12, ZF + 0.1, 'metal', NEGRO);
  caja(XL, 8.42, 8.6, 8.74, ZF - 0.12, ZF + 0.02, 'metal', NEGRO);

  // ---------- big concrete band with bent, sloping top ----------
  pano('frente', XL, 8.42, 11.1, 11.14, ZF - 0.012, 'liso', JUNTA);
  const borde = [[XL, 15.6], [1.9, 15.45], [7.3, 13.85], [8.42, 13.6]];
  const zi = ZF + 0.3;
  for (let k = 0; k < borde.length - 1; k++) {
    const [xa, ya] = borde[k], [xb, yb] = borde[k + 1];
    cuad([xa, YT, ZF], [xb, YT, ZF], [xb, yb, ZF], [xa, ya, ZF], 'concreto', CON);
    cuad([xa, YT, zi], [xb, YT, zi], [xb, yb, zi], [xa, ya, zi], 'concreto', CON2);
    cuad([xa, ya, ZF], [xb, yb, ZF], [xb, yb, zi], [xa, ya, zi], 'metal', 0x4b4f53);
    // dark profile, glass balustrade and handrail follow the slope
    const zg = ZF - 0.05;
    const tira = (d0, d1, z, m, c) =>
      cuad([xa, ya + d0, z], [xb, yb + d0, z], [xb, yb + d1, z], [xa, ya + d1, z], m, c);
    tira(-0.16, 0.0, zg - 0.02, 'metal', NEGRO);
    cuad([xa, ya, zg - 0.02], [xb, yb, zg - 0.02], [xb, yb, ZF], [xa, ya, ZF], 'metal', NEGRO);
    tira(-0.02, 0.9, zg, 'vidrio', 0x9fb2b8);
    tira(0.87, 0.93, zg - 0.015, 'metal', 0x8d979b);
    const n = Math.max(1, Math.round((xb - xa) / 1.2));
    for (let i = 0; i < n; i++) {
      const t = i / n, x = xa + (xb - xa) * t, y = ya + (yb - ya) * t;
      pano('frente', x, x + 0.03, y - 0.05, y + 0.88, zg - 0.012, 'metal', 0x748086);
    }
  }
  // side returns of the terrace
  pano('izq', ZF, ZR, YT, 15.6, XL, 'concreto', CON);
  pano('der', ZF, zi, YT, 13.6, 8.42, 'concreto', CON);
  cuad([xr(zi), YT, zi], [xr(ZR), YT, ZR], [xr(ZR), 13.6, ZR], [xr(zi), 13.6, zi], 'concreto', CON);
  cuad([xr(ZF), 13.6, ZF], [xr(ZR), 13.6, ZR], [xr(ZR), 14.5, ZR], [xr(ZF), 14.5, ZF], 'vidrio', 0x9fb2b8);
  // dark glass at the back of the terrace
  ventana('frente', 0.3, 8.3, YT + 0.05, YU - 0.05, ZR, { vidrio: VOSC, marco: NEGRO, nx: 6, ny: 1 });

  // weather streaks below the parapet
  pano('frente', 1.5, 1.6, 14.35, 15.3, ZF - 0.01, 'liso', 0x7d6b59);
  pano('frente', 1.68, 1.73, 14.7, 15.3, ZF - 0.01, 'liso', 0x8a7763);
  pano('frente', 7.75, 7.84, 11.9, 13.55, ZF - 0.01, 'liso', 0x7d6b59);
  pano('frente', 7.98, 8.03, 12.5, 13.5, ZF - 0.01, 'liso', 0x8a7763);

  // ---------- upper volume: large curtain window ----------
  const ux0 = 0.12, ux1 = 7.2, un = 6, uw = (ux1 - ux0) / un;
  const uf = [15.05, 16.2, 17.35, 20.2, 22.4];
  for (let i = 0; i < un; i++) {
    for (let j = 0; j < 4; j++) {
      ventana('frente', ux0 + i * uw, ux0 + (i + 1) * uw, uf[j], uf[j + 1], ZU,
        { vidrio: VALTO, marco: 0x343a41, grosor: 0.04, saliente: 0.05 });
    }
  }
  // black louvre over the window
  caja(ux0, ux1, 22.4, 22.68, ZU - 0.08, ZU + 0.02, 'metal', NEGRO);
  for (let i = 0; i < 3; i++) {
    pano('frente', ux0, ux1, 22.45 + i * 0.075, 22.48 + i * 0.075, ZU - 0.09, 'metal', 0x4a4d50);
  }
  // panel joints in the concrete
  pano('frente', ux1, xr(ZU), 22.52, 22.56, ZU - 0.012, 'liso', JUNTA);
  pano('frente', ux1, xr(ZU), 18.7, 18.74, ZU - 0.012, 'liso', JUNTA);
  for (let i = 1; i < 4; i++) {
    pano('frente', i * 2.1, i * 2.1 + 0.03, 22.7, YP - 0.1, ZU - 0.012, 'liso', JUNTA);
  }

  // ---------- roof parapet, coping and penthouse ----------
  muros(YR, YP, ZU, 'concreto', CON2, true);
  pano('fondo', XL, xr(ZU), YR, YP, ZU + 0.25, 'concreto', CON2);
  caja(XL, xr(ZU), YP - 0.02, YP + 0.08, ZU - 0.05, ZU + 0.27, 'metal', 0x3c3f43);
  caja(XL, XL + 0.22, YP - 0.02, YP + 0.08, ZU + 0.27, 35.3, 'metal', 0x3c3f43);
  cuad([xr(ZU) - 0.22, YP + 0.02, ZU + 0.27], [xr(ZU), YP + 0.02, ZU + 0.27], [xr(ZM), YP + 0.02, ZM], [xr(ZM) - 0.22, YP + 0.02, ZM], 'metal', 0x3c3f43);
  caja(0.3, 4.6, YR, 28.9, 6, 16, 'concreto', GRIS);
  caja(0.25, 4.65, 28.88, 29, 5.95, 16.05, 'metal', 0x45474a);
  pano('der', 9, 9.95, YR, 28.2, 4.62, 'metal', 0x4b4f53);
  caja(5.4, 7.4, YR, 27.3, 20, 23, 'metal', 0x92969a);
  caja(2, 3.6, YR, 27.1, 25, 27, 'metal', 0x92969a);

  // ---------- left side: mostly blank concrete, a few openings ----------
  for (const y of [4.0, 8.7, 11.1, 18.7, 22.5]) {
    pano('izq', y > 15 ? ZU : ZF, 35.4, y, y + 0.04, XL - 0.012, 'liso', JUNTA);
  }
  for (const z of [6, 12, 18, 24, 30]) {
    pano('izq', z, z + 0.04, 0, YP - 0.05, XL - 0.012, 'liso', JUNTA);
  }
  for (const z of [13, 25]) {
    ventana('izq', z, z + 4, 16.6, 21.6, XL, { vidrio: VALTO, marco: MARCO, nx: 4, ny: 2 });
  }

  // ---------- oblique right side ----------
  for (const y of [4.0, 8.7, 11.1, 18.7, 22.5]) {
    panoDer(y > 15 ? ZU : 1.7, ZM, y, y + 0.04, 0.012, 'liso', JUNTA);
  }
  for (const z of [5, 11, 17, 23]) panoDer(z, z + 0.04, 0, YP - 0.05, 0.012, 'liso', JUNTA);
  function ventanaDer(z0, z1, y0, y1, n, m) {
    panoDer(z0, z1, y0, y1, 0.02, 'metal', MARCO);
    const dz = (z1 - z0) / n, dy = (y1 - y0) / m;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      panoDer(z0 + i * dz + 0.04, z0 + (i + 1) * dz - 0.04, y0 + j * dy + 0.04, y0 + (j + 1) * dy - 0.04, 0.045, 'vidrio', VALTO);
    }
  }
  ventanaDer(6, 10, 16.4, 21.4, 4, 3);
  ventanaDer(18, 22, 16.4, 21.4, 4, 3);
  ventanaDer(6, 22, 5.2, 8.5, 12, 2);

  // ---------- back ----------
  function ventanaFondo(x0, x1, y0, y1, n, m) {
    panoFondo(x0, x1, y0, y1, 0.02, 'metal', MARCO);
    const dx = (x1 - x0) / n, dy = (y1 - y0) / m;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      panoFondo(x0 + i * dx + 0.04, x0 + (i + 1) * dx - 0.04, y0 + j * dy + 0.04, y0 + (j + 1) * dy - 0.04, 0.045, 'vidrio', VID);
    }
  }
  ventanaFondo(0.8, 8.0, 5.0, 8.4, 6, 2);
  ventanaFondo(0.8, 8.0, 10.0, 12.6, 6, 2);
  ventanaFondo(1.6, 7.2, 16.4, 21.8, 5, 3);
  panoFondo(3.4, 5.4, 0, 2.6, 0.03, 'metal', 0x4b4f53);
  for (const y of [4.0, 9.2, 14.2, 22.5]) panoFondo(0.1, 8.68, y, y + 0.04, 0.012, 'liso', JUNTA);
}
