export const medidas = { ancho: 32.6, fondo: 24.5, alto: 22.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9674c, BR2 = 0xb5735a, BRD = 0x8c513d, COP = 0x744236;
  const GRIS = 0x8b8c7e, MARCO = 0x2b2826, ROOF = 0x85817a;
  const VID = [0x56636a, 0x8f999b, 0x47545b, 0x737f83];
  const RH = 18.7, PT = 19.4, FH = 2.7;
  const vid = (n) => VID[((n % 4) + 4) % 4];

  // ---------- main volumes ----------
  const fD = 5.0, fC = 3.4, fB = 2.2, fA = 1.1, fR = 0;
  // left bay
  caja(0.1, 7.2, 0, RH, fD + 0.4, 22, 'ladrillo', BR);
  caja(0.1, 4.9, 0, RH, 22, 23.2, 'ladrillo', BR);
  // arched bays
  caja(7.2, 13, 0, RH, fC + 0.55, 22, 'ladrillo', BR);
  caja(7.2, 13, RH, 20.0, fC + 0.55, fC + 4.5, 'ladrillo', BR);
  caja(13, 18.6, 0, 17.6, fB + 0.55, fB + 1.5, 'ladrillo', BR);
  caja(13, 18.6, 0, RH, fB + 1.5, 22, 'ladrillo', BR);
  caja(13, 18.6, RH, 20.0, fB + 1.5, fB + 5.5, 'ladrillo', BR);
  caja(18.6, 25.2, 0, RH, fA + 0.55, 22, 'ladrillo', BR);
  caja(18.6, 25.2, RH, 20.2, fA + 0.55, fA + 4.5, 'ladrillo', BR);
  // right bay, with light well at the party wall
  caja(25.2, 32.55, 0, 4.4, 1.0, 11.1, 'ladrillo', BR);
  caja(25.2, 32.55, 4.4, RH, 0.4, 11.1, 'ladrillo', BR);
  caja(25.2, 29.6, 0, RH, 11.1, 16, 'ladrillo', BR);
  caja(25.2, 32.5, 0, RH, 16, 22, 'ladrillo', BR);
  caja(28.1, 32.5, 0, RH, 22, 24.4, 'ladrillo', BR);

  // ---------- bays with one wide window per floor ----------
  function bahiaAncha(x0, x1, w0, w1, f, seed) {
    const c = f + 0.4, y0 = 5.6, h = 1.65;
    caja(x0, w0, 0, PT, f, c, 'ladrillo', BR);
    caja(w1, x1, 0, PT, f, c, 'ladrillo', BR);
    let prev = 4.4;
    for (let k = 0; k < 5; k++) {
      const a = y0 + FH * k, b = a + h;
      caja(w0, w1, prev, a, f, c, 'ladrillo', BR);
      const s = (w1 - w0) * 0.17;
      const g = vid(seed + k * 3);
      ventana('frente', w0, w0 + s, a, b, c, {vidrio: g, marco: MARCO});
      ventana('frente', w0 + s, w1 - s, a, b, c, {vidrio: g, marco: MARCO, nx: k === 0 ? 3 : 1});
      ventana('frente', w1 - s, w1, a, b, c, {vidrio: g, marco: MARCO});
      pano('frente', w0 - 0.15, w1 + 0.15, b, b + 0.27, f - 0.015, 'ladrillo', BR2);
      pano('frente', w0 - 0.1, w1 + 0.1, a - 0.13, a, f - 0.015, 'ladrillo', BRD);
      prev = b;
    }
    caja(w0, w1, prev, PT, f, c, 'ladrillo', BR);
    caja(x0, x1, PT, PT + 0.12, f - 0.08, c + 0.05, 'ladrillo', COP);
    pano('frente', x0, x1, 4.4, 4.65, f - 0.015, 'ladrillo', BR2);
  }
  bahiaAncha(25.2, 32.55, 26.4, 31.0, fR, 2);
  bahiaAncha(0.1, 7.2, 2.5, 5.5, fD, 1);

  // ---------- bays with paired windows and a crowning arch ----------
  function bahiaArco(x0, x1, w, n, f, top, seed) {
    const m = f + 0.25, c = f + 0.55, a0 = x0 + 0.5, a1 = x1 - 0.5;
    const yb = 4.1 + FH * n, rise = 2.2;
    caja(x0, a0, 3.9, top, f, c, 'ladrillo', BR);
    caja(a1, x1, 3.9, top, f, c, 'ladrillo', BR);
    caja(x0, x1, 3.0, 3.9, f - 0.06, c, 'ladrillo', BR);
    pano('frente', x0, x1, 3.65, 3.9, f - 0.075, 'ladrillo', BR2);
    let prev = 3.9;
    for (let k = 0; k < n; k++) {
      const y0 = 4.1 + FH * k, y1 = y0 + 1.6;
      caja(a0, a1, prev, y0, m, c, 'ladrillo', BR);
      caja(a0, w[0], y0, y1, m, c, 'ladrillo', BR);
      caja(w[1], w[2], y0, y1, m, c, 'ladrillo', BR);
      caja(w[3], a1, y0, y1, m, c, 'ladrillo', BR);
      for (let j = 0; j < 2; j++) {
        const p = w[j * 2], q = w[j * 2 + 1];
        ventana('frente', p, q, y0, y1, c, {vidrio: vid(seed + k * 3 + j), marco: MARCO, nx: 2});
        pano('frente', p - 0.1, q + 0.1, y1, y1 + 0.25, m - 0.015, 'ladrillo', BR2);
        pano('frente', p - 0.08, q + 0.08, y0 - 0.12, y0, m - 0.015, 'ladrillo', BRD);
      }
      prev = y1;
    }
    caja(a0, a1, prev, yb, m, c, 'ladrillo', BR);
    // arched windows: the arch wall in front trims their corners
    ventana('frente', a0 + 0.05, w[1], yb, yb + rise, c, {vidrio: vid(seed + 1), marco: MARCO, nx: 2, ny: 2});
    ventana('frente', w[2], a1 - 0.05, yb, yb + rise, c, {vidrio: vid(seed + 2), marco: MARCO, nx: 2, ny: 2});
    caja(w[1], w[2], yb, yb + rise - 0.02, m, c, 'ladrillo', BR);
    const N = 18, cx = (a0 + a1) / 2, r = (a1 - a0) / 2;
    for (let i = 0; i < N; i++) {
      const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
      const xa = cx + r * Math.cos(t0), xb = cx + r * Math.cos(t1);
      const ya = yb + rise * Math.sin(t0), yy = yb + rise * Math.sin(t1);
      cuad([xa, ya, f], [xb, yy, f], [xb, top, f], [xa, top, f], 'ladrillo', BR);
      cuad([xa, ya, f], [xb, yy, f], [xb, yy, c], [xa, ya, c], 'ladrillo', BRD);
      const R = r + 0.3, V = rise + 0.3;
      cuad([xa, ya, f - 0.02], [xb, yy, f - 0.02],
        [cx + R * Math.cos(t1), yb + V * Math.sin(t1), f - 0.02],
        [cx + R * Math.cos(t0), yb + V * Math.sin(t0), f - 0.02], 'ladrillo', BR2);
    }
    // keystone and coping
    caja(cx - 0.24, cx + 0.24, yb + rise - 0.12, top + 0.25, f - 0.18, f + 0.12, 'concreto', 0x969488);
    caja(x0, x1, top, top + 0.14, f - 0.1, c + 0.05, 'ladrillo', COP);
  }
  const wA = [19.5, 21.5, 22.3, 24.3], wB = [13.7, 15.4, 16.2, 17.9], wC = [7.9, 9.7, 10.5, 12.3];
  bahiaArco(18.6, 25.2, wA, 5, fA, 20.7, 0);
  bahiaArco(13, 18.6, wB, 4, fB, 17.9, 1);
  bahiaArco(7.2, 13, wC, 5, fC, 20.5, 3);

  // set-back top floor over the middle arch
  rejilla(13.3, 18.3, 18.1, 19.4, 3, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, fB + 1.5, {vidrio: vid(i), marco: MARCO, nx: 2});
  }, {margenX: 0.15, margenY: 0});
  caja(13, 18.6, 20.0, 20.15, fB + 1.4, fB + 5.5, 'ladrillo', COP);
  techo(13.2, 18.4, fB + 1.7, fB + 5.3, 20.17, 'concreto', ROOF);
  // roofs and side parapets of the tall arched blocks
  techo(18.85, 24.95, fA + 0.6, fA + 4.3, 20.22, 'concreto', ROOF);
  techo(7.45, 12.75, fC + 0.6, fC + 4.3, 20.02, 'concreto', ROOF);
  for (const [x0, x1, y0, y1, f] of [[18.6, 25.2, 20.2, 20.7, fA], [7.2, 13, 20.0, 20.5, fC]]) {
    caja(x0, x0 + 0.25, y0, y1, f + 0.55, f + 4.5, 'ladrillo', BR);
    caja(x1 - 0.25, x1, y0, y1, f + 0.55, f + 4.5, 'ladrillo', BR);
    caja(x0 + 0.25, x1 - 0.25, y0, y1, f + 4.25, f + 4.5, 'ladrillo', BR);
  }

  // ---------- ground floor: Niebla coffee shop ----------
  caja(26.4, 31.0, 3.0, 4.4, 0.22, 1.0, 'concreto', GRIS);
  caja(26.4, 31.0, 0, 0.12, 0.1, 1.0, 'concreto', 0x9a958a);
  ventana('frente', 26.45, 27.75, 0.5, 3.0, 1.0, {vidrio: 0x35403f, marco: MARCO, ny: 1});
  caja(26.4, 27.75, 0.12, 0.5, 0.85, 1.0, 'concreto', GRIS);
  ventana('frente', 27.75, 29.45, 0.12, 3.0, 1.0, {vidrio: 0x2c3230, marco: MARCO, nx: 2});
  ventana('frente', 29.45, 30.95, 0.4, 3.0, 1.0, {vidrio: 0x46504e, marco: MARCO, nx: 2, ny: 2});
  caja(29.45, 31.0, 0.12, 0.4, 0.85, 1.0, 'concreto', GRIS);
  caja(27.85, 29.55, 3.3, 4.32, 0.1, 0.22, 'liso', 0xf2f2f2);
  aviso('frente', 27.9, 29.5, 3.6, 4.15, 0.085, 'Niebla', {fondo: 0xf4f4f4, tinta: 0x17191d});
  aviso('frente', 28.0, 29.4, 3.38, 3.58, 0.085, 'SPECIALTY COFFEE', {fondo: 0xf4f4f4, tinta: 0x33363a});
  // corbelled brick at both pier heads, grey plinth
  for (let i = 0; i < 4; i++) {
    const y = 3.6 + i * 0.2, d = 0.06 + i * 0.06;
    caja(25.2, 26.4 + d, y, y + 0.2, -0.03 - i * 0.02, 0.22, 'ladrillo', i % 2 ? BR : BR2);
    caja(31.0 - d, 32.55, y, y + 0.2, -0.03 - i * 0.02, 0.22, 'ladrillo', i % 2 ? BR : BR2);
  }
  caja(25.2, 26.4, 0, 0.6, -0.05, 0.1, 'concreto', GRIS);
  caja(31.0, 32.55, 0, 0.6, -0.05, 0.1, 'concreto', GRIS);
  // downpipes and security camera
  caja(25.22, 25.32, 0.6, PT, -0.1, 0.02, 'metal', 0x5f3a31);
  caja(31.95, 32.04, 4.4, PT, -0.09, 0.02, 'metal', 0x8f543f);
  caja(32.2, 32.35, 4.5, 4.62, -0.3, 0.02, 'liso', 0xe6e6e6);

  // ---------- ground floor: Drogueria Vision 2000 ----------
  const gA = fA + 0.55, gB = fB + 0.55, gC = fC + 0.55, gD = fD;
  for (const [a, b] of [[18.6, 18.9], [20.7, 21.0], [22.65, 23.05], [24.9, 25.2]])
    caja(a, b, 0, 3.0, fA + 0.05, gA, 'ladrillo', BR);
  ventana('frente', 18.9, 20.7, 0.55, 2.45, gA, {vidrio: 0x6d98a5, marco: MARCO, nx: 2});
  ventana('frente', 21.0, 22.65, 0.05, 2.45, gA, {vidrio: 0x23282a, marco: MARCO, nx: 2});
  ventana('frente', 23.05, 24.9, 0.55, 2.45, gA, {vidrio: 0x6d98a5, marco: MARCO, nx: 2});
  caja(18.9, 20.7, 0, 0.55, fA + 0.15, gA, 'concreto', GRIS);
  caja(23.05, 24.9, 0, 0.55, fA + 0.15, gA, 'concreto', GRIS);
  aviso('frente', 19.05, 20.55, 1.0, 2.2, gA - 0.08, 'DROGUERIA', {fondo: 0x9fd0e2, tinta: 0x1d4f94});
  aviso('frente', 23.3, 24.7, 0.75, 1.5, gA - 0.08, 'VISION 2000', {fondo: 0xb5dbe6, tinta: 0x2d8a4a});
  // blue and green cross on the right display window
  pano('frente', 23.85, 24.15, 1.55, 2.35, gA - 0.09, 'liso', 0x2c6fae);
  pano('frente', 23.6, 24.4, 1.8, 2.1, gA - 0.1, 'liso', 0x62b34a);
  // awning-sign running over two bays
  caja(18.6, 25.15, 2.42, 3.05, fA - 0.4, gA, 'liso', 0x8a2743);
  caja(18.6, 25.15, 2.34, 2.42, fA - 0.42, gA, 'liso', 0x3c3564);
  aviso('frente', 18.8, 24.9, 2.47, 3.0, fA - 0.415, 'DROGUERIA  VISION 2000', {fondo: 0x8a2743, tinta: 0xe9d9dc});
  caja(16.2, 18.6, 2.42, 3.05, fB - 0.4, gB, 'liso', 0x8a2743);
  caja(16.2, 18.6, 2.34, 2.42, fB - 0.42, gB, 'liso', 0x3c3564);

  // middle bay ground floor
  for (const [a, b] of [[13, 13.5], [15.3, 16.8], [18.3, 18.6]])
    caja(a, b, 0, 3.0, fB + 0.05, gB, 'ladrillo', BR);
  ventana('frente', 13.5, 15.3, 0.55, 2.7, gB, {vidrio: 0x3b4446, marco: MARCO, nx: 3});
  caja(13.5, 15.3, 0, 0.55, fB + 0.15, gB, 'concreto', GRIS);
  aviso('frente', 14.2, 14.7, 1.4, 1.95, gB - 0.08, 'VENTA', {fondo: 0xf0eeea, tinta: 0xc23a33});
  ventana('frente', 16.8, 18.3, 0.55, 2.4, gB, {vidrio: 0x6d98a5, marco: MARCO, nx: 2});
  caja(16.8, 18.3, 0, 0.55, fB + 0.15, gB, 'concreto', GRIS);
  aviso('frente', 16.95, 18.15, 0.9, 2.1, gB - 0.08, 'DROGUERIA', {fondo: 0x9fd0e2, tinta: 0x1d4f94});
  caja(15.75, 16.1, 0.9, 2.4, fB - 0.06, fB + 0.06, 'liso', 0x27418c);

  // building entrance and garage bay
  for (const [a, b] of [[7.2, 7.8], [10.3, 10.8], [12.5, 13]])
    caja(a, b, 0, 3.0, fC + 0.05, gC, 'ladrillo', BR);
  caja(7.8, 10.3, 0, 2.75, gC - 0.08, gC, 'metal', 0x3d322c);
  for (let i = 0; i < 10; i++)
    caja(7.88 + i * 0.25, 7.94 + i * 0.25, 0, 2.75, gC - 0.13, gC - 0.07, 'metal', 0x5a4a40);
  ventana('frente', 10.8, 12.5, 0.05, 2.75, gC, {vidrio: 0x343a3a, marco: 0x3d322c, nx: 2, ny: 2});

  // left bay ground floor: infill under the first spandrel
  caja(2.5, 5.5, 0, 1.0, gD + 0.05, gD + 0.4, 'ladrillo', BR);
  caja(2.5, 5.5, 2.8, 4.4, gD + 0.05, gD + 0.4, 'concreto', GRIS);
  ventana('frente', 2.5, 5.5, 1.0, 2.8, gD + 0.4, {vidrio: 0x3f494a, marco: MARCO, nx: 4, ny: 2});
  caja(0.1, 7.2, 3.0, 3.25, gD - 0.06, gD + 0.05, 'ladrillo', BR2);

  // ---------- left side ----------
  rejilla(6.2, 22.4, 5.6, 5.6 + FH * 5, 4, 5, (a0, a1, y0, y1, i, j) => {
    ventana('izq', a0, a1, y0, y0 + 1.6, 0.1, {vidrio: vid(i + j * 3), marco: MARCO, nx: 2});
    pano('izq', a0 - 0.1, a1 + 0.1, y0 + 1.68, y0 + 1.92, 0.08, 'ladrillo', BR2);
  }, {margenX: 0.95, margenY: 0});
  rejilla(6.2, 22.4, 1.2, 2.8, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.1, {vidrio: 0x3f494a, marco: MARCO, nx: 2});
  }, {margenX: 1.1, margenY: 0});

  // ---------- back ----------
  rejilla(5.2, 27.9, 4.1, 4.1 + FH * 5, 8, 5, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0, a1, y0, y0 + 1.6, 22, {vidrio: vid(i * 3 + j), marco: MARCO, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  for (let k = 0; k < 5; k++) {
    const y = 4.1 + FH * k;
    ventana('fondo', 29.3, 31.3, y, y + 1.6, 24.4, {vidrio: vid(k), marco: MARCO, nx: 2});
    ventana('fondo', 1.5, 3.5, y, y + 1.6, 23.2, {vidrio: vid(k + 2), marco: MARCO, nx: 2});
    ventana('der', 12.4, 14.7, y, y + 1.4, 29.6, {vidrio: vid(k + 1), marco: MARCO, nx: 2});
  }
  caja(14.5, 15.6, 0, 2.2, 21.95, 22.06, 'metal', 0x4b433d);

  // ---------- roof ----------
  const zr = RH + 0.03;
  techo(0.3, 7.2, fD + 0.4, 21.8, zr, 'concreto', ROOF);
  techo(0.3, 4.7, 21.8, 23.0, zr, 'concreto', ROOF);
  techo(7.2, 13, fC + 4.5, 21.8, zr, 'concreto', ROOF);
  techo(13, 18.6, fB + 5.5, 21.8, zr, 'concreto', ROOF);
  techo(18.6, 25.2, fA + 4.5, 21.8, zr, 'concreto', ROOF);
  techo(25.2, 32.3, 0.4, 10.9, zr, 'concreto', ROOF);
  techo(25.2, 29.4, 10.9, 16.2, zr, 'concreto', ROOF);
  techo(25.2, 32.3, 16.2, 21.8, zr, 'concreto', ROOF);
  techo(28.3, 32.3, 21.8, 24.2, zr, 'concreto', ROOF);
  const pret = (x0, x1, z0, z1) => {
    caja(x0, x1, RH, PT, z0, z1, 'ladrillo', BR);
    caja(x0, x1, PT, PT + 0.1, z0, z1, 'ladrillo', COP);
  };
  pret(0.1, 0.35, fD + 0.4, 23.2);
  pret(0.35, 4.9, 22.95, 23.2);
  pret(4.65, 4.9, 22, 22.95);
  pret(4.9, 28.1, 21.75, 22);
  pret(28.1, 28.35, 21.75, 24.4);
  pret(28.35, 32.5, 24.15, 24.4);
  pret(32.25, 32.5, 16, 24.15);
  pret(29.6, 32.25, 16, 16.25);
  pret(29.35, 29.6, 10.85, 16.25);
  pret(29.6, 32.3, 10.85, 11.1);
  pret(32.3, 32.55, 0.4, 11.1);
  // stair / lift housing and rooftop equipment
  caja(12.5, 17.5, RH, 22.2, 11.5, 16.5, 'ladrillo', BR);
  caja(12.4, 17.6, 22.2, 22.4, 11.4, 16.6, 'concreto', 0x918d84);
  caja(14.2, 15.1, RH, 20.8, 16.45, 16.56, 'metal', 0x4b433d);
  ventana('der', 13, 15, 20.2, 21.2, 17.5, {vidrio: VID[0], marco: MARCO, nx: 2});
  caja(21, 23.5, RH, 20.3, 13, 15.5, 'concreto', 0x9a968c);
  caja(4, 5.2, RH, 19.6, 14, 15.2, 'metal', 0x9b9d9c);
}
