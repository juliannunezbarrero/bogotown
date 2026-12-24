export const medidas = { ancho: 15.8, fondo: 29.3, alto: 23.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xaa735a, BR2 = 0x9c6750, CO = 0xa59e90, CO2 = 0x8d877b;
  const NEG = 0x1e2022, CLARO = 0xa9b4b8, OSC = 0x46525a, LAMA = 0x5a4a40, MAD = 0x9a6b42;
  const TX = 3.8, TD = 12.6, W = 15.8, ZT = 24, H = 2.85, YB = 6.75;

  // ---------- Main volumes ----------
  caja(TX, W, 0, 3.2, 1.5, ZT, 'ladrillo', BR);
  caja(TX, TD, 3.2, 21, 0, ZT, 'ladrillo', BR);
  caja(TD, W, 3.2, 18.5, 0, ZT, 'ladrillo', BR);
  caja(0, TX, 0, 3.2, 1, ZT, 'ladrillo', BR2);
  caja(0, W, 0, 3.2, ZT, 29.3, 'ladrillo', BR2);
  techo(0.05, W - 0.05, ZT + 0.05, 29.25, 3.22, 'concreto', CO2);
  techo(0.05, TX, 1.3, ZT, 3.22, 'concreto', CO2);

  // Ground floor piers and soffit
  caja(TX, 5.2, 0, 3.2, 0, 1.5, 'ladrillo', BR);
  caja(11.6, 12.9, 0, 3.2, 0, 1.5, 'ladrillo', BR);
  caja(15.45, W, 0, 3.2, 0, 1.5, 'ladrillo', BR);
  cuad([TX, 3.19, 0], [W, 3.19, 0], [W, 3.19, 1.5], [TX, 3.19, 1.5], 'liso', 0x77716a);

  // ---------- Glazed lobby ----------
  caja(5.2, 11.6, 0, 0.1, 0.1, 1.5, 'concreto', CO);
  ventana('frente', 5.2, 9.0, 0.1, 3.18, 1.5, {vidrio: 0x2c3534, marco: NEG, grosor: 0.05, nx: 2});
  ventana('frente', 9.0, 10.2, 0.1, 3.18, 1.5, {vidrio: 0x2c3534, marco: 0x55595a, grosor: 0.04});
  ventana('frente', 10.2, 11.6, 0.1, 3.18, 1.5, {vidrio: 0x34403e, marco: 0x55595a, grosor: 0.05, nx: 2, ny: 1});
  caja(10.74, 10.79, 0.8, 2.2, 1.38, 1.5, 'metal', 0xc4c7c8);
  caja(11.01, 11.06, 0.8, 2.2, 1.38, 1.5, 'metal', 0xc4c7c8);

  // ---------- Louvred garage gates ----------
  function porton(a0, a1, y1, p) {
    pano('frente', a0, a1, 0, y1, p - 0.02, 'liso', 0x241f1d);
    const n = 15, y2 = y1 - 0.5, s = (y2 - 0.12) / n;
    for (let i = 0; i < n; i++)
      caja(a0, a1, 0.12 + i * s, 0.12 + i * s + s * 0.68, p - 0.07, p, 'metal', LAMA);
    for (let i = 0; i < 2; i++)
      caja(a0, a1, y2 + 0.13 + i * 0.18, y2 + 0.2 + i * 0.18, p - 0.07, p, 'metal', LAMA);
    caja(a0, a1, y2, y2 + 0.07, p - 0.11, p, 'metal', NEG);
    const m = (a0 + a1) / 2;
    [a0, m - 0.04, a1 - 0.08].forEach(x => caja(x, x + 0.08, 0, y1, p - 0.11, p, 'metal', NEG));
  }
  porton(0.45, TX, 3.0, 1.0);
  porton(12.9, 15.45, 3.18, 1.5);
  aviso('frente', 1.85, 2.4, 1.55, 1.95, 0.87, 'GARAJE', {fondo: 0x181818, tinta: 0xf0f0f0});

  // ---------- Left annex: lintel, parapet, terrace pergola ----------
  caja(0, 0.45, 0, 4.3, 0, 1.25, 'ladrillo', BR);
  caja(0.45, TX, 3.0, 3.35, 0.3, 1.0, 'concreto', CO2);
  cuad([0.45, 2.99, 0.3], [TX, 2.99, 0.3], [TX, 2.99, 1], [0.45, 2.99, 1], 'concreto', CO2);
  caja(0.45, TX, 3.2, 4.2, 1.0, 1.25, 'ladrillo', BR);
  caja(0, 0.2, 3.2, 4.2, 1.25, ZT, 'ladrillo', BR2);
  baranda('frente', 0.45, TX, 4.2, 1.12, {alto: 0.8, color: 0x4a4d4e, vidrio: 0x87908f});
  [1.7, 4.8, 7.9].forEach(z => caja(0.2, 0.34, 3.2, 5.3, z, z + 0.14, 'metal', NEG));
  cuad([0.1, 5.38, 1.5], [TX, 5.88, 1.5], [TX, 5.88, 8.2], [0.1, 5.38, 8.2], 'liso', 0x6d5038);
  cuad([0.1, 5.2, 1.5], [TX, 5.7, 1.5], [TX, 5.88, 1.5], [0.1, 5.38, 1.5], 'metal', 0x34302d);
  cuad([0.1, 5.2, 1.5], [0.1, 5.38, 1.5], [0.1, 5.38, 8.2], [0.1, 5.2, 8.2], 'metal', 0x34302d);
  for (let i = 0; i < 16; i++) {
    const z = 1.6 + i * 0.41;
    cuad([0.1, 5.33, z], [TX, 5.83, z], [TX, 5.83, z + 0.24], [0.1, 5.33, z + 0.24], 'liso', MAD);
  }

  // ---------- Brick band with street number ----------
  caja(4.7, TD, 3.15, 4.65, -0.5, 0, 'ladrillo', BR);
  cuad([4.7, 3.14, -0.5], [TD, 3.14, -0.5], [TD, 3.14, 0], [4.7, 3.14, 0], 'ladrillo', BR2);
  aviso('frente', 10.85, 12.35, 3.65, 4.25, -0.52, '10-23', {fondo: BR, tinta: 0x1c1a1a});

  function persiana(a0, a1, y0, y1, p) {
    const n = 11, s = (y1 - y0) / n;
    for (let i = 0; i < n; i++)
      pano('frente', a0, a1, y0 + i * s, y0 + i * s + s * 0.55, p - 0.045, 'liso', 0xc3c7c5);
  }

  // Projecting two-pane glazed box
  function cajon(y0, y1, z) {
    caja(5.0, 7.6, y0, y1, z, 0, 'liso', NEG);
    ventana('frente', 5.0, 7.6, y0, y1, z, {vidrio: CLARO, marco: NEG, grosor: 0.1, nx: 2});
    ventana('izq', z, 0, y0, y1, 5.0, {vidrio: OSC, marco: NEG, grosor: 0.05, saliente: 0.03});
    ventana('der', z, 0, y0, y1, 7.6, {vidrio: OSC, marco: NEG, grosor: 0.05, saliente: 0.03});
  }

  // Second storey (no balcony)
  cajon(4.65, 6.72, -0.48);
  persiana(5.12, 6.25, 4.78, 6.6, -0.48);
  persiana(6.36, 7.48, 4.78, 6.6, -0.48);
  caja(7.6, 12.1, 4.65, 6.72, -0.22, 0, 'liso', NEG);
  ventana('frente', 7.6, 12.1, 4.65, 6.72, -0.22, {vidrio: OSC, marco: NEG, grosor: 0.1, nx: 3});

  // ---------- Five balcony storeys ----------
  const B0 = 4.65, B1 = 12.4, ZB = -1.35;
  for (let k = 0; k < 5; k++) {
    const y = YB + k * H, yp = y + 0.6;
    caja(B0, B1, y, y + 0.2, ZB, 0, 'concreto', CO);
    cuad([B0, y - 0.01, ZB], [B1, y - 0.01, ZB], [B1, y - 0.01, 0], [B0, y - 0.01, 0], 'concreto', CO2);
    caja(B0, B1, y, yp, ZB, ZB + 0.15, 'concreto', CO);
    caja(B0, B0 + 0.15, y, yp, ZB + 0.15, 0, 'concreto', CO);
    caja(B1 - 0.15, B1, y, yp, ZB + 0.15, 0, 'concreto', CO);
    baranda('frente', B0 + 0.08, B1 - 0.08, yp, ZB + 0.08, {alto: 0.7, color: 0x9aa4a8, vidrio: 0xa9c0c8, cada: 1.25});
    baranda('izq', ZB + 0.08, 0, yp, B0 + 0.08, {alto: 0.7, color: 0x9aa4a8, vidrio: 0xa9c0c8});
    baranda('der', ZB + 0.08, 0, yp, B1 - 0.08, {alto: 0.7, color: 0x9aa4a8, vidrio: 0xa9c0c8});
    const v0 = y + 0.2, v1 = y + H - 0.08;
    if (k < 4) {
      cajon(v0, v1, -0.48);
      ventana('frente', 7.6, 12.1, v0, v1, 0, {vidrio: OSC, marco: NEG, grosor: 0.1, nx: 3});
    } else {
      ventana('frente', 5.0, 12.1, v0, v1, 0, {vidrio: 0x7d8b92, marco: NEG, grosor: 0.1, nx: 5});
    }
  }
  // Concrete eave over the top balcony
  caja(B0, B1, 20.95, 21.3, -0.9, 0, 'concreto', CO);
  cuad([B0, 20.94, -0.9], [B1, 20.94, -0.9], [B1, 20.94, 0], [B0, 20.94, 0], 'concreto', CO2);

  // ---------- Right-hand bay: chamfered brick bands and picture windows ----------
  function banda(y0, y1) {
    const z = -0.6, a = 12.62, b = 13.0, c = 15.75;
    cuad([b, y0, z], [c, y0, z], [c, y1, z], [b, y1, z], 'ladrillo', BR);
    cuad([a, y0, 0], [b, y0, z], [b, y1, z], [a, y1, 0], 'ladrillo', BR2);
    cuad([c, y0, z], [c, y0, 0], [c, y1, 0], [c, y1, z], 'ladrillo', BR2);
    cuad([a, y1, 0], [b, y1, z], [c, y1, z], [c, y1, 0], 'ladrillo', BR);
    cuad([a, y0, 0], [b, y0, z], [c, y0, z], [c, y0, 0], 'ladrillo', BR2);
  }
  banda(3.2, 4.5);
  for (let k = 0; k < 5; k++) {
    const y0 = 4.5 + k * H, y1 = y0 + 2.1;
    caja(13.0, 15.6, y0, y1, -0.4, 0, 'liso', NEG);
    ventana('frente', 13.0, 15.15, y0, y1, -0.4, {vidrio: 0x9dabad, marco: NEG, grosor: 0.06});
    ventana('frente', 15.15, 15.6, y0, y1, -0.4, {vidrio: OSC, marco: NEG, grosor: 0.08});
    ventana('izq', -0.4, 0, y0, y1, 13.0, {vidrio: 0x9dabad, marco: NEG, grosor: 0.04, saliente: 0.03});
    ventana('der', -0.4, 0, y0, y1, 15.6, {vidrio: OSC, marco: NEG, grosor: 0.04, saliente: 0.03});
    if (k === 0) persiana(13.08, 15.07, y0 + 0.08, y1 - 0.08, -0.4);
    banda(y1, k < 4 ? y0 + H : 19.1);
  }

  // ---------- Left side facade ----------
  for (let f = 0; f < 6; f++) {
    const y = f === 0 ? 4.95 : YB + (f - 1) * H + 0.95;
    [2.6, 6.2, 9.4, 13.0, 16.6, 20.4].forEach((z, i) => {
      if (f === 0 && i < 2) return; // behind the pergola
      const w = i % 2 ? 1.7 : 1.1;
      ventana('izq', z, z + w, y, y + 1.5, TX, {vidrio: 0x5d6b73, marco: NEG, nx: i % 2 ? 2 : 1});
    });
  }

  // ---------- Rear facade ----------
  for (let f = 0; f < 6; f++) {
    const y = f === 0 ? 4.8 : YB + (f - 1) * H + 0.8;
    rejilla(4.4, 12.2, y, y + 1.65, 3, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZT, {vidrio: 0x5d6b73, marco: NEG, nx: 2});
    }, {margenX: 0.35, margenY: 0});
    if (f < 5) ventana('fondo', 13.2, 15.2, y, y + 1.65, ZT, {vidrio: 0x5d6b73, marco: NEG, nx: 2});
  }

  // Top storey windows overlooking the lower right-hand roof
  [3, 8, 13, 18].forEach(z =>
    ventana('der', z, z + 1.8, 19.3, 20.6, TD, {vidrio: 0x5d6b73, marco: NEG, nx: 2}));

  // ---------- Roofs and parapets ----------
  const P = 21.75, g = 0.2;
  techo(TX + g, TD - g, g, ZT - g, 21.03, 'concreto', 0x8a8780);
  caja(TX, TD, 21, P, 0, g, 'ladrillo', BR);
  caja(TX, TD, 21, P, ZT - g, ZT, 'ladrillo', BR);
  caja(TX, TX + g, 21, P, g, ZT - g, 'ladrillo', BR);
  caja(TD - g, TD, 21, P, g, ZT - g, 'ladrillo', BR);

  techo(TD, W - g, g, ZT - g, 18.53, 'concreto', 0x8a8780);
  caja(TD, W, 18.5, 19.1, 0, g, 'ladrillo', BR);
  caja(TD, W, 18.5, 19.1, ZT - g, ZT, 'ladrillo', BR);
  caja(W - g, W, 18.5, 19.1, g, ZT - g, 'ladrillo', BR);

  // Lift and stair core, rooftop equipment
  caja(8.6, 11.8, 21, 23.2, 8, 13, 'ladrillo', BR2);
  caja(8.5, 11.9, 23.1, 23.3, 7.9, 13.1, 'concreto', CO);
  caja(9.6, 10.5, 21, 23.0, 7.95, 8, 'metal', 0x55585a);
  caja(5.4, 7.0, 21, 22.1, 15, 17, 'metal', 0x9a9d9e);
}
