export const medidas = { ancho: 17.0, fondo: 9.4, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const F = 0.1, B = 9.3, L = 1.5, R = 13.65, RB = 13.0, ZW = 6.5;
  const XC = 6.6, YC = 7.5, YL = 5.75, YR = 5.9;
  const blanco = 0xdcdbd7, blanco2 = 0xcfcdc7, teja = 0xa8593f, teja2 = 0x8c4632;
  const negro = 0x24242a, borde = 0x4e443e, techoC = 0x8a7465, techoD = 0x75614f;
  const yTecho = x => x < XC ? YL + (YC - YL) * (x - L) / (XC - L) : YC - (YC - YR) * (x - XC) / (R - XC);

  // ---------- main volume ----------
  caja(L + 0.04, RB - 0.04, 0, 5.7, F + 0.1, B - 0.04, 'liso', blanco2);
  // gabled street facade
  cuad([L, 0, F], [XC, 0, F], [XC, YC, F], [L, YL, F], 'liso', blanco);
  cuad([XC, 0, F], [R, 0, F], [R, YR, F], [XC, YC, F], 'liso', blanco);
  // back gable
  cuad([L, 0, B], [XC, 0, B], [XC, YC, B], [L, YL, B], 'liso', blanco2);
  cuad([XC, 0, B], [RB, 0, B], [RB, YR, B], [XC, YC, B], 'liso', blanco2);
  // side walls (the right one follows the oblique lot line)
  cuad([L, 0, F], [L, 0, B], [L, YL, B], [L, YL, F], 'liso', blanco);
  cuad([R, 0, F], [RB, 0, ZW], [RB, YR, ZW], [R, YR, F], 'liso', blanco2);
  cuad([RB, 0, ZW], [RB, 0, B], [RB, YR, B], [RB, YR, ZW], 'liso', blanco2);

  // ---------- pitched roof, ridge perpendicular to the street ----------
  const dy = 0.03;
  const ejeR = z => z < ZW ? R + (RB - R) * (z - F) / (ZW - F) : RB;
  const zs = [F - 0.04, ZW, B];
  for (let i = 0; i < 2; i++) {
    const a = zs[i], b = zs[i + 1];
    cuad([L, YL + dy, a], [XC, YC + dy, a], [XC, YC + dy, b], [L, YL + dy, b], 'liso', techoC);
    cuad([XC, YC + dy, a], [ejeR(a), YR + dy, a], [ejeR(b), YR + dy, b], [XC, YC + dy, b], 'liso', techoC);
  }
  for (let i = 0; i < 22; i++) {
    const z = 0.3 + i * 0.41, z2 = z + 0.13, h = 0.06;
    cuad([L, YL + h, z], [XC, YC + h, z], [XC, YC + h, z2], [L, YL + h, z2], 'liso', techoD);
    cuad([XC, YC + h, z], [ejeR(z), YR + h, z], [ejeR(z2), YR + h, z2], [XC, YC + h, z2], 'liso', techoD);
  }
  caja(XC - 0.12, XC + 0.12, YC - 0.04, YC + 0.1, F - 0.04, B, 'liso', techoD);
  // dark coping along the gable
  const zc = F - 0.04;
  cuad([L, YL - 0.07, zc], [XC, YC - 0.07, zc], [XC, YC + 0.06, zc], [L, YL + 0.06, zc], 'liso', borde);
  cuad([XC, YC - 0.07, zc], [R, YR - 0.07, zc], [R, YR + 0.06, zc], [XC, YC + 0.06, zc], 'liso', borde);
  // left gutter
  caja(L - 0.06, L + 0.04, YL - 0.1, YL + 0.03, F, 6.0, 'metal', 0x77736e);

  // ---------- rear wings ----------
  caja(0.02, L + 0.03, 0, 5.0, 6.05, B, 'liso', blanco);
  inclinado(0.02, L, 5.02, 6.03, 5.45, B, 'liso', techoC);
  cuad([0.02, 5.0, 6.05], [0.02, 5.0, B], [0.02, 5.45, B], [0.02, 5.02, 6.05], 'liso', blanco2);
  cuad([0.02, 5.0, B], [L, 5.0, B], [L, 5.45, B], [0.02, 5.45, B], 'liso', blanco2);
  ventana('frente', 0.2, 1.3, 0.05, 2.25, 6.05, {vidrio: 0xaeb4b5, marco: 0xe8e8e4, nx: 3, ny: 5, saliente: 0.05});
  ventana('frente', 0.3, 1.2, 3.3, 4.4, 6.05, {vidrio: 0x4b545a, marco: 0xe2e0da, nx: 2, ny: 2});
  caja(RB - 0.03, 16.98, 0, 3.0, 6.52, B, 'liso', blanco2);
  inclinado(RB, 16.98, 3.02, 6.5, 3.6, B, 'liso', teja);
  cuad([16.98, 3.0, 6.52], [16.98, 3.0, B], [16.98, 3.6, B], [16.98, 3.02, 6.52], 'liso', blanco2);
  cuad([RB, 3.0, B], [16.98, 3.0, B], [16.98, 3.6, B], [RB, 3.6, B], 'liso', blanco2);
  for (let i = 0; i < 13; i++) {
    const x = RB + 0.1 + i * 0.3;
    inclinado(x, x + 0.1, 3.05, 6.5, 3.63, B, 'liso', teja2);
  }
  ventana('frente', 14.4, 15.8, 1.0, 2.2, 6.52, {vidrio: 0x46505a, marco: 0xe2e0da, nx: 4, ny: 2});

  // ---------- helpers ----------
  function tejadillo(a0, a1, yb, yt, sal) {
    const z0 = F - sal;
    inclinado(a0, a1, yb, z0, yt, F, 'liso', teja);
    caja(a0, a1, yb - 0.09, yb - 0.01, z0, F, 'liso', 0x6b4a3a);
    cuad([a0, yb - 0.02, z0], [a0, yb - 0.02, F], [a0, yt, F], [a0, yb, z0], 'liso', teja2);
    cuad([a1, yb - 0.02, z0], [a1, yb - 0.02, F], [a1, yt, F], [a1, yb, z0], 'liso', teja2);
    const n = Math.max(3, Math.round((a1 - a0) / 0.17)), w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const x = a0 + i * w;
      inclinado(x, x + w * 0.55, yb + 0.05, z0 - 0.03, yt + 0.05, F, 'liso', i % 2 ? 0xbd6d4e : 0xb0624a);
      caja(x, x + w * 0.55, yb - 0.03, yb + 0.05, z0 - 0.03, z0 + 0.03, 'liso', teja2);
    }
  }
  function linea(x0, y0, x1, y1, w, col, z) {
    const dx = x1 - x0, dyy = y1 - y0, l = Math.sqrt(dx * dx + dyy * dyy);
    const nx = -dyy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  }
  function disco(cx, cy, rx, ry, col, z, n) {
    for (let i = 0; i < n; i += 2) {
      const p = k => { const t = k / n * Math.PI * 2; return [cx + rx * Math.cos(t), cy + ry * Math.sin(t), z]; };
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', col);
    }
  }

  // ---------- upper left barred bay window ----------
  caja(2.4, 3.45, 4.15, 5.36, F - 0.35, F, 'liso', 0xc9c6bf);
  ventana('frente', 2.45, 3.4, 4.22, 5.28, F - 0.35, {vidrio: 0x3d464d, marco: 0x35353a, nx: 5, ny: 4, saliente: 0.05});
  ventana('izq', F - 0.31, F - 0.02, 4.22, 5.28, 2.4, {vidrio: 0x3d464d, marco: 0x35353a, grosor: 0.04, ny: 4});
  ventana('der', F - 0.31, F - 0.02, 4.22, 5.28, 3.45, {vidrio: 0x3d464d, marco: 0x35353a, grosor: 0.04, ny: 4});
  caja(2.34, 3.51, 4.06, 4.15, F - 0.42, F, 'liso', 0x2f2d2d);
  for (let i = 0; i < 4; i++) {
    const x = 2.42 + i * 0.33;
    caja(x, x + 0.07, 3.8, 4.07, F - 0.16, F, 'liso', 0x2f2d2d);
    caja(x, x + 0.07, 3.94, 4.07, F - 0.34, F - 0.16, 'liso', 0x2f2d2d);
  }
  tejadillo(2.22, 3.65, 5.42, 5.82, 0.55);

  // ---------- large billboard ----------
  const bx0 = 4.25, bx1 = 11.8, by0 = 3.35, by1 = 6.15, zp = 0.02, zt = 0.005;
  caja(bx0, bx1, by0, by1, zp, F, 'liso', 0xe4e4e4);
  caja(bx0, bx1, by0 - 0.04, by0, zp - 0.01, F, 'metal', 0xa9a9a7);
  const fb = 0xe4e4e4, rojo = 0xc4786c, gris = 0x55585c;
  const t = (a0, a1, y0, y1, s, c) => aviso('frente', a0, a1, y0, y1, zt, s, {fondo: fb, tinta: c});
  t(4.7, 11.3, 5.76, 6.04, 'CENTRO DE INSOLVENCIA DE PERSONA NATURAL Y', rojo);
  t(6.0, 9.9, 5.46, 5.74, 'PEQUEÑO COMERCIANTE', rojo);
  t(4.6, 11.5, 5.18, 5.42, 'Tranquilidad financiera : Paso a paso, construyendo un futuro sin deudas.', gris);
  t(4.5, 8.9, 4.88, 5.06, '- SUSPENSIÓN INMEDIATA DE EMBARGOS, PROCESOS Y COBROS MOLESTOS.', gris);
  t(4.5, 8.3, 4.68, 4.86, '- NEGOCIACIÓN DE DEUDAS CON PLAZOS JUSTOS.', gris);
  t(4.5, 8.5, 4.48, 4.66, '- SUSPENSIÓN INMEDIATA DE LOS CRÉDITOS DE LIBRANZA.', gris);
  t(4.5, 8.1, 4.28, 4.46, '- SUSPENSIÓN INMEDIATA DE REMATES JUDICIALES.', gris);
  t(9.2, 11.4, 4.78, 4.95, 'Agenda tu asesoría gratuita hoy', gris);
  t(9.6, 11.4, 4.47, 4.75, '324 634 5727', 0x3d4247);
  t(9.2, 11.4, 4.27, 4.44, 'Calle 174 No 45-35 Bogotá D.C.', gris);
  pano('frente', 9.27, 9.53, 4.48, 4.74, zt, 'liso', 0x35a853);
  disco(9.4, 4.61, 0.08, 0.08, 0xf2f2f2, zt - 0.006, 8);
  t(5.5, 10.6, 3.96, 4.2, 'CENTRO DE CONCILIACIÓN Y ARBITRAJE', rojo);
  t(6.7, 9.3, 3.7, 3.93, 'SOLUCIÓN INTEGRAL', rojo);
  t(4.5, 6.6, 3.43, 3.65, 'Vigilados: MINJUSTICIA', gris);

  // ---------- ground floor ----------
  // worn plinth
  caja(L, 10.7, 0, 0.35, F - 0.03, F, 'concreto', 0xb1aca2);
  caja(11.8, R - 0.02, 0, 0.35, F - 0.03, F, 'concreto', 0xb1aca2);
  // shop window with painted black shutter
  ventana('frente', 7.9, 9.55, 1.6, 2.65, F, {vidrio: 0x25292d, marco: 0x3a302b, grosor: 0.09, saliente: 0.07, ny: 2});
  caja(7.82, 9.63, 1.5, 1.6, F - 0.12, F, 'concreto', 0x8d857b);
  for (let i = 0; i < 6; i++) {
    const x = 8.08 + i * 0.23;
    linea(x, 1.82, x + 0.12, 2.42, 0.05, 0xd5d8d8, F - 0.05);
    linea(x + 0.12, 2.42, x + 0.2, 1.95, 0.05, 0xd5d8d8, F - 0.055);
    linea(x, 2.05, x + 0.2, 2.16, 0.04, 0xaeb4b4, F - 0.06);
  }
  // entrance door with tiled canopy
  caja(10.72, 10.82, 0, 2.6, F - 0.06, F, 'liso', 0xb9b2a6);
  caja(11.68, 11.78, 0, 2.6, F - 0.06, F, 'liso', 0xb9b2a6);
  caja(10.72, 11.78, 2.5, 2.6, F - 0.06, F, 'liso', 0xb9b2a6);
  pano('frente', 10.82, 11.68, 0, 2.5, F - 0.015, 'metal', 0xc3c1b9);
  for (let i = 0; i < 6; i++) {
    const x = 10.88 + i * 0.14;
    caja(x, x + 0.035, 0.1, 2.42, F - 0.045, F - 0.01, 'metal', 0xe0ded7);
  }
  caja(10.82, 11.68, 1.15, 1.23, F - 0.05, F - 0.01, 'metal', 0xe0ded7);
  tejadillo(10.6, 11.95, 2.72, 3.1, 0.6);
  // green street plate
  caja(12.85, 13.42, 3.4, 3.66, F - 0.03, F, 'metal', 0x2d7a54);
  aviso('frente', 12.87, 13.4, 3.42, 3.64, F - 0.04, 'Calle 174', {fondo: 0x2d7a54, tinta: 0xf0f0f0});
  // downpipe
  caja(1.62, 1.72, 0, 5.7, F - 0.1, F, 'metal', 0x9b9c9b);

  // ---------- graffiti ----------
  const g1 = F - 0.012, g2 = F - 0.02, g3 = F - 0.028;
  // angular black tag at the left
  for (let i = 0; i < 6; i++) {
    const x = 1.85 + i * 0.43, h = (i % 3) * 0.12;
    linea(x, 0.75 + h, x + 0.16, 2.45 - h * 0.5, 0.17, negro, g1);
    linea(x + 0.13, 2.4 - h, x + 0.42, 1.2 + h, 0.11, negro, g2);
    linea(x - 0.04, 1.4 + h, x + 0.4, 1.68 - h, 0.12, i % 2 ? 0x3a3a42 : negro, g3);
    linea(x + 0.02, 1.0, x + 0.12, 2.2, 0.04, 0xc9cbd0, g3 - 0.006);
  }
  // rounded silver letters in the centre
  for (let i = 0; i < 7; i++) {
    const x = 4.65 + i * 0.47, y = 1.95 + (i % 2) * 0.08;
    disco(x, y, 0.32, 0.53, negro, g1 - i * 0.0008, 12);
    disco(x, y, 0.26, 0.46, 0xc6c7c8, g2 - i * 0.0008, 12);
    linea(x - 0.12, y - 0.2, x + 0.1, y + 0.22, 0.05, negro, g3);
    linea(x - 0.12, y + 0.12, x + 0.13, y + 0.02, 0.04, negro, g3 - 0.005);
  }
  linea(6.1, 2.68, 7.6, 2.62, 0.05, negro, g1);
  // small tag below
  for (let i = 0; i < 5; i++) {
    linea(5.9 + i * 0.13, 0.95, 5.97 + i * 0.13, 1.2, 0.035, negro, g1);
    linea(5.97 + i * 0.13, 1.2, 6.02 + i * 0.13, 0.98, 0.035, negro, g2);
  }
  // spiky green creature
  const mx = 12.72, my = 1.85, verde = 0x7fae90, osc = 0x2e4a44;
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), d = 0.2;
    const q = (r, o) => [mx + r * Math.cos(a + o), my + r * Math.sin(a + o), g1];
    cuad(q(0.55, -d), [mx + 0.9 * c, my + 0.95 * s, g1], q(0.55, d), q(0.4, 0), 'liso', i % 2 ? 0x5c9079 : verde);
  }
  disco(mx, my, 0.72, 0.7, osc, g2, 16);
  disco(mx, my, 0.67, 0.65, verde, g3, 16);
  for (let k = -1; k <= 1; k += 2) {
    const ex = mx + k * 0.27;
    disco(ex, my + 0.16, 0.22, 0.17, osc, g3 - 0.006, 10);
    disco(ex, my + 0.14, 0.18, 0.13, 0xe3e3cf, g3 - 0.012, 10);
    disco(ex + 0.03, my + 0.13, 0.07, 0.08, 0x6a4a86, g3 - 0.018, 8);
    linea(ex - k * 0.2, my + 0.22, ex + k * 0.22, my + 0.42, 0.08, osc, g3 - 0.022);
  }
  pano('frente', mx - 0.33, mx + 0.33, my - 0.4, my - 0.18, g3 - 0.006, 'liso', osc);
  for (let i = 0; i < 5; i++) {
    pano('frente', mx - 0.29 + i * 0.12, mx - 0.2 + i * 0.12, my - 0.36, my - 0.22, g3 - 0.012, 'liso', 0xe3e3cf);
  }

  // ---------- left side ----------
  ventana('izq', 1.2, 2.5, 4.05, 5.2, L, {vidrio: 0x434c53, marco: 0x5b4a40, nx: 3, ny: 2});
  ventana('izq', 4.0, 5.2, 4.05, 5.2, L, {vidrio: 0x434c53, marco: 0xe2e0da, nx: 2, ny: 2});
  caja(L - 0.06, L, 2.75, 3.75, 1.5, 4.7, 'liso', 0xb39b80);
  aviso('izq', 1.55, 4.65, 3.2, 3.7, L - 0.075, 'BROASTER Del Portal', {fondo: 0xb39b80, tinta: 0x4a2a20});
  pano('izq', 1.55, 4.65, 2.8, 3.12, L - 0.075, 'liso', 0x70432f);
  ventana('izq', 2.6, 3.7, 0.05, 2.25, L, {vidrio: 0xaeb4b5, marco: 0xe8e8e4, nx: 3, ny: 5});

  // ---------- back (inferred) ----------
  for (let i = 0; i < 3; i++) {
    const x = 3.0 + i * 3.4;
    ventana('fondo', x, x + 1.4, 3.9, 5.0, B, {vidrio: 0x48525a, marco: 0xe0ded8, nx: 2, saliente: 0.05});
    ventana('fondo', x, x + 1.4, 1.1, 2.2, B, {vidrio: 0x48525a, marco: 0xe0ded8, nx: 2, saliente: 0.05});
  }

  // ---------- TV aerial ----------
  const ax = 10.0, az = 1.8, ay = yTecho(ax);
  caja(ax - 0.025, ax + 0.025, ay - 0.2, 8.42, az - 0.025, az + 0.025, 'metal', 0x62625f);
  caja(ax - 0.85, ax + 0.75, 8.3, 8.34, az - 0.02, az + 0.02, 'metal', 0x62625f);
  for (let i = 0; i < 8; i++) {
    const x = ax - 0.8 + i * 0.21, l = 0.18 + i * 0.03;
    caja(x, x + 0.02, 8.31, 8.33, az - l, az + l, 'metal', 0x62625f);
  }
}
