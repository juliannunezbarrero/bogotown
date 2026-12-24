export const medidas = { ancho: 14.4, fondo: 8.7, alto: 12.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x25418f, AZULOSC = 0x18264f, BLANCO = 0xd9d8d3, VINO = 0x6e1a28;
  const LAD = 0x9a6248, CONC = 0x9c978d, MADERA = 0x7a5236, OSC = 0x2b2422;
  const F = 0.1, B = 8.6;
  // oblique side walls, following the lot outline
  const L = z => 1.12 - 1.1 * (z - 0.1) / 8.6;
  const R = z => 14.33 - 0.8 * z / 8.7;

  // closed prism between two heights with the trapezoidal plan
  function nivel(y0, y1, zf, mf, cf, ms, cs) {
    const a = [L(zf), zf], b = [R(zf), zf], c = [R(B), B], d = [L(B), B];
    const q = (p, r, m, col) => cuad([p[0], y0, p[1]], [r[0], y0, r[1]], [r[0], y1, r[1]], [p[0], y1, p[1]], m, col);
    q(a, b, mf, cf);
    q(b, c, ms, cs);
    q(c, d, ms, cs);
    q(d, a, ms, cs);
  }
  function losa(y, zf, m, col) {
    cuad([L(zf), y, zf], [R(zf), y, zf], [R(B), y, B], [L(B), y, B], m, col);
  }

  // ---------- volumes ----------
  const ZR = 0.9; // recessed shopfront
  nivel(0, 3.0, ZR, 'liso', OSC, 'ladrillo', LAD);
  nivel(3.0, 6.15, F, 'liso', BLANCO, 'ladrillo', LAD);
  nivel(6.15, 9.9, F, 'liso', AZUL, 'ladrillo', LAD);
  losa(3.0, F, 'liso', 0xb9b4aa);
  losa(9.9, F, 'concreto', 0x8b8780);

  // side and rear parapets
  const pq = (p, r) => cuad([p[0], 9.9, p[1]], [r[0], 9.9, r[1]], [r[0], 10.4, r[1]], [p[0], 10.4, p[1]], 'ladrillo', LAD);
  pq([L(F), F], [L(B), B]);
  pq([R(F), F], [R(B), B]);
  caja(L(B), R(B), 9.9, 10.4, B - 0.15, B, 'ladrillo', LAD);
  caja(L(B), R(B), 10.4, 10.46, B - 0.18, B + 0.03, 'concreto', CONC);

  // exposed slab edges on sides and back
  for (const y of [2.9, 6.05, 9.75]) {
    cuad([R(F) + 0.02, y, F], [R(B) + 0.02, y, B], [R(B) + 0.02, y + 0.25, B], [R(F) + 0.02, y + 0.25, F], 'concreto', CONC);
    cuad([L(F) - 0.01, y, F], [L(B) - 0.01, y, B], [L(B) - 0.01, y + 0.25, B], [L(F) - 0.01, y + 0.25, F], 'concreto', CONC);
    pano('fondo', L(B), R(B), y, y + 0.25, B + 0.02, 'concreto', CONC);
  }

  // ---------- ground floor ----------
  caja(1.12, 1.55, 0, 3.0, F, ZR, 'liso', BLANCO);
  caja(13.5, 14.24, 0, 3.0, F, ZR, 'liso', BLANCO);
  const n = 5, w = (13.5 - 1.55) / n;
  for (let i = 0; i < n; i++) {
    const a = 1.55 + i * w, b = a + w;
    caja(a, a + 0.2, 0, 3.0, ZR - 0.2, ZR, 'liso', MADERA);
    if (i === 1 || i === 3) {
      // open doorway, dark inside, with timber jambs
      pano('frente', a + 0.2, b, 0, 2.5, ZR - 0.02, 'liso', 0x1d1817);
      caja(b - 0.12, b, 0, 2.5, ZR - 0.12, ZR, 'liso', MADERA);
      caja(a + 0.2, b, 2.5, 2.62, ZR - 0.12, ZR, 'liso', MADERA);
    } else {
      caja(a + 0.2, b, 0, 0.45, ZR - 0.1, ZR, 'liso', i === 4 ? 0xb8aea0 : VINO);
      ventana('frente', a + 0.2, b, 0.45, 2.6, ZR, {vidrio: 0x4a4541, marco: i === 4 ? 0xc9c5bb : MADERA, nx: 2, ny: i === 4 ? 4 : 1});
    }
  }

  // vertical breakfast sign on the right pier
  caja(13.52, 14.2, 0.2, 2.45, F - 0.05, F, 'liso', 0x2a1a1c);
  const t1 = 'DESAYUNOS', t2 = 'ATODAHORA';
  const hl = 2.1 / 9;
  for (let i = 0; i < 9; i++) {
    const y = 2.38 - (i + 1) * hl;
    aviso('frente', 13.56, 13.9, y, y + hl, F - 0.07, t1[i], {fondo: 0x2a1a1c, tinta: 0xf0d040});
    aviso('frente', 13.93, 14.17, y, y + hl, F - 0.07, t2[i], {fondo: 0x5e1c28, tinta: 0xf2eee6});
  }

  // ---------- burgundy awning ----------
  const ax0 = 1.12, ax1 = 14.33, zA = -1.3;
  cuad([ax0, 3.5, F], [ax1, 3.5, F], [ax1, 2.75, zA], [ax0, 2.75, zA], 'liso', VINO);
  cuad([ax0, 2.75, zA], [ax1, 2.75, zA], [ax1, 2.4, zA], [ax0, 2.4, zA], 'liso', 0x5c1522);
  for (const x of [ax0, ax1]) {
    cuad([x, 3.5, F], [x, 2.75, zA], [x, 2.4, zA], [x, 2.75, F], 'liso', 0x5c1522);
  }
  for (let i = 0; i <= 6; i++) {
    const x = ax0 + 0.03 + i * (ax1 - ax0 - 0.1) / 6;
    cuad([x, 3.52, F], [x + 0.04, 3.52, F], [x + 0.04, 2.77, zA], [x, 2.77, zA], 'liso', 0x4d101b);
  }
  aviso('frente', 5.6, 13.0, 2.44, 2.72, zA - 0.02, 'PANADERIA Y PASTELERIA PANKEY', {fondo: 0x5c1522, tinta: 0xf4efe8});
  for (const x of [13.4, 14.0]) caja(x - 0.09, x + 0.09, 2.46, 2.66, zA - 0.05, zA, 'liso', 0xf4f2ea);

  // ---------- second floor ----------
  aviso('frente', 8.7, 12.4, 3.52, 4.12, F - 0.05, 'PAN KEY', {fondo: BLANCO, tinta: 0xb01e2c});
  caja(8.0, 8.6, 3.55, 4.25, F - 0.1, F, 'liso', 0xe9b32c);
  caja(8.14, 8.46, 3.78, 4.08, F - 0.13, F - 0.1, 'liso', 0xf3e3bb);
  ventana('frente', 1.6, 12.85, 4.2, 6.0, F, {vidrio: 0x918b7a, marco: AZULOSC, grosor: 0.09, nx: 5, ny: 1});
  ventana('frente', 12.85, 13.5, 4.2, 6.0, F, {vidrio: 0x57534b, marco: AZULOSC, grosor: 0.08});
  caja(1.5, 13.6, 4.12, 4.2, F - 0.1, F, 'concreto', 0xc4c1b9);
  caja(1.12, 14.32, 6.08, 6.2, F - 0.08, F, 'liso', AZULOSC);
  caja(13.95, 14.25, 4.85, 5.08, F - 0.22, F, 'metal', 0x202022); // wall lamp

  // ---------- third floor: window covered with car posters ----------
  ventana('frente', 1.6, 12.95, 7.9, 9.55, F, {vidrio: 0x8b9499, marco: AZULOSC, grosor: 0.09, nx: 5, ny: 1});
  ventana('frente', 12.95, 13.55, 7.9, 9.55, F, {vidrio: 0x77756e, marco: AZULOSC, grosor: 0.08, nx: 2});
  const zp = F - 0.03;
  function carro(x, y, s, col) {
    pano('frente', x, x + 1.6 * s, y + 0.1 * s, y + 0.34 * s, zp - 0.012, 'liso', col);
    cuad([x + 0.3 * s, y + 0.34 * s, zp - 0.012], [x + 1.5 * s, y + 0.34 * s, zp - 0.012],
      [x + 1.36 * s, y + 0.58 * s, zp - 0.012], [x + 0.55 * s, y + 0.58 * s, zp - 0.012], 'liso', col);
    cuad([x + 0.46 * s, y + 0.36 * s, zp - 0.02], [x + 1.4 * s, y + 0.36 * s, zp - 0.02],
      [x + 1.3 * s, y + 0.53 * s, zp - 0.02], [x + 0.6 * s, y + 0.53 * s, zp - 0.02], 'liso', 0x2d3338);
    for (const c of [0.22, 1.12]) {
      pano('frente', x + c * s, x + (c + 0.26) * s, y, y + 0.24 * s, zp - 0.02, 'liso', 0x1d1e20);
    }
  }
  const fondos = [0xb9c2c6, 0x66705a, 0xc3c8ca, 0x77785f, 0xaeb9c0];
  const autos = [0xe4e5e4, 0xd8dadb, 0xc8a83a, 0xeeeeec, 0xb9bdc0];
  rejilla(1.69, 12.86, 7.99, 9.46, 5, 2, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0 + 0.04, a1 - 0.04, y0 + 0.01, y1 - 0.01, zp, 'liso', fondos[(i + j) % 5]);
    pano('frente', a0 + 0.04, a1 - 0.04, y0 + 0.01, y0 + 0.16, zp - 0.006, 'liso', j === 0 ? 0x55584c : 0x90969a);
    carro(a0 + 0.27, y0 + 0.07, 1.02, autos[(i * 2 + j) % 5]);
  }, {margenX: 0, margenY: 0});
  // security camera
  caja(13.92, 14.12, 7.85, 8.05, F - 0.25, F, 'liso', 0xe6e6e2);
  caja(13.96, 14.08, 7.72, 7.85, F - 0.2, F - 0.06, 'metal', 0x2a2a2c);

  // ---------- large sign crowning the facade ----------
  caja(1.12, 14.25, 9.72, 11.1, -0.04, 0.2, 'liso', 0xdedfdc);
  caja(1.12, 14.25, 9.68, 9.75, -0.08, 0.2, 'metal', 0x8c9094);
  caja(1.12, 14.25, 11.06, 11.13, -0.08, 0.22, 'metal', 0x8c9094);
  aviso('frente', 9.7, 14.1, 10.5, 11.02, -0.07, 'VEHICULOS', {fondo: 0xdedfdc, tinta: 0x34383d});
  aviso('frente', 9.7, 14.1, 9.8, 10.48, -0.07, '515', {fondo: 0xdedfdc, tinta: 0x3f78b5});
  for (let i = 0; i < 5; i++) {
    const x = 1.7 + i * 2.95;
    caja(x, x + 0.07, 9.9, 11.0, 0.2, 0.27, 'metal', 0x6f7276);
    cuad([x, 10.9, 0.25], [x + 0.07, 10.9, 0.25], [x + 0.07, 9.9, 1.2], [x, 9.9, 1.2], 'metal', 0x6f7276);
  }

  // floodlight on its slanted arm
  cuad([13.45, 11.1, 0.0], [13.51, 11.1, 0.0], [13.96, 11.72, -0.3], [13.9, 11.72, -0.3], 'metal', 0x2a2b2e);
  cuad([13.48, 11.1, -0.03], [13.48, 11.1, 0.03], [13.93, 11.72, -0.27], [13.93, 11.72, -0.33], 'metal', 0x2a2b2e);
  caja(13.75, 14.25, 11.68, 11.95, -0.48, -0.25, 'metal', 0x1d1e20);
  pano('frente', 13.8, 14.2, 11.72, 11.91, -0.49, 'vidrio', 0x4b5055);

  // ---------- roof ----------
  caja(3.0, 5.4, 9.9, 10.7, 5.4, 7.6, 'ladrillo', LAD);
  caja(2.9, 5.5, 10.7, 10.8, 5.3, 7.7, 'concreto', CONC);
  // blue water tank
  caja(3.65, 4.75, 10.8, 11.75, 6.15, 6.85, 'liso', 0x2c4f86);
  caja(3.85, 4.55, 10.8, 11.75, 5.95, 7.05, 'liso', 0x2c4f86);
  caja(3.75, 4.65, 11.75, 11.88, 6.05, 6.95, 'liso', 0x203c69);

  // ---------- back ----------
  for (const y of [4.0, 7.3]) {
    for (let i = 0; i < 4; i++) {
      const a = 1.2 + i * 3.1;
      ventana('fondo', a, a + 1.6, y, y + 1.3, B, {vidrio: 0x5d686d, marco: 0xb5b5b0, nx: 2});
    }
  }
  pano('fondo', 6.2, 7.2, 0, 2.2, B + 0.02, 'metal', 0x5a5d60);

  // ---------- small windows on the right side ----------
  for (const y of [4.3, 7.8]) {
    for (const z of [3.0, 6.0]) {
      const q = (e, o, m, c) => cuad([R(z - e) + o, y - e, z - e], [R(z + 1.1 + e) + o, y - e, z + 1.1 + e],
        [R(z + 1.1 + e) + o, y + 1 + e, z + 1.1 + e], [R(z - e) + o, y + 1 + e, z - e], m, c);
      q(0.07, 0.02, 'metal', 0xb5b5b0);
      q(0, 0.035, 'vidrio', 0x5d686d);
    }
  }
}
