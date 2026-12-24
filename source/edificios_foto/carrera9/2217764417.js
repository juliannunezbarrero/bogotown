export const medidas = { ancho: 11.1, fondo: 6.5, alto: 14.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa65a3e, CONC = 0xb9bcbf, CONC2 = 0xa9adb0, WHITE = 0xe2e2de;
  const FRAME = 0xd0d3d5, DARK = 0x2b2d30, ROOF = 0x5d6165, RAIL = 0x9da3a8;
  const CURT = 0x8f989f, GLASS = 0x46525c;
  const W = 11.1, ZB = 6.4, ZF = 0.08, T = 10.7;

  // ---- main massing: four storeys ----
  caja(0, W, 0, T, 0.15, ZB, 'ladrillo', BRICK);

  // brick piers, slightly proud of the concrete bays
  caja(0, 0.9, 0, T, 0, 0.15, 'ladrillo', BRICK);
  caja(4.7, 6.3, 0, T, 0, 0.15, 'ladrillo', BRICK);
  caja(10.1, W, 0, T, 0, 0.15, 'ladrillo', BRICK);

  // stepped tops of the piers
  caja(0, 0.9, T, 13.2, 0, 1.7, 'ladrillo', BRICK);
  caja(4.7, 5.5, T, 11.9, 0, 1.7, 'ladrillo', BRICK);
  caja(5.5, 6.3, T, 13.0, 0, 1.7, 'ladrillo', BRICK);
  caja(10.1, W, T, 11.0, 0, 1.7, 'ladrillo', BRICK);
  caja(0, 0.9, 13.2, 13.27, 0, 1.7, 'concreto', CONC2);
  caja(5.5, 6.3, 13.0, 13.07, 0, 1.7, 'concreto', CONC2);

  // ---- set-back attic storey, roof falling towards the back ----
  caja(0, W, T, 12.0, 1.7, ZB, 'ladrillo', BRICK);
  pano('frente', 0, W, 12.0, 13.0, 1.7, 'ladrillo', BRICK);
  cuad([0, 12.0, 1.7], [0, 13.0, 1.7], [0, 12.2, ZB], [0, 12.0, ZB], 'ladrillo', BRICK);
  cuad([W, 12.0, 1.7], [W, 13.0, 1.7], [W, 12.2, ZB], [W, 12.0, ZB], 'ladrillo', BRICK);
  pano('fondo', 0, W, 12.0, 12.2, ZB, 'ladrillo', BRICK);
  inclinado(0, W, 13.0, 1.7, 12.2, ZB, 'liso', 0x8a4f3b);

  // ---- the two twin bays ----
  const bays = [0.9, 6.3];
  for (let b = 0; b < 2; b++) {
    const X = bays[b];
    caja(X, X + 3.8, 0, T, ZF, 0.2, 'concreto', CONC);

    const cols = [[X + 0.1, X + 1.82], [X + 1.98, X + 3.7]];
    const rows = [[0.95, 2.3], [3.6, 5.1], [5.55, 7.9], [9.0, 10.5]];
    for (let r = 0; r < rows.length; r++) {
      for (let c = 0; c < 2; c++) {
        let g = GLASS;
        if (b === 0 && r > 0) g = CURT;
        if (b === 1 && r === 1) g = 0x7f8b8a;
        ventana('frente', cols[c][0], cols[c][1], rows[r][0], rows[r][1], ZF,
          { vidrio: g, marco: FRAME, grosor: 0.06, nx: 2, ny: 1 });
      }
    }
    // horizontal blinds on the second storey
    for (let c = 0; c < 2; c++) {
      for (let k = 0; k < 5; k++) {
        const y = 3.85 + k * 0.24;
        pano('frente', cols[c][0] + 0.08, cols[c][0] + 0.8, y, y + 0.08, ZF - 0.045, 'liso', 0xb9c0c0);
      }
    }
    // slab edge and shallow full-width balcony railing
    caja(X, X + 3.8, 5.38, 5.5, -0.1, ZF, 'concreto', CONC2);
    baranda('frente', X + 0.03, X + 3.77, 5.5, -0.06, { alto: 0.95, color: RAIL, cada: 0.16 });
    // panel joints
    caja(X, X + 3.8, 3.0, 3.03, ZF - 0.015, ZF, 'liso', 0x8d9194);
    caja(X, X + 3.8, 8.35, 8.38, ZF - 0.015, ZF, 'liso', 0x8d9194);

    // ---- projecting gabled dormer ----
    const d0 = X + 0.05, d1 = X + 2.25, m = (d0 + d1) / 2;
    const zf = -0.3, ze = -0.42, zb = 4.0;
    caja(d0, d1, 10.35, 13.3, zf, zb, 'concreto', CONC);
    ventana('frente', d0 + 0.2, d1 - 0.2, 11.65, 13.1, zf,
      { vidrio: b === 0 ? CURT : GLASS, marco: FRAME, grosor: 0.06, nx: 2, ny: 1 });
    if (b === 0) {
      for (let k = 0; k < 5; k++) {
        pano('frente', d0 + 0.28, d1 - 0.28, 11.85 + k * 0.24, 11.92 + k * 0.24, zf - 0.045, 'liso', 0xc3c9cc);
      }
    }
    const oL = d0 - 0.15, oR = d1 + 0.15, yo = 13.2, ya = 14.65;
    const iL = d0 + 0.32, iR = d1 - 0.32, yi = 13.42, yb = 14.3;
    // concrete gable frame
    cuad([oL, yo, ze], [iL, yi, ze], [m, yb, ze], [m, ya, ze], 'concreto', CONC);
    cuad([oR, yo, ze], [iR, yi, ze], [m, yb, ze], [m, ya, ze], 'concreto', CONC);
    cuad([oL, yo, ze], [oR, yo, ze], [iR, yi, ze], [iL, yi, ze], 'concreto', CONC);
    // reveals of the triangular window
    cuad([iL, yi, ze], [m, yb, ze], [m, yb, zf], [iL, yi, zf], 'concreto', CONC2);
    cuad([iR, yi, ze], [m, yb, ze], [m, yb, zf], [iR, yi, zf], 'concreto', CONC2);
    cuad([iL, yi, ze], [iR, yi, ze], [iR, yi, zf], [iL, yi, zf], 'concreto', CONC2);
    // triangular glass
    cuad([iL, yi, zf - 0.02], [iR, yi, zf - 0.02], [(iR + m) / 2, (yi + yb) / 2, zf - 0.02], [m, yb, zf - 0.02], 'vidrio', GLASS);
    caja(m - 0.025, m + 0.025, yi, yb - 0.03, zf - 0.06, zf - 0.02, 'metal', FRAME);
    // soffit, roof planes and rear gable
    cuad([oL, yo, ze], [oR, yo, ze], [oR, yo, zf], [oL, yo, zf], 'concreto', CONC2);
    cuad([oL, yo, ze], [m, ya, ze], [m, ya, zb], [oL, yo, zb], 'liso', ROOF);
    cuad([oR, yo, ze], [m, ya, ze], [m, ya, zb], [oR, yo, zb], 'liso', ROOF);
    cuad([oL, yo, zb], [oR, yo, zb], [(oR + m) / 2, (yo + ya) / 2, zb], [m, ya, zb], 'concreto', CONC2);
    caja(m - 0.06, m + 0.06, ya - 0.06, ya + 0.03, ze, zb, 'metal', ROOF);

    // brick wall next to the dormer, carrying the black flue
    caja(d1, X + 2.95, T, 12.9, 0.15, 1.7, 'ladrillo', BRICK);
    const fx = X + 2.62;
    caja(fx - 0.11, fx + 0.11, 11.3, 14.5, -0.07, 0.15, 'metal', DARK);
    caja(fx - 0.17, fx + 0.17, 14.35, 14.7, -0.13, 0.21, 'metal', DARK);
    caja(fx - 0.15, fx + 0.15, 12.35, 12.45, -0.11, 0.15, 'metal', DARK);

    // small recessed terrace
    techo(X + 2.95, X + 3.8, 0.15, 1.7, T + 0.02, 'concreto', 0x8f8c86);
    pano('frente', X + 2.95, X + 3.8, T, 12.95, 1.68, 'metal', 0x9a9ea1);
    ventana('frente', X + 3.03, X + 3.72, T + 0.08, 12.6, 1.68, { vidrio: GLASS, marco: FRAME, grosor: 0.05 });
    baranda('frente', X + 2.95, X + 3.8, T, 0.2, { alto: 0.95, color: RAIL, cada: 0.14 });
  }

  // "for rent / sale" sign in the third-storey window
  aviso('frente', 6.46, 7.24, 6.6, 7.82, 0.01, '2 ALCOBAS ESTUDIO 2 BAÑOS 2 GARAJES', { fondo: 0xe9ece6, tinta: 0x27473f });

  // ---- white downpipes with brackets ----
  const pipes = [[0.6, 13.0], [5.25, 11.4], [5.7, 12.9], [10.92, 10.7]];
  for (let i = 0; i < pipes.length; i++) {
    const x = pipes[i][0], h = pipes[i][1];
    caja(x - 0.05, x + 0.05, 0, h, -0.1, 0, 'liso', WHITE);
    for (let y = 2; y < h; y += 2.6) {
      caja(x - 0.08, x + 0.08, y, y + 0.06, -0.12, 0, 'metal', 0xc4c4c0);
    }
  }

  // ---- satellite dish on the central pier ----
  caja(5.77, 5.83, 13.07, 13.6, 0.5, 0.56, 'metal', 0x55585b);
  const cx = 5.8, cy = 13.6, R = 0.32, q = 0.133, zd = 0.49;
  cuad([cx - R, cy - q, zd], [cx + R, cy - q, zd], [cx + R, cy + q, zd], [cx - R, cy + q, zd], 'metal', 0x6d7073);
  cuad([cx - R, cy + q, zd], [cx + R, cy + q, zd], [cx + q, cy + R, zd], [cx - q, cy + R, zd], 'metal', 0x6d7073);
  cuad([cx - R, cy - q, zd], [cx + R, cy - q, zd], [cx + q, cy - R, zd], [cx - q, cy - R, zd], 'metal', 0x6d7073);

  // ---- rear facade (inferred): same two-bay rhythm ----
  for (let b = 0; b < 2; b++) {
    const X = bays[b];
    for (let f = 0; f < 4; f++) {
      const y = 0.3 + f * 2.6;
      if (f > 0) {
        ventana('fondo', X + 0.2, X + 1.8, y + 0.9, y + 2.2, ZB, { vidrio: GLASS, marco: FRAME, nx: 2 });
        ventana('fondo', X + 2.2, X + 3.5, y + 0.9, y + 2.2, ZB, { vidrio: GLASS, marco: FRAME, nx: 2 });
      } else {
        ventana('fondo', X + 0.2, X + 1.8, 1.1, 2.4, ZB, { vidrio: GLASS, marco: FRAME, nx: 2 });
        caja(X + 2.4, X + 3.4, 0, 2.3, ZB, ZB + 0.05, 'metal', 0x54483f);
      }
    }
  }
  for (let f = 1; f < 5; f++) {
    const y = 0.15 + f * 2.6;
    caja(0, W, y, y + 0.15, ZB, ZB + 0.04, 'concreto', CONC2);
  }

  // ---- roof edge flashings ----
  caja(0, W, 12.17, 12.27, ZB - 0.12, ZB + 0.05, 'concreto', CONC2);
  caja(10.1, W, 11.0, 11.07, 0, 1.7, 'concreto', CONC2);
  caja(4.7, 5.5, 11.9, 11.97, 0, 1.7, 'concreto', CONC2);
}
