export const medidas = { ancho: 18.4, fondo: 25.4, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x4fb3de, MARRON = 0x4d2622, CREMA = 0xd3cdc0, TEAL = 0x45a9b3, BLANCO = 0xeceeec;
  const OSCURO = 0x17414d, VID = 0x7f949c, PERFIL = 0x596469;
  const zb = 0.9;   // base and glazing plane
  const zm = 0.1;   // brown screen plane
  const xm = 11.9;  // brown / glass boundary
  const xd = 17.7;  // right side of upper floor

  // ---------- Massing ----------
  caja(4.95, 18.0, 0, 3.0, zb, 14, 'liso', AZUL);
  caja(4.95, xd, 3.0, 8.1, zb, 14, 'liso', CREMA);
  caja(5.4, 18.0, 0, 7.0, 14, 20.3, 'concreto', CREMA);
  caja(8.4, 18.0, 0, 7.0, 20.3, 25.1, 'concreto', CREMA);
  // side access wing
  caja(0.1, 4.95, 0, 3.2, 9.5, 12.45, 'liso', 0xd9cfb8);
  caja(0.05, 4.95, 3.2, 3.35, 9.45, 12.5, 'concreto', 0x9a978f);
  ventana('frente', 0.6, 2.2, 0.9, 2.5, 9.5, {vidrio: VID, marco: 0x8d9096, nx: 2, ny: 2});
  ventana('frente', 2.8, 4.5, 0.05, 2.5, 9.5, {vidrio: VID, marco: 0x8d9096, nx: 2, ny: 3});

  // ---------- Roofs ----------
  techo(5.1, 17.5, 1.1, 13.8, 8.12, 'concreto', 0x8b8a85);
  techo(5.6, 17.8, 14.2, 20.3, 7.02, 'concreto', 0x85847f);
  techo(8.6, 17.8, 20.3, 24.9, 7.02, 'concreto', 0x85847f);
  caja(4.95, 5.12, 8.1, 8.45, 1.0, 14, 'liso', CREMA);
  caja(xd - 0.17, xd, 8.1, 8.45, 1.1, 14, 'liso', CREMA);
  caja(4.95, xd, 8.1, 8.45, 13.83, 14, 'liso', CREMA);
  caja(5.4, 5.57, 7.0, 7.3, 14, 20.3, 'concreto', CREMA);
  caja(5.4, 8.57, 7.0, 7.3, 20.13, 20.3, 'concreto', CREMA);
  caja(8.4, 8.57, 7.0, 7.3, 20.3, 25.1, 'concreto', CREMA);
  caja(17.83, 18.0, 7.0, 7.3, 14, 25.1, 'concreto', CREMA);
  caja(8.4, 18.0, 7.0, 7.3, 24.93, 25.1, 'concreto', CREMA);
  caja(8, 9.4, 8.1, 8.85, 8, 9.1, 'metal', 0xa9adae);
  caja(13, 14.2, 8.1, 8.8, 10, 11, 'metal', 0xa9adae);
  caja(11, 14, 7.0, 7.25, 17, 19, 'metal', 0x9aa0a2);
  techo(11.1, 13.9, 17.1, 18.9, 7.27, 'vidrio', 0x8fa6ad);

  // ---------- Brown projecting screen ----------
  caja(4.92, xm, 2.6, 9.0, zm, 1.6, 'liso', MARRON);
  caja(4.92, xm, 9.0, 9.05, zm, 1.6, 'metal', 0x3a1e1c);
  for (let k = 1; k < 3; k++) {
    const x = 4.92 + (xm - 4.92) * k / 3;
    pano('frente', x - 0.012, x + 0.012, 2.6, 9.0, zm - 0.008, 'liso', 0x2f1615);
  }
  const rayas = [0x202c86, 0x2745a8, 0x4b9ad6, 0x3e7cca, 0x5b58b8, 0x7650a8, 0xa83f8c,
    0xc23b72, 0xd6b233, 0xdcae2c, 0xd5672f, 0xcf4e2e, 0xc53a35, 0xb8303c];
  for (let i = 0; i < rayas.length; i++) {
    const y = 2.6 + 0.43 * (i + 1);
    caja(4.92, xm, y - 0.03, y + 0.03, zm - 0.07, zm, 'liso', rayas[i]);
  }

  // Social network sign
  const zs = zm - 0.03;
  pano('frente', 5.2, 5.58, 4.36, 4.71, zs, 'liso', 0x1f62c4);
  pano('frente', 5.38, 5.44, 4.38, 4.66, zs - 0.01, 'liso', 0xffffff);
  pano('frente', 5.38, 5.52, 4.61, 4.66, zs - 0.01, 'liso', 0xffffff);
  pano('frente', 5.32, 5.5, 4.49, 4.54, zs - 0.01, 'liso', 0xffffff);
  pano('frente', 5.72, 6.1, 4.54, 4.71, zs, 'liso', 0xa93aae);
  pano('frente', 5.72, 6.1, 4.36, 4.54, zs, 'liso', 0xe8703e);
  pano('frente', 5.79, 6.03, 4.42, 4.65, zs - 0.01, 'liso', 0xffffff);
  pano('frente', 5.83, 5.99, 4.46, 4.61, zs - 0.02, 'liso', 0xd04a78);
  aviso('frente', 6.2, 11.5, 4.36, 4.71, zs, '@unmillondeilusiones', {fondo: MARRON, tinta: 0xffffff});

  // ---------- Round logo ----------
  const cx = 8.4, cy = 5.87, R = 1.5, zl = -0.1;
  function elipse(x, y, rx, ry, z, col, n) {
    const p = (i) => {
      const t = 2 * Math.PI * i / n;
      return [x + rx * Math.cos(t), y + ry * Math.sin(t), z];
    };
    for (let i = 0; i < n; i += 2) cuad([x, y, z], p(i), p(i + 1), p(i + 2), 'liso', col);
  }
  elipse(cx, cy, R, R, zl, 0xf4f4f2, 36);
  for (let i = 0; i < 36; i++) {
    const a = 2 * Math.PI * i / 36, b = 2 * Math.PI * (i + 1) / 36;
    const ax = cx + R * Math.cos(a), ay = cy + R * Math.sin(a);
    const bx = cx + R * Math.cos(b), by = cy + R * Math.sin(b);
    cuad([ax, ay, zl], [bx, by, zl], [bx, by, zm], [ax, ay, zm], 'liso', 0xc9c9c8);
  }
  // unicorn: mane, head, muzzle, horn, body
  elipse(cx + 0.2, cy + 0.78, 0.34, 0.46, zl - 0.01, 0xd23b52, 14);
  elipse(cx + 0.12, cy + 0.8, 0.27, 0.4, zl - 0.016, 0xe9b93a, 14);
  elipse(cx + 0.06, cy + 0.83, 0.22, 0.36, zl - 0.022, 0x3565bd, 14);
  elipse(cx - 0.2, cy + 0.72, 0.36, 0.33, zl - 0.028, 0x30303a, 16);
  elipse(cx - 0.2, cy + 0.72, 0.335, 0.305, zl - 0.034, 0xf7f7f5, 16);
  elipse(cx - 0.42, cy + 0.66, 0.2, 0.18, zl - 0.04, 0xb9b7be, 12);
  elipse(cx - 0.12, cy + 0.8, 0.04, 0.05, zl - 0.04, 0x22222a, 8);
  cuad([cx - 0.24, cy + 1.0, zl - 0.04], [cx - 0.1, cy + 1.0, zl - 0.04],
    [cx - 0.16, cy + 1.36, zl - 0.04], [cx - 0.18, cy + 1.36, zl - 0.04], 'liso', 0xe9b93a);
  elipse(cx - 0.1, cy + 0.16, 0.3, 0.28, zl - 0.028, 0xf0b13a, 14);
  elipse(cx - 0.08, cy + 0.33, 0.26, 0.15, zl - 0.034, 0xe56a34, 12);
  const estrellas = [[-1.1, 0.2, 0xd9503f], [-0.88, -0.03, 0xe9a93a], [0.82, 0.32, 0xd9503f], [1.03, 0.1, 0xe9a93a]];
  for (const [dx, dy, c] of estrellas) {
    const x = cx + dx, y = cy + dy, z = zl - 0.012;
    cuad([x - 0.1, y, z], [x, y + 0.035, z], [x + 0.1, y, z], [x, y - 0.035, z], 'liso', c);
    cuad([x, y - 0.1, z], [x + 0.035, y, z], [x, y + 0.1, z], [x - 0.035, y, z], 'liso', c);
  }
  aviso('frente', cx - 1.05, cx + 1.05, cy - 0.66, cy - 0.17, zl - 0.045, 'un millón', {fondo: 0xf4f4f2, tinta: 0xcf3568});
  aviso('frente', cx - 0.8, cx + 0.8, cy - 1.02, cy - 0.68, zl - 0.045, 'de ilusiones', {fondo: 0xf4f4f2, tinta: 0x25232b});

  // ---------- Ground floor: windows with coloured vinyl bands ----------
  function vitrina(a0, a1, col) {
    const y0 = 0.7, y1 = 2.52, m = (a0 + a1) / 2;
    const cortes = [0.7, 0.96, 1.5, 2.02, 2.52];
    ventana('frente', a0, a1, y0, y1, zb, {vidrio: 0xdfe3e2, marco: 0xd5dcdc, grosor: 0.08, nx: 2});
    for (let r = 0; r < 4; r++) {
      const c = r % 2 === 0 ? col : 0xe9e7e0;
      pano('frente', a0 + 0.08, m - 0.03, cortes[r] + 0.02, cortes[r + 1] - 0.02, zb - 0.045, 'liso', c);
      pano('frente', m + 0.03, a1 - 0.08, cortes[r] + 0.02, cortes[r + 1] - 0.02, zb - 0.045, 'liso', c);
    }
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.07, y0, zb - 0.1, zb, 'liso', 0x6fc0e2);
  }
  vitrina(5.2, 7.7, 0xb5342f);
  vitrina(8.4, 11.0, 0xca72b8);
  vitrina(12.1, 14.9, 0xf0b440);
  aviso('frente', 15.95, 17.85, 2.62, 2.82, zb - 0.02, 'Av. Cll 116 No.16-88', {fondo: AZUL, tinta: 0x4b6b7a});
  caja(xm, 18.0, 2.95, 3.03, zb - 0.08, zb, 'liso', 0x8fcfe8);
  caja(4.95, 18.0, 0, 0.1, zb - 0.04, zb, 'concreto', 0x7f8a8c);

  // ---------- Large glazed upper floor ----------
  const gy0 = 3.03, gy1 = 7.7, gm = 5.1;
  pano('frente', xm, xd, gy0, gy1, zb - 0.03, 'vidrio', VID);
  for (let k = 0; k <= 3; k++) {
    const x = xm + (xd - xm) * k / 3;
    const g = k === 3 ? 0.04 : 0.018;
    caja(Math.max(xm, x - g), Math.min(xd + 0.03, x + g), gy0, gy1, zb - 0.055, zb, 'metal', PERFIL);
  }
  caja(xm, xd, gm - 0.018, gm + 0.018, zb - 0.055, zb, 'metal', PERFIL);
  caja(xm, xd, gy0, gy0 + 0.06, zb - 0.06, zb, 'metal', PERFIL);
  const lineas = [['Disfruta tu Compra', 14.25], ['mientras los peques', 14.0], ['se divierten', 15.45]];
  for (let i = 0; i < 3; i++) {
    aviso('frente', lineas[i][1], 17.4, 6.5 - i * 0.3, 6.78 - i * 0.3, zb - 0.065, lineas[i][0], {fondo: 0x8c9ea5, tinta: 0x25282d});
  }
  // glass return on the right side
  pano('der', zb, 5.1, gy0, gy1, xd + 0.03, 'vidrio', VID);
  for (let k = 0; k <= 2; k++) {
    const z = zb + 2.1 * k;
    caja(xd, xd + 0.055, gy0, gy1, z, z + 0.04, 'metal', PERFIL);
  }
  caja(xd, xd + 0.055, gm - 0.018, gm + 0.018, zb, 5.1, 'metal', PERFIL);

  // ---------- Striped awning, wrapping the right corner ----------
  caja(xm, xd, 8.1, 8.8, zb, 1.2, 'liso', OSCURO);
  caja(xd - 0.3, xd, 8.1, 8.8, zb, 5.1, 'liso', OSCURO);
  caja(xm, xd + 0.05, 7.7, 8.1, zb - 0.1, zb, 'liso', OSCURO);
  caja(xd, xd + 0.1, 7.7, 8.1, zb - 0.1, 5.1, 'liso', OSCURO);
  caja(xm, 18.27, 7.96, 8.04, 0.0, zb, 'liso', OSCURO);
  caja(xd, 18.27, 7.96, 8.04, zb, 5.1, 'liso', OSCURO);
  const perfil = [[0, 8.8], [0.45, 8.71], [0.8, 8.47], [1.0, 8.12], [1.0, 7.92]];
  const q = 0.62;
  const nf = 10, ns = 7;
  for (let s = 0; s < 4; s++) {
    const [d0, h0] = perfil[s], [d1, h1] = perfil[s + 1];
    for (let i = 0; i < nf; i++) {
      const a = xm + (xd - xm) * i / nf, b = xm + (xd - xm) * (i + 1) / nf;
      cuad([a, h0, zb - d0], [b, h0, zb - d0], [b, h1, zb - d1], [a, h1, zb - d1],
        'liso', i % 2 === 0 ? BLANCO : TEAL);
    }
    // corner hip
    cuad([xd, h0, zb - d0], [xd + d0 * q, h0, zb - d0], [xd + d1 * q, h1, zb - d1], [xd, h1, zb - d1], 'liso', BLANCO);
    cuad([xd + d0 * q, h0, zb - d0], [xd + d0 * q, h0, zb], [xd + d1 * q, h1, zb], [xd + d1 * q, h1, zb - d1], 'liso', TEAL);
    for (let i = 0; i < ns; i++) {
      const a = zb + 4.2 * i / ns, b = zb + 4.2 * (i + 1) / ns;
      cuad([xd + d0 * q, h0, a], [xd + d0 * q, h0, b], [xd + d1 * q, h1, b], [xd + d1 * q, h1, a],
        'liso', i % 2 === 0 ? BLANCO : TEAL);
    }
  }
  // closing cheeks of the awning
  for (let s = 0; s < 3; s++) {
    const [d0, h0] = perfil[s], [d1, h1] = perfil[s + 1];
    cuad([xm, h0, zb - d0], [xm, h1, zb - d1], [xm, 7.96, zb - d1], [xm, 7.96, zb - d0], 'liso', OSCURO);
    cuad([xd + d0 * q, h0, 5.1], [xd + d1 * q, h1, 5.1], [xd + d1 * q, 7.96, 5.1], [xd + d0 * q, 7.96, 5.1], 'liso', OSCURO);
  }

  // ---------- Inferred side and rear facades ----------
  rejilla(6, 13.6, 4.3, 6.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, xd, {vidrio: VID, marco: PERFIL, nx: 2});
  }, {margenX: 0.45, margenY: 0.1});
  rejilla(14.4, 24.7, 4.2, 6.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 18.0, {vidrio: VID, marco: PERFIL, nx: 2});
  }, {margenX: 0.5, margenY: 0.1});
  rejilla(2.2, 9.0, 4.5, 6.2, 2, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 4.95, {vidrio: VID, marco: PERFIL, nx: 2});
  }, {margenX: 0.8, margenY: 0.1});
  rejilla(8.8, 17.6, 0.8, 6.6, 3, 2, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0, a1, y0, y1, 25.1, {vidrio: VID, marco: PERFIL, nx: 2});
  }, {margenX: 0.5, margenY: 0.55});
  caja(8.38, 18.02, 3.4, 3.55, 25.1, 25.15, 'concreto', 0xb5afa3);
}
