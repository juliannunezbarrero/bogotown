export const medidas = { ancho: 8.1, fondo: 27.0, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe3e4e4, ROSA = 0xdccfca, PAR = 0xc3c5c4, VERDE = 0x4c5d50, ROJO = 0x7c2b2a;
  const TEJA = 0xb4504a, OSC = 0x25221f, MARCO = 0xe8e8e6, VID = 0x8f9aa3, PURP = 0x9c1f5c;
  const X0 = 0.25, X1 = 7.6;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 3.2, 3.2, 16.5, 'concreto', BL);
  caja(2.6, X1, 0, 3.2, 0.1, 3.2, 'concreto', BL);
  caja(X0, 0.45, 0, 3.2, 1.8, 3.2, 'concreto', BL);
  caja(X0, X1, 3.2, 5.6, 1.8, 16.5, 'concreto', BL);
  caja(1.9, X1, 3.2, 5.6, 0.1, 1.8, 'concreto', BL);
  caja(X0, 4.3, 0, 5.6, 16.5, 20, 'concreto', BL);

  // ---------- chamfered corner ----------
  const ux = 0.6965, uz = -0.7176, nx = -0.7176, nz = -0.6965, L = 2.369;
  const cp = (t, y, d) => [X0 + ux * t + nx * d, y, 1.8 + uz * t + nz * d];
  const ch = (t0, t1, y0, y1, d, m, c) => cuad(cp(t0, y0, d), cp(t1, y0, d), cp(t1, y1, d), cp(t0, y1, d), m, c);
  ch(0, L, 3.2, 5.6, 0, 'concreto', BL);
  ch(0, L, 2.9, 3.2, 0, 'liso', 0x4a4643);
  cuad([1.075, 5.6, 0.95], [1.9, 5.6, 0.1], [1.9, 5.6, 1.8], [X0, 5.6, 1.8], 'concreto', 0x9a9a97);
  cuad([X0, 3.2, 1.8], [1.9, 3.2, 0.1], [2.6, 3.2, 0.1], [2.6, 3.2, 1.8], 'liso', 0x8a8884);
  cuad([X0, 3.2, 1.8], [2.6, 3.2, 1.8], [2.6, 3.2, 3.2], [X0, 3.2, 3.2], 'liso', 0x8a8884);
  // corner window
  ch(0.05, L - 0.02, 3.75, 5.25, 0.02, 'liso', MARCO);
  const paneles = [[0.12, 0.82], [0.9, 1.55], [1.63, 2.29]];
  for (const q of paneles) {
    ch(q[0], q[1], 3.83, 5.17, 0.04, 'vidrio', VID);
    for (let t = q[0] + 0.12; t < q[1] - 0.04; t += 0.13) ch(t, t + 0.018, 3.83, 5.17, 0.055, 'liso', 0xd8d8d6);
  }
  ch(0, L, 3.68, 3.75, 0.06, 'liso', 0xb8b6b2);

  // ---------- open shop on the corner ----------
  pano('frente', 0.45, 2.6, 0, 3.2, 3.18, 'liso', OSC);
  pano('izq', 0.1, 3.2, 0, 3.2, 2.58, 'liso', 0x2e2825);
  const prod = [0xa32a22, 0x7a1f1c, 0xc58a3a, 0x5f7a35, 0xb8a58a, 0x8c2f25];
  rejilla(0.5, 2.55, 0.2, 2.6, 6, 6, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 3.15, 'liso', prod[(i * 2 + j * 5) % 6]);
  }, { margenX: 0.05, margenY: 0.06 });
  rejilla(1.2, 3.1, 0.2, 2.6, 5, 6, (a0, a1, y0, y1, i, j) => {
    pano('izq', a0, a1, y0, y1, 2.56, 'liso', prod[(i * 3 + j) % 6]);
  }, { margenX: 0.05, margenY: 0.06 });
  caja(0.7, 2.4, 3.08, 3.2, 2.2, 2.3, 'liso', 0xf4f6ff);
  // floor and yellow threshold
  cuad([X0, 0.04, 1.8], [1.9, 0.04, 0.1], [2.6, 0.04, 0.1], [2.6, 0.04, 1.8], 'liso', 0x8f9294);
  cuad([X0, 0.04, 1.8], [2.6, 0.04, 1.8], [2.6, 0.04, 3.2], [X0, 0.04, 3.2], 'liso', 0x8f9294);
  ch(0, L, 0, 0.1, 0.03, 'liso', 0xd9a52c);
  cuad(cp(0, 0.1, 0.03), cp(L, 0.1, 0.03), cp(L, 0.1, -0.15), cp(0, 0.1, -0.15), 'liso', 0xd9a52c);
  // ice cream freezers
  caja(0.55, 1.15, 0, 0.95, 1.9, 2.6, 'liso', 0xf0eeee);
  aviso('frente', 0.57, 1.13, 0.3, 0.85, 1.88, 'Crem Helado', { fondo: 0xc8202c, tinta: 0xffffff });
  caja(1.7, 2.4, 0, 0.95, 0.5, 1.05, 'liso', 0xf0eeee);
  aviso('frente', 1.72, 2.38, 0.3, 0.85, 0.48, 'Crem Helado', { fondo: 0xc8202c, tinta: 0xffffff });
  pano('frente', 1.7, 2.4, 0, 0.2, 0.485, 'liso', 0xb01c25);
  caja(1.85, 2.3, 0.95, 1.65, 0.6, 0.95, 'liso', 0xb08a5c);
  // yellow pillar
  caja(2.42, 2.62, 0, 3.2, 0.0, 0.2, 'liso', 0xd9a52c);

  // ---------- main facade: second floor ----------
  pano('frente', 1.9, 5.27, 3.2, 5.4, 0.09, 'concreto', ROSA);
  const barras = (cara, a0, a1, y0, y1, p, paso, col) => {
    const n = Math.max(1, Math.round((a1 - a0) / paso));
    for (let i = 1; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n;
      pano(cara, a - 0.01, a + 0.01, y0, y1, p, 'liso', col);
    }
  };
  ventana('frente', 1.96, 2.8, 3.8, 5.2, 0.08, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
  barras('frente', 2.03, 2.73, 3.87, 5.13, 0.03, 0.12, 0xdadad8);
  ventana('frente', 3.4, 5.02, 4.05, 5.2, 0.08, { vidrio: 0xa4abb0, marco: MARCO, nx: 1, ny: 1 });
  for (const a of [3.68, 4.7]) caja(a, a + 0.06, 4.1, 5.15, 0.0, 0.1, 'liso', MARCO);
  barras('frente', 3.47, 4.95, 4.12, 5.13, 0.03, 0.12, 0xc9c9c7);
  ventana('frente', 5.52, 7.2, 4.05, 5.2, 0.08, { vidrio: 0xa9b0b4, marco: MARCO, nx: 1, ny: 1 });
  for (const a of [5.74, 6.92]) caja(a, a + 0.06, 4.1, 5.15, 0.0, 0.1, 'liso', MARCO);
  barras('frente', 5.59, 5.74, 4.12, 5.13, 0.03, 0.05, 0x3a3a3a);
  barras('frente', 6.98, 7.13, 4.12, 5.13, 0.03, 0.05, 0x3a3a3a);
  caja(3.35, 5.07, 3.98, 4.05, -0.02, 0.1, 'concreto', 0xc4bab5);
  caja(5.47, 7.25, 3.98, 4.05, -0.02, 0.1, 'concreto', 0xd0d0ce);
  // downpipes
  caja(2.98, 3.07, 3.4, 5.4, -0.02, 0.1, 'liso', 0xc98a78);
  caja(5.23, 5.32, 3.4, 5.4, -0.02, 0.1, 'liso', 0xc98a78);
  caja(7.5, 7.6, 3.1, 5.4, -0.02, 0.1, 'liso', ROJO);

  // ---------- eaves ----------
  caja(1.75, 5.27, 5.38, 5.62, -0.25, 0.12, 'liso', VERDE);
  caja(5.27, X1, 5.38, 5.62, -0.25, 0.12, 'liso', ROJO);
  caja(0, 0.3, 5.38, 5.62, 1.7, 20, 'liso', VERDE);
  cuad([0, 5.38, 1.7], [1.75, 5.38, -0.25], [1.75, 5.62, -0.25], [0, 5.62, 1.7], 'liso', VERDE);
  for (const y of [5.38, 5.62]) cuad([0, y, 1.7], [1.75, y, -0.25], [1.95, y, 0.12], [0.28, y, 1.82], 'liso', VERDE);

  // ---------- parapet ----------
  caja(0.12, 0.3, 5.6, 6.5, 1.8, 20, 'concreto', PAR);
  caja(0.1, 0.33, 6.5, 6.55, 1.8, 20, 'concreto', 0xa3a5a3);
  ch(0, L, 5.6, 6.52, 0.04, 'concreto', PAR);
  ch(0, L, 5.6, 6.52, -0.12, 'concreto', PAR);
  cuad(cp(0, 6.52, 0.05), cp(L, 6.52, 0.05), cp(L, 6.52, -0.13), cp(0, 6.52, -0.13), 'concreto', 0xa3a5a3);
  caja(1.88, 2.5, 5.6, 6.52, 0.05, 0.22, 'concreto', PAR);
  caja(0.3, 4.3, 5.6, 6.4, 19.85, 20, 'concreto', PAR);
  caja(4.15, 4.3, 5.6, 6.2, 16.5, 19.85, 'concreto', PAR);
  caja(4.3, X1, 5.6, 6.2, 16.35, 16.5, 'concreto', PAR);
  caja(7.45, X1, 5.6, 6.2, 4.2, 16.35, 'concreto', PAR);

  // ---------- glazed terrace storey ----------
  caja(2.5, 7.35, 5.6, 6.4, 0.12, 4.2, 'concreto', BL);
  caja(2.75, 7.3, 6.4, 7.45, 0.25, 4.15, 'liso', 0x8d9294);
  ventana('frente', 2.8, 5.3, 6.42, 7.42, 0.24, { vidrio: 0x9da3a5, marco: 0x77736c, nx: 6, ny: 1 });
  ventana('frente', 5.42, 7.28, 6.42, 7.42, 0.24, { vidrio: 0xb9cad3, marco: 0xd5d8d8, nx: 4, ny: 1 });
  ventana('der', 0.4, 4.0, 6.42, 7.42, 7.31, { vidrio: 0xb9cad3, marco: 0xd5d8d8, nx: 4, ny: 1 });
  ventana('izq', 0.5, 4.0, 6.42, 7.42, 2.74, { vidrio: 0x59636a, marco: 0x77736c, nx: 4, ny: 1 });
  caja(5.31, 5.41, 6.4, 7.5, 0.12, 0.3, 'metal', 0xc3c7c8);
  caja(2.5, 2.58, 6.4, 7.5, 0.12, 0.2, 'metal', 0xb0b4b5);
  caja(2.4, 7.45, 7.45, 7.55, 0.0, 4.3, 'metal', 0xb4b8b8);
  for (let i = 0; i < 16; i++) caja(2.45 + i * 0.31, 2.55 + i * 0.31, 7.55, 7.58, 0.05, 4.25, 'metal', 0x9ea3a4);
  caja(2.95, 4.75, 5.72, 6.42, 0.04, 0.13, 'liso', 0x1d2a1c);
  aviso('frente', 2.97, 4.73, 5.74, 6.4, 0.03, 'FRUVER FRESH MARKET', { fondo: 0x20331d, tinta: 0x9fd04a });

  // ---------- gabled roof behind the parapet ----------
  const G0 = 5.2, GM = 10, G1 = 15;
  caja(1.8, 7.45, 5.6, 6.2, G0, G1, 'concreto', BL);
  for (const x of [1.8, 7.45]) {
    cuad([x, 6.2, G0], [x, 6.2, GM], [x, 7.75, GM], [x, 6.25, G0], 'concreto', BL);
    cuad([x, 6.2, G1], [x, 6.2, GM], [x, 7.75, GM], [x, 6.25, G1], 'concreto', BL);
  }
  inclinado(1.7, 7.5, 6.22, G0 - 0.1, 7.8, GM, 'ladrillo', 0x7d5446);
  inclinado(1.7, 7.5, 7.8, GM, 6.22, G1 + 0.1, 'ladrillo', 0x7d5446);
  caja(1.65, 7.5, 7.72, 7.88, GM - 0.12, GM + 0.12, 'liso', 0x5d4338);

  // water tanks
  const tanque = (cx, cz, y0, y1, r0, r1) => {
    const P = (i, r, y) => { const a = i * Math.PI / 6; return [cx + r * Math.cos(a), y, cz + r * Math.sin(a)]; };
    for (let i = 0; i < 12; i++) {
      cuad(P(i, r0, y0), P(i + 1, r0, y0), P(i + 1, r1, y1), P(i, r1, y1), 'liso', 0x2b2d2f);
      cuad(P(i, r1 + 0.04, y1 - 0.12), P(i + 1, r1 + 0.04, y1 - 0.12), P(i + 1, r1 + 0.04, y1), P(i, r1 + 0.04, y1), 'liso', 0x3a3c3e);
    }
    for (let i = 0; i < 12; i += 2) cuad([cx, y1, cz], P(i, r1 + 0.04, y1), P(i + 1, r1 + 0.04, y1), P(i + 2, r1 + 0.04, y1), 'liso', 0x35373a);
  };
  caja(1.2, 2.3, 5.6, 6.35, 3.4, 4.5, 'concreto', PAR);
  tanque(1.75, 3.95, 6.35, 7.45, 0.42, 0.54);
  caja(2.5, 3.6, 5.6, 6.1, 18.5, 19.6, 'concreto', PAR);
  tanque(3.05, 19.05, 6.1, 7.2, 0.42, 0.54);

  // ---------- main facade: ground floor mural ----------
  const M0 = 2.64, M1 = 6.3;
  pano('frente', M0, M1, 0, 2.3, 0.085, 'liso', 0x6fa3cf);
  cuad([M0, 0.2, 0.075], [5.45, 0.2, 0.075], [5.45, 1.35, 0.075], [M0, 1.1, 0.075], 'liso', 0x4f8a3e);
  cuad([M0, 0.2, 0.07], [4.1, 0.2, 0.07], [4.1, 0.75, 0.07], [M0, 1.4, 0.07], 'liso', 0x3b7434);
  cuad([4.0, 0.2, 0.065], [5.45, 0.2, 0.065], [5.45, 1.0, 0.065], [4.0, 0.6, 0.065], 'liso', 0x6ba348);
  cuad([4.2, 0.2, 0.06], [4.45, 0.2, 0.06], [4.9, 0.8, 0.06], [4.8, 0.8, 0.06], 'liso', 0x8d93a0);
  pano('frente', 3.95, 4.4, 0.95, 1.3, 0.06, 'liso', 0xa82c2a);
  cuad([3.9, 1.3, 0.055], [4.45, 1.3, 0.055], [4.32, 1.52, 0.055], [4.03, 1.52, 0.055], 'liso', 0x5a4a48);
  pano('frente', 4.12, 4.23, 0.95, 1.18, 0.05, 'liso', 0xf0e8e0);
  pano('frente', 4.85, 5.1, 0.65, 0.8, 0.05, 'liso', 0xf2f2f2);
  pano('frente', 4.93, 5.01, 0.67, 0.8, 0.045, 'liso', 0x1c1c1c);
  pano('frente', 3.45, 3.52, 1.0, 1.3, 0.05, 'liso', 0x4a3524);
  pano('frente', 3.3, 3.67, 1.25, 1.6, 0.045, 'liso', 0x2b5a2c);
  aviso('frente', 2.75, 4.35, 1.95, 2.25, 0.05, 'FRUVER FRESH MARKET', { fondo: 0x6fa3cf, tinta: 0xd98a1e });
  aviso('frente', 2.75, 4.35, 1.68, 1.92, 0.05, 'FRUTAS, VERDURAS & CARNES FINAS', { fondo: 0x6fa3cf, tinta: 0x3a2a1a });
  aviso('frente', 4.5, 5.4, 2.02, 2.22, 0.05, '3923811', { fondo: 0x6fa3cf, tinta: 0x2a2a2a });
  pano('frente', 5.45, M1, 1.1, 2.3, 0.07, 'liso', 0x1b1918);
  pano('frente', 5.45, M1, 0.2, 1.1, 0.07, 'liso', 0x7e2b2a);
  cuad([5.65, 1.3, 0.06], [5.9, 1.3, 0.06], [6.1, 2.05, 0.06], [5.75, 2.0, 0.06], 'liso', 0xb9822f);
  pano('frente', 5.65, 6.1, 0.62, 0.88, 0.06, 'liso', 0xe6dcd6);
  for (const a of [5.68, 5.8, 5.96, 6.04]) pano('frente', a, a + 0.05, 0.42, 0.64, 0.06, 'liso', 0xe6dcd6);
  pano('frente', M0, M1, 0, 0.2, 0.06, 'concreto', 0x55504a);
  // ornamental grille above the mural
  ventana('frente', M0, M1, 2.32, 3.12, 0.08, { vidrio: 0x3b3835, marco: 0xe4dfd2, nx: 3, ny: 1 });
  barras('frente', M0 + 0.07, M1 - 0.07, 2.39, 3.05, 0.03, 0.11, 0xe4dfd2);
  for (let i = 0; i < 14; i++) {
    const a = M0 + 0.12 + i * 0.25;
    cuad([a, 2.72, 0.025], [a + 0.09, 2.6, 0.025], [a + 0.18, 2.72, 0.025], [a + 0.09, 2.84, 0.025], 'liso', 0xe4dfd2);
  }

  // garage bay with white gate
  caja(6.3, 6.48, 0, 3.15, -0.02, 0.12, 'concreto', BL);
  pano('frente', 6.48, 7.5, 0, 3.1, 0.085, 'liso', 0x35332f);
  caja(6.5, 7.48, 0.05, 2.45, 0.02, 0.1, 'metal', 0xe9e9e8);
  for (let i = 0; i < 9; i++) caja(6.53 + i * 0.107, 6.57 + i * 0.107, 0.1, 2.4, -0.01, 0.03, 'liso', 0xcfd0d0);
  caja(7.48, 7.6, 0, 3.1, 0, 0.12, 'concreto', BL);
  inclinado(6.4, X1, 2.8, -0.75, 3.15, 0.1, 'ladrillo', 0xa9523f);
  caja(6.4, X1, 2.72, 2.82, -0.78, -0.7, 'liso', 0xa9523f);
  caja(6.42, 6.48, 2.74, 2.82, -0.72, 0.1, 'liso', 0x6b6660);
  caja(7.52, 7.58, 2.74, 2.82, -0.72, 0.1, 'liso', 0x6b6660);

  // ---------- red corrugated canopy ----------
  inclinado(1.9, 6.4, 3.12, -0.9, 3.5, 0.1, 'metal', TEJA);
  inclinado(1.9, 6.4, 3.08, -0.9, 3.46, 0.1, 'liso', 0x8b3f3a);
  for (let i = 0; i < 30; i++) {
    const a = 1.92 + i * 0.15;
    inclinado(a, a + 0.06, 3.145, -0.92, 3.525, 0.09, 'liso', 0xc9675f);
  }
  caja(1.5, 6.4, 3.04, 3.12, -0.94, -0.88, 'liso', 0x93403a);
  cuad([1.5, 3.12, -0.9], [1.9, 3.12, -0.9], [1.9, 3.5, 0.1], [1.88, 3.5, 0.1], 'metal', TEJA);
  cuad([0.02, 3.12, 1.45], [1.5, 3.12, -0.9], [1.9, 3.5, 0.1], [X0, 3.5, 1.8], 'metal', TEJA);
  // purple signs
  caja(1.5, 3.25, 3.1, 3.72, -0.94, -0.88, 'liso', PURP);
  aviso('frente', 1.52, 2.62, 3.13, 3.7, -0.95, 'FRUVER FRESH MARKET', { fondo: PURP, tinta: 0xf3d14a });
  aviso('frente', 2.64, 3.23, 3.13, 3.7, -0.95, 'POSTOBÓN', { fondo: 0xb52a72, tinta: 0xffffff });
  cuad([0.02, 3.08, 1.45], [1.5, 3.08, -0.92], [1.5, 3.72, -0.92], [0.02, 3.72, 1.45], 'liso', PURP);
  aviso('izq', 1.9, 2.5, 3.3, 3.5, 0.23, 'CALLE 105', { fondo: 0x1f5a3c, tinta: 0xffffff });

  // ---------- left facade ----------
  // stone cladding
  caja(0.16, X0, 0, 3.0, 1.8, 7.7, 'concreto', 0x3b3936);
  const piedra = [0x6b6862, 0x57544f, 0x7a766e, 0x625d55, 0x4e4c49, 0x716b61];
  for (let j = 0; j < 9; j++) {
    let z = 1.82, k = 0;
    while (z < 7.6) {
      const w = 0.28 + ((k * 7 + j * 5) % 6) * 0.055;
      const e = Math.min(z + w, 7.69);
      const s = ((k * 3 + j * 2) % 4) * 0.018;
      const y = j * 0.33 + 0.02;
      if (e - z > 0.1) {
        cuad([0.1 + s, y + s, z + 0.03], [0.1 + s, y + 0.035 - s, e - 0.03], [0.1 + s, y + 0.29 - s, e - 0.05 - s], [0.1 + s, y + 0.27 + s, z + 0.02 + s], 'concreto', piedra[(k * 5 + j * 3) % 6]);
      }
      z = e + 0.005; k++;
      if (e >= 7.69) break;
    }
  }
  // narrow window
  ventana('izq', 6.3, 6.85, 3.85, 5.05, 0.24, { vidrio: 0x4c565c, marco: 0x8f8f8c, nx: 1, ny: 2 });
  caja(0.15, X0, 3.78, 3.85, 6.22, 6.93, 'concreto', 0x8d8b87);
  // floodlight and lanterns
  caja(0.08, X0, 4.25, 4.37, 3.0, 3.35, 'metal', 0x55585a);
  for (const z of [6.95, 12.4]) {
    caja(0.1, 0.21, 3.2, 3.45, z, z + 0.14, 'liso', 0x1d1d1d);
    caja(0.15, X0, 3.42, 3.5, z + 0.04, z + 0.1, 'liso', 0x1d1d1d);
  }
  // tall stairwell glazing with entrance
  ventana('izq', 7.85, 11.45, 2.3, 5.25, 0.24, { vidrio: 0x98a2ad, marco: 0xc9cbca, nx: 4, ny: 4 });
  ventana('izq', 7.85, 9.2, 0.15, 2.3, 0.24, { vidrio: 0x6d7880, marco: MARCO, nx: 3, ny: 3 });
  ventana('izq', 10.35, 11.45, 0.15, 2.3, 0.24, { vidrio: 0x6d7880, marco: MARCO, nx: 2, ny: 3 });
  caja(0.19, X0, 0.05, 2.3, 9.2, 10.35, 'liso', 0xd9dad8);
  ventana('izq', 9.35, 10.2, 1.0, 2.15, 0.185, { vidrio: 0x59646b, marco: MARCO, nx: 2, ny: 2 });
  barras('izq', 7.92, 9.13, 0.2, 2.25, 0.17, 0.13, 0xf0f0ee);
  caja(0.05, X0, 0, 0.12, 9.1, 10.45, 'concreto', 0x9c8a80);
  // floor ledge and windows of the far part
  caja(0.17, X0, 2.82, 2.95, 11.6, 20, 'concreto', 0xc9caca);
  ventana('izq', 13.8, 15.7, 3.85, 5.05, 0.24, { vidrio: VID, marco: 0xb9bbbb, nx: 3, ny: 1 });
  ventana('izq', 17.8, 19.5, 3.85, 5.05, 0.24, { vidrio: VID, marco: 0xb9bbbb, nx: 3, ny: 1 });
  barras('izq', 13.87, 15.63, 3.92, 4.98, 0.17, 0.16, 0xe0e0de);
  barras('izq', 17.87, 19.43, 3.92, 4.98, 0.17, 0.16, 0xe0e0de);
  ventana('izq', 13.7, 16.2, 2.0, 2.6, 0.24, { vidrio: 0x3f474b, marco: 0x8d8a84, nx: 4, ny: 1 });
  // small shop door and grilled window
  caja(0.18, X0, 0.15, 2.4, 16.75, 18.0, 'liso', MARCO);
  ventana('izq', 16.85, 17.9, 0.2, 2.35, 0.175, { vidrio: 0x3f484c, marco: MARCO, nx: 2, ny: 1 });
  barras('izq', 16.92, 17.83, 0.27, 2.28, 0.105, 0.12, 0xf2f2f0);
  caja(0.02, X0, 0, 0.15, 16.6, 18.15, 'concreto', 0x9a958d);
  ventana('izq', 18.3, 19.35, 0.95, 2.35, 0.24, { vidrio: 0x4a5358, marco: MARCO, nx: 5, ny: 7 });
  caja(0.19, X0, 1.2, 1.9, 19.5, 19.85, 'liso', 0xc9cac8);
  aviso('izq', 16.4, 17.6, 3.0, 3.5, 0.2, 'MODA Y ESTILO', { fondo: 0x4a4d4d, tinta: 0xe8e8e8 });

  // ---------- one-storey drugstore at the back of the side street ----------
  const D = 0.95;
  caja(2.0, 8.0, 0, 3.3, 20, 27, 'concreto', BL);
  caja(D, 2.0, 2.5, 3.3, 20, 27, 'concreto', BL);
  caja(D, 2.0, 0, 2.5, 20, 21.6, 'concreto', BL);
  caja(D, 2.0, 0, 2.5, 26.85, 27, 'concreto', BL);
  caja(D, 2.0, 0, 0.06, 21.6, 26.85, 'liso', 0xb6bfc4);
  caja(D, D + 0.12, 0, 2.5, 22.95, 23.07, 'liso', MARCO);
  pano('izq', 21.6, 26.85, 0.06, 2.5, 1.98, 'liso', 0x3c4a55);
  const med = [0xd9dde0, 0x6f9fc4, 0xe8e2c8, 0xb8544a, 0x7fae8a, 0xf0f0f0, 0x3f6fa8];
  rejilla(21.7, 26.0, 0.9, 2.4, 14, 5, (a0, a1, y0, y1, i, j) => {
    pano('izq', a0, a1, y0, y1, 1.95, 'liso', med[(i * 3 + j * 4) % 7]);
  }, { margenX: 0.03, margenY: 0.05 });
  // counters
  caja(1.55, 1.95, 0.06, 1.0, 23.2, 25.9, 'liso', 0x3c5fa0);
  ventana('izq', 23.25, 25.85, 0.3, 0.95, 1.54, { vidrio: 0xa9c3d2, marco: 0xe4e8ea, nx: 5, ny: 2 });
  // Coca-Cola fridge
  caja(1.05, 1.7, 0.06, 2.05, 26.1, 26.8, 'liso', 0xb5161b);
  aviso('izq', 26.15, 26.75, 0.7, 1.3, 1.03, 'Coca-Cola', { fondo: 0xc4161c, tinta: 0xffffff });
  // Popsy freezer with display
  caja(1.05, 1.7, 0.06, 0.95, 21.7, 22.9, 'liso', 0xf1efec);
  aviso('izq', 21.75, 22.85, 0.2, 0.9, 1.03, 'Popsy', { fondo: 0xf4efe8, tinta: 0xc4263a });
  ventana('izq', 21.72, 22.88, 0.95, 1.5, 1.1, { vidrio: 0xa5bcc8, marco: 0xd8dcde, nx: 2, ny: 1 });
  caja(1.12, 1.7, 0.95, 1.48, 21.75, 22.85, 'liso', 0x7c8a92);
  // white panel door with poster
  caja(D - 0.06, D, 0.05, 2.45, 20.3, 21.55, 'liso', 0xededeb);
  aviso('izq', 20.5, 21.4, 1.15, 2.4, D - 0.08, 'INYECTOLOGÍA', { fondo: 0x1f4f9c, tinta: 0xffffff });
  for (let i = 0; i < 3; i++) caja(D - 0.09, D - 0.05, 0.15, 0.95, 20.4 + i * 0.38, 20.68 + i * 0.38, 'liso', 0xe0e0de);
  // blue sign
  caja(D - 0.12, D + 0.1, 2.72, 3.6, 20.1, 26.95, 'liso', 0x1d4f9f);
  aviso('izq', 22.7, 26.0, 2.76, 3.56, D - 0.14, 'DROGUERÍA MANNÁZ', { fondo: 0x1d55a8, tinta: 0xffffff });
  aviso('izq', 20.15, 22.65, 2.76, 3.56, D - 0.14, '318 353 2297', { fondo: 0xe9f2ee, tinta: 0x1d55a8 });
  pano('izq', 26.35, 26.55, 2.85, 3.47, D - 0.15, 'liso', 0x5fb7e6);
  pano('izq', 26.14, 26.76, 3.06, 3.26, D - 0.155, 'liso', 0x7cc36a);
  // striped awning
  const nS = 26, zA = 20.1, dz = 6.85 / nS;
  for (let i = 0; i < nS; i++) {
    const a = zA + i * dz, b = a + dz, c = i % 2 ? 0xf1f3ec : 0x9cc474;
    cuad([D - 0.1, 2.75, a], [D - 0.1, 2.75, b], [0.05, 2.35, b], [0.05, 2.35, a], 'liso', c);
    cuad([0.05, 2.35, a], [0.05, 2.35, b], [0.05, 2.2, b], [0.05, 2.2, a], 'liso', i % 2 ? 0xdfe3d8 : 0x7fa85c);
  }
  // drugstore roof
  techo(D, 8.0, 20, 27, 3.32, 'concreto', 0x94938f);
  caja(7.85, 8.0, 3.3, 3.6, 20, 27, 'concreto', PAR);
  caja(D + 0.1, 7.85, 3.3, 3.6, 26.85, 27, 'concreto', PAR);

  // ---------- rear and patio windows ----------
  ventana('fondo', 1.2, 3.2, 4.1, 5.1, 20.01, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  ventana('fondo', 5.0, 7.0, 4.0, 5.1, 16.51, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  ventana('fondo', 5.0, 7.0, 1.0, 2.3, 16.51, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  ventana('der', 17.3, 19.0, 4.0, 5.1, 4.31, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
}
