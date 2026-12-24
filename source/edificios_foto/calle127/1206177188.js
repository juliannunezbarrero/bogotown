export const medidas = { ancho: 36.4, fondo: 29.0, alto: 26.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 36.4, F = 0.5, B = 28.5;
  const LAD = 0xb0694a, BLA = 0xd8d2c4, PIE = 0xcdc2a6, VID = 0x4d6b64, VOS = 0x2f4842;
  const OSC = 0x262c2a, MAR = 0x3b423e, GRI = 0x8d8b85;
  const filas = [5.3, 8.3, 11.3, 14.3, 17.3, 20.3];

  // box attached to a face, projecting outwards by "s"
  function pegado(cara, a0, a1, y0, y1, p, s, mat, col){
    const e = 0.03;
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p + e, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - e, p + s, mat, col);
    else if (cara === 'izq') caja(p - s, p + e, y0, y1, a0, a1, mat, col);
    else caja(p - e, p + s, y0, y1, a0, a1, mat, col);
  }
  const signo = { frente: -1, fondo: 1, izq: -1, der: 1 };

  // window with a deep stone surround
  function hueco(cara, c, yc, p){
    const w = 0.8, h = 0.78, g = 0.19, s = 0.12;
    pegado(cara, c - w, c + w, yc + h - g, yc + h, p, s, 'liso', PIE);
    pegado(cara, c - w, c + w, yc - h, yc - h + g, p, s, 'liso', PIE);
    pegado(cara, c - w, c - w + g, yc - h + g, yc + h - g, p, s, 'liso', PIE);
    pegado(cara, c + w - g, c + w, yc - h + g, yc + h - g, p, s, 'liso', PIE);
    ventana(cara, c - w + g, c + w - g, yc - h + g, yc + h - g, p, { vidrio: VID, marco: MAR, grosor: 0.05, saliente: 0.03 });
    pano(cara, c - w + g, c + w - g, yc + 0.27, yc + 0.32, p + signo[cara] * 0.04, 'liso', MAR);
  }
  // light window
  function simple(cara, c, yc, p, blanco){
    const w = blanco ? 0.68 : 0.8, h = blanco ? 0.66 : 0.78;
    ventana(cara, c - w, c + w, yc - h, yc + h, p, { vidrio: VID, marco: PIE, grosor: blanco ? 0.07 : 0.18, saliente: 0.08 });
  }
  function columna(cx, cz, r, y0, y1, col){
    const n = 12;
    for (let i = 0; i < n; i++){
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', col);
    }
  }
  function pretil(x0, x1, z0, z1, y0, y1){
    const t = 0.22;
    caja(x0, x1, y0, y1, z0, z0 + t, 'concreto', BLA);
    caja(x0, x1, y0, y1, z1 - t, z1, 'concreto', BLA);
    caja(x0, x0 + t, y0, y1, z0 + t, z1 - t, 'concreto', BLA);
    caja(x1 - t, x1, y0, y1, z0 + t, z1 - t, 'concreto', BLA);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y0 + 0.03, 'concreto', GRI);
    // dark flashing on the street edge
    caja(x0, x1, y1, y1 + 0.06, z0, z0 + t, 'liso', 0x6d6a62);
  }

  // ---------- SIDE WINGS ----------
  for (let k = 0; k < 2; k++){
    const der = k === 1;
    const C = (x0, x1, y0, y1, z0, z1, m, c) =>
      der ? caja(W - x1, W - x0, y0, y1, z0, z1, m, c) : caja(x0, x1, y0, y1, z0, z1, m, c);
    C(1.1, 7.4, 6.9, 19.0, F, 1.5, 'ladrillo', LAD);
    C(0.2, 7.4, 4.0, 21.3, 1.5, B, 'ladrillo', LAD);
    // stone base and crown
    C(0.05, 7.43, 3.1, 6.95, F - 0.15, 3.2, 'concreto', BLA);
    C(0.05, 7.43, 18.9, 22.0, F - 0.15, 3.2, 'concreto', BLA);
    C(0.05, 7.43, 3.1, 4.0, 3.2, 26.2, 'concreto', BLA);
    C(0.05, 7.43, 21.3, 22.0, 3.2, 26.2, 'concreto', BLA);
    C(0.05, 7.43, 3.1, 6.95, 26.2, 28.65, 'concreto', BLA);
    C(0.05, 7.43, 18.9, 22.0, 26.2, 28.65, 'concreto', BLA);
    if (der) pretil(W - 7.43, W - 0.05, F - 0.15, 28.65, 22.0, 22.7);
    else pretil(0.05, 7.43, F - 0.15, 28.65, 22.0, 22.7);
    // round corner column in its notch
    columna(der ? W - 0.62 : 0.62, 0.98, 0.42, 6.93, 18.93, BLA);

    for (let j = 0; j < 6; j++){
      const blanco = j === 0 || j === 5;
      for (const c0 of [2.3, 5.3]){
        const c = der ? W - c0 : c0;
        if (blanco){
          simple('frente', c, filas[j], F - 0.15, true);
          simple('fondo', c, filas[j], 28.65, true);
        } else {
          hueco('frente', c, filas[j], F);
          simple('fondo', c, filas[j], B, false);
        }
      }
      for (let i = 0; i < 6; i++){
        const z = 6.0 + i * 3.3;
        if (der) hueco('der', z, filas[j], W - 0.2);
        else simple('izq', z, filas[j], 0.2, false);
      }
    }
    // small stone blocks hanging from the side cornice
    for (let i = 0; i < 7; i++){
      const z = 4.35 + i * 3.3;
      C(0.05, 0.25, 20.85, 21.32, z - 0.25, z + 0.25, 'concreto', BLA);
    }

    // glazed slot between wing and central block
    C(7.35, 8.55, 3.1, 21.9, 2.6, 27.0, 'liso', OSC);
    const s0 = der ? W - 8.5 : 7.4, s1 = der ? W - 7.4 : 8.5;
    pano('frente', s0, s1, 7.6, 21.85, 2.56, 'vidrio', 0x33423e);
    pano('fondo', s0, s1, 3.15, 21.85, 27.04, 'vidrio', 0x33423e);
    for (let j = 0; j < 10; j++){
      const y = 8.0 + j * 1.5;
      pano('frente', s0, s1, y, y + 0.07, 2.53, 'metal', 0x55605b);
      pano('fondo', s0, s1, y, y + 0.07, 27.07, 'metal', 0x55605b);
    }
    caja(s0, s1, 3.1, 7.6, 1.1, 2.65, 'liso', 0x3c4a46);
    pano('frente', s0, s1, 3.1, 7.55, 1.07, 'vidrio', 0x55716c);
    for (let j = 0; j < 4; j++) pano('frente', s0, s1, 3.1 + j * 1.48, 3.16 + j * 1.48, 1.04, 'metal', 0x39423f);
  }

  // ---------- CENTRAL BLOCK ----------
  const X0 = 8.5, X1 = 27.9, P0 = 14.85, P1 = 21.55;
  caja(X0, 14.8, 4.0, 9.05, F, 2.1, 'ladrillo', LAD);
  caja(21.6, X1, 4.0, 9.05, F, 2.1, 'ladrillo', LAD);
  caja(X0, X1, 9.05, 21.3, F, B, 'ladrillo', LAD);
  caja(X0, X1, 3.1, 9.05, 2.1, B, 'ladrillo', LAD);
  caja(X0 - 0.05, 14.8, 3.1, 4.0, F - 0.12, 2.1, 'concreto', BLA);
  caja(21.6, X1 + 0.05, 3.1, 4.0, F - 0.12, 2.1, 'concreto', BLA);
  caja(X0 - 0.05, X1 + 0.05, 3.1, 4.0, 28.0, 28.62, 'concreto', BLA);
  caja(X0 - 0.05, X1 + 0.05, 21.3, 22.0, F - 0.12, 28.62, 'concreto', BLA);
  pretil(X0 - 0.05, X1 + 0.05, F - 0.12, 28.62, 22.0, 22.4);

  const col = i => X0 + 1.5 + i * 2.7333;
  for (let j = 0; j < 6; j++){
    for (let i = 0; i < 7; i++){
      if (!(j < 2 && i > 1 && i < 5)) hueco('frente', col(i), filas[j], F);
      simple('fondo', col(i), filas[j], B, false);
    }
  }
  for (let i = 0; i < 6; i++){
    const c = col(i) + 1.367;
    caja(c - 0.26, c + 0.26, 20.85, 21.32, F - 0.12, F + 0.05, 'concreto', BLA);
    caja(c - 0.26, c + 0.26, 20.85, 21.32, B - 0.05, B + 0.12, 'concreto', BLA);
  }

  // monumental stepped portal
  caja(14.25, P0, 3.05, 9.55, 0.08, 2.1, 'concreto', 0xe0dbcf);
  caja(P1, 22.15, 3.05, 9.55, 0.08, 2.1, 'concreto', 0xe0dbcf);
  caja(P0, P1, 8.95, 9.55, 0.08, 2.1, 'concreto', BLA);
  caja(14.75, 21.65, 9.55, 9.88, 0.08, 0.6, 'concreto', BLA);

  // ---------- GROUND FLOOR ----------
  caja(9.4, 27.4, 0, 3.15, 2.1, B, 'liso', OSC);
  pano('frente', P0, P1, 0.15, 8.95, 2.06, 'vidrio', VOS);
  pano('frente', 9.4, P0, 0.15, 3.1, 2.06, 'vidrio', VOS);
  pano('frente', P1, 27.4, 0.15, 3.1, 2.06, 'vidrio', VOS);
  caja(9.4, 27.4, 0, 0.15, 1.95, 2.12, 'concreto', 0x9b968c);
  for (let i = 0; i <= 7; i++){
    const x = P0 + 0.02 + i * (P1 - P0 - 0.07) / 7;
    pano('frente', x, x + 0.03, (i === 3 || i === 4) ? 2.3 : 0.15, 8.95, 2.035, 'metal', 0x1f2b28);
  }
  for (let j = 0; j < 5; j++){
    const y = 2.95 + j * 1.35;
    pano('frente', P0, P1, y, y + 0.03, 2.03, 'metal', 0x1f2b28);
  }
  for (let i = 0; i < 6; i++){
    const xa = 9.4 + i * 1.08, xb = 22.6 + i * 0.95;
    if (i < 5) pano('frente', xa, xa + 0.03, 0.15, 3.1, 2.035, 'metal', 0x1f2b28);
    pano('frente', xb, xb + 0.03, 0.15, 3.1, 2.035, 'metal', 0x1f2b28);
  }
  // main entrance
  caja(16.3, 20.2, 0, 0.14, 1.2, 2.0, 'concreto', 0xa39c90);
  pano('frente', 17.2, 19.2, 0.15, 2.25, 2.02, 'vidrio', 0x22322e);
  caja(17.12, 19.28, 2.25, 2.33, 1.96, 2.1, 'metal', 0xb9b6a8);
  caja(17.12, 17.18, 0.13, 2.25, 1.97, 2.1, 'metal', 0x8c8f88);
  caja(19.22, 19.28, 0.13, 2.25, 1.97, 2.1, 'metal', 0x8c8f88);
  caja(18.17, 18.23, 0.13, 2.25, 1.97, 2.1, 'metal', 0xc4c4bc);
  pano('frente', 17.2, 19.2, 1.1, 1.16, 2.0, 'liso', 0xd5d8d2);
  aviso('frente', 17.1, 19.3, 3.15, 3.5, 2.0, 'EDIFICIO HORIZONTE', { fondo: 0x2a3b36, tinta: 0xe2cf9c });
  aviso('frente', 17.3, 19.1, 2.55, 2.8, 2.0, 'AV. C. 127 No. 20-78', { fondo: 0x2a3b36, tinta: 0xe2cf9c });

  // left: drugstore and open corner with column
  caja(5.2, 9.4, 0, 3.15, 2.1, B, 'liso', 0x59615f);
  caja(5.2, 9.4, 2.45, 3.12, 1.8, 2.12, 'liso', 0x24448c);
  aviso('frente', 5.3, 7.7, 2.5, 3.05, 1.77, 'Confort', { fondo: 0x24448c, tinta: 0xe0402f });
  aviso('frente', 7.75, 9.35, 2.5, 3.05, 1.77, 'Farma', { fondo: 0xdfe6ee, tinta: 0x24448c });
  caja(5.2, 6.95, 0, 0.35, 1.95, 2.12, 'ladrillo', LAD);
  ventana('frente', 5.3, 6.9, 0.35, 2.42, 2.1, { vidrio: 0x7fa3a6, marco: 0xb8bdbd, grosor: 0.06, nx: 2 });
  pano('frente', 6.95, 8.4, 0.02, 2.42, 2.06, 'vidrio', 0x1b2022);
  caja(6.92, 6.99, 0, 2.45, 1.98, 2.12, 'metal', 0xb8bdbd);
  caja(8.38, 8.45, 0, 2.45, 1.98, 2.12, 'metal', 0xb8bdbd);
  ventana('frente', 8.5, 9.35, 0.2, 2.42, 2.1, { vidrio: 0x7fa3a6, marco: 0xb8bdbd, grosor: 0.06 });
  caja(0.4, 5.2, 0, 3.15, 7.0, B, 'ladrillo', LAD);
  ventana('frente', 1.2, 4.4, 0.4, 2.6, 7.0, { vidrio: VOS, marco: MAR, nx: 3 });
  ventana('izq', 3.0, 6.4, 0.4, 2.5, 5.2, { vidrio: 0x6f9294, marco: 0xb8bdbd, nx: 3 });
  columna(1.7, 1.4, 0.36, 0, 3.12, BLA);
  // soffit under the overhanging wing and beam tying the corner column to the building
  cuad([0.05, 3.1, 0.35], [7.43, 3.1, 0.35], [7.43, 3.1, 7.02], [0.05, 3.1, 7.02], 'concreto', BLA);
  caja(1.6, 1.8, 2.85, 3.12, 1.4, 7.02, 'concreto', BLA);

  // right: side door, brick pier and car park entrance
  caja(27.4, 29.0, 0, 3.15, 2.1, B, 'liso', OSC);
  caja(27.4, 29.0, 0, 0.2, 1.95, 2.12, 'ladrillo', LAD);
  ventana('frente', 27.45, 28.95, 0.2, 3.05, 2.1, { vidrio: 0x26302e, marco: 0x2b2f2d, nx: 2, ny: 2 });
  caja(29.0, 30.1, 0, 3.15, 1.8, B, 'ladrillo', LAD);
  aviso('frente', 29.15, 29.95, 0.9, 1.95, 1.77, 'PARQUEADERO', { fondo: 0x1f8f96, tinta: 0xf2e27a });
  caja(30.1, 36.0, 0, 3.15, 8.0, B, 'ladrillo', LAD);
  pano('frente', 30.1, 35.9, 0, 3.1, 7.96, 'liso', 0x1c1e1e);
  caja(35.6, 36.0, 0, 3.15, 4.0, 8.0, 'ladrillo', LAD);
  caja(29.05, 35.9, 2.62, 3.13, 1.25, 1.45, 'liso', 0x24302f);
  aviso('frente', 29.1, 30.2, 2.68, 3.05, 1.22, 'SALIDA', { fondo: 0x1c2a3a, tinta: 0xffffff });
  aviso('frente', 30.5, 32.8, 2.68, 3.05, 1.22, 'P parking', { fondo: 0x24302f, tinta: 0x8fd0c4 });
  columna(30.75, 1.9, 0.32, 0, 3.12, BLA);
  columna(35.4, 1.9, 0.32, 0, 3.12, BLA);

  // back of the ground floor
  caja(0.4, 36.0, 0, 3.12, 28.4, 28.55, 'ladrillo', LAD);
  for (let i = 0; i < 7; i++){
    if (i !== 3) ventana('fondo', col(i) - 0.8, col(i) + 0.8, 1.2, 2.5, 28.55, { vidrio: VID, marco: PIE, grosor: 0.1 });
  }
  pano('fondo', col(3) - 1.0, col(3) + 1.0, 0, 2.4, 28.58, 'metal', 0x5b625f);
  pano('fondo', 30.8, 34.6, 0, 2.6, 28.58, 'metal', 0x777b78);

  // ---------- ROOF ----------
  caja(12.6, 24.2, 22.0, 25.0, 5.6, 15.0, 'ladrillo', LAD);
  caja(12.5, 24.3, 25.0, 25.2, 5.5, 15.1, 'concreto', 0x9a8f83);
  ventana('fondo', 14.0, 16.0, 23.0, 24.3, 15.0, { vidrio: VID, marco: MAR, nx: 2 });
  pano('fondo', 20.0, 21.0, 22.05, 24.2, 15.04, 'metal', 0x5b625f);
  caja(11.0, 13.2, 22.0, 23.2, 19.0, 21.0, 'metal', 0xa7aaa7);
  caja(15.0, 17.2, 22.0, 23.2, 19.0, 21.0, 'metal', 0xa7aaa7);
  // antenna
  caja(20.0, 20.06, 25.15, 26.8, 6.5, 6.56, 'metal', 0x6a6d6c);
  caja(19.3, 20.76, 26.5, 26.54, 6.5, 6.56, 'metal', 0x6a6d6c);
  caja(19.5, 20.56, 26.2, 26.24, 6.5, 6.56, 'metal', 0x6a6d6c);
}
