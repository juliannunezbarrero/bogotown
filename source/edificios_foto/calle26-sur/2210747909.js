export const medidas = { ancho: 74.4, fondo: 82.5, alto: 42.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xd3ccbf, W2 = 0xc2bbae, JUNTA = 0xb3ac9f, GRIS = 0x8b8b86, OSC = 0x2b3532;
  const VERDE = 0x5f9482, CLARO = 0x8fbfae, SLOT = 0x26352f, LINEA = 0xc3d2ca;
  const ROJO = 0xb5232b, PIEDRA = 0x827d74, VID = 0x4a5a5c, MARCO = 0x55585a;
  const H0 = 9, F = 3.5;
  const off = (c, p, d) => (c === 'frente' || c === 'izq') ? p - d : p + d;
  const barra = (c, a0, a1, y0, y1, p, d, m, col) => {
    const q = off(c, p, d), lo = Math.min(p, q), hi = Math.max(p, q);
    if (c === 'frente' || c === 'fondo') caja(a0, a1, y0, y1, lo, hi, m, col);
    else caja(lo, hi, y0, y1, a0, a1, m, col);
  };
  // double-skin green glass: pale strips, dark slots, storey lines
  const piel = (c, a0, a1, p, y0, filas, cols) => {
    const w = (a1 - a0) / cols, y1 = y0 + filas * F + 0.8;
    for (let i = 0; i < cols; i++) {
      const a = a0 + i * w;
      pano(c, a + w * 0.52, a + w * 0.98, y0, y1, off(c, p, 0.03), 'liso', CLARO);
      for (let j = 0; j < filas; j++)
        pano(c, a + w * 0.06, a + w * 0.46, y0 + j * F + 0.75, y0 + j * F + 3.05, off(c, p, 0.03), 'vidrio', SLOT);
      pano(c, a + w * 0.24, a + w * 0.29, y0, y1, off(c, p, 0.05), 'liso', 0x9fb5a8);
    }
    for (let j = 0; j <= filas; j++)
      barra(c, a0, a1, y0 + j * F, y0 + j * F + 0.09, p, 0.08, 'metal', LINEA);
    barra(c, a0, a1, y1 - 0.08, y1, p, 0.08, 'metal', LINEA);
  };
  const canto = (c, a0, a1, p) => {
    for (let j = 0; j <= 7; j++) barra(c, a0, a1, H0 + j * F, H0 + j * F + 0.09, p, 0.05, 'metal', LINEA);
    for (let j = 0; j < 7; j++)
      pano(c, a0 + (a1 - a0) * 0.3, a0 + (a1 - a0) * 0.8, H0 + j * F + 0.7, H0 + j * F + 3, off(c, p, 0.03), 'vidrio', SLOT);
  };

  // ===== FRONT BLOCK =====
  caja(5.2, 33, 0, 33.5, 2, 29, 'concreto', W);
  caja(1.2, 5.2, 0, 33.5, 5, 29, 'concreto', W);
  // oblique corner pier
  const ob = (t, y, o) => [1.2 + 0.8 * t - 0.6 * o, y, 5 - 0.6 * t - 0.8 * o];
  cuad(ob(0, 0, 0), ob(5, 0, 0), ob(5, 34.3, 0), ob(0, 34.3, 0), 'concreto', W);
  cuad([1.2, 33.5, 5], [5.2, 33.5, 2], [5.2, 33.5, 5.1], [1.2, 33.5, 5.1], 'concreto', W2);
  const obq = (t0, t1, y0, y1, o, m, col) => cuad(ob(t0, y0, o), ob(t1, y0, o), ob(t1, y1, o), ob(t0, y1, o), m, col);
  // FJ logo
  obq(1.5, 1.8, 6.9, 8.6, 0.06, 'liso', ROJO);
  obq(1.5, 2.5, 8.3, 8.6, 0.06, 'liso', ROJO);
  obq(1.5, 2.3, 7.6, 7.85, 0.06, 'liso', ROJO);
  obq(2.9, 3.2, 6.9, 8.6, 0.06, 'liso', ROJO);
  obq(2.3, 3.2, 6.9, 7.15, 0.06, 'liso', ROJO);
  obq(2.9, 3.2, 8.75, 9.0, 0.06, 'liso', ROJO);
  for (let k = 0; k < 9; k++) {
    const a = Math.PI * (1 + k / 8), t = 2.35 + 1.6 * Math.cos(a), y = 7.3 + 1.05 * Math.sin(a);
    obq(t - 0.19, t + 0.19, y - 0.17, y + 0.17, 0.05, 'liso', 0xd9b52c);
  }
  obq(1.7, 3.3, 1.4, 3.4, 0.05, 'metal', MARCO);
  obq(1.8, 3.2, 1.5, 3.3, 0.08, 'vidrio', VID);

  // main green glass box
  caja(5.6, 33, H0, H0 + 7 * F + 0.8, 0.15, 2.05, 'vidrio', VERDE);
  caja(5.6, 33, H0 - 0.3, H0, 0.15, 2.05, 'metal', 0x9a9c96);
  piel('frente', 5.6, 33, 0.15, H0, 7, 26);
  canto('der', 0.2, 2, 33);
  canto('izq', 0.2, 2, 5.6);

  // floors 1 and 2 beneath it
  const bw = 27.4 / 5;
  const letreros = [
    ['FINANCIERA JURISCOOP', 0xb8262c, 0xffffff], ['JURISCOOP', 0xb8262c, 0xffffff],
    ['Cruz Verde', 0x2f8f3c, 0xffffff], ['PAGA TODO', 0xc9252b, 0xffffff], ['TOSTAO', 0xb9b6ae, 0x2c2a28]];
  for (let i = 0; i < 5; i++) {
    const a = 5.6 + i * bw, b = a + bw;
    caja(a, a + 0.55, 0, H0 - 0.3, 1.3, 2, 'concreto', W);
    ventana('frente', a + 0.65, b - 0.1, 5.1, 8.5, 2, {vidrio: 0x3d4b4e, marco: 0x6b6e6c, nx: 4, ny: 2});
    ventana('frente', a + 0.65, b - 0.1, 0.25, 3.9, 2, {vidrio: 0x37413f, marco: 0x4a4c4b, nx: 4, ny: 1});
    caja(a + 0.55, b, 4.05, 4.95, 1.75, 2, 'liso', letreros[i][1]);
    aviso('frente', a + 0.7, b - 0.2, 4.1, 4.9, 1.72, letreros[i][0], {fondo: letreros[i][1], tinta: letreros[i][2]});
  }

  // set-back tenth floor, terrace and columns
  caja(4.4, 33, 33.5, 37.3, 4.6, 27.5, 'concreto', W2);
  baranda('frente', 5.7, 32.9, H0 + 7 * F + 0.8, 0.4, {alto: 0.8, color: 0x8d9491, cada: 0.6});
  pano('frente', 5.6, 33, 34.3, 35.0, 1.9, 'metal', 0x92968f);
  pano('fondo', 5.6, 33, 33.5, 35.0, 1.92, 'metal', 0x92968f);
  caja(5.7, 7.4, 34.3, 35.5, 1.0, 1.9, 'vidrio', 0x7d9a62);
  caja(31.3, 32.9, 34.3, 35.5, 1.0, 1.9, 'vidrio', 0x7d9a62);
  for (let i = 0; i < 5; i++) {
    const a = 5.6 + i * bw;
    caja(a, a + 0.8, 33.5, 37.3, 2, 4.7, 'concreto', W);
    ventana('frente', a + 0.9, a + bw - 0.05, 34, 37, 4.6, {vidrio: 0x3a4648, marco: 0x5c605f, nx: 5, ny: 2});
  }
  for (let i = 0; i < 4; i++)
    ventana('izq', 5.6 + i * 5.4, 10.2 + i * 5.4, 34.1, 37, 4.4, {vidrio: 0x3a4648, marco: 0x5c605f, nx: 4});
  baranda('izq', 5.2, 28.8, 33.5, 1.4, {alto: 1, color: 0x8d9491, cada: 0.8});

  // canopy roof: fascia, open slats, slab
  caja(4.6, 33, 37.2, 39.7, 0.6, 1.0, 'concreto', W);
  caja(4.6, 33, 37.3, 39.4, 3.3, 28.5, 'concreto', W);
  caja(1.0, 4.6, 37.3, 39.4, 4.4, 28.5, 'concreto', W);
  cuad([4.6, 37.2, 0.9], [1.0, 37.2, 4.4], [1.0, 39.7, 4.4], [4.6, 39.7, 0.9], 'concreto', W);
  cuad([4.6, 37.3, 0.9], [1.0, 37.3, 4.4], [2.8, 37.3, 4.4], [4.6, 37.3, 4.4], 'concreto', W2);
  cuad([4.6, 39.4, 0.9], [1.0, 39.4, 4.4], [2.8, 39.4, 4.4], [4.6, 39.4, 4.4], 'concreto', W2);
  for (let i = 0; i < 46; i++) {
    const a = 5 + i * 0.6;
    caja(a, a + 0.14, 37.3, 37.75, 0.95, 3.35, 'metal', 0xcfcbc1);
  }
  aviso('frente', 8.4, 17.6, 37.5, 39.4, 0.56, 'FINANCIERA', {fondo: W, tinta: 0x2f3b57});
  aviso('frente', 18.8, 25.5, 37.5, 39.4, 0.56, 'JURISCOOP', {fondo: W, tinta: 0xc0292f});
  cuad([26.4, 37.8, 0.55], [25.8, 38.7, 0.55], [26.4, 38.5, 0.55], [27.0, 38.7, 0.55], 'liso', 0xc0292f);
  cuad([25.8, 38.7, 0.55], [26.1, 39.05, 0.55], [26.4, 38.8, 0.55], [26.4, 38.5, 0.55], 'liso', 0xc0292f);
  cuad([27.0, 38.7, 0.55], [26.7, 39.05, 0.55], [26.4, 38.8, 0.55], [26.4, 38.5, 0.55], 'liso', 0xc0292f);

  // left side glass boxes
  for (const z of [7, 18]) {
    caja(0.15, 1.25, H0, 34.3, z, z + 9, 'vidrio', VERDE);
    caja(0.15, 1.25, H0 - 0.3, H0, z, z + 9, 'metal', 0x9a9c96);
    piel('izq', z, z + 9, 0.15, H0, 7, 8);
    canto('frente', 0.2, 1.2, z);
    canto('fondo', 0.2, 1.2, z + 9);
    ventana('izq', z + 0.6, z + 8.4, 5, 8.4, 1.2, {vidrio: 0x3d4b4e, marco: 0x6b6e6c, nx: 6, ny: 2});
    ventana('izq', z + 0.6, z + 8.4, 0.3, 4, 1.2, {vidrio: 0x37413f, marco: 0x4a4c4b, nx: 6});
  }
  pano('izq', 16.4, 17.6, H0, 33, 1.16, 'vidrio', OSC);

  // ===== WHITE TOWER 1 =====
  const TX = 41.8;
  caja(33, TX, 0, 40, 2, 29, 'concreto', W);
  caja(33, TX, 40, 40.5, 2, 2.3, 'concreto', W);
  caja(TX - 0.3, TX, 40, 40.5, 2.3, 29, 'concreto', W);
  caja(33, 33.3, 40, 40.5, 2.3, 29, 'concreto', W);
  caja(33.3, TX - 0.3, 40, 40.5, 28.7, 29, 'concreto', W);
  pano('frente', 33, TX, 38.1, 38.18, 1.97, 'liso', JUNTA);
  pano('der', 2, 29, 38.1, 38.18, TX + 0.03, 'liso', JUNTA);
  for (let j = 1; j <= 7; j++) {
    const y = H0 + j * F;
    ventana('frente', 33.9, 35.3, y + 0.4, y + 3.0, 2, {vidrio: VID, marco: 0x77797a, ny: 3});
    ventana('frente', 37.2, 39.1, y + 0.8, y + 2.7, 2, {vidrio: VID, marco: 0x77797a, nx: 2, ny: 2});
    pano('frente', 35.5, TX, y, y + 0.05, 1.97, 'liso', JUNTA);
    pano('der', 2, 29, y, y + 0.05, TX + 0.03, 'liso', JUNTA);
  }
  caja(35, 37.3, 9.9, 12.2, 1.85, 2, 'liso', 0xd0262b);
  aviso('frente', 35.05, 37.25, 9.95, 12.15, 1.82, 'PAGA TODO', {fondo: 0xd0262b, tinta: 0xffffff});
  ventana('frente', 33.7, 38.7, 5.1, 9.1, 2, {vidrio: 0x46565a, marco: 0x6b6e6c, nx: 5, ny: 2});
  caja(33.6, 38.9, 4.4, 4.65, 0.6, 2, 'metal', 0x8a8c89);
  ventana('frente', 33.8, 38.7, 0.1, 4.3, 2, {vidrio: 0x2f3a3b, marco: 0x55585a, nx: 5, ny: 1});
  caja(33.7, 33.85, 0, 4.4, 0.7, 0.85, 'metal', 0x77797a);
  caja(38.65, 38.8, 0, 4.4, 0.7, 0.85, 'metal', 0x77797a);
  cuad([40.6, 5.7, 1.95], [40.2, 6.1, 1.95], [40.6, 6.5, 1.95], [41.0, 6.1, 1.95], 'liso', 0xd9772b);
  aviso('frente', 39.6, 41.6, 4.9, 5.6, 1.95, 'ARRECIFE', {fondo: W, tinta: 0x3a3a3a});
  aviso('frente', 39.8, 41.4, 4.0, 4.7, 1.95, 'TORRE 1', {fondo: W, tinta: 0x3a3a3a});
  aviso('der', 7, 18, 19.5, 23, TX + 0.05, 'ARRECIFE', {fondo: W, tinta: 0x4a4a48});
  ventana('der', 20, 27, 0.2, 7.5, TX, {vidrio: OSC, marco: 0x55585a, nx: 5, ny: 2});
  // rear windows, not visible from the street: flat glass panes
  rejilla(3, 40, 13, 33, 6, 6, (a0, a1, y0, y1) => {
    pano('fondo', a0, a1, y0, y1, 29.04, 'vidrio', VID);
  }, {margenX: 1.6, margenY: 0.8});

  // ===== CONNECTORS / PODIUM =====
  caja(5, 41, 0, 12, 28.9, 56, 'concreto', W2);
  caja(5, 17, 12, 30, 28.9, 56, 'concreto', W2);
  caja(4.92, 5.05, 12, 30, 47, 50, 'liso', 0xb8562f);
  rejilla(30, 46, 0.5, 28, 3, 8, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 5, {vidrio: VID, marco: 0x77797a, nx: 2});
  }, {margenX: 0.8, margenY: 0.8});
  caja(36, 46.5, 0, 30, 42, 56, 'concreto', W2);
  caja(41, 46.2, 0, 9, 38, 42.1, 'concreto', 0x55534f);
  baranda('frente', 36.2, 46, 30, 42.2, {alto: 1.1, color: 0x8d9491, cada: 0.5});
  for (let j = 0; j < 6; j++)
    ventana('frente', 42.2, 45.4, 9.8 + j * 3.3, 11.8 + j * 3.3, 42, {vidrio: VID, marco: 0x77797a, nx: 2});
  caja(33.5, 46.5, 0, 12, 55.9, 81, 'concreto', W2);
  rejilla(34.5, 45.5, 0.5, 11.5, 3, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 81, {vidrio: VID, marco: 0x77797a});
  }, {margenX: 0.6, margenY: 0.8});

  // ===== REAR LEFT TOWER =====
  caja(1.2, 34, 0, 34, 56, 81.3, 'concreto', W);
  caja(4.4, 34, 34, 37.3, 57.5, 80, 'concreto', W2);
  caja(0.2, 34, 37.3, 39.5, 56, 81.5, 'concreto', W);
  for (let i = 0; i < 4; i++) {
    caja(3, 4.5, 34, 37.3, 57.5 + i * 7.2, 58.2 + i * 7.2, 'concreto', W);
    if (i < 3) ventana('izq', 58.4 + i * 7.2, 64.5 + i * 7.2, 34.3, 37, 4.4, {vidrio: 0x3a4648, marco: 0x5c605f, nx: 5});
  }
  for (const z of [57.5, 69.5]) {
    caja(0.25, 1.25, H0, 34.3, z, z + 10, 'vidrio', VERDE);
    piel('izq', z, z + 10, 0.25, H0, 7, 8);
    canto('frente', 0.3, 1.2, z);
    ventana('izq', z + 0.6, z + 9.4, 0.4, 8.2, 1.2, {vidrio: 0x3d4b4e, marco: 0x6b6e6c, nx: 5, ny: 2});
  }
  // rear windows, not visible from the street: flat glass panes
  rejilla(2.5, 33, H0, 33.5, 5, 7, (a0, a1, y0, y1) => {
    pano('fondo', a0, a1, y0, y1, 81.34, 'vidrio', VID);
  }, {margenX: 1.4, margenY: 0.8});
  for (let j = 1; j < 7; j++)
    pano('frente', 19, 32, H0 + j * F + 0.8, H0 + j * F + 2.7, 55.95, 'vidrio', VID);

  // ===== HOLIDAY INN =====
  const HX = 69.2;
  caja(46, HX, 9, 40, 27.6, 81.3, 'concreto', W);
  caja(46, 58.3, 9, 40, 26.7, 27.7, 'concreto', W);
  caja(59.5, HX, 9, 41, 26.7, 27.7, 'concreto', W);
  caja(46, 69.9, 40, 41, 27.7, 81.3, 'concreto', W);
  for (let y = 10.7; y < 39.5; y += 1.75) {
    pano('frente', 46, 58.3, y, y + 0.05, 26.67, 'liso', JUNTA);
    pano('frente', 59.5, HX, y, y + 0.05, 26.67, 'liso', JUNTA);
  }
  for (let j = 0; j < 9; j++) {
    pano('frente', 58.35, 59.45, 9.6 + j * 3.4, 11.8 + j * 3.4, 27.55, 'vidrio', OSC);
    caja(58.3, 59.5, 12.1 + j * 3.4, 12.4 + j * 3.4, 27.0, 27.7, 'concreto', W2);
  }
  // hotel sign
  caja(59.9, 61.7, 9.4, 11.5, 26.55, 26.7, 'liso', 0x1f7a3f);
  aviso('frente', 59.95, 61.65, 9.45, 11.45, 26.52, 'H', {fondo: 0x1f7a3f, tinta: 0xffffff});
  aviso('frente', 61.9, 69.0, 9.4, 11.5, 26.62, 'Holiday Inn', {fondo: W, tinta: 0x1f7a3f});
  // raised stone podium and recessed entrance
  caja(46, 69.2, 0, 3.6, 27.2, 81.3, 'ladrillo', PIEDRA);
  for (let y = 0.6; y < 3.5; y += 0.6) pano('frente', 46, 69.2, y, y + 0.05, 27.17, 'liso', 0x65615a);
  caja(46, 66, 3.6, 9, 35, 81.3, 'concreto', 0x77736b);
  caja(65.8, 68.6, 3.6, 9, 27.4, 81.3, 'ladrillo', 0x968f84);
  for (const x of [46.2, 52.5, 58.6, 61.6]) caja(x, x + 0.8, 3.6, 9, 27.8, 28.6, 'concreto', 0xa49d91);
  ventana('frente', 47, 65, 3.8, 8.4, 35, {vidrio: OSC, marco: 0x55585a, nx: 9, ny: 2});
  baranda('frente', 46.2, 65.7, 3.6, 27.4, {alto: 1, color: 0x9a9d9b, cada: 0.6});
  aviso('frente', 66, 68.4, 6.2, 7.2, 27.35, 'HOTEL', {fondo: 0x968f84, tinta: 0x33312e});
  // right side
  rejilla(28.5, 80, 9.6, 34.8, 12, 7, (a0, a1, y0, y1, i) => {
    ventana('der', a0, a1, y0, y1, HX, {vidrio: i % 3 === 0 ? 0x6f9a86 : 0x5d6d70, marco: 0xb9b8b2, nx: 2});
  }, {margenX: 0.5, margenY: 0.8});
  for (let i = 0; i < 6; i++)
    ventana('der', 29 + i * 8.5, 37 + i * 8.5, 35.4, 39.6, HX, {vidrio: 0x43575a, marco: 0x8b8e8c, nx: 6, ny: 2});
  for (let j = 0; j <= 7; j++) barra('der', 27.7, 81.2, 9.3 + j * 3.6, 9.5 + j * 3.6, HX, 0.15, 'concreto', W2);
  for (let i = 0; i < 6; i++)
    ventana('der', 31 + i * 7, 36 + i * 7, 4.4, 7.8, 68.6, {vidrio: VID, marco: 0x55585a, nx: 3});
  // left and rear of the hotel
  rejilla(57, 80, 13, 37, 5, 6, (a0, a1, y0, y1) => {
    pano('izq', a0, a1, y0, y1, 45.95, 'vidrio', VID);
  }, {margenX: 1.2, margenY: 0.9});
  rejilla(47, 68.5, 9.6, 38, 5, 8, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 81.3, {vidrio: VID, marco: 0xb9b8b2});
  }, {margenX: 1.0, margenY: 0.8});
  // oblique low wing at the rear right corner
  cuad([69.2, 0, 71.3], [73.9, 0, 81.3], [73.9, 9, 81.3], [69.2, 9, 71.3], 'concreto', W2);
  pano('fondo', 69.2, 73.9, 0, 9, 81.3, 'concreto', W2);
  cuad([69.2, 9, 71.3], [73.9, 9, 81.3], [71.5, 9, 81.3], [69.2, 9, 81.3], 'concreto', GRIS);

  // ===== RED STEEL CUBE AND BRIDGE =====
  const tubo = (p, q, r, col) => {
    const d = [q[0] - p[0], q[1] - p[1], q[2] - p[2]];
    const n = (v) => { const l = Math.hypot(v[0], v[1], v[2]); return [v[0] / l, v[1] / l, v[2] / l]; };
    const x = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
    const e = n(d), u = n(x(e, Math.abs(e[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), v = x(e, u);
    const s = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
    const pt = (o, k) => [0, 1, 2].map(i => o[i] + r * (s[k][0] * u[i] + s[k][1] * v[i]));
    for (let k = 0; k < 4; k++) {
      const m = (k + 1) % 4;
      cuad(pt(p, k), pt(q, k), pt(q, m), pt(p, m), 'metal', col);
    }
  };
  const X0 = 45.4, X1 = 55, Y0 = 28.3, Y1 = 38, Z0 = 17.2, Z1 = 26.6;
  caja(X0 + 0.7, X1 - 0.7, 29.7, 36.9, Z0 + 0.7, 26.75, 'vidrio', 0x7fae9f);
  caja(X0, X1, 29.3, 29.7, Z0, 26.75, 'metal', 0x5e6462);
  caja(X0 + 0.4, X1 - 0.4, 33.1, 33.6, Z0 + 0.4, 26.75, 'metal', 0x757b78);
  caja(X0, X1, 36.9, 37.2, Z0, 26.75, 'metal', 0x747a78);
  for (let i = 1; i < 6; i++) {
    const a = X0 + 0.7 + i * 1.366, z = Z0 + 0.7 + i * 1.45;
    caja(a - 0.04, a + 0.04, 29.7, 36.9, Z0 + 0.6, Z0 + 0.72, 'metal', 0xaeb8b2);
    caja(X1 - 0.72, X1 - 0.6, 29.7, 36.9, z - 0.04, z + 0.04, 'metal', 0xaeb8b2);
    caja(X0, X1, 29.05, 29.3, z - 0.1, z + 0.1, 'metal', 0x4a4f4d);
  }
  const A = [X0, Z0], B = [X1, Z0], C = [X1, Z1], D = [X0, Z1];
  const lados = [[A, B], [B, C], [C, D], [D, A]];
  for (const [p, q] of lados) {
    tubo([p[0], Y0, p[1]], [p[0], Y1, p[1]], 0.19, ROJO);
    tubo([p[0], Y0, p[1]], [q[0], Y0, q[1]], 0.19, ROJO);
    tubo([p[0], Y1, p[1]], [q[0], Y1, q[1]], 0.19, ROJO);
    tubo([p[0], Y0, p[1]], [q[0], Y1, q[1]], 0.14, ROJO);
    tubo([p[0], Y1, p[1]], [q[0], Y0, q[1]], 0.14, ROJO);
  }
  for (const y of [Y0, Y1]) {
    tubo([X0, y, Z0], [X1, y, Z1], 0.13, ROJO);
    tubo([X1, y, Z0], [X0, y, Z1], 0.13, ROJO);
  }
  // bridge from tower 1 to the cube
  caja(TX - 0.05, X0 + 0.75, 29.4, 36.9, 19.5, 24.5, 'vidrio', 0x4f776b);
  for (const y of [29.2, 33.1, 36.8]) caja(TX - 0.05, X0 + 0.7, y, y + 0.35, 19.3, 24.7, 'metal', 0x46504d);
  for (const y of [29.5, 33.4]) {
    tubo([TX, y, 19.35], [X0, y + 3.5, 19.35], 0.11, 0x46504d);
    tubo([TX, y + 3.5, 19.35], [X0, y, 19.35], 0.11, 0x46504d);
  }

  // ===== ROOF EQUIPMENT =====
  techo(5, 32.8, 4, 28.2, 39.43, 'concreto', 0x9b978e);
  techo(33.3, TX - 0.3, 2.3, 28.7, 40.03, 'concreto', 0x9b978e);
  techo(1, 33.5, 57, 81, 39.53, 'concreto', 0x9b978e);
  techo(46.5, 69.4, 28, 81, 41.03, 'concreto', 0x9b978e);
  caja(35, 39.5, 40, 41.8, 17, 24, 'concreto', W2);
  caja(12, 17, 39.4, 41, 14, 20, 'metal', 0xa3a6a4);
  caja(22, 25, 39.4, 40.8, 15, 21, 'metal', 0xa3a6a4);
  caja(12, 19, 39.5, 41.8, 65, 72, 'concreto', W2);
  caja(52, 59, 41, 42.5, 45, 53, 'concreto', W2);
  caja(54, 58, 41, 42.2, 62, 68, 'metal', 0xa3a6a4);
}
