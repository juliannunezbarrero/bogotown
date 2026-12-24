export const medidas = { ancho: 17.7, fondo: 23.4, alto: 28.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0x3f4246, PIEDRA2 = 0x34373a, MURO = 0x91918c, CONC = 0x8e8c85;
  const VID = 0x8fa3b3, VIDOSC = 0x3c4850, MARCO = 0x1d2023, BLANCO = 0xe2e1dc;
  const X0 = 2.04, XG = 2.8, XF = 17.3, XB = 17.55, XR = 15.5, XRB = 15.68;
  const ZG = 0.35, ZB = 0.05, ZM = 7, ZF = 23.1;
  const paso = (XF - XG) / 9;
  const XBANDA = XG + 2 * paso, XT = XG + 4 * paso;

  // ---- Massing ----
  caja(X0, XF, 0, 4.4, 1.6, ZM, 'concreto', MURO);
  caja(X0, XF, 4.4, 15.4, ZG, ZM, 'concreto', MURO);
  caja(X0, XT, 15.4, 18.1, ZG, ZM, 'concreto', MURO);
  caja(XT, XF, 15.4, 18.1, 3.2, ZM, 'concreto', PIEDRA);
  caja(X0, XF, 18.1, 25.6, ZG, ZM, 'concreto', MURO);
  caja(X0, XR, 0, 25.6, ZM, ZF, 'concreto', MURO);
  // low side strip against the neighbour
  caja(0.02, X0, 0, 11, 2.25, ZF, 'concreto', MURO);
  // dark stone frame at the left edge of the facade
  caja(2.0, XG, 0, 25.52, ZB, 2.2, 'liso', PIEDRA);
  for (let y = 1.5; y < 25; y += 1.5) {
    caja(2.0, XG, y, y + 0.03, ZB - 0.01, ZB + 0.02, 'liso', PIEDRA2);
  }

  // ---- Dark stone bands wrapping the right corner ----
  const bandas = [[4.3, 5.3], [7.6, 8.8], [11.0, 12.1], [14.4, 15.5], [18.0, 19.0]];
  bandas.forEach(([a, b], i) => {
    const xi = i === 0 ? XG : XBANDA;
    caja(xi, XB, a, b, ZB, 6.98, 'liso', PIEDRA);
    caja(xi, XB, (a + b) / 2 - 0.015, (a + b) / 2 + 0.015, ZB - 0.01, 6.9, 'liso', PIEDRA2);
    caja(XR - 0.1, XRB, a, b, 6.98, ZF, 'liso', PIEDRA);
  });
  caja(XG, XB, 25.0, 25.52, ZB, 6.98, 'liso', PIEDRA);
  caja(XR - 0.1, XRB, 25.0, 25.52, 6.98, ZF, 'liso', PIEDRA);

  // ---- Main facade glazing ----
  const op = (nx, ny) => ({ vidrio: VID, marco: MARCO, grosor: 0.07, nx, ny });
  const lineaF = (a, b, y) => caja(a, b, y - 0.03, y + 0.03, ZG - 0.09, ZG + 0.02, 'metal', MARCO);
  // continuous vertical strip, two bays wide
  ventana('frente', XG, XBANDA, 5.3, 19.0, ZG, op(2, 1));
  [18.9, 18.5, 18.0, 17.5, 15.6, 15.2, 14.4, 13.9, 12.1, 11.7, 11.0, 10.5, 8.8, 8.4, 7.6, 7.1, 5.75]
    .forEach(y => lineaF(XG, XBANDA, y));
  // two top storeys: nine bays
  ventana('frente', XG, XF, 19.0, 25.0, ZG, op(9, 1));
  [22.75, 22.4, 21.5, 21.15, 19.4].forEach(y => lineaF(XG, XF, y));
  // storeys between bands
  const pisos = [[5.3, 7.6], [8.8, 11.0], [12.1, 14.4]];
  pisos.forEach(([a, b]) => {
    ventana('frente', XBANDA, XF, a, b, ZG, op(7, 1));
    lineaF(XBANDA, XF, a + 0.4);
  });
  // glazed part beside the terrace
  ventana('frente', XBANDA, XT, 15.5, 18.0, ZG, op(2, 1));
  lineaF(XBANDA, XT, 15.9);
  lineaF(XBANDA, XT, 17.5);
  // opening sashes
  [[1, 24.72], [5, 24.72], [7, 22.8], [3, 21.2]].forEach(([i, y]) => {
    caja(XG + i * paso + 0.05, XG + (i + 1) * paso - 0.05, y, y + 0.2, ZG - 0.12, ZG + 0.02, 'metal', MARCO);
  });

  // ---- Corner terrace ----
  ventana('frente', XT + 0.1, XF, 15.5, 17.9, 3.2, { vidrio: VIDOSC, marco: MARCO, nx: 5, ny: 1 });
  ventana('der', 0.5, 3.1, 15.5, 17.9, XT, { vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 1 });
  caja(XT, XB - 0.03, 17.86, 18.02, ZB + 0.02, 3.25, 'liso', BLANCO);
  baranda('frente', XT, XB - 0.07, 15.5, 0.14, { alto: 0.95, color: 0x2a2d30, cada: 0.8 });
  baranda('der', 0.14, 3.2, 15.5, XB - 0.09, { alto: 0.95, color: 0x2a2d30, cada: 0.8 });
  for (let i = 0; i < 5; i++) {
    const x = XT + 0.5 + i * 1.55;
    caja(x, x + 0.85, 15.48, 15.85, 0.4, 0.85, 'concreto', 0x55534e);
    caja(x - 0.08, x + 0.93, 15.85, 16.3, 0.34, 0.93, 'liso', 0x35482a);
    caja(x + 0.12, x + 0.7, 16.3, 16.5, 0.43, 0.83, 'liso', 0x41562f);
  }

  // ---- Right side ----
  const lineaD = (z0, z1, x, y) => caja(x - 0.02, x + 0.09, y - 0.03, y + 0.03, z0, z1, 'metal', MARCO);
  pisos.forEach(([a, b]) => {
    ventana('der', ZG, 6.95, a, b, XF, op(4, 1));
    lineaD(ZG, 6.95, XF, a + 0.4);
  });
  ventana('der', 3.25, 6.95, 15.5, 18.0, XF, op(2, 1));
  ventana('der', ZG, 6.95, 19.0, 25.0, XF, op(4, 1));
  [22.75, 22.4, 21.5, 21.15, 19.4].forEach(y => lineaD(ZG, 6.95, XF, y));
  pisos.concat([[15.5, 18.0]]).forEach(([a, b]) => {
    ventana('der', 7.2, 22.8, a, b, XR, op(9, 1));
    lineaD(7.2, 22.8, XR, a + 0.4);
  });
  ventana('der', 7.2, 22.8, 19.0, 25.0, XR, op(9, 1));
  [22.75, 22.4, 21.5, 21.15, 19.4].forEach(y => lineaD(7.2, 22.8, XR, y));

  // ---- Recessed ground floor ----
  pano('frente', XG, XF, 0, 4.3, 1.58, 'liso', PIEDRA2);
  const pb = { vidrio: VIDOSC, marco: MARCO, grosor: 0.08 };
  ventana('frente', XG + 0.1, XBANDA - 0.1, 0.1, 3.9, 1.58, { ...pb, nx: 2, ny: 2 });
  ventana('frente', XBANDA + 0.1, XT - 0.1, 0.05, 2.7, 1.58, { ...pb, nx: 2, ny: 1 });
  ventana('frente', XBANDA + 0.1, XT - 0.1, 2.8, 3.9, 1.58, { ...pb, nx: 2, ny: 1 });
  caja(XBANDA + 0.1, XT - 0.1, 2.7, 2.82, 0.9, 1.62, 'metal', MARCO);
  [-0.1, 0.1].forEach(d => {
    const xm = (XBANDA + XT) / 2 + d;
    caja(xm - 0.02, xm + 0.02, 0.9, 1.7, 1.47, 1.6, 'metal', 0xb9bcbe);
  });
  ventana('frente', XT + 0.1, XF - 0.1, 0.4, 3.9, 1.58, { ...pb, nx: 5, ny: 1 });
  ventana('der', 1.8, 6.8, 0.4, 3.9, XF, { ...pb, nx: 3, ny: 1 });
  ventana('der', 7.4, 22.6, 0.9, 3.9, XR, { ...pb, nx: 9, ny: 1 });
  [XBANDA, XG + 5.5 * paso, XF - 0.35].forEach(x => {
    caja(x - 0.22, x + 0.22, 0, 4.35, 0.3, 0.74, 'concreto', PIEDRA);
  });

  // ---- Back facade ----
  const niveles = [[1.0, 3.6], [5.5, 7.6], [9.0, 11.0], [12.4, 14.4], [15.9, 18.0], [19.2, 21.1], [22.5, 24.6]];
  niveles.forEach(([a, b]) => {
    rejilla(2.6, 15.2, a, b, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZF, op(2, 1));
    }, { margenX: 0.3, margenY: 0 });
  });

  // ---- Roof ----
  caja(2.0, XB, 25.5, 26.0, ZB, ZM, 'concreto', CONC);
  caja(2.0, XRB, 25.5, 26.0, ZM, 23.2, 'concreto', CONC);
  techo(2.5, 17.0, 0.6, 6.9, 26.02, 'concreto', 0x74736f);
  techo(2.5, 15.2, 6.9, 22.7, 26.02, 'concreto', 0x74736f);
  const br = { alto: 1.0, color: 0x4a4e52, cada: 0.9 };
  baranda('frente', 2.2, 17.35, 26.0, 0.25, br);
  baranda('der', 0.25, 6.8, 26.0, 17.35, br);
  baranda('fondo', 15.45, 17.35, 26.0, 6.8, br);
  baranda('der', 6.8, 23.0, 26.0, 15.45, br);
  baranda('fondo', 2.2, 15.45, 26.0, 23.0, br);
  baranda('izq', 0.25, 23.0, 26.0, 2.2, br);
  // low planting along the front parapet
  for (let i = 0; i < 16; i++) {
    const x = 2.8 + i * 0.89, h = 0.16 + ((i * 7) % 5) * 0.06;
    caja(x, x + 0.6, 25.98, 26 + h, 0.4, 0.75, 'liso', i % 3 ? 0x59633d : 0x74734b);
  }
  // rear stair and machine room
  caja(7, 11.5, 26, 27.9, 16.5, 20.5, 'concreto', MURO);
  caja(6.9, 11.6, 27.9, 28.02, 16.4, 20.6, 'concreto', CONC);
  ventana('frente', 8.6, 9.6, 26.05, 27.8, 16.5, { ...pb, nx: 1, ny: 1 });
  // chimneys and masts on the left edge
  [[12.5, 27.2], [19.5, 27.2]].forEach(([z, y]) => {
    caja(2.45, 2.85, 25.98, y, z, z + 0.4, 'metal', 0x858884);
    caja(2.38, 2.92, y, y + 0.1, z - 0.07, z + 0.47, 'metal', 0x696c69);
    caja(2.62, 2.67, y + 0.05, 28.2, z + 0.17, z + 0.22, 'metal', 0x55585a);
  });
  // duct at the rear of the party wall
  caja(1.7, X0 + 0.02, 10.95, 25.9, 22.3, 22.65, 'metal', 0x5e6265);
  caja(1.7, 2.7, 25.9, 26.25, 22.3, 22.65, 'metal', 0x5e6265);
  for (let y = 13; y < 25; y += 3) {
    caja(1.64, X0 + 0.02, y, y + 0.1, 22.24, 22.71, 'metal', 0x45484b);
  }
}
