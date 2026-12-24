export const medidas = { ancho: 75.6, fondo: 59.2, alto: 11.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x71767b, GRIS2 = 0x5a5f64, BANDA = 0x2b3f8c, VERDE = 0xa9c74f, AZUL = 0x1f50ae, AZUL2 = 0x183f8c;
  const OSC = 0x1d2226, VID = 0x2a3338, MET = 0xb4babd, TECHO = 0x8d9194, NEGRO = 0x1b1c1f;
  const muro = (p, q, y0, y1, mat, col) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  const losa = (a, b, c, d, y, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], 'concreto', col);
  // oblique left side: x of the lot line at depth z
  const lx = z => 4 - 4 * z / 59.2;
  const F = (t, y, d) => [4 + t, y, d];
  const S = (t, y, d) => [lx(t) + d, y, t];
  const banda = (P, t0, t1, y0, y1, d, mat, col) =>
    cuad(P(t0, y0, d), P(t1, y0, d), P(t1, y1, d), P(t0, y1, d), mat, col);

  // ---------- MASSING: grey building ----------
  caja(4.6, 39, 0, 9.9, 0.55, 28.3, 'liso', OSC);
  caja(4, 39, 6.9, 10.55, 0, 0.55, 'liso', GRIS);
  caja(4, 39, 10.55, 10.65, -0.05, 0.6, 'metal', 0x8b9690);
  caja(17.2, 39, 0, 6.9, 0.3, 0.55, 'liso', GRIS2);
  losa([lx(0.5), 0.5], [39, 0.5], [39, 28.4], [lx(28.4), 28.4], 10, TECHO);
  banda(S, 0, 13.2, 6.9, 10.6, 0, 'liso', GRIS);
  banda(S, 13.2, 28.4, 0, 10.6, 0, 'liso', GRIS);
  banda(S, 0.3, 28.4, 10, 10.6, 0.3, 'liso', GRIS2);
  cuad(S(0, 10.6, 0), S(28.4, 10.6, 0), S(28.4, 10.6, 0.3), S(0, 10.6, 0.3), 'metal', 0x8b9690);
  muro([lx(28.4), 28.4], [39, 28.4], 0, 10.6, 'liso', GRIS);
  muro([39, 0.3], [39, 28.4], 9, 10.6, 'liso', GRIS);

  // left rear wing (lower)
  caja(2.1, 15.1, 0, 9.1, 28.4, 59.1, 'liso', GRIS);
  banda(S, 28.4, 59.2, 0, 9.6, 0, 'liso', GRIS);
  muro([0, 59.2], [15.1, 59.2], 0, 9.6, 'liso', GRIS);
  muro([15.1, 59.2], [16.7, 32.5], 0, 9.6, 'liso', GRIS);
  muro([16.7, 32.5], [21, 28.5], 0, 9.6, 'liso', GRIS);
  losa([lx(28.4), 28.4], [21, 28.4], [16.7, 32.5], [lx(32.5), 32.5], 9.2, TECHO);
  losa([lx(32.5), 32.5], [16.7, 32.5], [15.1, 59.2], [0, 59.2], 9.2, TECHO);

  // ---------- MASSING: blue building ----------
  caja(39, 59.2, 0, 9, 0.3, 28.4, 'liso', OSC);
  caja(59.2, 75.1, 0, 9, 0.3, 8.6, 'liso', OSC);
  caja(34.3, 59.2, 0, 8.9, 28.4, 58.65, 'liso', 0x9a9c9c);
  losa([39, 0.3], [55, 0.3], [61, 8.6], [39, 8.6], 9.1, TECHO);
  losa([55, 0.3], [75.58, 0.3], [75.1, 9.4], [61, 8.6], 9.1, TECHO);
  losa([39, 8.6], [61, 8.6], [59.75, 28.4], [39, 28.4], 9.1, TECHO);
  losa([30.6, 28.4], [59.75, 28.4], [59.47, 33], [34.3, 33], 9.1, TECHO);
  losa([34.3, 33], [59.47, 33], [59.2, 37.2], [34.06, 37.2], 9.1, TECHO);
  losa([34.06, 37.2], [63.7, 37.5], [62.53, 52.2], [33.2, 52.2], 9.1, TECHO);
  losa([28.6, 52.2], [62.53, 52.2], [62, 58.8], [28.2, 58.7], 9.1, TECHO);
  muro([75.6, 0], [75.1, 9.4], 0, 9.7, 'liso', AZUL);
  muro([75.1, 9.4], [61, 8.6], 0, 9.7, 'liso', AZUL);
  muro([61, 8.6], [59.2, 37.2], 0, 9.5, 'liso', 0xa3a5a3);
  const atras = [[59.2, 37.2], [63.7, 37.5], [62, 58.8], [28.2, 58.7], [28.6, 52.2], [33.2, 52.2], [34.3, 33], [30.6, 28.4]];
  for (let i = 0; i < atras.length - 1; i++) muro(atras[i], atras[i + 1], 0, 9.5, 'liso', 0xa3a5a3);

  // low pitched metal roofs behind the parapets
  const nave = (x0, x1, z0, z1, y, h) => {
    const m = (z0 + z1) / 2, a = m - 0.4, b = m + 0.4;
    inclinado(x0, x1, y, z0, y + h, a, 'metal', 0xa9afb2);
    inclinado(x0, x1, y + h, b, y, z1, 'metal', 0xa9afb2);
    techo(x0, x1, a, b, y + h, 'metal', 0x959b9e);
    for (const x of [x0, x1]) cuad([x, y, z0], [x, y, z1], [x, y + h, b], [x, y + h, a], 'liso', 0x9a9c9c);
    const n = Math.floor((x1 - x0) / 5);
    for (let i = 0; i < n; i++) {
      const c = x0 + (i + 0.5) * (x1 - x0) / n;
      const s = (z, d) => y + h * (d > 0 ? (z - z0) / (a - z0) : (z1 - z) / (z1 - b)) + 0.04;
      inclinado(c - 0.5, c + 0.5, s(z0 + 1.5, 1), z0 + 1.5, s(a - 1, 1), a - 1, 'liso', 0xd5dcdd);
      inclinado(c - 0.5, c + 0.5, s(b + 1, -1), b + 1, s(z1 - 1.5, -1), z1 - 1.5, 'liso', 0xd5dcdd);
    }
  };
  nave(39.6, 59.2, 8, 28, 9.1, 1.1);
  nave(35, 58.8, 29, 58, 9.1, 1.1);
  nave(6, 38.4, 3, 27.5, 10, 0.55);
  nave(2.5, 14.8, 34, 58.5, 9.2, 0.5);

  // ---------- GREEN "HACEB" PORTAL (front and left side) ----------
  const borde = [[0, 5.65], [5.2, 5], [8, 4.7], [10.6, 4.4], [11.15, 4.2], [11.5, 3.85], [11.7, 3.3], [12.35, 0]];
  for (const P of [F, S]) {
    for (let i = 0; i < borde.length - 1; i++) {
      const [t0, y0] = borde[i], [t1, y1] = borde[i + 1];
      if (i < 3) cuad(P(t0, y0, 0), P(t1, y1, 0), P(t1, 6.9, 0), P(t0, 6.9, 0), 'liso', VERDE);
      else cuad(P(t0, y0, 0), P(13.2, y0, 0), P(13.2, y1, 0), P(t1, y1, 0), 'liso', VERDE);
      cuad(P(t0, y0, 0), P(t1, y1, 0), P(t1, y1, 0.5), P(t0, y0, 0.5), 'liso', 0x8dab3c);
    }
    cuad(P(10.6, 4.4, 0), P(13.2, 4.4, 0), P(13.2, 6.9, 0), P(10.6, 6.9, 0), 'liso', VERDE);
    cuad(P(13.2, 0, 0), P(13.2, 0, 0.5), P(13.2, 6.9, 0.5), P(13.2, 6.9, 0), 'liso', 0x8dab3c);
    // diamond sign
    const c = 9.5, yc = 6.05;
    const rombo = (a, b, d) => [P(c - a, yc, d), P(c, yc - b, d), P(c + a, yc, d), P(c, yc + b, d)];
    const r0 = rombo(2.05, 0.66, 0), r1 = rombo(2.05, 0.66, -0.12), r2 = rombo(1.88, 0.58, -0.14);
    cuad(r1[0], r1[1], r1[2], r1[3], 'liso', NEGRO);
    cuad(r2[0], r2[1], r2[2], r2[3], 'liso', 0xd9dcdc);
    for (let i = 0; i < 4; i++) cuad(r0[i], r0[(i + 1) % 4], r1[(i + 1) % 4], r1[i], 'liso', NEGRO);
  }
  aviso('frente', 12.65, 14.35, 5.78, 6.32, -0.16, 'Haceb', {fondo: 0xd9dcdc, tinta: 0x17181a});
  aviso('frente', 11.5, 15.6, 5.0, 5.34, -0.02, 'Un hogar, mil historias felices', {fondo: VERDE, tinta: 0xf4f6ee});
  aviso('frente', 4.9, 8.7, 6.08, 6.58, -0.02, 'PUNTO DE VENTA', {fondo: VERDE, tinta: 0xf4f6ee});
  aviso('izq', 8.7, 10.3, 5.8, 6.3, lx(10.3) - 0.15, 'Haceb', {fondo: 0xd9dcdc, tinta: 0x17181a});
  aviso('izq', 1, 4.4, 6.08, 6.58, lx(4.4) - 0.02, 'PUNTO DE VENTA', {fondo: VERDE, tinta: 0xf4f6ee});

  // front curtain wall under the green portal
  const hx = [4.5, 5.35, 6.6, 9.1, 11.7, 14.2, 17.2];
  for (let i = 0; i < hx.length - 1; i++) {
    if (i === 3) {
      ventana('frente', hx[i], hx[i + 1], 2.65, 5.75, 0.5, {vidrio: VID, marco: MET, ny: 3});
      ventana('frente', hx[i], hx[i + 1], 0.3, 2.65, 0.5, {vidrio: 0x14181a, marco: MET, nx: 2});
    } else {
      ventana('frente', hx[i], hx[i + 1], 0.55, 5.75, 0.5, {vidrio: VID, marco: MET, ny: 5});
    }
  }
  caja(4.5, 9.1, 0, 0.55, 0.42, 0.56, 'metal', 0x9ea4a7);
  caja(11.7, 16.6, 0, 0.55, 0.42, 0.56, 'metal', 0x9ea4a7);
  aviso('frente', 9.5, 11.2, 1.55, 1.9, 0.42, 'Lavadoras', {fondo: 0x27331a, tinta: 0xf0f4e4});
  aviso('frente', 12.5, 14.1, 1.7, 2.4, 0.42, 'tu Estilo', {fondo: 0x25282a, tinta: 0xe9ecdf});
  // entrance platform, steps and railings
  caja(4.7, 15.9, 0, 0.3, -0.85, 0.5, 'concreto', 0x868a8c);
  caja(9, 11.8, 0, 0.15, -1.1, -0.85, 'concreto', 0x93979a);
  baranda('frente', 4.8, 9, 0.3, -0.75, {alto: 0.95, color: 0xb9bec0, cada: 1});
  baranda('frente', 11.8, 15.4, 0.3, -0.75, {alto: 0.95, color: 0xb9bec0, cada: 1});

  // left side curtain wall (oblique)
  banda(S, 0.5, 13.2, 0, 5.8, 0.5, 'vidrio', VID);
  banda(S, 0.5, 13.2, 0, 0.55, 0.46, 'metal', 0x9ea4a7);
  for (const y of [1.6, 2.65, 3.7, 4.7]) banda(S, 0.5, 13.2, y - 0.04, y + 0.04, 0.45, 'metal', MET);
  for (const t of [0.55, 1.35, 2.6, 5.1, 7.7, 10.2, 12.3]) banda(S, t - 0.04, t + 0.04, 0.5, 5.75, 0.44, 'metal', MET);

  // ---------- GREY UPPER CLADDING ----------
  pano('frente', 4, 39, 10.08, 10.55, -0.02, 'liso', BANDA);
  pano('frente', 4, 39, 8.38, 8.42, -0.015, 'liso', 0x4d5257);
  for (let i = 1; i < 29; i++) pano('frente', 4 + i * 1.22 - 0.015, 4 + i * 1.22 + 0.015, 6.92, 10.08, -0.012, 'liso', 0x4d5257);
  banda(S, 0, 28.4, 10.08, 10.55, -0.02, 'liso', BANDA);
  banda(S, 28.4, 59.2, 9.1, 9.55, -0.02, 'liso', BANDA);
  banda(S, 0, 28.4, 8.38, 8.42, -0.015, 'liso', 0x4d5257);
  banda(S, 28.4, 59.2, 7, 7.04, -0.015, 'liso', 0x4d5257);
  for (let i = 1; i < 24; i++) {
    const t = i * 2.44;
    banda(S, t - 0.02, t + 0.02, t < 13.2 ? 6.92 : 0, t < 28.4 ? 10.08 : 9.1, -0.012, 'liso', 0x4d5257);
  }
  // D+D logo
  const LOGO = 0x5fb0de;
  const L = (a, b, c, d) => caja(a, b, c, d, -0.12, 0.02, 'liso', LOGO);
  L(4.75, 5.1, 8.75, 9.95); L(5.1, 5.75, 9.68, 9.95); L(5.1, 5.75, 8.75, 9.02); L(5.65, 5.92, 8.95, 9.75);
  L(6.75, 7.1, 8.75, 9.95); L(6.1, 6.75, 9.68, 9.95); L(6.1, 6.75, 8.75, 9.02); L(5.96, 6.2, 8.95, 9.75);
  pano('frente', 5.8, 6.06, 9.31, 9.39, -0.14, 'liso', 0xf2f5f7);
  pano('frente', 5.89, 5.97, 9.22, 9.48, -0.14, 'liso', 0xf2f5f7);
  aviso('frente', 4.4, 7.4, 8.45, 8.68, -0.03, 'CENTRO DE NEGOCIOS', {fondo: GRIS, tinta: 0x25282b});

  // ---------- BANCO CAJA SOCIAL ----------
  caja(17.3, 28.1, 6.9, 8.4, -0.12, 0.3, 'liso', 0x23272c);
  aviso('frente', 17.42, 28.0, 7.0, 8.28, -0.14, 'Banco Caja Social', {fondo: 0x1f62b8, tinta: 0xf4f7fb});
  for (let i = 0; i < 10; i++) { // dotted emblem
    const a = i * Math.PI / 5, cx = 18.55 + 0.4 * Math.cos(a), cy = 7.64 + 0.4 * Math.sin(a);
    pano('frente', cx - 0.06, cx + 0.06, cy - 0.06, cy + 0.06, -0.16, 'liso', i % 2 ? 0xd8343f : 0xf4f7fb);
  }
  const bu = [17.3, 18.1, 23.7, 28];
  for (let i = 0; i < 3; i++) {
    ventana('frente', bu[i], bu[i + 1], 4.75, 6.65, 0.3, {vidrio: 0x59615f, marco: MET});
    for (let k = 1; k < 10; k++) pano('frente', bu[i] + 0.08, bu[i + 1] - 0.08, 4.75 + k * 0.19 - 0.025, 4.75 + k * 0.19 + 0.025, 0.25, 'metal', 0x7b8380);
  }
  const bx = [17.3, 19.1, 21.1, 23.7, 26.1, 28];
  for (let i = 0; i < 5; i++) {
    ventana('frente', bx[i], bx[i + 1], 3.72, 4.7, 0.3, {vidrio: 0x6d777b, marco: 0x8d9497, grosor: 0.04});
    ventana('frente', bx[i], bx[i + 1], 2.65, 3.7, 0.3, {vidrio: i === 0 || i === 4 ? 0x87949a : VID, marco: MET});
    if (i === 2) {
      ventana('frente', 21.1, 22.4, 0.25, 2.65, 0.3, {vidrio: 0x15191c, marco: MET});
      ventana('frente', 22.4, 23.7, 0.25, 2.65, 0.3, {vidrio: 0x2459a6, marco: 0xd0d5d7, grosor: 0.1});
    } else {
      ventana('frente', bx[i], bx[i + 1], 0.5, 2.65, 0.3, {vidrio: i === 0 ? 0x7f8d94 : 0x23509a, marco: MET, ny: 2});
      pano('frente', bx[i] + 0.08, bx[i + 1] - 0.08, 1.22, 1.45, 0.24, 'liso', 0x8fa6b4);
    }
  }
  caja(20.7, 24.1, 0, 0.22, -0.8, 0.3, 'concreto', 0x868a8c);

  // ---------- LISTO ----------
  caja(28.2, 39, 6.55, 8.5, -0.18, 0.3, 'liso', 0x25262a);
  caja(38.6, 39, 0, 6.55, -0.1, 0.3, 'liso', 0x25262a);
  pano('frente', 28.6, 30.1, 6.85, 8.2, -0.2, 'liso', 0xc9303c);
  // house icon
  pano('frente', 28.98, 29.08, 7.1, 7.62, -0.22, 'liso', 0xffffff);
  pano('frente', 29.62, 29.72, 7.1, 7.62, -0.22, 'liso', 0xffffff);
  pano('frente', 28.98, 29.72, 7.08, 7.17, -0.22, 'liso', 0xffffff);
  cuad([28.9, 7.6, -0.22], [29.35, 7.95, -0.22], [29.35, 8.06, -0.22], [28.9, 7.71, -0.22], 'liso', 0xffffff);
  cuad([29.35, 7.95, -0.22], [29.8, 7.6, -0.22], [29.8, 7.71, -0.22], [29.35, 8.06, -0.22], 'liso', 0xffffff);
  aviso('frente', 30.5, 34.9, 6.9, 8.15, -0.2, 'LISTO', {fondo: 0x25262a, tinta: 0xf5f5f5});
  pano('frente', 35.1, 35.15, 6.95, 8.1, -0.2, 'liso', 0xd8d8d8);
  aviso('frente', 35.4, 38.7, 7.55, 8.05, -0.2, 'MUNDO', {fondo: 0x25262a, tinta: 0xf5f5f5});
  aviso('frente', 35.4, 38.7, 6.95, 7.45, -0.2, 'CERÁMICO', {fondo: 0x25262a, tinta: 0xf5f5f5});
  const qx = [28, 30.2, 32.4, 34.6, 36.6, 38.6];
  for (let i = 0; i < 5; i++) {
    ventana('frente', qx[i], qx[i + 1], 4.75, 6.5, 0.3, {vidrio: 0x4a5355, marco: MET, ny: 2});
    ventana('frente', qx[i], qx[i + 1], 2.65, 4.7, 0.3, {vidrio: 0x39434a, marco: MET, ny: 2});
    if (i === 2) ventana('frente', qx[i], qx[i + 1], 0.2, 2.6, 0.3, {vidrio: 0x59646a, marco: 0xd6dadb, grosor: 0.12, nx: 2});
    else ventana('frente', qx[i], qx[i + 1], 0.4, 2.65, 0.3, {vidrio: 0x6b767b, marco: MET, ny: 2});
  }
  caja(32.2, 34.8, 0, 0.18, -0.7, 0.3, 'concreto', 0x6f7375);
  aviso('frente', 32.7, 34.3, 2.6, 2.95, 0.2, 'ENTRADA', {fondo: 0xe9ebeb, tinta: 0x25262a});
  caja(28.8, 37.6, 4.55, 6.05, 0.12, 0.3, 'liso', 0x202124);
  aviso('frente', 29.3, 32.9, 5.6, 5.95, 0.1, 'CONOCE NUESTRAS', {fondo: 0x202124, tinta: 0xffffff});
  aviso('frente', 29.3, 32.9, 5.1, 5.57, 0.1, 'COCINAS', {fondo: 0xc9303c, tinta: 0xffffff});
  aviso('frente', 29.3, 32.9, 4.68, 5.05, 0.1, 'A LA MEDIDA', {fondo: 0x202124, tinta: 0xffffff});
  pano('frente', 33.4, 36.9, 4.6, 6.0, 0.1, 'liso', 0xb8b2a8);
  pano('frente', 33.7, 35.2, 4.75, 5.3, 0.09, 'liso', 0x6b4a35);
  pano('frente', 35.5, 36.7, 5.0, 5.85, 0.09, 'liso', 0xdfe3e2);
  pano('frente', 36.9, 37.5, 4.6, 6.0, 0.1, 'liso', 0xc9303c);

  // ---------- CENTRO CORONA: wall with real recesses ----------
  const fila = (y0, y1, huecos) => {
    let x = 39;
    for (const [a, b] of huecos) { caja(x, a, y0, y1, 0, 0.3, 'liso', AZUL); x = b; }
    caja(x, 75.6, y0, y1, 0, 0.3, 'liso', AZUL);
  };
  const bajos = [[39.9, 46.2], [49.5, 53.9], [55.3, 61.2], [62.6, 66.1], [66.6, 70.7], [70.95, 74.9]];
  const altos = [[39.9, 46.3], [55.4, 61.3], [62.7, 66.2]];
  fila(0, 2.95, bajos);
  fila(2.95, 3.85, []);
  fila(3.85, 6.85, altos);
  fila(6.85, 9.7, []);
  caja(46.7, 55, 9, 10.55, 0, 7, 'liso', AZUL);
  caja(46.65, 55.05, 10.55, 10.63, -0.04, 7, 'metal', 0x24406f);
  caja(39, 46.7, 9.7, 9.77, -0.04, 0.34, 'metal', 0x24406f);
  caja(55, 75.6, 9.7, 9.77, -0.04, 0.34, 'metal', 0x24406f);
  // joints and downpipe
  for (const [a, b] of [[39, 46.7], [55, 75.6]]) pano('frente', a, b, 7.2, 7.24, -0.01, 'liso', AZUL2);
  pano('frente', 39, 75.6, 3.4, 3.43, -0.01, 'liso', AZUL2);
  for (const x of [46.7, 55, 66.6, 68.9, 71.2]) pano('frente', x - 0.02, x + 0.02, 3.43, x < 60 ? 9.7 : 7.2, -0.01, 'liso', AZUL2);
  pano('frente', 66.6, 75.6, 5.25, 5.28, -0.01, 'liso', AZUL2);
  caja(61.92, 62.06, 0, 9.7, -0.12, 0, 'metal', AZUL2);

  // upper windows
  ventana('frente', 39.9, 46.3, 3.85, 6.85, 0.3, {vidrio: 0x353f42, marco: 0xa9b0b2, nx: 4, ny: 2});
  ventana('frente', 55.4, 61.3, 3.85, 6.85, 0.3, {vidrio: 0x353f42, marco: 0xa9b0b2, nx: 4, ny: 2});
  ventana('frente', 62.7, 66.2, 3.85, 5.35, 0.3, {vidrio: 0x2a3033, marco: 0xa9b0b2, nx: 2});
  ventana('frente', 62.7, 66.2, 5.35, 6.85, 0.3, {vidrio: 0x9da4a7, marco: 0xa9b0b2, nx: 2});
  // shop windows
  const vitrina = (a, b, n, col) => {
    ventana('frente', a, b, 0.12, 2.35, 0.3, {vidrio: col, marco: 0xa9b0b2, nx: n});
    ventana('frente', a, b, 2.35, 2.95, 0.3, {vidrio: 0x4b5355, marco: 0xa9b0b2, nx: n});
    caja(a, b, 0, 0.12, 0.1, 0.3, 'liso', AZUL2);
  };
  vitrina(39.9, 46.2, 4, 0x3a4549);
  vitrina(49.5, 53.9, 3, 0x59676a);
  vitrina(55.3, 61.2, 4, 0x363d41);
  vitrina(62.6, 66.1, 2, 0x33393c);
  vitrina(66.6, 70.7, 4, 0x3b4a50);
  // vinyls and shop signs
  pano('frente', 40, 43, 0.3, 2.85, 0.22, 'liso', 0x1d458f);
  pano('frente', 40, 43, 0.15, 0.4, 0.21, 'liso', 0xe2b53a);
  aviso('frente', 40.1, 41.5, 2.4, 2.8, 0.2, 'CENTRO', {fondo: 0x1d458f, tinta: 0xf0d9a0});
  aviso('frente', 41.6, 42.95, 2.4, 2.8, 0.2, 'corona', {fondo: 0x1d458f, tinta: 0xffffff});
  aviso('frente', 41.5, 42.95, 1.6, 2.1, 0.2, 'ENTRADA', {fondo: 0x1d458f, tinta: 0xffffff});
  aviso('frente', 49.55, 53.85, 2.1, 2.92, 0.2, 'ENTRADA', {fondo: 0x173a80, tinta: 0xf3edbd});
  pano('frente', 51, 52.6, 2.14, 2.19, 0.18, 'liso', 0xf3edbd);
  pano('frente', 67.7, 68.6, 1.1, 2.9, 0.22, 'liso', 0xd9813a);
  pano('frente', 68.6, 69.6, 1.6, 2.3, 0.22, 'liso', 0x3f9a4c);
  for (let i = 0; i < 7; i++) pano('frente', 67.8 + i * 0.29, 68.03 + i * 0.29, 0.2, 0.95, 0.22, 'liso', i % 2 ? 0xd7dfe6 : 0x3a6fb5);
  // paint shop entrance with rolled shutter
  caja(70.95, 74.9, 2.05, 2.95, 0.12, 0.3, 'metal', 0x8f979c);
  for (let i = 1; i < 6; i++) pano('frente', 70.95, 74.9, 2.05 + i * 0.15 - 0.015, 2.05 + i * 0.15 + 0.015, 0.11, 'liso', 0x5d656a);
  ventana('frente', 70.95, 72.3, 0.05, 2.05, 0.3, {vidrio: 0x42525b, marco: 0xa9b0b2});
  ventana('frente', 72.3, 73.4, 0.05, 2.05, 0.3, {vidrio: 0x13171a, marco: 0xa9b0b2});
  ventana('frente', 73.4, 74.9, 0.05, 2.05, 0.3, {vidrio: 0x42525b, marco: 0xa9b0b2});

  // main lettering
  aviso('frente', 58.5, 63.6, 7.8, 8.9, -0.14, 'CENTRO', {fondo: AZUL, tinta: 0xd08a2c});
  aviso('frente', 63.9, 70.3, 7.8, 8.9, -0.02, 'corona', {fondo: AZUL, tinta: 0xdfe4ea});
  aviso('frente', 68.2, 72.8, 4.0, 4.7, -0.02, 'tienda pinturera', {fondo: AZUL, tinta: 0xf4f7fb});
  pano('frente', 73.5, 74.15, 4.35, 5.1, -0.02, 'liso', 0xe6c04a);
  pano('frente', 74.15, 74.8, 4.35, 5.1, -0.02, 'liso', 0x5fb0de);
  pano('frente', 73.5, 74.15, 3.6, 4.35, -0.02, 'liso', 0x4a93c4);
  pano('frente', 74.15, 74.8, 3.6, 4.35, -0.02, 'liso', 0x23366b);
  aviso('frente', 73.88, 74.42, 4.05, 4.7, -0.04, 'p', {fondo: 0xe08a45, tinta: 0xffffff});

  // billboard on the raised section
  caja(49.6, 53.8, 3.95, 9.15, -0.14, 0, 'metal', 0x2a2f38);
  pano('frente', 49.7, 53.7, 6.95, 9.05, -0.16, 'liso', 0x7d2c58);
  aviso('frente', 50.2, 53.2, 8.5, 8.88, -0.18, 'DE LA MANO', {fondo: 0xe9e9ee, tinta: 0x2a4c9a});
  aviso('frente', 50.0, 53.4, 8.05, 8.43, -0.18, 'DE EXPERTOS,', {fondo: 0xe9e9ee, tinta: 0x2a4c9a});
  aviso('frente', 50.0, 53.4, 7.58, 7.98, -0.18, 'REMODELAR', {fondo: 0x7d2c58, tinta: 0xffffff});
  aviso('frente', 50.0, 53.4, 7.12, 7.52, -0.18, 'ES MÁS FÁCIL', {fondo: 0x7d2c58, tinta: 0xffffff});
  pano('frente', 49.7, 53.7, 4.8, 6.95, -0.16, 'liso', 0xb9b8b2);
  pano('frente', 51.6, 53.7, 4.8, 5.8, -0.17, 'liso', 0x8a6a50);
  pano('frente', 49.7, 51.4, 5.2, 5.6, -0.17, 'liso', 0xe4e4e0);
  pano('frente', 52.1, 53.5, 6.1, 6.8, -0.17, 'liso', 0xdadfdf);
  pano('frente', 49.7, 53.7, 4.05, 4.8, -0.16, 'liso', 0x2160c4);
  aviso('frente', 50.0, 51.65, 4.2, 4.65, -0.18, 'CENTRO', {fondo: 0x2160c4, tinta: 0xf0d58a});
  aviso('frente', 51.75, 53.4, 4.2, 4.65, -0.18, 'corona', {fondo: 0x2160c4, tinta: 0xffffff});

  // ---------- ROOF FLOODLIGHTS ----------
  const foco = (x, y) => {
    caja(x - 0.03, x + 0.03, y - 0.05, y + 0.85, 0.1, 0.16, 'metal', 0x4a4f54);
    caja(x - 0.03, x + 0.03, y + 0.79, y + 0.85, -0.8, 0.16, 'metal', 0x4a4f54);
    caja(x - 0.2, x + 0.2, y + 0.68, y + 0.86, -1.1, -0.75, 'metal', 0x35393d);
  };
  for (const x of [29.5, 32.5, 35.5, 38.3]) foco(x, 10.65);
  for (const x of [43, 57.8, 64.6, 71.2, 75.2]) foco(x, 9.77);
  for (const x of [47.8, 50.8, 54]) foco(x, 10.63);

  // ---------- BACK, COURTYARD AND ROOF PLANT ----------
  for (let i = 0; i < 3; i++) ventana('fondo', 22 + i * 2.8, 24.2 + i * 2.8, 4.6, 6.2, 28.5, {vidrio: 0x46525a, marco: 0x9aa0a3, nx: 2});
  for (let i = 0; i < 7; i++) ventana('fondo', 31 + i * 4.3, 33.8 + i * 4.3, 5.6, 7, 58.8, {vidrio: 0x46525a, marco: 0x9aa0a3, nx: 3});
  for (const x of [36, 50]) {
    caja(x, x + 4, 0, 3.8, 58.6, 58.86, 'metal', 0x7f878c);
    for (let i = 1; i < 8; i++) pano('fondo', x, x + 4, i * 0.47, i * 0.47 + 0.03, 58.88, 'liso', 0x5d656a);
  }
  caja(62.5, 64.3, 9, 9.65, 4, 5.6, 'metal', 0xa5abae);
  caja(67, 68.8, 9, 9.65, 4, 5.6, 'metal', 0xa5abae);
  caja(48.5, 50.5, 10.5, 11.3, 3.5, 5.3, 'metal', 0xa5abae);
}
