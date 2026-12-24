export const medidas = { ancho: 14.0, fondo: 19.8, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa9715a, BRICK_D = 0x8f5c49, YEL = 0xc79d2e, YEL_D = 0xa98425;
  const WHITE = 0xdcdcd8, ROOF = 0x8d8a84, GREY = 0x77756f, DARK = 0x33343a;
  const GLASS = 0x8c989e, BLIND = 0xc3c8c8, FRAME = 0xd6d6d2;
  const XL = 0.1, X1 = 3.3, X2 = 7.4, XR = 11.8, XP = 13.8;
  const ZB = 19.7, EAVE = 7.6, PEAK = 9.2;
  const win = { vidrio: BLIND, marco: FRAME, nx: 2, ny: 1 };
  const winD = { vidrio: GLASS, marco: FRAME, nx: 2, ny: 1 };

  // ---------- main body ----------
  caja(XL, X1, 0, EAVE, 0, ZB, 'ladrillo', BRICK);
  caja(X1, X2, 0, 6.2, 0, ZB, 'ladrillo', BRICK);
  caja(X1, X2, 6.2, 8.2, 0.25, ZB - 0.25, 'liso', YEL);
  caja(X2, XR, 0, EAVE, 0, ZB, 'ladrillo', BRICK);

  // wedge with its slope running along x
  function cuna(xa, ya, xb, yb, base, z0, z1, mat, col, colTop) {
    cuad([xa, base, z0], [xb, base, z0], [xb, yb, z0], [xa, ya, z0], mat, col);
    cuad([xa, base, z1], [xb, base, z1], [xb, yb, z1], [xa, ya, z1], mat, col);
    cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], colTop === col ? mat : 'liso', colTop);
    if (ya > base) cuad([xa, base, z0], [xa, base, z1], [xa, ya, z1], [xa, ya, z0], mat, col);
    if (yb > base) cuad([xb, base, z0], [xb, base, z1], [xb, yb, z1], [xb, yb, z0], mat, col);
  }
  // pitched roofs falling outwards, between brick gable parapets
  cuna(XL, EAVE + 0.02, X1, 8.75, EAVE, 0.25, ZB - 0.25, 'ladrillo', BRICK, ROOF);
  cuna(X2, 8.95, XR, EAVE + 0.02, EAVE, 0.25, ZB - 0.25, 'ladrillo', BRICK, ROOF);
  for (const z of [0, ZB - 0.25]) {
    cuna(XL, 7.72, X1, 9.0, EAVE, z, z + 0.25, 'ladrillo', BRICK, BRICK_D);
    cuna(X2, PEAK, XR, 7.78, EAVE, z, z + 0.25, 'ladrillo', BRICK, BRICK_D);
  }
  // central flat roof, edge flashing and skylights
  techo(X1, X2, 0.25, ZB - 0.25, 8.215, 'concreto', ROOF);
  caja(X1, X2, 8.2, 8.3, 0.17, 0.32, 'liso', BRICK_D);
  caja(X1, X2, 8.2, 8.3, ZB - 0.32, ZB - 0.17, 'liso', BRICK_D);
  for (const z of [3.5, 10, 16.5]) caja(4.7, 5.9, 8.2, 8.45, z, z + 1.2, 'vidrio', GLASS);
  // sills and panel joints of the recessed yellow band
  techo(X1, X2, 0, 0.25, 6.215, 'concreto', BRICK_D);
  techo(X1, X2, ZB - 0.25, ZB, 6.215, 'concreto', BRICK_D);
  for (const y of [6.85, 7.5]) {
    pano('frente', X1, X2, y, y + 0.03, 0.24, 'liso', YEL_D);
    pano('fondo', X1, X2, y, y + 0.03, ZB - 0.24, 'liso', YEL_D);
  }

  // ---------- main facade (gable wall) ----------
  ventana('frente', 2.45, 2.95, 6.1, 7.5, 0, { vidrio: GLASS, marco: GREY });
  ventana('frente', 7.8, 8.45, 6.25, 7.75, 0, { vidrio: GLASS, marco: FRAME });
  ventana('frente', 3.9, 4.85, 3.65, 5.1, 0, win);
  ventana('frente', 5.9, 6.9, 3.65, 5.1, 0, win);
  ventana('frente', 3.9, 4.85, 1.1, 2.5, 0, winD);
  ventana('frente', 5.9, 6.9, 1.1, 2.5, 0, winD);
  // floodlight and its conduit
  caja(10.2, 10.55, 6.75, 7.0, -0.28, 0, 'metal', BRICK_D);
  caja(10.5, 10.54, 2.6, 6.75, -0.04, 0, 'metal', GREY);

  // ---------- back ----------
  ventana('fondo', 2.45, 2.95, 6.1, 7.5, ZB, { vidrio: GLASS, marco: GREY });
  ventana('fondo', 7.8, 8.45, 6.25, 7.75, ZB, { vidrio: GLASS, marco: FRAME });
  for (const y of [1.1, 3.65]) {
    ventana('fondo', 3.9, 4.85, y, y + 1.4, ZB, winD);
    ventana('fondo', 5.9, 6.9, y, y + 1.4, ZB, winD);
  }

  // ---------- left side ----------
  for (const z of [1.2, 8.0, 14.8]) {
    for (const y of [1.1, 3.65, 6.0]) {
      const h = y > 5 ? 1.2 : 1.4;
      ventana('izq', z, z + 1.4, y, y + h, XL, winD);
      ventana('izq', z + 2.5, z + 3.7, y, y + h, XL, win);
    }
  }
  caja(0.02, 0.2, 7.5, 7.64, 0, ZB, 'metal', WHITE);

  // ---------- right side: three terraced houses ----------
  caja(XR, XR + 0.04, 0, 7.55, 0.22, ZB - 0.02, 'liso', YEL);
  const XW = XR + 0.04;
  caja(XR - 0.05, XR + 0.24, 7.5, 7.66, 0, ZB, 'metal', WHITE);

  const casas = [
    { a: 1.0, b: 7.2, v: [[1.6, 3.1], [5.2, 6.7]], t: 4.2 },
    { a: 8.3, b: 14.2, v: [[9.0, 10.4], [12.2, 13.6]], t: 11.35 },
    { a: 15.3, b: ZB, v: [[16.0, 17.6]], t: 18.6 }
  ];
  casas.forEach((c, i) => {
    const { a, b, t } = c;
    // two-storey projecting brick volume with roof terrace
    caja(XR, XP, 0, 5.25, a, b, 'ladrillo', BRICK);
    techo(XW, XP - 0.16, a + 0.16, b - 0.16, 5.265, 'concreto', 0x9a8d80);
    caja(XP - 0.16, XP, 5.25, 6.0, a, b, 'ladrillo', BRICK);
    caja(XW, XP - 0.16, 5.25, 6.0, a, a + 0.16, 'ladrillo', BRICK);
    caja(XW, XP - 0.16, 5.25, 6.0, b - 0.16, b, 'ladrillo', BRICK);
    // yellow return walls
    pano('frente', XW, XP, 0, 5.2, a - 0.015, 'liso', YEL);
    if (i < 2) pano('fondo', XW, XP, 0, 5.2, b + 0.015, 'liso', YEL);
    // thin dark handrail above the parapet
    baranda('der', a + 0.05, b - 0.05, 6.0, XP - 0.09, { alto: 0.32, color: DARK, cada: 1.5 });
    baranda('frente', XW, XP - 0.09, 6.0, a + 0.08, { alto: 0.32, color: DARK, cada: 1.0 });

    // windows on both storeys
    c.v.forEach(([p, q], j) => {
      ventana('der', p, q, 1.1, 2.55, XP, { vidrio: GLASS, marco: FRAME, nx: 3, ny: 1 });
      ventana('der', p, q, 3.65, 5.05, XP, i === 1 && j === 0 ? winD : win);
    });
    // terrace glazing on the set-back top floor
    ventana('der', a + 0.9, a + 2.4, 5.3, 7.2, XW, win);
    if (i < 2) ventana('der', b - 1.9, b - 0.8, 6.1, 7.2, XW, winD);
    // yellow panel joints
    pano('der', a, b, 6.65, 6.68, XW + 0.01, 'liso', YEL_D);

    // white downpipe: from the eave, over the terrace, down the facade
    const w = 0.06, xo = XP + 0.12;
    const A = [XR + 0.15, 7.58], B = [xo, 7.05];
    for (const s of [-w, w]) {
      cuad([A[0], A[1] - 0.12, t + s], [B[0], B[1] - 0.12, t + s], [B[0], B[1], t + s], [A[0], A[1], t + s], 'metal', WHITE);
    }
    cuad([A[0], A[1], t - w], [B[0], B[1], t - w], [B[0], B[1], t + w], [A[0], A[1], t + w], 'metal', WHITE);
    cuad([A[0], A[1] - 0.12, t - w], [B[0], B[1] - 0.12, t - w], [B[0], B[1] - 0.12, t + w], [A[0], A[1] - 0.12, t + w], 'metal', WHITE);
    caja(XP, xo, 0, 7.05, t - w, t + w, 'metal', WHITE);
    caja(XP, XP + 0.19, 5.0, 5.25, t - 0.22, t + 0.22, 'concreto', GREY);
  });

  // small window on the yellow return next to the gable
  ventana('frente', 12.0, 12.5, 4.3, 5.0, 0.985, { vidrio: GLASS, marco: GREY, grosor: 0.05 });

  // recessed entrances between the houses
  for (const [a, b] of [[7.2, 8.3], [14.2, 15.3]]) {
    caja(XW, XW + 0.06, 0, 2.15, a + 0.1, b - 0.1, 'liso', 0x6b4a35);
    ventana('der', a + 0.2, b - 0.2, 3.7, 5.0, XW, { vidrio: GLASS, marco: FRAME });
    caja(XW, XP - 0.25, 2.5, 2.65, a, b, 'concreto', GREY);
    caja(XW, XP - 0.1, 0, 0.12, a, b, 'concreto', GREY);
  }
}
