export const medidas = { ancho: 18.2, fondo: 35, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MET = 0xa9afb7, MET2 = 0x9aa1aa, JUN = 0x5c636b, MARCO = 0xc9cdd1;
  const OSC = 0x2f3236, SUELO = 0x8b8c8a, BLOQUE = 0xa8644f, CONC = 0xc4bdae;
  const XL = 3.3, XR = 15.5, ZF = 0.1, ZB = 29.9;
  const U = (XR - XL) / 9;
  const ux = (n) => XL + U * n;
  const SOF = 3.0, TOPM = 13.3, TOPV = 15.9;
  const filas = [[4.55, 6.0], [7.5, 8.95], [10.45, 11.9]];
  const bandas = [[SOF, 4.55], [6.0, 7.5], [8.95, 10.45], [11.9, TOPM]];

  // joints between the metal panels
  const jv = (x, y0, y1) => pano('frente', x - 0.014, x + 0.014, y0, y1, ZF - 0.012, 'liso', JUN);
  const jh = (x0, x1, y, p) => pano('frente', x0, x1, y - 0.014, y + 0.014, p - 0.012, 'liso', JUN);

  // ---------- MAIN VOLUME ----------
  caja(XL, XR, SOF, TOPM, ZF, ZB, 'liso', MET);
  caja(XL + 0.03, XR - 0.03, TOPM, TOPV - 0.1, ZF + 0.05, ZB - 0.05, 'liso', 0x74818c);
  caja(XL, XR, TOPV - 0.1, TOPV, ZF, ZB, 'metal', 0x5b636b);
  cuad([XL, SOF - 0.01, ZF], [XR, SOF - 0.01, ZF], [XR, SOF - 0.01, 7.1], [XL, SOF - 0.01, 7.1], 'liso', 0x4a4d50);

  // panel joints on the front
  for (const [y0, y1] of bandas) for (let i = 1; i < 9; i++) jv(ux(i), y0, y1);
  for (const [y0, y1] of filas) {
    for (const y of [y0, y1]) { jh(XL, ux(1), y, ZF); jh(ux(8), XR, y, ZF); }
  }

  // ribbon windows: 1 + 2 + 1 + 1/2 + 1/2 + 2 modules
  const cortes = [1, 2, 4, 5, 5.5, 6, 8];
  const vid = [
    [0x34494f, 0x2f4653, 0x36515a, 0x4a7378, 0x55809a, 0x24384a],
    [0x4a5a68, 0x3d5068, 0x40536b, 0x445a72, 0x6f8ba0, 0xb3aea6],
    [0x5f7280, 0x54708a, 0x4c6580, 0x4f6c88, 0x45586a, 0x596d80]
  ];
  filas.forEach(([y0, y1], f) => {
    for (let i = 0; i < 6; i++) {
      ventana('frente', ux(cortes[i]), ux(cortes[i + 1]), y0, y1, ZF,
        { vidrio: vid[f][i], marco: MARCO, grosor: 0.05, saliente: 0.05, nx: (f === 2 && i === 1) || (f === 1 && i === 5) ? 2 : 1, ny: 1 });
    }
  });
  // open projecting sash on the fourth storey
  {
    const a = ux(5.5) + 0.03, b = ux(6) - 0.03, y0 = 10.5, y1 = 11.86, z1 = 0.03, z0 = -0.42;
    cuad([a, y0, z0], [b, y0, z0], [b, y1, z1], [a, y1, z1], 'vidrio', 0x9fb2c0);
    cuad([a - 0.03, y0, z0 - 0.01], [a + 0.04, y0, z0 - 0.01], [a + 0.04, y1, z1 - 0.01], [a - 0.03, y1, z1 - 0.01], 'metal', MARCO);
    cuad([b - 0.04, y0, z0 - 0.01], [b + 0.03, y0, z0 - 0.01], [b + 0.03, y1, z1 - 0.01], [b - 0.04, y1, z1 - 0.01], 'metal', MARCO);
    cuad([a, y0, z0 - 0.01], [b, y0, z0 - 0.01], [b, y0 + 0.07, z0 + 0.013], [a, y0 + 0.07, z0 + 0.013], 'metal', MARCO);
  }
  // notice in a second storey window
  aviso('frente', ux(3.05), ux(3.95), 4.62, 5.25, ZF - 0.07, 'ARRIENDO 310 2117578', { fondo: 0xa9d3ea, tinta: 0x1c3f66 });

  // glazed fifth storey, two rows of panes
  const cz = [0, 1, 2, 4, 5, 6, 8, 9];
  for (let i = 0; i < 7; i++) {
    const a = ux(cz[i]), b = ux(cz[i + 1]);
    ventana('frente', a, b, TOPM, 14.65, ZF + 0.05, { vidrio: i % 2 ? 0x546f86 : 0x5f7a8e, marco: MARCO, grosor: 0.045, saliente: 0.05 });
    ventana('frente', a, b, 14.65, TOPV - 0.1, ZF + 0.05, { vidrio: i % 2 ? 0x7f9fb0 : 0x89a6b4, marco: MARCO, grosor: 0.045, saliente: 0.05 });
  }
  // glass returns of the fifth storey
  for (let k = 0; k < 4; k++) {
    const a = 0.15 + k * 1.5, b = a + 1.5;
    for (const c of ['der', 'izq']) {
      const p = c === 'der' ? XR - 0.03 : XL + 0.03;
      ventana(c, a, b, TOPM, 14.65, p, { vidrio: 0x4f7089, marco: MARCO, grosor: 0.045, saliente: 0.03 });
      ventana(c, a, b, 14.65, TOPV - 0.1, p, { vidrio: 0x7797aa, marco: MARCO, grosor: 0.045, saliente: 0.03 });
    }
  }
  for (let k = 0; k < 7; k++) {
    const a = 6.6 + k * 3.25;
    ventana('izq', a, a + 2.9, 13.9, 15.4, XL + 0.03, { vidrio: 0x5f7a8e, marco: MARCO, nx: 2, saliente: 0.03 });
  }

  // ---------- LEFT SIDE ----------
  // vertical glass strip near the front corner
  for (let k = 0; k < 7; k++) {
    const y0 = SOF + 0.1 + k * 1.45;
    ventana('izq', 1.5, 3.3, y0, y0 + 1.45, XL, { vidrio: k % 2 ? 0x38536b : 0x54758c, marco: MARCO, grosor: 0.05, nx: 2 });
  }
  for (const [y0, y1] of filas) {
    for (let k = 0; k < 6; k++) {
      const a = 5.2 + k * 4;
      ventana('izq', a, a + 3.2, y0, y1, XL, { vidrio: 0x465d72, marco: MARCO, grosor: 0.05, nx: 3 });
    }
    for (const y of [y0, y1]) pano('izq', ZF, 1.5, y - 0.014, y + 0.014, XL - 0.012, 'liso', JUN);
  }
  for (const [y0, y1] of bandas) for (let k = 0; k < 13; k++) {
    const z = 4 + k * 2;
    pano('izq', z - 0.014, z + 0.014, y0 + 0.02, y1, XL - 0.012, 'liso', JUN);
  }

  // low garage wing on the left, with a terrace on top
  caja(0, XL, 0, 3.5, 4.9, ZB, 'liso', 0x55585c);
  pano('frente', 0, XL, 2.4, 3.5, 4.88, 'liso', 0x34373b);
  pano('frente', 0.25, 3.1, 0, 2.4, 4.87, 'metal', 0x1d1f22);
  for (let k = 1; k < 5; k++) pano('frente', 0.25, 3.1, k * 0.48, k * 0.48 + 0.02, 4.86, 'metal', 0x3b3e42);
  techo(0.05, XL, 5, ZB - 0.05, 3.51, 'concreto', 0x918f89);
  baranda('frente', 0.05, 3.25, 3.5, 4.97, { alto: 1.1, color: 0xb9bcbe, cada: 0.16 });
  baranda('izq', 4.97, ZB - 0.1, 3.5, 0.06, { alto: 1.1, color: 0xb9bcbe, cada: 0.5 });

  // ---------- GROUND FLOOR (recessed) ----------
  caja(XL, XR, 0, SOF, 7, ZB, 'liso', OSC);
  caja(11.2, XR, 0, SOF, 2.2, 7, 'liso', OSC);
  // metal corner pier and side wall of the passage
  caja(XL, XL + 0.95, 0, SOF, ZF, 1.3, 'liso', MET);
  caja(XL, XL + 0.25, 0, SOF, 1.3, 7, 'liso', MET2);
  jh(XL, XL + 0.95, 0.9, ZF);
  jh(XL, XL + 0.95, SOF, ZF);
  aviso('frente', XL + 0.2, XL + 0.8, 2.5, 2.75, ZF - 0.02, '11A 44', { fondo: MET, tinta: 0x202326 });
  // parking gate at the back of the passage
  pano('frente', 3.7, 7.6, 0, 2.6, 6.97, 'metal', 0x18191b);
  for (let k = 0; k <= 16; k++) pano('frente', 3.7 + k * 0.24, 3.73 + k * 0.24, 0, 2.6, 6.95, 'metal', 0x65696d);
  for (const y of [0.1, 0.9, 1.7, 2.5]) pano('frente', 3.7, 7.6, y, y + 0.04, 6.94, 'metal', 0x65696d);
  // oblique glass screen of the lobby
  {
    const xa = 7.8, za = 7, xb = 11.2, zb = 2.2, n = 5;
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const x0 = xa + (xb - xa) * t0, x1 = xa + (xb - xa) * t1;
      const z0 = za + (zb - za) * t0, z1 = za + (zb - za) * t1;
      cuad([x0, 0, z0], [x1, 0, z1], [x1, SOF, z1], [x0, SOF, z0], 'vidrio', i > 2 ? 0x5f8d9c : 0x32444e);
      caja(x0 - 0.035, x0 + 0.035, 0, SOF, z0 - 0.06, z0 + 0.02, 'metal', MARCO);
    }
  }
  ventana('frente', 11.2, 12.7, 0, SOF - 0.05, 2.2, { vidrio: 0x6b9aa8, marco: MARCO, nx: 2 });
  caja(12.7, 13.25, 0, SOF, 1.5, 2.2, 'liso', 0x85898d);
  ventana('frente', 13.25, 14.85, 0, 2.45, 2.2, { vidrio: 0x1f2a32, marco: 0x5d6368, nx: 2 });
  ventana('frente', 13.25, 14.85, 2.45, SOF - 0.05, 2.2, { vidrio: 0x2a3942, marco: 0x5d6368 });
  caja(14.95, XR, 0, SOF, 0.8, 2.2, 'liso', 0x85898d);
  aviso('frente', ux(7.25), ux(7.8), 3.07, 3.25, ZF - 0.02, '11A 44', { fondo: MET, tinta: 0x3a3f44 });

  // ---------- RIGHT BAY ----------
  caja(XR, 18.1, 0, TOPM, 1.0, 34.9, 'ladrillo', BLOQUE);
  // metal pier at the right end
  caja(17.05, 18.2, 0, TOPM + 0.25, 0.8, 1.5, 'liso', 0xb0b6bd);
  for (const y of [1.5, 3.0, 4.55, 6.0, 7.5, 8.95, 10.45, 11.9]) jh(17.05, 18.2, y, 0.8);
  // glass strip, ground to terrace
  const gx0 = XR + 0.02, gx1 = 17.05, gm = 16.42;
  const tira = (y0, y1, c) => ventana('frente', gx0, gx1, y0, y1, 1.0, { vidrio: c, marco: MARCO, grosor: 0.04, saliente: 0.05 });
  tira(0, 2.3, 0x27343f);
  tira(2.3, 3.4, 0x2c4356);
  tira(3.4, 4.0, 0x3c5a72);
  tira(4.0, 4.5, 0x35536b);
  tira(6.0, 6.75, 0x3f6078);
  tira(6.75, 7.4, 0x5d8199);
  tira(8.95, 9.7, 0x587c94);
  tira(9.7, 10.35, 0x6f8fa4);
  tira(11.95, TOPM, 0x5a7d95);
  const pares = [[4.5, 6.0, 0x1f303e, 0x1f303e], [7.4, 8.95, 0x54788f, 0xb5b0a8], [10.35, 11.95, 0x54738a, 0x66839a]];
  for (const [y0, y1, c1, c2] of pares) {
    ventana('frente', gx0, gm, y0, y1, 1.0, { vidrio: c1, marco: MARCO, grosor: 0.04, saliente: 0.05 });
    ventana('frente', gm, gx1, y0, y1, 1.0, { vidrio: c2, marco: MARCO, grosor: 0.06, saliente: 0.08 });
  }
  // open sash on the glass strip
  cuad([gm + 0.03, 10.45, 0.62], [gx1 - 0.03, 10.45, 0.62], [gx1 - 0.03, 11.9, 0.92], [gm + 0.03, 11.9, 0.92], 'vidrio', 0x7d97a9);
  cuad([gm + 0.03, 10.45, 0.61], [gx1 - 0.03, 10.45, 0.61], [gx1 - 0.03, 10.52, 0.625], [gm + 0.03, 10.52, 0.625], 'metal', MARCO);
  // joints on the metal return of the main volume
  for (const y of [4.55, 6.0, 7.5, 8.95, 10.45, 11.9]) pano('der', ZF, 0.98, y - 0.014, y + 0.014, XR + 0.012, 'liso', JUN);

  // exposed structure on the brick party wall
  for (const y of [0, 3.1, 6.05, 9.0, 11.95]) caja(18.08, 18.18, y, y + (y === 0 ? 0.6 : 0.42), 1.5, 34.9, 'concreto', CONC);
  caja(18.08, 18.18, TOPM - 0.25, TOPM, 1.5, 34.9, 'concreto', 0xaaa496);
  for (const z of [1.5, 6.6, 12.2, 17.8, 23.4, 29, 34.45]) caja(18.08, 18.19, 0, TOPM, z, z + 0.45, 'concreto', CONC);
  for (const z of [4.2, 14.9, 26.2]) caja(18.08, 18.15, 3.5, 11.95, z, z + 0.2, 'concreto', 0xb3a998);

  // front terrace with railing, planting and sloping canopy
  techo(XR, 18.1, 1.0, 6, TOPM + 0.01, 'concreto', 0x8f8a80);
  baranda('frente', XR + 0.03, 17.95, TOPM, 1.12, { alto: 0.9, color: 0x6b7176, cada: 0.2 });
  caja(XR + 0.1, 17.9, TOPM, TOPM + 0.3, 1.3, 1.65, 'liso', 0x6b5a48);
  for (let k = 0; k < 9; k++) {
    const x = XR + 0.15 + k * 0.29;
    caja(x, x + 0.2, TOPM + 0.28, TOPM + 0.6 + ((k * 5) % 4) * 0.12, 1.35, 1.6, 'liso', k % 2 ? 0x64743d : 0x7f8a4c);
  }
  const YA = 15.3, YB = 14.3, ZA = 0.8, ZC = 6;
  cuad([XR - 0.03, YA, ZA], [18.2, YA, ZA], [18.2, YB, ZC], [XR - 0.03, YB, ZC], 'liso', 0xd3d0c6);
  caja(XR - 0.03, 18.2, YA - 0.12, YA + 0.04, ZA, ZA + 0.08, 'metal', 0x6d7276);
  for (const x of [XR + 0.05, 16.4, 17.25, 18.08]) {
    cuad([x, YA - 0.03, ZA], [x + 0.09, YA - 0.03, ZA], [x + 0.09, YB - 0.03, ZC], [x, YB - 0.03, ZC], 'metal', 0x55595d);
  }
  cuad([18.19, YA - 0.2, ZA], [18.19, YA + 0.03, ZA], [18.19, YB + 0.03, ZC], [18.19, YB - 0.2, ZC], 'metal', 0x4b5054);
  caja(18.0, 18.1, TOPM, YA - 0.05, 1.0, 1.1, 'metal', 0x55595d);
  // dark roof strip above the party wall
  caja(XR - 0.03, 18.1, TOPM, YB - 0.1, ZC, 31, 'liso', 0x55585b);
  caja(XR - 0.03, 18.2, YB - 0.1, YB, ZC, 31, 'metal', 0x42474c);
  for (let k = 1; k < 10; k++) caja(XR, 18.18, YB, YB + 0.04, ZC + k * 2.5, ZC + k * 2.5 + 0.06, 'metal', 0x5b6065);
  // light rendered block at the rear end
  caja(XR - 0.3, 18.15, TOPM, 14.7, 31, 34.9, 'concreto', 0xc9c5b9);
  techo(XR - 0.3, 18.15, 31, 34.9, 14.71, 'concreto', SUELO);
  caja(15.2, XR, 0, TOPM, ZB, 34.9, 'liso', 0xb4b1a8);

  // ---------- BACK ----------
  for (const [y0, y1] of filas) {
    for (let k = 0; k < 4; k++) {
      const a = 4.1 + k * 2.75;
      ventana('fondo', a, a + 2.4, y0, y1, ZB, { vidrio: 0x4a6074, marco: MARCO, nx: 2 });
    }
    ventana('fondo', 15.9, 17.5, y0, y1, 34.9, { vidrio: 0x4a6074, marco: MARCO, nx: 2 });
  }
  for (let k = 0; k < 4; k++) {
    const a = 4.1 + k * 2.75;
    ventana('fondo', a, a + 2.4, 13.8, 15.4, ZB - 0.05, { vidrio: 0x5f7a8e, marco: MARCO, nx: 2 });
    ventana('fondo', a, a + 2.4, 1.2, 2.5, ZB, { vidrio: 0x3a4650, marco: 0x8b9095, nx: 2 });
  }
  pano('fondo', 0.4, 2.9, 0, 2.4, ZB + 0.02, 'metal', 0x6a6f74);
  pano('fondo', 16.1, 17.2, 0, 2.2, 34.92, 'metal', 0x4a4f54);

  // ---------- ROOF ----------
  techo(XL + 0.1, XR - 0.1, ZF + 0.1, ZB - 0.1, TOPV + 0.01, 'concreto', SUELO);
  caja(XL, XR, TOPV, TOPV + 0.12, ZF, ZF + 0.12, 'metal', 0x727a82);
  caja(XL, XR, TOPV, TOPV + 0.12, ZB - 0.12, ZB, 'metal', 0x727a82);
  caja(XL, XL + 0.12, TOPV, TOPV + 0.12, ZF, ZB, 'metal', 0x727a82);
  caja(XR - 0.12, XR, TOPV, TOPV + 0.12, ZF, ZB, 'metal', 0x727a82);
  caja(10.8, 14.2, TOPV, 17.3, 17, 21, 'concreto', 0xb5b5b0);
  caja(10.7, 14.3, 17.3, 17.4, 16.9, 21.1, 'concreto', 0x8d8e8b);
  pano('frente', 11.3, 12.2, TOPV, 17.15, 16.98, 'metal', 0x565b60);
  caja(5.2, 7.2, TOPV, 16.6, 19, 20.4, 'metal', 0xa7abad);
  caja(5.2, 6.6, TOPV, 16.5, 22, 23.2, 'metal', 0x9da2a5);
  caja(6, 9, TOPV, TOPV + 0.25, 10, 13, 'metal', 0x8b9298);
  techo(6.1, 8.9, 10.1, 12.9, TOPV + 0.26, 'vidrio', 0x88a3b3);
}
