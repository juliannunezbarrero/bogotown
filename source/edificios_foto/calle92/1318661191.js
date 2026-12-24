export const medidas = { ancho: 38.1, fondo: 32.9, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc2ab78, PANEL = 0xcdb784, PIEDRA = 0x9a8c72, CORN = 0x8f836c,
        PIL = 0x8b9096, PILD = 0x6c7178, NEGRO = 0x1d1b1c, NEGRO2 = 0x29262a,
        GRIS = 0x9b958a, JUNTA = 0x69645c, LOSA = 0xaaa598, MARCO = 0xb99c5c,
        VID = 0x35424a, VERDE = 0x6f9488, CREMA = 0xd9c49a;
  const X0 = 3.2, X1 = 26.2, ZF = 5.0, ZR = 6.1, ZB = 23.5;

  // ---------- MAIN VOLUME ----------
  caja(X0, X1, 0, 6.6, ZR, ZB, 'liso', BEIGE);
  caja(X0, 8.6, 0, 6.6, ZF, ZR, 'liso', BEIGE);
  caja(20.8, X1, 0, 6.6, ZF, ZR, 'liso', BEIGE);
  // stone base
  caja(X0 - 0.05, 8.6, 0, 0.6, ZF - 0.06, ZF, 'concreto', PIEDRA);
  caja(20.8, X1 + 0.05, 0, 0.6, ZF - 0.06, ZF, 'concreto', PIEDRA);
  caja(X1, X1 + 0.06, 0, 0.6, ZF, ZB, 'concreto', PIEDRA);
  // band between storeys
  caja(X0 - 0.05, 8.6, 3.75, 4.2, ZF - 0.07, ZF, 'concreto', PIEDRA);
  caja(20.8, X1 + 0.05, 3.75, 4.2, ZF - 0.07, ZF, 'concreto', PIEDRA);
  caja(8.6, 20.8, 3.75, 4.2, ZF - 0.1, ZR, 'concreto', PIEDRA);
  caja(X1, X1 + 0.07, 3.75, 4.2, ZF, ZB, 'concreto', PIEDRA);
  caja(X0 - 0.07, X0, 3.75, 4.2, ZF, ZB, 'concreto', PIEDRA);
  caja(X0, X1, 3.75, 4.2, ZB, ZB + 0.07, 'concreto', PIEDRA);
  // entablature and stepped cornice
  caja(X0 - 0.08, X1 + 0.08, 6.45, 6.95, ZF - 0.1, ZB + 0.08, 'concreto', CORN);
  caja(X0 - 0.22, X1 + 0.22, 6.95, 7.15, ZF - 0.27, ZB + 0.2, 'concreto', 0x9c907a);
  caja(X0 - 0.45, X1 + 0.45, 7.15, 7.32, ZF - 0.5, ZB + 0.4, 'concreto', CORN);
  caja(X0 - 0.5, X1 + 0.5, 7.32, 7.42, ZF - 0.55, ZB + 0.45, 'metal', 0x6f6c66);
  // dentils under the cornice
  for (let x = X0; x < X1; x += 0.4)
    caja(x, x + 0.2, 6.83, 6.95, ZF - 0.2, ZF - 0.1, 'concreto', 0xa3967e);
  // roof
  techo(X0 - 0.4, X1 + 0.4, ZF - 0.45, ZB + 0.35, 7.43, 'concreto', 0x8d8a84);
  caja(8, 21, 7.4, 7.7, 10, 19, 'concreto', 0xa7a39b);
  caja(22.5, 23.7, 7.4, 7.95, 12, 13.2, 'concreto', 0xb5b1a8);

  // fluted pilasters
  const pilF = (a, b, z) => {
    caja(a, b, 0, 6.45, z, z + 0.3, 'concreto', PIL);
    const n = 4, w = (b - a) / n;
    for (let i = 0; i < n; i++)
      pano('frente', a + w * (i + 0.36), a + w * (i + 0.64), 0.4, 6.25, z - 0.015, 'liso', PILD);
    caja(a - 0.04, b + 0.04, 6.27, 6.45, z - 0.05, z + 0.3, 'concreto', 0xa09c92);
  };
  pilF(X0 - 0.04, X0 + 0.4, ZF - 0.12);
  pilF(8.2, 8.66, ZF - 0.12);
  pilF(20.74, 21.2, ZF - 0.12);
  pilF(X1 - 0.4, X1 + 0.04, ZF - 0.12);
  for (const x of [10.6, 14.7, 18.8]) pilF(x - 0.18, x + 0.18, ZF + 0.02);

  // coffered panels of the solid bays
  const paneles = (cara, a0, a1, y0, y1, p) => rejilla(a0, a1, y0, y1, 2, 2, (a, b, c, d) => {
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    pano(cara, a, b, c, d, p + s * 0.015, 'liso', 0xab9565);
    pano(cara, a + 0.04, b - 0.04, c + 0.04, d - 0.04, p + s * 0.03, 'liso', PANEL);
  }, {margenX: 0.03, margenY: 0.03});

  // side bays of the main facade
  for (const [a, b] of [[3.65, 8.15], [21.25, 25.75]]) {
    const c = (a + b) / 2, izq = a < 10;
    paneles('frente', a + 0.08, c - 0.98, 4.32, 6.35, ZF);
    paneles('frente', c + 0.98, b - 0.08, 4.32, 6.35, ZF);
    paneles('frente', a + 0.08, c - 0.98, 0.8, 3.65, ZF);
    paneles('frente', c + 0.98, b - 0.08, 0.8, 3.65, ZF);
    ventana('frente', c - 0.9, c + 0.9, 4.4, 6.25, ZF, {vidrio: izq ? VID : VERDE, marco: MARCO, grosor: 0.1, saliente: 0.12});
    if (izq) {
      caja(c - 0.8, c + 0.8, 5.78, 5.83, ZF - 0.07, ZF, 'metal', NEGRO);
      caja(c - 0.02, c + 0.02, 5.83, 6.15, ZF - 0.07, ZF, 'metal', NEGRO);
    }
    ventana('frente', c - 0.9, c + 0.9, 1.1, 3.55, ZF, {vidrio: izq ? VID : VERDE, marco: MARCO, grosor: 0.1, saliente: 0.12, ny: 2});
  }

  // recessed centre: 1 + 2 + 2 + 1 windows
  const vanos = [[8.75, 10.35], [10.88, 12.58], [12.72, 14.42], [14.98, 16.68], [16.82, 18.52], [19.05, 20.65]];
  vanos.forEach(([a, b], i) => {
    ventana('frente', a, b, 4.4, 6.3, ZR, {vidrio: VID, marco: MARCO, grosor: 0.09, saliente: 0.1});
    if (i === 2 || i === 3)
      ventana('frente', a, b, 0.1, 3.5, ZR, {vidrio: 0x2b3338, marco: 0x4a4037, grosor: 0.1, saliente: 0.1, nx: 2, ny: 3});
    else
      ventana('frente', a, b, 0.9, 3.5, ZR, {vidrio: VID, marco: MARCO, grosor: 0.09, saliente: 0.1, ny: 2});
  });
  caja(12.3, 17.1, 0, 0.1, ZF - 0.5, ZR, 'concreto', PIEDRA);

  // flags
  const mastil = x => caja(x - 0.025, x + 0.025, 0, 6.4, 4.83, 4.9, 'metal', 0xc9c9c9);
  mastil(9.35); mastil(10.45);
  const tira = (x0, x1, col) => cuad([x0, 6.25, 4.82], [x1, 6.0, 4.8], [x1 + 0.22, 3.3, 4.7], [x0 + 0.04, 3.2, 4.78], 'liso', col);
  tira(9.35, 9.46, 0xc3202b);
  cuad([9.46, 6.0, 4.8], [9.56, 5.8, 4.8], [9.84, 3.35, 4.7], [9.68, 3.3, 4.7], 'liso', 0xf0bd1c);
  cuad([9.56, 5.8, 4.8], [9.64, 5.6, 4.8], [9.98, 3.45, 4.7], [9.84, 3.35, 4.7], 'liso', 0xc3202b);
  tira(10.45, 10.72, 0x1f3a94);
  for (let i = 0; i < 4; i++)
    pano('frente', 10.62 + i * 0.04, 10.71 + i * 0.04, 5.1 - i * 0.45, 5.2 - i * 0.45, 4.7, 'liso', 0xf2cf2e);

  // right side of the main volume
  for (let i = 0; i < 5; i++) {
    const a = ZF + 0.45 + i * 3.62, b = a + 3.35;
    caja(X1, X1 + 0.09, 0, 6.45, a - 0.36, a - 0.08, 'concreto', CREMA);
    if (i % 2 === 0) {
      paneles('der', a + 0.05, b, 4.32, 6.35, X1);
      paneles('der', a + 0.05, b, 0.8, 3.65, X1);
    } else {
      paneles('der', a + 0.05, a + 0.85, 4.32, 6.35, X1);
      paneles('der', b - 0.8, b, 4.32, 6.35, X1);
      ventana('der', a + 0.95, b - 0.9, 4.5, 6.2, X1, {vidrio: VERDE, marco: MARCO, saliente: 0.1});
      ventana('der', a + 0.95, b - 0.9, 1.2, 3.4, X1, {vidrio: VID, marco: MARCO, saliente: 0.1});
    }
  }
  // left side, upper floor above the low wing
  for (let i = 0; i < 5; i++) {
    const a = ZF + 0.5 + i * 3.62;
    paneles('izq', a, a + 0.75, 4.35, 6.35, X0);
    paneles('izq', a + 2.6, a + 3.35, 4.35, 6.35, X0);
    ventana('izq', a + 0.85, a + 2.5, 4.5, 6.2, X0, {vidrio: VID, marco: MARCO, saliente: 0.1});
  }
  // back
  rejilla(X0 + 0.4, X1 - 0.4, 4.35, 6.35, 8, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, ZB, {vidrio: VID, marco: MARCO}), {margenX: 0.55, margenY: 0.1});
  rejilla(15.2, X1 - 0.4, 1.0, 3.4, 4, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, ZB, {vidrio: VID, marco: MARCO}), {margenX: 0.5, margenY: 0.05});

  // ---------- LOW LEFT WING ----------
  caja(0.1, X0, 0, 3.85, 6.8, 23.4, 'liso', BEIGE);
  caja(0.02, X0, 3.85, 4.15, 6.65, 23.5, 'concreto', CORN);
  techo(0.05, X0, 6.7, 23.45, 4.16, 'concreto', 0x8d8a84);
  caja(0.1, 0.45, 0, 3.85, 6.7, 6.8, 'concreto', PIL);
  ventana('frente', 0.8, 2.7, 1.0, 3.6, 6.8, {vidrio: VERDE, marco: 0x8f8c80, nx: 2, ny: 2, saliente: 0.1});

  // ---------- REAR WING ----------
  caja(4.5, 14.7, 0, 3.6, ZB, 32.5, 'liso', BEIGE);
  caja(4.42, 14.78, 3.6, 3.85, ZB, 32.65, 'concreto', CORN);
  techo(4.5, 14.7, ZB + 0.1, 32.6, 3.86, 'concreto', 0x8d8a84);
  rejilla(4.8, 14.4, 1.0, 3.2, 4, 1, (a, b, c, d) =>
    ventana('fondo', a, b, c, d, 32.5, {vidrio: VID, marco: MARCO}), {margenX: 0.4, margenY: 0.05});
  rejilla(24.2, 32.2, 1.0, 3.2, 3, 1, (a, b, c, d) => {
    ventana('der', a, b, c, d, 14.7, {vidrio: VID, marco: MARCO});
    ventana('izq', a, b, c, d, 4.5, {vidrio: VID, marco: MARCO});
  }, {margenX: 0.5, margenY: 0.05});

  // ---------- STREET FENCE ----------
  const H = 3.15;
  const barrasX = (a, b, y0, y1, z, paso) => {
    const n = Math.max(1, Math.round((b - a) / paso)), s = (b - a) / n;
    for (let i = 0; i < n; i++)
      caja(a + s * (i + 0.2), a + s * (i + 0.78), y0, y1, z, z + 0.05, 'metal', NEGRO);
  };
  const railX = (a, b, y, h, z) => caja(a, b, y, y + h, z + 0.05, z + 0.12, 'metal', NEGRO2);
  const poste = (x, h, z) => caja(x - 0.07, x + 0.07, 0, h, z - 0.03, z + 0.17, 'metal', NEGRO);
  // vehicle gate, two leaves with the see-through slot
  for (const [a, b] of [[0.12, 4.12], [4.32, 8.7]]) {
    barrasX(a, b, 0.08, 2.18, 0.02, 0.15);
    barrasX(a, b, 2.3, H, 0.02, 0.15);
    railX(a, b, 0.05, 0.14, 0.02);
    railX(a, b, 1.05, 0.1, 0.02);
    railX(a, b, 2.02, 0.12, 0.02);
    railX(a, b, 2.34, 0.16, 0.02);
    railX(a, b, 2.95, 0.08, 0.02);
    for (let k = 1; k < 3; k++) poste(a + (b - a) * k / 3, H, 0.06);
  }
  poste(0.08, H, 0.03);
  caja(4.14, 4.3, 0, 2.7, -0.14, 0.14, 'metal', 0x2b2c30);
  caja(4.17, 4.27, 2.7, 2.8, -0.1, 0.02, 'liso', 0xd9a227);
  caja(8.66, 8.92, 0, H + 0.03, -0.05, 0.2, 'metal', NEGRO);
  // fixed fence
  barrasX(8.92, 20.9, 0.05, H, 0.02, 0.145);
  railX(8.92, 20.9, 0.1, 0.12, 0.02);
  railX(8.92, 20.9, 1.35, 0.1, 0.02);
  railX(8.92, 20.9, 2.85, 0.1, 0.02);
  for (let i = 1; i <= 8; i++) poste(8.92 + i * 1.45, H, 0.06);
  // embassy plaque
  caja(17.95, 18.55, 1.75, 2.08, -0.03, 0.03, 'metal', 0x3a3226);
  aviso('frente', 17.97, 18.53, 1.77, 2.06, -0.04, 'EMBAJADA DE ESPAÑA', {fondo: 0x3a3226, tinta: 0xd0b578});

  // side fences
  const barrasZ = (x, z0, z1, y0, y1, paso) => {
    const n = Math.round((z1 - z0) / paso), s = (z1 - z0) / n;
    for (let i = 0; i < n; i++)
      caja(x, x + 0.05, y0, y1, z0 + s * (i + 0.2), z0 + s * (i + 0.7), 'metal', NEGRO);
    caja(x, x + 0.1, y0 + 0.05, y0 + 0.17, z0, z1, 'metal', NEGRO2);
    caja(x, x + 0.1, y1 - 0.25, y1 - 0.15, z0, z1, 'metal', NEGRO2);
  };
  barrasZ(0.03, 0.1, 6.9, 0, H, 0.17);

  // ---------- LOW STONE WALLS ----------
  const murete = (a, b, h, paso, luces) => {
    caja(a, b, 0, h - 0.09, -0.35, 0.02, 'concreto', GRIS);
    caja(a - 0.06, b + 0.04, h - 0.09, h, -0.42, 0.04, 'concreto', LOSA);
    const n = Math.round((b - a) / paso), s = (b - a) / n;
    for (let i = 1; i < n; i++)
      pano('frente', a + i * s - 0.015, a + i * s + 0.015, 0, h - 0.09, -0.36, 'liso', JUNTA);
    for (const x of luces) {
      caja(x - 0.13, x + 0.13, 0.22, 0.48, -0.39, -0.35, 'metal', NEGRO);
      pano('frente', x - 0.075, x + 0.075, 0.275, 0.425, -0.4, 'liso', 0x77777a);
    }
  };
  murete(8.85, 12.9, 1.05, 0.8, [9.4, 11.0, 12.55]);
  murete(17.3, 26.2, 1.15, 0.66, [17.95, 19.1, 20.25, 21.45, 22.7, 23.95, 25.2]);

  // ---------- GUARDHOUSE ----------
  caja(20.95, 25.9, 0, 3.1, 0.06, 4.4, 'metal', NEGRO2);
  ventana('frente', 21.0, 25.8, 1.17, 3.0, 0.06, {vidrio: 0x7d9391, marco: NEGRO, grosor: 0.1, saliente: 0.12});
  for (const x of [22.6, 24.2])
    pano('frente', x - 0.01, x + 0.01, 1.27, 2.9, 0.0, 'liso', 0x39423f);
  ventana('izq', 0.3, 3.9, 1.17, 3.0, 20.95, {vidrio: 0x7d9391, marco: NEGRO, grosor: 0.1, nx: 2});
  // roof slab
  caja(20.75, 34.1, 3.1, 3.38, -0.4, 4.95, 'concreto', 0x8a8478);
  caja(20.7, 34.15, 3.38, 3.46, -0.46, 4.98, 'concreto', 0xc4c3be);
  // pedestrian gate
  caja(25.9, 26.2, 0, 3.1, 0.06, 0.3, 'metal', NEGRO);
  barrasX(26.2, 27.95, 0.08, 2.2, 0.3, 0.125);
  for (const y of [0.08, 0.7, 1.1, 1.65, 2.12]) railX(26.2, 27.95, y, 0.08, 0.3);
  for (const x of [26.25, 27.07, 27.88]) caja(x - 0.05, x + 0.05, 0, 2.25, 0.27, 0.42, 'metal', NEGRO);
  caja(26.2, 27.95, 2.2, 2.3, 0.2, 0.42, 'metal', NEGRO);
  caja(26.2, 27.95, 0, 0.06, 0.0, 4.4, 'concreto', 0x8b8780);
  // concrete-clad control block
  caja(27.95, 34.0, 0, 2.3, -0.05, 4.6, 'concreto', GRIS);
  for (let i = 1; i < 8; i++)
    pano('frente', 27.95 + i * 0.756 - 0.012, 27.95 + i * 0.756 + 0.012, 0, 2.3, -0.06, 'liso', JUNTA);
  ventana('frente', 29.3, 31.5, 0.85, 1.82, -0.05, {vidrio: 0x5d7078, marco: NEGRO, grosor: 0.11, saliente: 0.08, nx: 2});
  caja(28.5, 28.67, 1.4, 1.65, -0.13, -0.05, 'metal', 0xc8c8c4);
  caja(28.33, 28.49, 0.95, 1.13, -0.08, -0.05, 'liso', 0xdedcd3);
  // clerestory bars above gate and block
  barrasX(26.2, 34.0, 2.3, 3.1, 0.02, 0.15);
  railX(26.2, 34.0, 2.3, 0.07, 0.02);
  railX(26.2, 34.0, 3.0, 0.1, 0.02);
  barrasZ(33.9, 0.1, 4.55, 2.3, 3.1, 0.17);
  caja(28.4, 33.4, 2.3, 3.1, 2.4, 4.4, 'liso', 0x45413c);

  // ---------- RIGHT SIDE ENCLOSURE ----------
  caja(33.8, 34.0, 0, 1.15, 4.6, 23.5, 'liso', CREMA);
  caja(33.77, 34.03, 0, 0.15, 4.6, 23.5, 'liso', 0xa8664a);
  caja(33.76, 34.04, 1.15, 1.23, 4.6, 23.5, 'concreto', LOSA);
  barrasZ(33.87, 4.6, 23.4, 1.23, 3.4, 0.24);
  for (let i = 0; i <= 6; i++)
    caja(33.83, 33.97, 1.2, 3.45, 4.62 + i * 3.1, 4.76 + i * 3.1, 'metal', NEGRO);
  caja(X1, 34.0, 0, 2.8, 23.3, 23.5, 'liso', CREMA);
}
