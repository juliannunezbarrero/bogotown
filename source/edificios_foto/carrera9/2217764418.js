export const medidas = { ancho: 6.5, fondo: 22, alto: 16.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa2583f, BR2 = 0x94503a, GR = 0xc3c7cc, GR2 = 0xaeb3b9, WH = 0xdfe1e2;
  const VI = 0x8795a5, DK = 0x2b2d31, SL = 0x555a61, OR = 0xb0694a;
  const X = 1.3, W = 6.5, ZF = 0.5, ZM = 11, ZB = 21.85;

  // ---------- main volumes ----------
  caja(X, W, 0, 13.3, ZF, ZM, 'ladrillo', BR);
  caja(0, W, 0, 12.4, ZM, ZB, 'ladrillo', BR);

  // front block: sloping brick parapet and roof (peak at z = 5)
  const H0 = 13.3, H1 = 14.8, H2 = 14.2, ZP = 5;
  for (const x of [X, W]) {
    cuad([x, 13.28, ZF], [x, 13.28, ZP], [x, H1, ZP], [x, H0, ZF], 'ladrillo', BR);
    cuad([x, 13.28, ZP], [x, 13.28, ZM], [x, H2, ZM], [x, H1, ZP], 'ladrillo', BR);
  }
  inclinado(X, W, H0, ZF, H1, ZP, 'liso', SL);
  inclinado(X, W, H1, ZP, H2, ZM, 'liso', SL);
  pano('fondo', X, W, 12.4, H2, ZM, 'ladrillo', BR);
  // coping along the left parapet
  cuad([X, H0 + 0.02, ZF], [X + 0.25, H0 + 0.02, ZF], [X + 0.25, H1 + 0.02, ZP], [X, H1 + 0.02, ZP], 'ladrillo', BR2);
  cuad([X, H1 + 0.02, ZP], [X + 0.25, H1 + 0.02, ZP], [X + 0.25, H2 + 0.02, ZM], [X, H2 + 0.02, ZM], 'ladrillo', BR2);

  // rooftop volume with pale band and dark railing
  caja(2.7, W, 13.4, 15.6, 5.4, 10.6, 'ladrillo', OR);
  caja(2.62, W, 14.5, 15.15, 5.32, 5.5, 'liso', WH);
  caja(2.6, W, 15.6, 15.75, 5.3, 10.7, 'concreto', 0x77716b);
  baranda('frente', 2.8, 6.4, 15.75, 5.45, { alto: 0.55, color: DK, vidrio: 0x5b626a });
  baranda('izq', 5.45, 10.5, 15.75, 2.8, { alto: 0.55, color: DK, vidrio: 0x5b626a });
  baranda('fondo', 2.8, 6.4, 15.75, 10.5, { alto: 0.55, color: DK, cada: 0.4 });

  // ---------- rear block: set-back top floor with ribbon window ----------
  const xa = 0.55, za = 11.9, zb = 21.2;
  caja(xa, W, 12.4, 13.7, za, zb, 'ladrillo', BR);
  cuad([xa, 13.7, za], [xa, 13.7, zb], [xa, 14.05, zb], [xa, 14.6, za], 'ladrillo', BR);
  cuad([W, 13.7, za], [W, 13.7, zb], [W, 14.05, zb], [W, 14.6, za], 'ladrillo', BR);
  pano('frente', xa, W, 13.7, 14.6, za, 'ladrillo', BR);
  pano('fondo', xa, W, 13.7, 14.05, zb, 'ladrillo', BR);
  inclinado(xa, W, 14.6, za, 14.05, zb, 'liso', SL);
  ventana('izq', 13.2, 18.8, 12.65, 13.5, xa, { vidrio: VI, marco: WH, nx: 4 });
  ventana('izq', 19.4, 20.4, 12.65, 13.5, xa, { vidrio: VI, marco: WH });
  // coping of the lower parapet
  caja(0, 0.22, 12.4, 12.55, ZM, ZB, 'ladrillo', BR2);
  caja(0, X, 12.4, 12.55, ZM, ZM + 0.22, 'ladrillo', BR2);
  caja(0, W, 12.4, 12.55, ZB - 0.22, ZB, 'ladrillo', BR2);

  // ---------- step between blocks: slot windows, hood and ledge ----------
  ventana('frente', 0.5, 1.22, 5.0, 6.3, ZM, { vidrio: VI, marco: WH, ny: 2 });
  ventana('frente', 0.5, 1.22, 6.5, 7.9, ZM, { vidrio: VI, marco: WH, ny: 2 });
  caja(0.4, X, 6.3, 6.5, ZM - 0.12, ZM, 'liso', GR);
  inclinado(0.25, X, 8.3, ZM - 0.75, 8.75, ZM, 'metal', 0x5a5d61);
  caja(0.25, X, 8.22, 8.3, ZM - 0.75, ZM, 'metal', 0x5a5d61);
  caja(0.3, X, 2.5, 2.65, ZM - 0.45, ZM, 'concreto', GR);
  ventana('frente', 0.5, 1.22, 2.75, 3.9, ZM, { vidrio: VI, marco: WH, ny: 2 });

  // ---------- main facade ----------
  // brick piers at both ends, white downpipe on the corner
  caja(X, 2.0, 0, 13.3, 0.35, ZF, 'ladrillo', BR);
  caja(6.15, W, 0, 13.3, 0.35, ZF, 'ladrillo', BR);
  caja(X + 0.02, X + 0.14, 0, 13.2, 0.23, 0.35, 'liso', 0xe8e8e6);
  caja(X, 2.0, 13.3, 13.42, 0.3, 0.7, 'ladrillo', BR2);

  // light grey rendered bands between the windows
  const xl = 2.0, xr = 6.15, zg = 0.38;
  const bands = [[2.3, 3.5], [4.95, 5.35], [7.55, 8.6], [10.15, 10.5]];
  for (const b of bands) caja(xl, xr, b[0], b[1], zg, ZF, 'liso', GR);
  for (const p of [[2.0, 2.08], [3.98, 4.16], [6.05, 6.15]])
    caja(p[0], p[1], 2.3, 10.5, zg, ZF, 'liso', GR);
  // brick plinth
  caja(xl, xr, 0, 1.3, 0.42, ZF, 'ladrillo', BR2);
  caja(xl, xr, 1.3, 1.4, 0.36, ZF, 'concreto', GR2);

  for (const c of [[2.08, 3.98], [4.16, 6.05]]) {
    ventana('frente', c[0], c[1], 1.4, 2.3, ZF, { vidrio: 0x3d444c, marco: WH, nx: 3 });
    ventana('frente', c[0], c[1], 3.5, 4.95, ZF, { vidrio: VI, marco: WH, nx: 2 });
    ventana('frente', c[0], c[1], 5.35, 7.55, ZF, { vidrio: VI, marco: WH, nx: 2 });
    ventana('frente', c[0], c[1], 8.6, 10.15, ZF, { vidrio: VI, marco: WH, nx: 2 });
  }
  // shallow balcony with bars
  caja(xl, xr, 5.22, 5.35, 0.12, ZF, 'liso', GR);
  baranda('frente', xl + 0.03, xr - 0.03, 5.35, 0.17, { alto: 1.0, color: 0xb9bdc1, cada: 0.14 });

  // ---------- projecting attic bay with gable ----------
  const b0 = 1.98, b1 = 4.12, bc = (b0 + b1) / 2, ye = 12.75, ya = 14.0;
  caja(b0, b1, 10.3, ye, 0.08, ZF + 0.1, 'liso', GR);
  ventana('frente', b0 + 0.14, b1 - 0.14, 11.2, 12.6, 0.08, { vidrio: VI, marco: WH, nx: 2 });
  // gable face and its triangular glass
  cuad([b0, ye, 0.08], [b1, ye, 0.08], [bc + 0.02, ya - 0.04, 0.08], [bc - 0.02, ya - 0.04, 0.08], 'liso', WH);
  cuad([b0 + 0.42, ye + 0.12, 0.05], [b1 - 0.42, ye + 0.12, 0.05], [bc + 0.02, ya - 0.34, 0.05], [bc - 0.02, ya - 0.34, 0.05], 'vidrio', 0x69737e);
  caja(b0 - 0.12, b1 + 0.12, ye - 0.06, ye + 0.05, 0.0, 0.5, 'liso', WH);
  // gable roof running back into the main slope
  const o0 = b0 - 0.18, o1 = b1 + 0.18, yo = ye - 0.02, zr = 3.2;
  cuad([o0, yo, 0], [bc, ya, 0], [bc, ya, zr], [o0, yo, zr], 'liso', SL);
  cuad([o1, yo, 0], [bc, ya, 0], [bc, ya, zr], [o1, yo, zr], 'liso', SL);
  // pale bargeboards
  cuad([o0, yo, 0.01], [bc, ya, 0.01], [bc, ya - 0.2, 0.01], [o0 + 0.05, yo - 0.12, 0.01], 'liso', WH);
  cuad([o1, yo, 0.01], [bc, ya, 0.01], [bc, ya - 0.2, 0.01], [o1 - 0.05, yo - 0.12, 0.01], 'liso', WH);

  // brick beside the bay: coping and black flue
  caja(4.12, W, 13.3, 13.42, 0.3, 0.7, 'ladrillo', BR2);
  caja(4.85, 5.07, 11.0, 14.9, 0.13, 0.35, 'metal', DK);
  caja(4.8, 5.12, 14.9, 15.15, 0.08, 0.4, 'metal', DK);
  for (const y of [11.4, 12.9]) caja(4.82, 5.1, y, y + 0.08, 0.12, ZF, 'metal', DK);

  // ---------- flues on the left edge ----------
  caja(1.4, 1.64, 14.0, 15.3, 10.4, 10.64, 'metal', DK);
  caja(1.35, 1.69, 15.3, 15.5, 10.35, 10.69, 'metal', DK);
  caja(0.25, 0.47, 12.35, 15.0, 21.0, 21.22, 'metal', DK);
  caja(0.2, 0.52, 15.0, 15.2, 20.95, 21.27, 'metal', DK);

  // ---------- rear facade (inferred) ----------
  for (let f = 1; f < 4; f++) {
    const y = 0.9 + f * 2.6;
    caja(0.6, 5.9, y - 0.15, y, ZB, ZB + 0.08, 'liso', GR);
    ventana('fondo', 0.7, 2.9, y, y + 1.45, ZB, { vidrio: VI, marco: WH, nx: 2 });
    ventana('fondo', 3.6, 5.8, y, y + 1.45, ZB, { vidrio: VI, marco: WH, nx: 2 });
  }
  ventana('fondo', 0.7, 2.9, 0.9, 2.3, ZB, { vidrio: VI, marco: WH, nx: 2 });
  ventana('fondo', 4.1, 5.2, 0.05, 2.3, ZB, { vidrio: 0x4a525a, marco: WH });
  ventana('fondo', 1.6, 5.2, 12.7, 13.5, zb, { vidrio: VI, marco: WH, nx: 3 });
}
