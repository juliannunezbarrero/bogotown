export const medidas = { ancho: 16.7, fondo: 14.2, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcd8, MURO = 0xcfcfca, GRIS = 0x9a9f9f, GATE = 0xd3d5d2;
  const TEJA = 0x8a5547, OSC = 0x6f7371, VID = 0x46535a, ZOC = 0x96948d;
  const X0 = 3.1, X1 = 15.9, XB = 6.1, ZF = 3.1, ZM = 7.5, ZB = 14.2;
  const h = x => 6.3 - 0.7 * (x - X0) / (X1 - X0);

  // ---- Low garage strip along the street ----
  caja(0.05, 16.5, 0, 2.6, 0.1, ZF, 'liso', MURO);

  // ---- Two-storey white volume behind (L-shaped plan) ----
  caja(X0, X1, 0, 5.5, ZF, ZM, 'liso', BLANCO);
  caja(XB, X1, 0, 5.5, ZM, ZB, 'liso', BLANCO);

  // raked upper walls
  const rake = (xa, xb, z) =>
    cuad([xa, 5.5, z], [xb, 5.5, z], [xb, h(xb), z], [xa, h(xa), z], 'liso', BLANCO);
  const side = (x, za, zb) =>
    cuad([x, 5.5, za], [x, 5.5, zb], [x, h(x), zb], [x, h(x), za], 'liso', BLANCO);
  rake(X0, X1, ZF);
  rake(X0, XB, ZM);
  rake(XB, X1, ZB);
  side(X0, ZF, ZM);
  side(XB, ZM, ZB);
  side(X1, ZF, ZB);

  // sloping sheet roof
  const roof = (xa, xb, za, zb) =>
    cuad([xa, h(xa), za], [xb, h(xb), za], [xb, h(xb), zb], [xa, h(xa), zb], 'metal', 0x8c8d8a);
  roof(X0, X1, ZF, ZM);
  roof(XB, X1, ZM, ZB);
  // roof sheet ribs
  for (let i = 1; i < 14; i++) {
    const z = ZF + i * 0.78;
    const xa = z < ZM ? X0 : XB;
    cuad([xa, h(xa), z], [X1, h(X1), z], [X1, h(X1) + 0.05, z], [xa, h(xa) + 0.05, z], 'metal', 0x777975);
  }
  // front coping following the rake
  const zc = ZF - 0.06;
  cuad([X0, h(X0) - 0.12, zc], [X1, h(X1) - 0.12, zc], [X1, h(X1) + 0.04, zc], [X0, h(X0) + 0.04, zc], 'liso', 0xa9aaa5);
  cuad([X0, h(X0) + 0.04, zc], [X1, h(X1) + 0.04, zc], [X1, h(X1) + 0.04, ZF + 0.14], [X0, h(X0) + 0.04, ZF + 0.14], 'liso', 0xa9aaa5);
  cuad([X0, h(X0) - 0.12, zc], [X1, h(X1) - 0.12, zc], [X1, h(X1) - 0.12, ZF], [X0, h(X0) - 0.12, ZF], 'liso', 0xa9aaa5);

  // ---- Tiled lean-to roof over the garages ----
  const TZ = -0.35, yE = 2.64, yT = 3.1;
  const yAt = z => yE + (yT - yE) * (z - TZ) / (ZF - TZ);
  inclinado(0.05, 16.5, yE, TZ, yT, ZF, 'liso', TEJA);
  caja(0.05, 16.5, 2.54, 2.64, TZ, 0.1, 'liso', 0x75493d);
  for (const x of [0.05, 16.5])
    cuad([x, 2.6, TZ], [x, 2.6, ZF], [x, yT, ZF], [x, yE, TZ], 'liso', MURO);
  // exposed back of the lean-to, beside the taller volume
  pano('fondo', 0.05, X0, 2.6, yT, ZF, 'liso', MURO);
  pano('fondo', X1, 16.5, 2.6, yT, ZF, 'liso', MURO);
  // tile ridges
  for (let i = 0; i <= 54; i++) {
    const x = 0.12 + i * 0.3;
    cuad([x, yE + 0.05, TZ], [x + 0.11, yE + 0.05, TZ], [x + 0.11, yT + 0.05, ZF], [x, yT + 0.05, ZF], 'liso', 0xa0675a);
    pano('frente', x, x + 0.11, yE - 0.06, yE + 0.05, TZ - 0.01, 'liso', 0xa0675a);
  }

  // ---- Street gates ----
  function porton(a, b, hojas, col, marco, conVidrio) {
    caja(a, b, 0.05, 2.36, 0.04, 0.1, 'metal', col);
    const w = (b - a) / hojas;
    for (let i = 0; i < hojas; i++) {
      const l = a + i * w, r = l + w;
      // leaf frame
      caja(l, l + 0.05, 0.05, 2.36, 0.0, 0.04, 'metal', marco);
      caja(r - 0.05, r, 0.05, 2.36, 0.0, 0.04, 'metal', marco);
      caja(l + 0.05, r - 0.05, 1.42, 1.49, 0.0, 0.04, 'metal', marco);
      caja(l + 0.05, r - 0.05, 0.05, 0.14, 0.0, 0.04, 'metal', marco);
      // pressed vertical ribs
      const n = Math.max(2, Math.round(w / 0.24));
      for (let k = 1; k < n; k++) {
        const x = l + k * w / n;
        pano('frente', x - 0.012, x + 0.012, 0.14, 1.42, 0.03, 'metal', OSC);
      }
      if (conVidrio) {
        ventana('frente', l + 0.12, r - 0.12, 1.56, 2.22, 0.04,
          {vidrio: VID, marco: marco, grosor: 0.05, saliente: 0.04, nx: 3, ny: 2});
      } else {
        for (let k = 1; k < n; k++) {
          const x = l + k * w / n;
          pano('frente', x - 0.012, x + 0.012, 1.49, 2.36, 0.03, 'metal', OSC);
        }
      }
    }
  }
  porton(0.3, 2.6, 2, GATE, 0xe4e5e2, true);
  porton(2.9, 7.5, 4, GRIS, 0xaeb3b2, true);
  // pale gate with a pedestrian door
  porton(7.85, 9.35, 1, 0xc9c6bf, 0xdad8d2, true);
  porton(9.4, 10.45, 1, 0xc9c6bf, 0xdad8d2, false);
  caja(10.22, 10.28, 1.0, 1.2, -0.05, 0.04, 'metal', 0x4a4a48);
  porton(10.85, 13.35, 2, GATE, 0xe4e5e2, true);
  porton(13.75, 16.15, 2, GATE, 0xe4e5e2, true);
  caja(5.16, 5.24, 1.0, 1.2, -0.05, 0.02, 'metal', 0x4a4a48);

  // masonry pillars between gates
  const pil = [[0.05, 0.3], [2.6, 2.9], [7.5, 7.85], [10.45, 10.85], [13.35, 13.75], [16.15, 16.5]];
  for (const [a, b] of pil) {
    caja(a, b, 0, 2.54, -0.05, 0.1, 'liso', BLANCO);
    caja(a, b, 0, 0.3, -0.07, -0.05, 'concreto', ZOC);
  }
  // lintel
  caja(0.05, 16.5, 2.36, 2.54, -0.03, 0.1, 'liso', 0xc3c4bf);

  // ---- Upper floor: blank to the left, openings to the right ----
  ventana('frente', 10.9, 12.5, 3.75, 4.95, ZF, {vidrio: VID, marco: 0xe6e6e2, nx: 2});
  ventana('frente', 13.4, 15.0, 3.75, 4.95, ZF, {vidrio: VID, marco: 0xe6e6e2, nx: 2});
  caja(10.8, 12.6, 3.62, 3.7, ZF - 0.12, ZF, 'concreto', 0xb5b4ad);
  caja(13.3, 15.1, 3.62, 3.7, ZF - 0.12, ZF, 'concreto', 0xb5b4ad);

  // ---- Back facade (inferred) ----
  rejilla(XB + 0.4, X1 - 0.4, 0.4, 5.4, 3, 2, (a0, a1, y0, y1, i, j) => {
    if (i === 1 && y0 < 1.5) {
      caja(a0 + 0.8, a1 - 0.8, 0, 2.15, ZB - 0.05, ZB - 0.005, 'metal', OSC);
      pano('fondo', a0 + 0.8, a1 - 0.8, 0.02, 2.15, ZB, 'metal', OSC);
    } else {
      ventana('fondo', a0 + 0.5, a1 - 0.5, y0 + 0.65, y0 + 1.85, ZB - 0.06,
        {vidrio: VID, marco: 0xe0e0dc, nx: 2});
      pano('fondo', a0 + 0.55, a1 - 0.55, y0 + 0.7, y0 + 1.8, ZB, 'vidrio', VID);
    }
  }, {margenX: 0.1, margenY: 0.1});

  // small patio window in the recessed rear-left corner
  ventana('fondo', 3.8, 5.2, 3.6, 4.7, ZM, {vidrio: VID, marco: 0xe0e0dc, nx: 2});
  ventana('izq', 9.5, 11.0, 3.6, 4.7, XB, {vidrio: VID, marco: 0xe0e0dc, nx: 2});
}
