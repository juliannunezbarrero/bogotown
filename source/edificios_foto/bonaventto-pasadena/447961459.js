export const medidas = { ancho: 9.1, fondo: 26.6, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d8d3, BLANCO2 = 0xe6e4de, LADR = 0x94603f, NEGRO = 0x262321;
  const TEJA = [0xa5654a, 0x94573f, 0xb0755a, 0x855040, 0x9c6a52];
  const X0 = 0.1, X1 = 9.0;

  // Clay-tile roof plane: sloped base plus rounded barrel-tile columns
  function tejas(x0, x1, z0, y0, z1, y1, paso, alto){
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', 0x6e4334);
    const n = Math.max(1, Math.round((x1 - x0) / paso)), w = (x1 - x0) / n;
    const px = [0.04, 0.27, 0.73, 0.96], py = [0, 0.85, 0.85, 0];
    for (let i = 0; i < n; i++){
      const c = TEJA[(i * 7 + (i % 3) * 2) % 5], a = x0 + i * w;
      for (let k = 0; k < 3; k++){
        const xa = a + px[k] * w, xb = a + px[k + 1] * w;
        const ha = py[k] * alto, hb = py[k + 1] * alto;
        cuad([xa, y0 + ha, z0], [xb, y0 + hb, z0], [xb, y1 + hb, z1], [xa, y1 + ha, z1], 'liso', c);
      }
      cuad([a + px[0] * w, y0, z0], [a + px[3] * w, y0, z0],
           [a + px[2] * w, y0 + 0.85 * alto, z0], [a + px[1] * w, y0 + 0.85 * alto, z0], 'liso', 0x5a382c);
    }
  }
  // Triangular gable between eave, ridge and back
  function hastial(x, ze, ye, zr, yr, zb, yb, mat, col){
    cuad([x, ye, ze], [x, yb, zb], [x, (yr + yb) / 2, (zr + zb) / 2], [x, yr, zr], mat, col);
  }

  // ---------- Front single-storey volume ----------
  const D0 = 6.2, D1 = 8.6, HP = 2.45;
  caja(X0, D0, 0, 2.65, 0.1, 2.6, 'concreto', BLANCO);
  caja(D1, X1, 0, 2.65, 0.1, 2.6, 'concreto', BLANCO);
  caja(D0, D1, HP, 2.65, 0.1, 2.6, 'concreto', BLANCO);
  caja(D0, D1, 0, HP, 0.4, 2.6, 'liso', NEGRO);

  // Dark metal door: glazed top lights and horizontal panels
  rejilla(D0 + 0.06, D1 - 0.06, 1.98, HP - 0.04, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.4, {vidrio: 0x30363a, marco: 0x191716, grosor: 0.05, saliente: 0.05, nx: 1, ny: 2});
  }, {margenX: 0.02, margenY: 0.02});
  for (let i = 0; i < 6; i++){
    const y = 0.08 + i * 0.31;
    caja(D0 + 0.12, D1 - 0.12, y, y + 0.26, 0.36, 0.41, 'metal', 0x302b28);
  }
  caja(D0, D0 + 0.07, 0, HP, 0.3, 0.42, 'metal', 0x1a1817);
  caja(D1 - 0.07, D1, 0, HP, 0.3, 0.42, 'metal', 0x1a1817);
  caja(D0 + 0.16, D0 + 0.21, 0.95, 1.2, 0.3, 0.37, 'metal', 0x8b8780);

  // Tiled coping along the whole front wall
  caja(X0, X1, 2.55, 2.65, -0.12, 0.2, 'concreto', 0xb9b3a8);
  tejas(X0, X1, -0.28, 2.63, 0.6, 2.9, 0.36, 0.12);
  cuad([X0, 2.9, 0.6], [X1, 2.9, 0.6], [X1, 2.65, 0.9], [X0, 2.65, 0.9], 'liso', 0x7f4f3e);
  cuad([X1, 2.63, -0.28], [X1, 2.63, 0.9], [X1, 2.8, 0.7], [X1, 2.9, 0.6], 'liso', 0x8a5642);
  cuad([X0, 2.63, -0.28], [X0, 2.63, 0.9], [X0, 2.8, 0.7], [X0, 2.9, 0.6], 'liso', 0x8a5642);
  for (let i = 0; i < 12; i++){
    const a = X0 + i * (X1 - X0) / 12;
    caja(a + 0.02, a + 0.7, 2.86, 2.93 + (i % 3) * 0.012, 0.48, 0.72, 'liso', TEJA[(i * 3) % 5]);
  }
  techo(3.9, X1, 0.6, 2.5, 2.67, 'concreto', 0x8c857b);

  // ---------- Main house ----------
  const ZB = 2.5, ZW = 3.4, ZF = 14, XM = 3.9;
  caja(X0, X1, 0, 2.9, ZB, 18.3, 'concreto', BLANCO);
  caja(X0, XM, 2.9, 5.3, ZW, ZF, 'concreto', BLANCO);
  caja(XM, X1 - 0.12, 2.65, 5.35, ZB, ZF - 0.05, 'ladrillo', LADR);
  caja(X1 - 0.12, X1, 2.65, 5.35, ZB + 0.02, ZF, 'concreto', BLANCO);
  caja(XM, X1, 2.65, 5.35, ZF - 0.05, ZF, 'concreto', BLANCO);

  // Lower tiled roof in front of the white upper wall
  tejas(X0, XM, 0.85, 2.76, ZW, 3.25, 0.32, 0.11);
  cuad([X0, 2.65, 0.85], [X0, 2.65, ZW], [X0, 3.25, ZW], [X0, 2.76, 0.85], 'concreto', BLANCO);
  cuad([XM, 2.65, 0.85], [XM, 2.65, ZW], [XM, 3.25, ZW], [XM, 2.76, 0.85], 'concreto', BLANCO);

  // White wing: sliding window with curtains
  ventana('frente', 0.65, 3.0, 3.6, 4.75, ZW, {vidrio: 0x8d999e, marco: 0xd8d8d5, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1});
  caja(0.58, 3.07, 3.49, 3.6, ZW - 0.12, ZW + 0.02, 'liso', BLANCO2);

  // Brick wing: tall window closed with cream panels, glass strip below
  const P0 = 4.1, P1 = 6.4;
  ventana('frente', P0, P1, 2.92, 3.24, ZB, {vidrio: 0x3a4145, marco: 0x2c2927, grosor: 0.05, saliente: 0.07, nx: 6, ny: 1});
  caja(P0, P1, 3.24, 5.0, ZB - 0.03, ZB + 0.02, 'liso', 0xa39d7f);
  for (let i = 0; i < 8; i++){
    const w = (P1 - P0 - 0.16) / 8, a = P0 + 0.08 + i * w;
    const corte = i % 2 ? 3.75 : 4.05;
    const ys = [3.28, corte, corte + 0.5, 4.96];
    for (let k = 0; k < 3; k++){
      pano('frente', a + 0.012, a + w - 0.012, ys[k] + 0.01, ys[k + 1] - 0.01, ZB - 0.04, 'liso', k === 0 ? 0xbdb487 : 0xc9c5a8);
    }
  }
  caja(P0 - 0.05, P0 + 0.03, 2.9, 5.05, ZB - 0.09, ZB + 0.02, 'metal', 0x3a3430);
  caja(P1 - 0.03, P1 + 0.06, 2.9, 5.05, ZB - 0.09, ZB + 0.02, 'metal', 0x2f2a27);
  caja(P0 - 0.08, P1 + 0.08, 5.0, 5.07, ZB - 0.12, ZB + 0.02, 'liso', 0xd5d3cb);
  caja(P1 - 0.2, P1 - 0.1, 4.05, 4.15, ZB - 0.08, ZB, 'metal', 0x3a3430);

  // Brick wing: dark barred window, white lintel and sill, planter
  const Q0 = 6.95, Q1 = 8.8;
  ventana('frente', Q0, Q1, 3.72, 4.78, ZB, {vidrio: 0x545a5b, marco: 0x2b2624, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1});
  for (let i = 1; i < 12; i++){
    const x = Q0 + i * (Q1 - Q0) / 12;
    caja(x - 0.007, x + 0.007, 3.72, 4.78, ZB - 0.075, ZB - 0.055, 'metal', 0x3b3633);
  }
  for (let j = 1; j < 4; j++){
    const y = 3.72 + j * 0.265;
    caja(Q0, Q1, y - 0.007, y + 0.007, ZB - 0.08, ZB - 0.055, 'metal', 0x3b3633);
  }
  caja(Q0 - 0.05, X1, 4.8, 5.08, ZB - 0.08, ZB + 0.03, 'liso', 0xcfcdc5);
  caja(Q0 - 0.05, X1 - 0.05, 3.6, 3.71, ZB - 0.12, ZB + 0.02, 'liso', BLANCO2);
  caja(Q0 + 0.2, Q1 - 0.35, 3.34, 3.5, ZB - 0.16, ZB + 0.02, 'liso', 0xb0603c);

  // Drain pipe at the junction and cable on brick
  caja(XM - 0.1, XM - 0.02, 3.1, 5.3, ZW - 0.1, ZW + 0.01, 'liso', 0xc9c7c0);
  caja(6.6, 6.63, 2.7, 5.1, ZB - 0.03, ZB + 0.01, 'liso', 0x2b2826);

  // ---------- Eaves and tiled gable roofs ----------
  const ZR = 8.2;
  caja(X0, 3.8, 5.08, 5.3, 2.85, ZW + 0.1, 'liso', BLANCO2);
  caja(3.72, X1, 5.12, 5.38, 1.9, ZB + 0.1, 'liso', BLANCO2);
  caja(3.72, XM + 0.05, 5.12, 5.38, ZB, ZF, 'liso', BLANCO2);
  caja(X0, X1, 5.12, 5.3, ZF - 0.1, ZF + 0.35, 'liso', BLANCO2);

  tejas(X0, 3.76, 2.78, 5.29, ZR, 6.5, 0.25, 0.09);
  tejas(X0, 3.76, ZF + 0.4, 5.29, ZR, 6.5, 0.25, 0.09);
  tejas(3.72, X1, 1.82, 5.37, ZR, 6.7, 0.25, 0.09);
  tejas(3.72, X1, ZF + 0.4, 5.31, ZR, 6.7, 0.25, 0.09);
  caja(X0, 3.76, 6.45, 6.64, ZR - 0.13, ZR + 0.13, 'liso', 0x8f5641);
  caja(3.72, X1, 6.65, 6.85, ZR - 0.13, ZR + 0.13, 'liso', 0x8f5641);

  hastial(X0, 2.85, 5.29, ZR, 6.5, ZF + 0.4, 5.29, 'concreto', BLANCO);
  hastial(X1, 1.9, 5.36, ZR, 6.7, ZF + 0.4, 5.31, 'concreto', BLANCO);
  hastial(3.72, 1.9, 5.36, ZR, 6.7, ZF + 0.4, 5.31, 'liso', BLANCO2);

  // ---------- Right side: long wooden-framed opening ----------
  caja(X1 - 0.02, X1 + 0.04, 1.2, 2.2, 0.9, 5.6, 'liso', 0x4d3327);
  for (let i = 0; i < 5; i++){
    const a = 0.98 + i * 0.92;
    ventana('der', a, a + 0.86, 1.28, 2.12, X1 + 0.04, {vidrio: 0x3b3f40, marco: 0x5b3c2c, grosor: 0.06, saliente: 0.03, nx: 2, ny: 1});
  }

  // ---------- Back of the house ----------
  ventana('fondo', 0.8, 3.0, 3.7, 4.8, ZF, {vidrio: 0x77858b, marco: 0xd5d5d0, nx: 2, ny: 1});
  ventana('fondo', 4.4, 5.8, 3.7, 4.8, ZF, {vidrio: 0x77858b, marco: 0xd5d5d0, nx: 2, ny: 1});
  ventana('fondo', 6.7, 8.4, 3.7, 4.8, ZF, {vidrio: 0x77858b, marco: 0xd5d5d0, nx: 2, ny: 1});
  techo(X0, X1, ZF, 18.3, 2.92, 'concreto', 0x8f8a80);
  caja(X0, X0 + 0.12, 2.9, 3.25, ZF, 18.3, 'concreto', BLANCO);
  caja(X1 - 0.12, X1, 2.9, 3.25, ZF, 18.3, 'concreto', BLANCO);
  caja(X0, X1, 2.9, 3.25, 18.18, 18.3, 'concreto', BLANCO);
  ventana('fondo', 0.6, 3.0, 0.1, 2.2, 18.3, {vidrio: 0x6f7d83, marco: 0x4a3a30, nx: 3, ny: 1});
  ventana('fondo', 3.7, 5.4, 1.0, 2.2, 18.3, {vidrio: 0x6f7d83, marco: 0x4a3a30, nx: 2, ny: 1});

  // Single-storey rear wing
  caja(6.1, X1, 0, 2.6, 18.3, 26.4, 'concreto', BLANCO);
  tejas(6.1, X1, 26.5, 2.62, 18.3, 3.15, 0.29, 0.09);
  for (const x of [6.1, X1]){
    cuad([x, 2.6, 18.3], [x, 2.6, 26.5], [x, 2.62, 26.5], [x, 3.15, 18.3], 'concreto', BLANCO);
  }
  for (let i = 0; i < 2; i++){
    const z = 19.5 + i * 3.4;
    ventana('izq', z, z + 1.7, 1.0, 2.15, 6.1, {vidrio: 0x6f7d83, marco: 0x4a3a30, nx: 2, ny: 1});
  }
  ventana('fondo', 6.9, 8.2, 1.1, 2.1, 26.4, {vidrio: 0x6f7d83, marco: 0x4a3a30, nx: 2, ny: 1});
}
