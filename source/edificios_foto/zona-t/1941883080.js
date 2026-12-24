export const medidas = { ancho: 10.1, fondo: 10.6, alto: 7.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9745a, LAD2 = 0x98644d, NEG = 0x1d1c1e, NEG2 = 0x29282b;
  const AZUL = 0x3f73c4, AZUL2 = 0x5d8edb, BLANCO = 0xd9d8d2, MURO = 0xb9b4a8;
  const VID = 0x39424a, VIDC = 0x9a9684, MARCO = 0x232122, VINO = 0x3b2022;
  const W = 10.0, F = 1.25, B = 10.4, TE = 5.75, TP = 6.1;

  // ---------- main volumes ----------
  caja(0, W, 0, TE, F, F + 0.3, 'ladrillo', LAD);
  caja(0, W, 0, TE, F + 0.3, B, 'concreto', MURO);
  techo(0.15, W - 0.15, F + 0.2, B - 0.15, TE + 0.02, 'concreto', 0x85827b);
  // parapets and coping
  caja(0, W, TE, TP - 0.06, F, F + 0.2, 'ladrillo', LAD);
  caja(0, W, TP - 0.06, TP, F - 0.06, F + 0.24, 'concreto', 0x5b4a42);
  caja(0, 0.15, TE, TP - 0.06, F + 0.2, B, 'concreto', MURO);
  caja(W - 0.15, W, TE, TP - 0.06, F + 0.2, B, 'concreto', MURO);
  caja(0.15, W - 0.15, TE, TP - 0.06, B - 0.15, B, 'concreto', MURO);

  // ---------- roof water tanks ----------
  const cil = (cx, cz, r, y0, y1, r1, mat, col) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + r * ca, y0, cz + r * sa], [cx + r * cb, y0, cz + r * sb],
           [cx + r1 * cb, y1, cz + r1 * sb], [cx + r1 * ca, y1, cz + r1 * sa], mat, col);
    }
  };
  for (const cx of [1.4, 3.35]) {
    caja(cx - 0.55, cx + 0.55, TE, TE + 0.2, 3.2, 4.3, 'concreto', 0x8d8981);
    cil(cx, 3.75, 0.5, TE + 0.2, 6.9, 0.45, 'liso', 0x202225);
    cil(cx, 3.75, 0.45, 6.9, 7.08, 0.08, 'liso', 0x2a2c30);
    techo(cx - 0.08, cx + 0.08, 3.67, 3.83, 7.08, 'liso', 0x2a2c30);
  }
  // rear skylight
  caja(6.2, 8.2, TE, TE + 0.3, 6.2, 8.2, 'concreto', 0x99958b);
  techo(6.3, 8.1, 6.3, 8.1, TE + 0.32, 'vidrio', 0x7d8e96);

  // ---------- second floor windows ----------
  const y0 = 3.68, y1 = 5.08, P = F - 0.01;
  const m = (v, nx, ny) => ({ vidrio: v, marco: MARCO, grosor: 0.07, saliente: 0.06, nx: nx, ny: ny });
  ventana('frente', 0.35, 2.13, y0, y1, P, m(VIDC, 1, 1));
  ventana('frente', 2.13, 3.95, y0, y1, P, m(VID, 2, 1));
  ventana('frente', 5.35, 6.42, y0, y1, P, m(VID, 1, 1));
  ventana('frente', 6.7, 7.07, y0, y1, P, m(VIDC, 1, 1));
  ventana('frente', 7.07, 9.36, y0, y1, P, m(VIDC, 1, 1));
  ventana('frente', 9.36, 9.75, y0, y1, P, m(VIDC, 1, 1));
  // block pattern of the pale infill seen right behind the panes
  const bloques = (a0, a1, filas, ancho) => {
    const h = (y1 - y0 - 0.14) / filas;
    for (let j = 0; j < filas; j++) {
      const y = y0 + 0.07 + j * h;
      if (j > 0) pano('frente', a0, a1, y - 0.008, y + 0.008, P - 0.03, 'liso', 0x55524a);
      for (let x = a0 + (j % 2 ? ancho / 2 : ancho); x < a1 - 0.05; x += ancho)
        pano('frente', x - 0.008, x + 0.008, y, y + h, P - 0.03, 'liso', 0x55524a);
    }
  };
  bloques(0.42, 2.06, 8, 0.3);
  bloques(7.14, 9.29, 8, 0.42);
  // sills
  caja(0.3, 4.0, 3.59, 3.68, F - 0.1, F, 'concreto', 0xa9a49a);
  caja(5.3, 6.46, 3.59, 3.68, F - 0.1, F, 'concreto', 0xa9a49a);
  caja(6.64, 9.82, 3.58, 3.68, F - 0.13, F, 'concreto', BLANCO);
  // slim soldier course above the windows
  caja(0, W, 5.1, 5.16, F - 0.02, F, 'ladrillo', LAD2);

  // ---------- sign ----------
  const sz = F - 0.2;
  caja(2.6, 7.6, 5.12, 5.92, sz, F, 'metal', 0x28306a);
  pano('frente', 2.63, 7.57, 5.15, 5.89, sz - 0.01, 'liso', 0x2b4596);
  const sesgo = (a, b, d, c) => cuad([a, 5.15, sz - 0.015], [b, 5.15, sz - 0.015],
    [b + d, 5.89, sz - 0.015], [a + d, 5.89, sz - 0.015], 'liso', c);
  sesgo(4.2, 4.42, 0.3, 0x4d9ad8);
  sesgo(6.35, 6.6, 0.45, 0x4d9ad8);
  sesgo(7.1, 7.2, 0.3, 0x3b6fc0);
  const disco = (cx, cy, rx, ry, z, c) => {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + i / n * Math.PI, b = -Math.PI / 2 + (i + 1) / n * Math.PI;
      cuad([cx - rx * Math.cos(a), cy + ry * Math.sin(a), z], [cx + rx * Math.cos(a), cy + ry * Math.sin(a), z],
           [cx + rx * Math.cos(b), cy + ry * Math.sin(b), z], [cx - rx * Math.cos(b), cy + ry * Math.sin(b), z], 'liso', c);
    }
  };
  disco(3.45, 5.42, 0.76, 0.26, sz - 0.02, 0x6fae5a);
  disco(3.45, 5.42, 0.72, 0.235, sz - 0.025, 0xf0f2f4);
  aviso('frente', 2.98, 3.92, 5.31, 5.53, sz - 0.03, 'All Care', { fondo: 0xf0f2f4, tinta: 0x27418f });
  aviso('frente', 2.75, 4.2, 5.71, 5.87, sz - 0.03, 'Farmacia - Droguería', { fondo: 0x2b4596, tinta: 0xffffff });
  aviso('frente', 4.55, 5.85, 5.54, 5.86, sz - 0.03, 'SANACIÓN', { fondo: 0x2b4596, tinta: 0xffffff });
  aviso('frente', 4.72, 6.42, 5.18, 5.51, sz - 0.03, 'VIBRACIONAL', { fondo: 0x2b4596, tinta: 0xffffff });
  disco(7.12, 5.52, 0.33, 0.33, sz - 0.02, 0x4f9a94);
  disco(7.12, 5.52, 0.29, 0.29, sz - 0.025, 0x27407f);
  pano('frente', 7.09, 7.15, 5.24, 5.8, sz - 0.03, 'liso', 0x8fd0b8);
  pano('frente', 6.92, 7.32, 5.62, 5.67, sz - 0.03, 'liso', 0x8fd0b8);
  pano('frente', 6.98, 7.26, 5.44, 5.48, sz - 0.03, 'liso', 0x8fd0b8);

  // ---------- ground floor behind the railings ----------
  caja(0, W, 0, 0.1, 0, F, 'concreto', 0x77756f);
  ventana('frente', 0.35, 1.3, 0.1, 2.55, P, m(0x2c3135, 1, 1));
  ventana('frente', 1.6, 3.6, 0.95, 2.55, P, m(VID, 3, 1));
  caja(1.55, 3.65, 0.87, 0.95, F - 0.08, F, 'concreto', 0x8b8177);
  ventana('frente', 3.95, 6.3, 0.1, 2.6, P, { vidrio: 0x4a555c, marco: 0xa9abab, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1 });
  // wine-coloured doors with glazed upper part
  caja(6.7, 9.8, 0.1, 2.65, F - 0.05, F, 'metal', VINO);
  rejilla(6.75, 9.75, 1.05, 2.55, 3, 1, (a0, a1, b0, b1) => {
    ventana('frente', a0, a1, b0, b1, F - 0.06, { vidrio: 0x4b4d52, marco: VINO, grosor: 0.06, saliente: 0.04 });
  }, { margenX: 0.03, margenY: 0.02 });
  rejilla(6.75, 9.75, 0.2, 1.0, 6, 1, (a0, a1, b0, b1) => {
    caja(a0, a1, b0, b1, F - 0.08, F - 0.05, 'metal', 0x4a292a);
  }, { margenX: 0.05, margenY: 0.05 });

  // terracotta planters
  for (const x of [3.75, 6.5, 9.6]) {
    const z = 0.85;
    caja(x - 0.17, x + 0.17, 0.1, 0.72, z - 0.17, z + 0.17, 'liso', 0xb06c48);
    caja(x - 0.2, x + 0.2, 0.68, 0.76, z - 0.2, z + 0.2, 'liso', 0xbd7850);
    cil(x, z, 0.14, 0.74, 1.15, 0.23, 'liso', 0x2f4a26);
    cil(x, z, 0.23, 1.15, 1.75, 0.04, 'liso', 0x39582c);
  }

  // ---------- blue corrugated canopy ----------
  const ye = 2.88, yw = 3.5, ze = -0.15;
  inclinado(0, W, ye, ze, yw, F, 'metal', AZUL);
  cuad([0, ye - 0.03, ze], [W, ye - 0.03, ze], [W, yw - 0.03, F], [0, yw - 0.03, F], 'metal', 0x37435c);
  const nr = 40, paso = W / nr;
  for (let i = 0; i < nr; i++) {
    const x = i * paso + 0.06, c = x + 0.05, d = x + 0.1;
    cuad([x, ye, ze], [c, ye + 0.05, ze], [c, yw + 0.05, F], [x, yw, F], 'metal', AZUL2);
    cuad([c, ye + 0.05, ze], [d, ye, ze], [d, yw, F], [c, yw + 0.05, F], 'metal', 0x335fae);
  }
  pano('frente', 0, W, ye - 0.05, ye + 0.01, ze, 'metal', 0x2f5296);
  caja(0, W, 2.72, 2.86, -0.1, 0.04, 'metal', NEG);
  for (const x of [0.03, 2.3, 4.65, 7.35, 9.97])
    cuad([x, 2.8, 0], [x, 2.88, 0], [x, 3.44, F], [x, 3.32, F], 'metal', NEG);

  // ---------- black front railings ----------
  const postes = [[0, 0.08], [2.27, 2.36], [4.6, 4.7], [7.3, 7.4], [9.92, 10]];
  for (const q of postes) caja(q[0], q[1], 0, 2.74, -0.05, 0.05, 'metal', NEG);
  const tramo = (a0, a1, techoY, n, paneles) => {
    caja(a0, a1, 0.06, 0.62, -0.02, 0.02, 'metal', NEG2);
    caja(a0, a1, 0.58, 0.65, -0.035, 0.035, 'metal', NEG);
    caja(a0, a1, 0.04, 0.1, -0.035, 0.035, 'metal', NEG);
    caja(a0, a1, techoY - 0.06, techoY, -0.03, 0.03, 'metal', NEG);
    rejilla(a0, a1, 0.12, 0.56, paneles, 1, (p0, p1, q0, q1) => {
      caja(p0, p1, q0, q1, -0.035, -0.02, 'metal', 0x343337);
      pano('frente', p0 + 0.05, p1 - 0.05, q0 + 0.05, q1 - 0.05, -0.04, 'metal', NEG);
    }, { margenX: 0.05, margenY: 0.04 });
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, 0.62, techoY - 0.03, -0.012, 0.012, 'metal', NEG);
    }
  };
  tramo(0.08, 2.27, 2.72, 17, 4);
  tramo(2.36, 3.05, 2.72, 6, 1);
  tramo(3.98, 4.6, 2.72, 5, 1);
  tramo(4.7, 7.3, 2.72, 20, 4);
  tramo(7.4, 9.92, 2.72, 19, 4);
  // pedestrian gate
  caja(3.05, 3.13, 0, 2.74, -0.05, 0.05, 'metal', NEG);
  caja(3.9, 3.98, 0, 2.74, -0.05, 0.05, 'metal', NEG);
  caja(3.13, 3.9, 2.34, 2.42, -0.045, 0.045, 'metal', NEG);
  tramo(3.13, 3.9, 2.34, 6, 2);
  for (let i = 1; i < 6; i++) {
    const x = 3.13 + 0.77 * i / 6;
    caja(x - 0.012, x + 0.012, 2.4, 2.74, -0.012, 0.012, 'metal', NEG);
  }
  caja(3.15, 3.24, 1.1, 1.28, -0.06, 0.03, 'metal', 0x77787a);

  // side returns of the enclosure; the left one carries greenery
  for (const x of [0, W - 0.04]) {
    caja(x, x + 0.04, 0.06, 0.62, 0.05, F, 'metal', NEG2);
    caja(x, x + 0.04, 2.66, 2.74, 0.05, F, 'metal', NEG);
    for (let i = 1; i < 9; i++) {
      const z = 0.05 + 1.2 * i / 9;
      caja(x + 0.008, x + 0.032, 0.6, 2.7, z - 0.012, z + 0.012, 'metal', NEG);
    }
  }
  caja(0.05, 0.13, 0.1, 2.6, 0.06, F, 'liso', 0x4d6b2f);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 11; j++) {
    const z = 0.1 + i * 0.19, y = 0.2 + j * 0.215;
    const c = (i * 3 + j * 5) % 4;
    const col = c === 0 ? 0x7f9d4a : c === 1 ? 0x35502a : c === 2 ? 0x668640 : 0x2b4224;
    pano('der', z, z + 0.15, y, y + 0.17, 0.14, 'liso', col);
    pano('izq', z, z + 0.15, y, y + 0.17, 0.045, 'liso', col);
  }

  // ---------- back facade (inferred) ----------
  for (const [a0, a1] of [[0.9, 2.7], [4.1, 5.9], [7.3, 9.1]])
    ventana('fondo', a0, a1, 3.8, 5.0, B, m(VID, 2, 1));
  ventana('fondo', 0.9, 2.7, 1.0, 2.3, B, m(VID, 2, 1));
  ventana('fondo', 7.3, 9.1, 1.0, 2.3, B, m(VID, 2, 1));
  caja(4.5, 5.5, 0, 2.2, B, B + 0.05, 'metal', 0x4a4340);
  caja(0, W, 2.95, 3.1, B, B + 0.04, 'concreto', 0x9c978c);
}
