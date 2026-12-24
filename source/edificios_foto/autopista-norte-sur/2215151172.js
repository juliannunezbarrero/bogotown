export const medidas = { ancho: 8.3, fondo: 17, alto: 15.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa2614a, BR2 = 0x8f5440, CON = 0xa89f8c, CON2 = 0x8d8576;
  const NEG = 0x1b1c1f, GRIS = 0x6d6f70, ALU = 0xc3c6c6, OSC = 0x3c4145;
  const W = 8.22, ZB = 15;

  // ---------- main volumes ----------
  caja(0, W, 0, 3.15, 1.6, 17, 'concreto', CON2);
  caja(0, W, 3.15, 12.0, 0, ZB, 'ladrillo', BR);
  caja(0, 8.3, 11.98, 12.12, -0.1, ZB + 0.05, 'concreto', 0x6b6259);
  techo(0, W, ZB, 17, 3.17, 'concreto', 0x8a857b);

  // concrete bands at each storey
  const bandas = [[6.02, 6.3], [8.58, 8.86], [10.98, 11.26]];
  for (const [a, b] of bandas) {
    caja(0, 8.28, a, b, -0.05, 0.1, 'concreto', CON);
    pano('der', 0.1, ZB, a, b, W + 0.02, 'concreto', CON);
    pano('fondo', 0, W, a, b, ZB + 0.02, 'concreto', CON);
  }
  caja(0, 8.28, 3.05, 3.24, -0.06, 0.1, 'concreto', CON);
  // left concrete edge and downpipe
  caja(0, 0.08, 3.2, 12.0, -0.04, 0.05, 'concreto', CON2);
  caja(4.12, 4.17, 3.2, 6.0, -0.05, 0.02, 'metal', 0x77706a);

  // ---------- main facade windows, storeys 2 to 4 ----------
  function franja(x0, x1, y0, y1, cortes, vidrios, marco) {
    const w = x1 - x0;
    for (let i = 0; i < cortes.length - 1; i++) {
      ventana('frente', x0 + w * cortes[i], x0 + w * cortes[i + 1], y0, y1, 0,
        { vidrio: vidrios[i % vidrios.length], marco: marco, grosor: 0.04, saliente: 0.05 });
    }
    caja(x0 - 0.05, x1 + 0.05, y0 - 0.09, y0, -0.12, 0.05, 'concreto', 0x5d554d);
  }
  function rejas(x0, x1, y0, y1, n, filas, color) {
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      caja(x - 0.01, x + 0.01, y0, y1, -0.085, -0.04, 'metal', color);
    }
    for (let j = 1; j <= filas; j++) {
      const y = y0 + (y1 - y0) * j / (filas + 1);
      caja(x0, x1, y - 0.01, y + 0.01, -0.085, -0.04, 'metal', color);
    }
  }
  const cI = [0, 0.1, 0.45, 0.55, 0.9, 1];
  const cD = [0, 0.085, 0.36, 0.45, 0.54, 0.82, 1];
  // storey 2
  franja(0.12, 3.95, 5.24, 6.0, [0, 0.1, 0.24, 0.42, 0.5, 0.7, 0.88, 1],
    [0x5f6a70, 0x8797a3, 0x9fabb3, 0x59636a], ALU);
  rejas(0.16, 3.91, 5.27, 5.97, 22, 1, 0x8f9495);
  franja(4.45, 8.15, 4.72, 6.0, [0, 0.1, 0.36, 0.55, 0.8, 1],
    [0x4d575e, 0xa9b9c2, 0xb9c6cc, 0x9db0bd, 0xb3c0c6], ALU);
  rejas(4.49, 8.11, 4.75, 5.97, 24, 3, 0xb9bdbd);
  // storey 3
  franja(0.12, 3.88, 7.85, 8.56, cI, [0x59636a, 0xa3adb1, 0x20262b, 0x8f9a9e, 0x5a646a], 0x9a9c9a);
  franja(4.32, 8.15, 7.42, 8.56, [0, 0.09, 0.29, 0.46, 0.64, 0.82, 1],
    [0x8a9599, 0xc2c8c6, 0xb5bdbd, 0xc9cdca, 0xb9aaa2, 0xc0b2aa], ALU);
  rejas(4.36, 8.11, 7.45, 8.53, 24, 1, 0xd0d2d0);
  // storey 4
  franja(0.12, 3.75, 10.2, 10.96, cI, [0x596064, 0x454d52, 0x59626a, 0x4b5357, 0x666e72], 0x5e5a55);
  franja(4.2, 8.15, 9.85, 10.96, cD,
    [0x59646a, 0x8d8f8b, 0xa7b2b5, 0x23292e, 0x707b80, 0x98978f], ALU);
  // tied-back curtain on storey 4
  cuad([4.62, 10.9, -0.045], [5.55, 10.9, -0.045], [5.15, 10.4, -0.045], [5.0, 10.4, -0.045], 'liso', 0xb59a86);
  cuad([5.0, 10.4, -0.045], [5.15, 10.4, -0.045], [5.35, 9.91, -0.045], [4.82, 9.91, -0.045], 'liso', 0xa98d7a);

  // vents in the brick
  caja(1.02, 1.24, 11.36, 11.56, -0.03, 0.05, 'metal', 0xb9b5ac);
  pano('frente', 1.05, 1.21, 11.39, 11.53, -0.035, 'liso', 0x77736b);
  caja(1.02, 1.22, 9.0, 9.14, -0.03, 0.05, 'liso', 0x2c2522);
  // satellite dish
  caja(7.48, 7.53, 9.55, 9.95, -0.35, 0.05, 'metal', 0x8b8d8d);
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
    cuad([7.5, 9.9, -0.33],
      [7.5 + 0.36 * Math.cos(a), 9.9 + 0.24 * Math.sin(a), -0.42],
      [7.5 + 0.36 * Math.cos((a + b) / 2), 9.9 + 0.24 * Math.sin((a + b) / 2), -0.42],
      [7.5 + 0.36 * Math.cos(b), 9.9 + 0.24 * Math.sin(b), -0.42], 'liso', 0xcfcfca);
  }

  // ---------- storey 5: glazed gallery ----------
  caja(0.1, 8.15, 12.1, 13.5, 0.25, ZB - 0.3, 'liso', 0xa59d90);
  const m5 = [0.1, 1.05, 1.42, 2.2, 2.95, 3.7, 4.12, 4.9, 5.7, 6.5, 6.95, 7.55, 8.15];
  for (let i = 0; i < m5.length - 1; i++) {
    ventana('frente', m5[i], m5[i + 1], 12.14, 13.46, 0.25,
      { vidrio: i < 5 ? 0x555e63 : 0x7e898d, marco: 0xd6d8d6, grosor: 0.04, saliente: 0.06 });
    if (i >= 5) pano('frente', m5[i] + 0.05, m5[i + 1] - 0.05, i % 3 === 2 ? 12.62 : 12.8, 13.41, 0.205, 'liso', 0xd3d6d4);
  }
  baranda('frente', 0.12, 8.13, 12.12, 0.05, { alto: 0.3, color: 0x74787a, cada: 0.16 });
  ventana('izq', 0.3, 4.3, 12.2, 13.42, 0.1, { vidrio: 0x5d676c, marco: 0xd0d2d0, nx: 5, ny: 1, saliente: 0.05 });
  ventana('der', 0.3, 4.3, 12.2, 13.42, 8.15, { vidrio: 0x5d676c, marco: 0xd0d2d0, nx: 5, ny: 1, saliente: 0.05 });
  // weathered eave and slab
  caja(0, 8.3, 13.48, 13.62, 0.02, ZB - 0.2, 'metal', 0x9a968e);
  caja(0.1, 8.2, 13.62, 13.95, 0.3, ZB - 0.3, 'concreto', 0x68483b);
  for (let i = 0; i < 9; i++) {
    const x = 0.25 + i * 0.88;
    pano('frente', x, x + 0.5 + (i % 3) * 0.12, 13.66, 13.9, 0.28, 'liso', i % 2 ? 0x7d5745 : 0x4d3730);
  }
  techo(0.1, 8.2, 6.5, ZB - 0.3, 13.97, 'concreto', 0x8c877e);

  // ---------- storey 6: rooftop glasshouse with corrugated roof ----------
  const zF = 0.8, zT = 6.5;
  caja(0.3, 8.0, 13.95, 15.25, zF, zT, 'vidrio', 0x89969a);
  ventana('frente', 0.3, 8.0, 13.97, 15.25, zF, { vidrio: 0x87949a, marco: 0xd3d5d2, nx: 11, ny: 1, grosor: 0.05 });
  ventana('izq', zF, zT, 13.97, 15.25, 0.3, { vidrio: 0x87949a, marco: 0xc9cbc9, nx: 6, ny: 1, grosor: 0.05 });
  ventana('der', zF, zT, 13.97, 15.25, 8.0, { vidrio: 0x87949a, marco: 0xc9cbc9, nx: 6, ny: 1, grosor: 0.05 });
  caja(0.25, 8.05, 14.32, 14.37, zF - 0.08, zF + 0.02, 'metal', 0xb9bcba);
  caja(0.15, 8.2, 15.23, 15.31, zF - 0.12, zF + 0.05, 'metal', 0xc4c6c3);
  // gables and back below the slope
  for (const x of [0.3, 8.0]) {
    cuad([x, 15.24, zF], [x, 15.24, zT], [x, 15.75, zT], [x, 15.31, zF], 'vidrio', 0x9aa4a4);
  }
  pano('fondo', 0.3, 8.0, 13.97, 15.75, zT + 0.02, 'liso', 0xa8a294);
  const nR = 72, rx0 = 0.12, rx1 = 8.25, dx = (rx1 - rx0) / nR;
  for (let i = 0; i < nR; i++) {
    const xa = rx0 + i * dx, xb = xa + dx;
    const ha = i % 2 ? 0.07 : 0, hb = i % 2 ? 0 : 0.07;
    cuad([xa, 15.29 + ha, 0.45], [xb, 15.29 + hb, 0.45],
      [xb, 15.76 + hb, zT + 0.1], [xa, 15.76 + ha, zT + 0.1], 'metal', i % 12 < 6 ? 0xb4aea0 : 0xa49e91);
  }
  // rear terrace parapet
  baranda('fondo', 0.15, 8.15, 13.95, ZB - 0.4, { alto: 0.9, color: 0x85888a, cada: 0.25 });
  baranda('izq', zT, ZB - 0.4, 13.95, 0.15, { alto: 0.9, color: 0x85888a, cada: 0.25 });
  baranda('der', zT, ZB - 0.4, 13.95, 8.15, { alto: 0.9, color: 0x85888a, cada: 0.25 });

  // ---------- ground floor ----------
  // stair entrance on the left
  caja(0, 1.6, 0, 3.15, 0.08, 1.7, 'concreto', 0xb0a797);
  caja(0, 0.36, 0, 3.15, 0, 0.2, 'concreto', 0xb5ac9b);
  caja(0.08, 0.3, 0.95, 2.75, -0.07, 0.02, 'metal', 0xd4d5d1);
  for (let i = 0; i < 6; i++) pano('frente', 0.12, 0.26, 1.05 + i * 0.28, 1.22 + i * 0.28, -0.075, 'liso', 0x6e7375);
  caja(0.4, 1.42, 0, 3.05, 0.02, 0.12, 'metal', 0xd9dad6);
  pano('frente', 0.48, 1.34, 2.25, 2.95, 0.012, 'vidrio', 0x586066);
  for (let i = 0; i <= 8; i++) {
    const x = 0.48 + i * 0.1075;
    caja(x - 0.012, x + 0.012, 2.25, 2.95, -0.015, 0.03, 'metal', 0xdedfdb);
  }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) {
    const x = 0.47 + i * 0.225;
    caja(x, x + 0.19, 0.15 + j * 1.02, 1.05 + j * 1.02, 0, 0.04, 'metal', 0xe4e5e1);
  }
  caja(1.31, 1.35, 1.0, 1.2, -0.03, 0.03, 'metal', 0x55585a);
  // pillars
  caja(1.46, 1.66, 0, 3.15, 0, 1.7, 'liso', 0x2b2c2e);
  caja(4.08, 4.48, 0, 3.15, 0, 1.7, 'liso', 0x242527);
  caja(7.3, W, 0, 3.15, 0, 1.7, 'liso', 0x202124);
  // workshop bay: deep and dark
  pano('frente', 1.66, 4.08, 0, 3.1, 1.58, 'liso', 0x17191b);
  ventana('frente', 2.35, 3.95, 0.05, 2.45, 1.57, { vidrio: 0x24292d, marco: 0x43474a, nx: 2, ny: 1 });
  pano('frente', 1.68, 2.2, 0, 2.5, 1.56, 'liso', 0x8c9092);
  // parts shop bay
  pano('frente', 4.48, 7.3, 0, 3.1, 1.58, 'liso', 0x1a1c1f);
  ventana('frente', 5.5, 7.2, 0.95, 2.4, 1.57, { vidrio: 0x39434a, marco: 0x6b7072, nx: 3, ny: 1 });
  caja(5.5, 7.25, 0, 0.9, 1.1, 1.65, 'liso', 0x2c2e31);
  const cascos = [0xc9c9c6, 0x9c2c2a, 0x33363a, 0xd8d8d4, 0x40566b, 0x6b8b3b];
  for (let j = 0; j < 2; j++) {
    caja(5.5, 7.25, 0.42 + j * 0.46, 0.46 + j * 0.46, 0.95, 1.15, 'metal', 0x8c9092);
    for (let i = 0; i < 7; i++) {
      const x = 5.55 + i * 0.24;
      caja(x, x + 0.18, 0.46 + j * 0.46, 0.65 + j * 0.46, 0.97, 1.13, 'liso', cascos[(i + j * 2) % 6]);
    }
  }
  // green tyre rack at the shop mouth
  for (const x of [4.5, 5.38]) caja(x, x + 0.05, 0, 1.85, 0.35, 0.75, 'metal', 0x3f9a4a);
  for (let j = 0; j < 3; j++) {
    const y = 0.15 + j * 0.8;
    caja(4.5, 5.43, y, y + 0.05, 0.35, 0.75, 'metal', 0x3f9a4a);
    if (j < 2) for (let i = 0; i < 6; i++) {
      const x = 4.58 + i * 0.133;
      caja(x, x + 0.1, y + 0.05, y + 0.6, 0.38, 0.72, 'liso', i % 2 ? 0x24262a : 0x54585b);
    }
  }
  // roller shutter boxes
  caja(1.66, 4.08, 2.45, 2.62, 0.1, 0.4, 'metal', 0x55585a);
  caja(4.48, 7.3, 2.4, 2.58, 0.1, 0.4, 'metal', 0x8e9290);
  // black lettered fascia
  caja(1.46, W, 2.6, 3.12, -0.05, 0.15, 'liso', NEG);
  aviso('frente', 1.6, 4.1, 2.87, 3.07, -0.06, 'SINCRONIZACION   LAVADERO', { fondo: NEG, tinta: 0xc9cac8 });
  aviso('frente', 1.6, 4.1, 2.65, 2.85, -0.06, 'MONTALLANTAS   DETAILING', { fondo: NEG, tinta: 0xc9cac8 });
  aviso('frente', 4.5, 7.25, 2.87, 3.07, -0.06, 'REPUESTOS   LUJOS Y DETAL', { fondo: NEG, tinta: 0xc9cac8 });
  aviso('frente', 4.5, 7.25, 2.65, 2.85, -0.06, '205MOTOKTM   3118698565', { fondo: NEG, tinta: 0xe2e2df });
  // black information panel on the right
  const info = ['Accesorios', 'Mecanica Rapida', 'Repuestos', 'Compra Venta', 'Polizas - Financiacion',
    'NUESTROS HORARIOS', 'LUNES-VIERNES 8AM-6PM', 'SABADOS 8AM-3PM', 'DOMINGOS Y FESTIVOS', 'POR AGENDA'];
  for (let i = 0; i < info.length; i++) {
    const y = 2.38 - i * 0.15 - (i > 4 ? 0.12 : 0);
    aviso('frente', 7.36, 8.16, y, y + 0.13, -0.012, info[i], { fondo: 0x202124, tinta: 0xdedfdd });
  }

  // ---------- main signs ----------
  function moto(x, y, s, p, col) {
    // simplified motorcycle and rider emblem
    const q = (a, b, c, d) => cuad([x + a[0] * s, y + a[1] * s, p], [x + b[0] * s, y + b[1] * s, p],
      [x + c[0] * s, y + c[1] * s, p], [x + d[0] * s, y + d[1] * s, p], 'liso', col);
    for (const cx of [0.2, 0.8]) for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, b = a + Math.PI / 4;
      q([cx + 0.18 * Math.cos(a), 0.18 + 0.18 * Math.sin(a)], [cx + 0.18 * Math.cos(b), 0.18 + 0.18 * Math.sin(b)],
        [cx + 0.1 * Math.cos(b), 0.18 + 0.1 * Math.sin(b)], [cx + 0.1 * Math.cos(a), 0.18 + 0.1 * Math.sin(a)]);
    }
    q([0.25, 0.25], [0.65, 0.22], [0.75, 0.5], [0.1, 0.55]);
    q([0.3, 0.5], [0.5, 0.5], [0.7, 0.85], [0.45, 0.88]);
    q([0.62, 0.8], [0.82, 0.78], [0.84, 1.0], [0.64, 1.02]);
    q([0.62, 0.72], [0.7, 0.78], [0.92, 0.55], [0.86, 0.5]);
  }
  // green sign
  const V = 0x173d2c;
  caja(1.25, 4.3, 3.2, 4.45, -0.24, 0.05, 'liso', V);
  cuad([1.27, 3.75, -0.246], [1.27, 4.43, -0.246], [1.75, 4.43, -0.246], [1.45, 3.75, -0.246], 'liso', 0x2f7a4c);
  cuad([3.55, 4.2, -0.246], [3.75, 4.43, -0.246], [4.28, 4.43, -0.246], [4.28, 4.2, -0.246], 'liso', 0x286844);
  cuad([1.27, 3.22, -0.246], [1.27, 3.42, -0.246], [1.9, 3.3, -0.246], [2.2, 3.22, -0.246], 'liso', 0x2f7a4c);
  aviso('frente', 1.75, 3.4, 3.56, 4.18, -0.252, '205', { fondo: V, tinta: 0xf0f2ef });
  moto(3.42, 3.6, 0.6, -0.256, 0xe4e9e4);
  aviso('frente', 1.5, 4.1, 3.31, 3.51, -0.252, 'confianza en dos ruedas', { fondo: V, tinta: 0xe5e9e5 });
  // black and red sign
  const G = 0x2a2b2e;
  caja(4.45, 7.85, 3.2, 4.45, -0.24, 0.05, 'liso', G);
  cuad([6.7, 3.42, -0.246], [7.3, 4.43, -0.246], [7.83, 4.43, -0.246], [7.83, 3.42, -0.246], 'liso', 0x3b3c40);
  pano('frente', 4.45, 7.85, 3.2, 3.38, -0.247, 'liso', 0xb3272d);
  aviso('frente', 4.6, 7.7, 3.22, 3.36, -0.252, '@205motos   205 confianza en dos ruedas', { fondo: 0xb3272d, tinta: 0xf3e9e8 });
  aviso('frente', 4.85, 6.45, 3.99, 4.41, -0.252, '205', { fondo: G, tinta: 0xd9dad9 });
  moto(6.5, 3.98, 0.42, -0.256, 0xc9cac9);
  aviso('frente', 4.95, 6.7, 3.84, 3.97, -0.252, 'confianza en dos ruedas', { fondo: G, tinta: 0xc9cac9 });
  moto(5.2, 3.42, 0.4, -0.256, 0x9aa0a6);
  aviso('frente', 5.88, 6.3, 3.61, 3.8, -0.254, 'LIQUI', { fondo: 0x1f4e9c, tinta: 0xffffff });
  aviso('frente', 5.88, 6.3, 3.42, 3.61, -0.254, 'MOLY', { fondo: 0xc62a30, tinta: 0xffffff });
  aviso('frente', 6.36, 7.25, 3.68, 3.8, -0.254, 'LUBRICANTES', { fondo: G, tinta: 0xf0f0ee });
  aviso('frente', 6.36, 7.25, 3.55, 3.67, -0.254, 'Y ADITIVOS', { fondo: G, tinta: 0xf0f0ee });
  aviso('frente', 6.36, 7.25, 3.42, 3.54, -0.254, 'ALEMANES', { fondo: G, tinta: 0xf0f0ee });

  // ---------- sides and back (inferred) ----------
  // left: party wall, rendered low part where the neighbour stands
  pano('izq', 0.1, ZB, 3.2, 9.2, 0, 'concreto', 0x9b9284);
  // right: brick side wall with small service windows
  const pisos = [5.0, 7.5, 9.9];
  for (const y of pisos) {
    for (const z of [4.2, 8.6, 12.2]) {
      ventana('der', z, z + 1.2, y, y + 0.95, W, { vidrio: 0x5f6b71, marco: 0xaeb1b0, nx: 2, ny: 1, saliente: 0.05 });
    }
    // back
    ventana('fondo', 0.7, 3.5, y - 0.1, y + 0.98, ZB, { vidrio: 0x65727a, marco: ALU, nx: 4, ny: 1 });
    ventana('fondo', 4.7, 7.5, y - 0.1, y + 0.98, ZB, { vidrio: 0x65727a, marco: ALU, nx: 4, ny: 1 });
    caja(0.6, 3.6, y - 0.2, y - 0.1, ZB - 0.05, ZB + 0.1, 'concreto', CON2);
    caja(4.6, 7.6, y - 0.2, y - 0.1, ZB - 0.05, ZB + 0.1, 'concreto', CON2);
  }
  ventana('fondo', 0.8, 7.4, 12.4, 13.35, ZB - 0.3, { vidrio: 0x65727a, marco: ALU, nx: 7, ny: 1 });
  ventana('fondo', 4.8, 7.2, 1.1, 2.4, 16.92 + 0.02, { vidrio: 0x59656c, marco: GRIS, nx: 3, ny: 1, saliente: 0.05 });
  pano('fondo', 1.2, 2.2, 0, 2.2, 17, 'metal', OSC);
  // plinth on the right side
  pano('der', 1.8, 17, 0, 0.6, W + 0.01, 'concreto', 0x746d62);
}
