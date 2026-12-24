export const medidas = { ancho: 15.7, fondo: 14.7, alto: 20.3 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 15.7, B = 14.5;
  const BRICK = 0xa8683f, BRICK2 = 0x9c5a35, SILL = 0x85492d;
  const GREY = 0xa9a79e, FRAME = 0x3a2c22, WOOD = 0x2d2019, WOOD2 = 0x3d2b20;
  const BASE = 2.6, ROW = 2.6, SILL0 = 3.95, WH = 1.42, TOP = 18.75;
  const R = 0.2;

  // underside for elements seen from the pavement
  function under(x0, x1, z0, z1, y, mat, col){
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);
  }

  // ---------- Main volumes ----------
  caja(0, W, 0, BASE, 1.4, B, 'concreto', GREY);
  caja(0, W, BASE, TOP, R, B, 'concreto', GREY);
  under(0, W, 0, 1.4, BASE, 'liso', 0x8a7867);

  // ---------- Brick front skin with real window openings ----------
  const L0 = 1.2, L1 = 9.4, S0 = 10.0, S1 = 10.8, D0 = 12.2, D1 = 15.1;
  let prev = BASE;
  for (let f = 0; f < 6; f++) {
    const y0 = SILL0 + f * ROW, y1 = y0 + WH;
    caja(0, W, prev, y0, 0, R, 'ladrillo', BRICK);
    caja(0, L0, y0, y1, 0, R, 'ladrillo', BRICK);
    caja(L1, S0, y0, y1, 0, R, 'ladrillo', BRICK);
    caja(S0, S1, y0, y1 - 0.68, 0, R, 'ladrillo', BRICK);
    caja(S1, D0, y0, y1, 0, R, 'ladrillo', BRICK);
    caja(D1, W, y0, y1, 0, R, 'ladrillo', BRICK);
    prev = y1;
  }
  caja(0, W, prev, TOP, 0, R, 'ladrillo', BRICK);

  // soldier course along the bottom edge of the overhang
  pano('frente', 0, W, BASE, BASE + 0.24, -0.012, 'ladrillo', BRICK2);

  // ---------- Windows ----------
  const parts = [0.4, 2.3, 0.45, 2.15, 0.45, 0.45, 1.55, 0.45];
  const big = [0xd3d4cf, 0x89949a, 0xa7b0b3, 0x95a0a5, 0xa3adb1, 0x8f9ba1];
  const mid = [0xd6d6d0, 0xa9b1b3, 0xc3c8c8, 0xb4bcbe, 0xb9c0c1, 0xa5afb3];
  const slim = [0xbfc2be, 0x65717a, 0x7c878d, 0x727e85, 0x7f8a90, 0x75818a];
  const right = [0xd2d6d6, 0xb7c3c9, 0xaeb8bc, 0x6b6a66, 0xb5bfc3, 0xb3bec4];

  function sill(a0, a1, y){
    caja(a0 - 0.12, a1 + 0.12, y - 0.13, y, -0.09, 0, 'ladrillo', SILL);
    under(a0 - 0.12, a1 + 0.12, -0.09, 0, y - 0.13, 'liso', 0x65402c);
  }
  function lintel(a0, a1, y){
    pano('frente', a0 - 0.1, a1 + 0.1, y, y + 0.22, -0.012, 'ladrillo', BRICK2);
    under(a0, a1, 0, R, y - 0.004, 'liso', 0x65402c);
  }

  for (let f = 0; f < 6; f++) {
    const y0 = SILL0 + f * ROW, y1 = y0 + WH;
    // long window: narrow / wide rhythm
    let x = L0;
    for (let k = 0; k < parts.length; k++) {
      const col = k === 1 || k === 6 ? big[f] : (k === 3 ? mid[f] : slim[f]);
      ventana('frente', x, x + parts[k], y0, y1, R, {vidrio: col, marco: FRAME, grosor: 0.045, saliente: 0.06});
      x += parts[k];
    }
    sill(L0, L1, y0);
    lintel(L0, L1, y1);

    // small bathroom window, aligned with the heads
    ventana('frente', S0, S1, y1 - 0.68, y1, R, {vidrio: 0x3c464b, marco: FRAME, grosor: 0.05, saliente: 0.05});
    sill(S0, S1, y1 - 0.68);
    lintel(S0, S1, y1);

    // right window: narrow - wide - narrow
    ventana('frente', D0, D0 + 0.38, y0, y1, R, {vidrio: slim[f], marco: FRAME, grosor: 0.045});
    ventana('frente', D0 + 0.38, D1 - 0.38, y0, y1, R, {vidrio: right[f], marco: FRAME, grosor: 0.045});
    ventana('frente', D1 - 0.38, D1, y0, y1, R, {vidrio: slim[f], marco: FRAME, grosor: 0.045});
    sill(D0, D1, y0);
    lintel(D0, D1, y1);
  }

  // ---------- Ground floor, set back under the overhang ----------
  const piers = [[0, 0.4], [7.4, 8.0], [10.9, 11.6], [15.4, W]];
  for (const p of piers) caja(p[0], p[1], 0, BASE, 0.5, 1.4, 'ladrillo', BRICK2);

  function garage(a0, a1, cols){
    caja(a0, a1, 0, BASE, 0.8, 1.4, 'liso', WOOD);
    // outer frame
    caja(a0, a0 + 0.1, 0, BASE, 0.72, 0.8, 'liso', 0x241914);
    caja(a1 - 0.1, a1, 0, BASE, 0.72, 0.8, 'liso', 0x241914);
    caja(a0 + 0.1, a1 - 0.1, BASE - 0.12, BASE, 0.72, 0.8, 'liso', 0x241914);
    rejilla(a0 + 0.12, a1 - 0.12, 0.06, BASE - 0.14, cols, 5, function(c0, c1, r0, r1, i, j){
      const top = r0 > 1.9;
      pano('frente', c0, c1, r0, r1, 0.785, 'liso', top ? 0x857151 : WOOD2);
      const n = 6;
      for (let s = 1; s < n; s++) {
        const sx = c0 + (c1 - c0) * s / n;
        pano('frente', sx - 0.012, sx + 0.012, r0, r1, 0.775, 'liso', top ? 0x5d4c36 : 0x291c15);
      }
    }, {margenX: 0.045, margenY: 0.04});
    // horizontal rails
    for (let r = 1; r < 5; r++) {
      const y = 0.06 + (BASE - 0.2) * r / 5;
      caja(a0 + 0.1, a1 - 0.1, y - 0.025, y + 0.025, 0.755, 0.8, 'liso', 0x33241b);
    }
  }
  garage(0.4, 4.2, 4);
  garage(4.2, 7.4, 4);
  garage(11.6, 15.4, 4);

  // Entrance: glazed door on the left, window over a brick base on the right
  caja(8.0, 10.9, 0, 0.1, 0.65, 1.4, 'concreto', 0x8d867b);
  ventana('frente', 8.0, 8.8, 0.1, BASE - 0.05, 1.4, {vidrio: 0x46534f, marco: FRAME, grosor: 0.05});
  ventana('frente', 8.8, 9.6, 0.1, BASE - 0.05, 1.4, {vidrio: 0x46534f, marco: FRAME, grosor: 0.05});
  caja(8.7, 8.74, 0.95, 1.45, 1.3, 1.4, 'metal', 0xb5a77a);
  caja(9.6, 10.9, 0.1, 0.8, 0.8, 1.4, 'ladrillo', BRICK2);
  caja(9.6, 9.68, 0.8, BASE, 0.85, 1.4, 'metal', FRAME);
  caja(9.68, 10.9, 0.8, BASE, 0.95, 1.4, 'liso', 0x2c2a27);
  ventana('frente', 9.68, 10.9, 0.8, BASE - 0.05, 0.95, {vidrio: 0x55625f, marco: FRAME, grosor: 0.05});

  // Lettering over the entrance
  aviso('frente', 7.3, 10.7, 3.2, 3.56, -0.02, 'EDIFICIO BINDING', {fondo: 0x9c6440, tinta: 0x57431f});
  aviso('frente', 7.75, 10.25, 2.92, 3.15, -0.02, 'CARRERA 14 No. 79-48', {fondo: 0x9c6440, tinta: 0x57431f});
  caja(8.45, 8.75, 2.72, 2.86, -0.03, 0, 'liso', 0x4d7f9b);

  // ---------- Top: thin grey eave, low parapets and flat roof ----------
  caja(0, W, TOP, TOP + 0.2, -0.22, 0.35, 'concreto', 0x74756f);
  under(0, W, -0.22, 0, TOP, 'liso', 0x5d5b55);
  caja(0, W, TOP + 0.2, TOP + 0.25, -0.25, 0.38, 'metal', 0x8a8d8a);
  techo(0, W, 0.35, B, TOP + 0.02, 'concreto', 0x85827a);
  caja(0, 0.18, TOP, TOP + 0.2, 0.35, B, 'concreto', GREY);
  caja(W - 0.18, W, TOP, TOP + 0.2, 0.35, B, 'concreto', GREY);
  caja(0.18, W - 0.18, TOP, TOP + 0.2, B - 0.18, B, 'concreto', GREY);

  // stair head, set well back so it stays hidden from the street
  caja(8.6, 11.6, TOP, 20.2, 9.0, 12.4, 'concreto', 0x9d9a91);
  caja(8.5, 11.7, 20.2, 20.3, 8.9, 12.5, 'concreto', 0x74756f);
  pano('fondo', 9.2, 10.1, TOP + 0.03, TOP + 1.38, 12.42, 'metal', 0x55514a);

  // ---------- Rear facade ----------
  for (let f = 0; f < 6; f++) {
    const y0 = SILL0 + f * ROW, y1 = y0 + WH;
    const cells = [[1.2, 4.0, 3], [5.0, 7.4, 2], [8.4, 9.2, 1], [10.6, 14.4, 4]];
    for (const c of cells) {
      const low = c[2] === 1 ? y1 - 0.68 : y0;
      ventana('fondo', c[0], c[1], low, y1, B, {vidrio: 0x7d8a91, marco: FRAME, nx: c[2], ny: 1});
      caja(c[0] - 0.1, c[1] + 0.1, low - 0.1, low, B, B + 0.09, 'concreto', 0x8b887f);
    }
  }
  ventana('fondo', 1.2, 4.0, 0.1, 2.3, B, {vidrio: 0x66737a, marco: FRAME, nx: 3, ny: 1});
  ventana('fondo', 10.6, 14.4, 0.1, 2.3, B, {vidrio: 0x66737a, marco: FRAME, nx: 4, ny: 1});
  pano('fondo', 6.0, 7.0, 0, 2.15, B + 0.02, 'metal', 0x4b423a);
}
