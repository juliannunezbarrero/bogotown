export const medidas = { ancho: 14.6, fondo: 21.8, alto: 17.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdcdddd, W2 = 0xd0d2d3, DARK = 0x25272d, BLK = 0x17181b, FR = 0xd4d6d6, SILL = 0x8f9294;
  const G = 0x59636b, GD = 0x323a42, GL = 0xb4bcc0, GM = 0x89949b, GC = 0x8d8f92;
  const L = 0.2, R = 14.3, RB = 13.7, ZF = -0.4, ZB = 0.3, S = 5.2, CT = 14.6;

  // Window strip: cuts are fractions, each pane has its own glass colour
  function tira(cara, a0, a1, y0, y1, p, cuts, cols){
    const c = [0].concat(cuts, [1]);
    for (let i = 0; i < c.length - 1; i++){
      ventana(cara, a0 + (a1 - a0) * c[i], a0 + (a1 - a0) * c[i + 1], y0, y1, p,
        {vidrio: cols[i % cols.length], marco: FR, grosor: 0.05, saliente: 0.06});
    }
    if (cara === 'frente') caja(a0 - 0.05, a1 + 0.05, y0 - 0.07, y0, p - 0.1, p + 0.02, 'liso', SILL);
    if (cara === 'der') caja(p - 0.02, p + 0.1, y0 - 0.07, y0, a0 - 0.05, a1 + 0.05, 'liso', SILL);
  }

  // ---------- BASE (two storeys, set back under the upper body) ----------
  caja(L, RB, 0, S, 1.3, 9.1, 'concreto', W);
  caja(L, 0.7, 0, S, ZB, 1.3, 'concreto', W);
  caja(0.7, 3.0, 2.2, S, ZB, 1.3, 'concreto', W);
  caja(3.0, 4.1, 0, S, ZB, 1.3, 'concreto', W);
  caja(4.1, 6.9, 2.2, S, ZB, 1.3, 'concreto', W);
  caja(6.9, RB, 0, S, ZB, 1.3, 'concreto', W);
  cuad([0.7, 2.2, ZB], [3.0, 2.2, ZB], [3.0, 2.2, 1.3], [0.7, 2.2, 1.3], 'liso', W2);
  cuad([4.1, 2.2, ZB], [6.9, 2.2, ZB], [6.9, 2.2, 1.3], [4.1, 2.2, 1.3], 'liso', W2);
  caja(2.9, RB, 0, CT, 9.1, 12.6, 'concreto', W);
  caja(L, RB, 0, S, 12.6, 21.7, 'concreto', W);

  // ---------- UPPER BODY ----------
  caja(L, R, S, CT, ZF, 9.1, 'concreto', W);
  caja(L, R, S, CT, 12.6, 21.7, 'concreto', W);
  // Black fascia and soffits
  caja(L, R - 0.04, S - 0.13, S, ZF + 0.04, 9.1, 'liso', BLK);
  cuad([L, S - 0.13, ZF + 0.04], [R - 0.04, S - 0.13, ZF + 0.04], [R - 0.04, S - 0.13, 9.1], [L, S - 0.13, 9.1], 'liso', BLK);
  caja(RB - 0.1, R - 0.04, S - 0.13, S, 12.62, 21.68, 'liso', BLK);
  cuad([RB, S - 0.13, 12.62], [R - 0.04, S - 0.13, 12.62], [R - 0.04, S - 0.13, 21.68], [RB, S - 0.13, 21.68], 'liso', BLK);
  for (const x of [5.2, 9.9, 13.3]) caja(x, x + 0.14, S - 0.25, S - 0.12, -0.2, -0.06, 'liso', 0xe4e4e0);

  // ---------- CORNICE: splayed underside and parapet ----------
  const C0 = 13.9, C1 = 14.3, C2 = 15.05, XO = 14.6, ZO = -0.8;
  cuad([L, C0, ZF], [R, C0, ZF], [XO, C1, ZO], [L, C1, ZO], 'concreto', W2);
  cuad([R, C0, ZF], [R, C0, 9.1], [XO, C1, 9.1], [XO, C1, ZO], 'concreto', W2);
  cuad([L, C0, ZF], [L, C1, ZO], [L, C1, (ZO + ZF) / 2], [L, C1, ZF], 'concreto', W2);
  cuad([R, C0, 9.1], [XO, C1, 9.1], [14.45, C1, 9.1], [R, C1, 9.1], 'concreto', W2);
  caja(L, XO, C1, CT, ZO, 9.1, 'concreto', W);
  cuad([R, C0, 12.6], [R, C0, 21.7], [XO, C1, 21.7], [XO, C1, 12.6], 'concreto', W2);
  for (const z of [12.6, 21.7]) cuad([R, C0, z], [XO, C1, z], [14.45, C1, z], [R, C1, z], 'concreto', W2);
  caja(L, XO, C1, CT, 12.6, 21.7, 'concreto', W);
  // Parapets
  caja(L, XO, CT, C2, ZO, ZO + 0.22, 'concreto', W);
  caja(XO - 0.22, XO, CT, C2, ZO + 0.22, 9.1, 'concreto', W);
  caja(L, L + 0.2, CT, C2, ZO + 0.22, 9.1, 'concreto', W);
  caja(L, 2.9, CT, C2, 8.9, 9.1, 'concreto', W);
  caja(RB, XO - 0.22, CT, C2, 8.9, 9.1, 'concreto', W);
  caja(RB - 0.2, RB, CT, C2, 9.1, 12.6, 'concreto', W);
  caja(2.9, 3.1, CT, C2, 9.1, 12.6, 'concreto', W);
  caja(L, 2.9, CT, C2, 12.6, 12.8, 'concreto', W);
  caja(RB, XO, CT, C2, 12.6, 12.8, 'concreto', W);
  caja(XO - 0.22, XO, CT, C2, 12.8, 21.5, 'concreto', W);
  caja(L, L + 0.2, CT, C2, 12.8, 21.5, 'concreto', W);
  caja(L, XO, CT, C2, 21.5, 21.7, 'concreto', W);
  // Roof decks
  techo(L + 0.2, XO - 0.22, ZO + 0.22, 8.9, CT + 0.02, 'concreto', 0x8b8a86);
  techo(3.1, RB - 0.2, 8.9, 12.8, CT + 0.02, 'concreto', 0x8b8a86);
  techo(L + 0.2, XO - 0.22, 12.8, 21.5, CT + 0.02, 'concreto', 0x8b8a86);

  // ---------- DARK PEBBLED STRIPES ----------
  caja(0.25, 1.85, S, C0, ZF - 0.04, ZF + 0.02, 'concreto', DARK);
  caja(10.42, 11.0, S, C0, ZF - 0.04, ZF + 0.02, 'concreto', DARK);
  caja(R - 0.02, R + 0.04, S, C0, 0.75, 1.2, 'concreto', DARK);
  caja(R - 0.02, R + 0.04, S, C0, 15.6, 16.0, 'concreto', DARK);

  // ---------- UPPER WINDOWS, 3 storeys ----------
  const colA = [[GM, GD, GL, GL], [G, GD, G, G], [GL, GL, GL, GD]];
  const colB = [[GL, GL, GL], [GM, GM, GL], [GL, GL, GL]];
  const colC = [[GM, GL, GL], [GM, GL, GL], [GM, GL, GM]];
  for (let f = 0; f < 3; f++){
    const y0 = 6.75 + f * 2.8, y1 = y0 + 1.4;
    tira('frente', 2.05, 7.1, y0, y1, ZF, [0.25, 0.5, 0.75], colA[f]);
    tira('frente', 7.4, 10.32, y0, y1, ZF, [0.15, 0.57], colB[f]);
    tira('frente', 11.12, 14.0, y0, y1, ZF, [0.14, 0.56], colC[f]);
    if (f === 0) pano('frente', 7.9, 10.25, y0 + 0.06, y0 + 0.32, ZF - 0.05, 'vidrio', GD);
    // right side
    tira('der', 1.4, 3.3, y0, y1, R, [0.5], [GM, GL]);
    tira('der', 4.4, 6.2, y0, y1, R, [0.5], [G, GL]);
    tira('der', 7.1, 8.7, y0, y1, R, [0.5], [GL, GM]);
    tira('der', 13.2, 15.3, y0, y1, R, [0.5], [GM, GL]);
    tira('der', 16.3, 18.3, y0, y1, R, [0.5], [GL, G]);
    tira('der', 19.2, 21.1, y0, y1, R, [0.5], [GM, GM]);
    ventana('der', 10.1, 11.6, y0 + 0.3, y1, RB, {vidrio: GM, marco: FR, nx: 2});
    // left light well
    ventana('izq', 9.9, 11.8, y0, y1, 2.9, {vidrio: GM, marco: FR, nx: 2});
    // back
    rejilla(0.8, 13.7, y0, y1, 4, 1, (a0, a1, b0, b1, i) => {
      ventana('fondo', a0, a1, b0, b1, 21.7, {vidrio: i % 2 ? GM : GL, marco: FR, nx: 3});
    }, {margenX: 0.3, margenY: 0});
  }

  // ---------- SECOND STOREY ----------
  tira('frente', 0.75, 1.55, 4.3, 4.95, ZB, [], [GD]);
  tira('frente', 2.1, 7.05, 3.6, 5.0, ZB, [0.33, 0.67], [GC, GC, GC]);
  tira('frente', 7.4, 10.0, 3.6, 5.0, ZB, [0.17, 0.6], [GM, GL, GL]);
  tira('frente', 10.6, 13.35, 3.6, 5.0, ZB, [0.16, 0.5], [GD, GM, GM]);
  tira('der', 0.6, 1.8, 3.6, 5.0, RB, [], [GM]);
  tira('der', 2.5, 3.5, 4.1, 5.0, RB, [], [G]);
  tira('der', 6.2, 8.4, 3.6, 5.0, RB, [0.5], [GM, G]);
  tira('der', 13.2, 15.3, 3.6, 5.0, RB, [0.5], [GM, GL]);
  tira('der', 16.3, 18.3, 3.6, 5.0, RB, [0.5], [GL, G]);
  tira('der', 19.2, 21.1, 3.6, 5.0, RB, [0.5], [GM, GM]);
  ventana('izq', 9.9, 11.8, 3.6, 5.0, 2.9, {vidrio: GM, marco: FR, nx: 2});

  // ---------- GROUND FLOOR, FRONT ----------
  // Garage gate with black bars
  pano('frente', 0.7, 3.0, 0, 2.2, 0.75, 'liso', 0x0f1012);
  caja(0.7, 3.0, 2.08, 2.2, 0.62, 0.74, 'metal', BLK);
  caja(0.7, 3.0, 0.02, 0.12, 0.62, 0.74, 'metal', BLK);
  for (let i = 0; i <= 16; i++){
    const x = 0.7 + i * (2.26 / 16);
    caja(x, x + 0.04, 0, 2.2, 0.64, 0.7, 'metal', 0x34363a);
  }
  // Recessed glazed entrance
  tira('frente', 4.1, 6.9, 0.02, 2.2, 1.25, [0.28, 0.5, 0.72], [0x3d5355, 0x2c3a3c, 0x2c3a3c, 0x3d5355]);
  caja(5.36, 5.4, 0.8, 1.4, 1.1, 1.2, 'metal', 0xb8bcbe);
  caja(5.6, 5.64, 0.8, 1.4, 1.1, 1.2, 'metal', 0xb8bcbe);
  caja(4.1, 6.9, 0, 0.04, ZB, 1.3, 'concreto', 0x8a8a88);
  // Barred, curtained window
  tira('frente', 8.5, 12.8, 0.6, 2.2, ZB, [0.1, 0.5], [G, GC, GC]);
  for (let i = 1; i < 24; i++){
    const x = 8.5 + i * (4.3 / 24);
    caja(x - 0.012, x + 0.012, 0.6, 2.2, ZB - 0.09, ZB - 0.05, 'metal', 0xd2d4d6);
  }
  for (const y of [1.05, 1.75]) caja(8.5, 12.8, y, y + 0.025, ZB - 0.09, ZB - 0.05, 'metal', 0xd2d4d6);

  // Lettering over the entrance
  aviso('frente', 4.9, 6.1, 3.14, 3.46, ZB - 0.02, 'EDIFICIO', {fondo: W, tinta: 0x1d1e22});
  aviso('frente', 3.95, 7.05, 2.8, 3.12, ZB - 0.02, 'AVENIDA PEPE SIERRA', {fondo: W, tinta: 0x1d1e22});
  aviso('frente', 4.35, 6.65, 2.46, 2.78, ZB - 0.02, 'AV 116 N 12 49', {fondo: W, tinta: 0x1d1e22});
  aviso('frente', 12.75, 13.3, 3.1, 3.4, ZB - 0.02, 'AC 116', {fondo: 0x1f5a4a, tinta: 0xf0f0f0});

  // ---------- CURVED FLARE AT THE RIGHT CORNER ----------
  const N = 9, H = 2.3, FW = 0.8, zf2 = ZB + 0.4;
  const fx = y => RB + FW * Math.pow(1 - y / H, 2.2);
  for (let i = 0; i < N; i++){
    const ya = H * i / N, yb = H * (i + 1) / N, xa = fx(ya), xb = Math.max(fx(yb), RB + 0.002);
    cuad([RB, ya, ZB], [xa, ya, ZB], [xb, yb, ZB], [RB, yb, ZB], 'concreto', W);
    cuad([RB, ya, zf2], [xa, ya, zf2], [xb, yb, zf2], [RB, yb, zf2], 'concreto', W);
    cuad([xa, ya, ZB], [xa, ya, zf2], [xb, yb, zf2], [xb, yb, ZB], 'concreto', W2);
  }

  // ---------- GROUND FLOOR, RIGHT SIDE ----------
  tira('der', 0.95, 2.1, 0.9, 2.3, RB, [], [GM]);
  caja(RB - 0.02, RB + 0.05, 0, 2.3, 2.7, 3.6, 'metal', 0x2a2c30);
  caja(RB - 0.02, RB + 0.05, 0, S - 0.13, 4.3, 5.4, 'liso', BLK);
  tira('der', 6.2, 8.4, 0.9, 2.3, RB, [0.5], [G, GM]);
  tira('der', 13.2, 15.3, 0.9, 2.3, RB, [0.5], [G, GM]);
  caja(RB - 0.02, RB + 0.05, 0, 2.3, 16.6, 17.6, 'metal', 0x2a2c30);
  tira('der', 19.2, 21.1, 0.9, 2.3, RB, [0.5], [G, GM]);

  // ---------- BACK, LOWER STOREYS ----------
  for (const y of [0.9, 3.6]){
    rejilla(0.8, 13.4, y, y + 1.4, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 21.7, {vidrio: GM, marco: FR, nx: 3});
    }, {margenX: 0.3, margenY: 0});
  }

  // ---------- SET-BACK ATTIC ----------
  const T = 17.32;
  caja(1.9, 9.3, CT, T, 1.0, 8.0, 'liso', W);
  caja(1.8, 9.65, T, 17.48, 0.55, 8.2, 'metal', 0x2b2e33);
  cuad([1.8, T, 0.55], [9.65, T, 0.55], [9.65, T, 8.2], [1.8, T, 8.2], 'liso', W2);
  tira('frente', 2.3, 3.8, 15.5, 16.85, 1.0, [0.5], [GL, GL]);
  tira('frente', 4.2, 5.7, 15.5, 16.85, 1.0, [0.5], [GD, GM]);
  tira('frente', 6.1, 7.5, 15.5, 16.85, 1.0, [0.5], [GL, GL]);
  tira('frente', 7.85, 9.1, 15.5, 16.85, 1.0, [0.5], [G, GM]);
  ventana('fondo', 3.0, 5.0, 15.4, 16.8, 8.0, {vidrio: GM, marco: FR, nx: 2});
  ventana('fondo', 6.2, 8.2, 15.4, 16.8, 8.0, {vidrio: GM, marco: FR, nx: 2});
  // Lower step towards the right corner
  caja(9.3, 12.7, CT, 16.55, 1.5, 7.6, 'liso', W);
  caja(9.3, 13.05, 16.55, 16.7, 1.1, 7.8, 'metal', 0x2b2e33);
  cuad([9.3, 16.55, 1.1], [13.05, 16.55, 1.1], [13.05, 16.55, 7.8], [9.3, 16.55, 7.8], 'liso', W2);
  ventana('frente', 10.2, 11.9, 15.35, 16.3, 1.5, {vidrio: GL, marco: FR, nx: 2});
  ventana('der', 2.4, 4.2, 15.35, 16.3, 12.7, {vidrio: GM, marco: FR, nx: 2});
  ventana('der', 5.0, 6.8, 15.35, 16.3, 12.7, {vidrio: GM, marco: FR, nx: 2});
  // Tiled lean-to at the left end
  caja(0.4, 1.9, CT, 16.2, 1.4, 8.0, 'liso', W);
  caja(0.4, 1.9, 16.2, 17.15, 4.4, 8.0, 'liso', W);
  inclinado(0.4, 1.9, 16.2, 1.4, 17.17, 4.4, 'concreto', 0x4a4b4e);
  cuad([0.4, 16.2, 1.4], [0.4, 16.2, 2.9], [0.4, 16.2, 4.4], [0.4, 17.17, 4.4], 'liso', W);
  for (let i = 0; i < 7; i++){
    const x = 0.42 + i * 0.22;
    cuad([x, 16.23, 1.4], [x + 0.07, 16.23, 1.4], [x + 0.07, 17.2, 4.4], [x, 17.2, 4.4], 'concreto', 0x35363a);
  }
  caja(0.4, 1.9, 16.1, 16.22, 1.33, 1.42, 'metal', 0x2b2e33);
  ventana('frente', 0.65, 1.65, 15.3, 16.0, 1.4, {vidrio: G, marco: FR});

  // ---------- REAR ROOF: stair / tank room and glazed terrace edge ----------
  caja(5.2, 9.2, CT, 16.8, 13.6, 17.2, 'concreto', W2);
  caja(5.1, 9.3, 16.8, 16.92, 13.5, 17.3, 'liso', 0x6b6d6f);
  caja(7.8, 8.7, CT, 16.6, 17.18, 17.24, 'metal', 0x4a4d50);
  baranda('der', 13.0, 18.0, C2, 14.48, {alto: 0.9, color: 0x9aa5a2, vidrio: 0x8fb5a6});
}
