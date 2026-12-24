export const medidas = { ancho: 13, fondo: 18, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13, D = 18, H = 7.4;
  const NEGRO = 0x232326, MARRON = 0x4b403e, GRAFITO = 0x2c2d31, PANEL = 0x484b50;
  const MARCO = 0x1b1c1f, VID = 0x46525a, VIDOSC = 0x252c32, BLANCO = 0xe9e9e7;
  const MURO = 0xa9a69f, LOSA = 0x85827c;
  const F = 0.1;      // shopfront plane
  const R = 1.3;      // recessed entrance plane
  const V = -1.2;     // front of the fascia
  const E0 = 5.9, E1 = 9.4; // entrance opening

  // ---------- main volumes ----------
  caja(0, W, 0, 6.6, R, D, 'concreto', MURO);
  caja(0, E0, 0, 5.3, F, R, 'liso', NEGRO);
  caja(E1, W, 0, 5.3, F, R, 'liso', NEGRO);
  caja(E0, E1, 3.3, 5.3, F, R, 'liso', NEGRO);
  caja(E0, E1, 0, 0.06, F, R, 'concreto', 0x77756f);

  // ---------- large projecting fascia ----------
  caja(0, 9.5, 5.3, H, V, R, 'liso', MARRON);
  caja(9.5, W, 5.3, H, V, R, 'liso', GRAFITO);
  caja(0, W, 5.3, 5.36, V - 0.03, V, 'metal', 0x19191b);
  caja(0, W, H - 0.05, H, V - 0.03, V, 'metal', 0x202023);
  for (const x of [1.9, 3.8, 5.7, 7.6]) {
    pano('frente', x - 0.008, x + 0.008, 5.36, H - 0.05, V - 0.006, 'liso', 0x423836);
  }
  pano('frente', 9.49, 9.52, 5.36, H - 0.05, V - 0.008, 'liso', 0x17171a);
  for (let x = 9.85; x < 12.95; x += 0.35) {
    pano('frente', x - 0.006, x + 0.006, 6.12, H - 0.05, V - 0.006, 'liso', 0x242529);
  }

  // ---------- fascia signs ----------
  aviso('frente', 0.8, 2.95, 6.25, 7.0, V - 0.02, 'Jeep', {fondo: MARRON, tinta: BLANCO});
  aviso('frente', 5.5, 7.95, 6.36, 6.94, V - 0.02, 'RAM', {fondo: MARRON, tinta: BLANCO});

  // Ram shield
  const escudo = (cx, cy, w, h, z, c) => {
    cuad([cx - w, cy + h * 0.85, z], [cx, cy + h, z], [cx, cy - h * 0.35, z], [cx - w, cy - h * 0.35, z], 'liso', c);
    cuad([cx, cy + h, z], [cx + w, cy + h * 0.85, z], [cx + w, cy - h * 0.35, z], [cx, cy - h * 0.35, z], 'liso', c);
    cuad([cx - w, cy - h * 0.35, z], [cx, cy - h * 0.35, z], [cx, cy - h, z], [cx - w * 0.6, cy - h * 0.75, z], 'liso', c);
    cuad([cx, cy - h * 0.35, z], [cx + w, cy - h * 0.35, z], [cx + w * 0.6, cy - h * 0.75, z], [cx, cy - h, z], 'liso', c);
  };
  const ex = 4.92, ey = 6.64;
  escudo(ex, ey, 0.41, 0.42, V - 0.015, BLANCO);
  escudo(ex, ey, 0.36, 0.37, V - 0.022, MARRON);
  const zl = V - 0.03;
  cuad([ex - 0.11, ey + 0.2, zl], [ex + 0.11, ey + 0.2, zl], [ex + 0.06, ey - 0.25, zl], [ex - 0.06, ey - 0.25, zl], 'liso', BLANCO);
  for (const s of [-1, 1]) {
    const q = (a, b, c, d) => cuad([ex + s * a[0], ey + a[1], zl], [ex + s * b[0], ey + b[1], zl], [ex + s * c[0], ey + c[1], zl], [ex + s * d[0], ey + d[1], zl], 'liso', BLANCO);
    q([0.09, 0.22], [0.24, 0.22], [0.22, 0.13], [0.09, 0.12]);
    q([0.24, 0.22], [0.32, 0.08], [0.24, 0.06], [0.2, 0.13]);
    q([0.32, 0.08], [0.27, -0.1], [0.21, -0.05], [0.24, 0.06]);
    q([0.27, -0.1], [0.14, -0.09], [0.15, -0.03], [0.21, -0.05]);
  }

  // Dealer name panel
  caja(9.7, W, 5.38, 6.1, V - 0.1, V, 'liso', PANEL);
  aviso('frente', 9.8, 12.92, 5.5, 5.98, V - 0.115, 'AUTOMOTORES EUROPA', {fondo: PANEL, tinta: BLANCO});

  // Recessed soffit lights
  for (const x of [1.0, 2.8, 3.1, 5.6, 5.9, 8.4, 8.7, 11.2, 11.5]) {
    cuad([x - 0.07, 5.285, -0.6], [x + 0.07, 5.285, -0.6], [x + 0.07, 5.285, -0.46], [x - 0.07, 5.285, -0.46], 'liso', 0xfff0cf);
  }

  // ---------- columns and shopfront structure ----------
  caja(0.7, 1.4, 0, 5.3, -0.12, F, 'liso', 0x2f3033);
  caja(12.58, W, 0, 5.3, -0.12, F, 'liso', NEGRO);
  caja(1.4, 12.58, 3.27, 3.45, -0.02, F, 'metal', MARCO);
  caja(1.4, 12.58, 4.88, 5.02, -0.02, F, 'metal', MARCO);
  for (const x of [4.2, 7.05, 9.8]) {
    caja(x - 0.06, x + 0.06, 3.45, 4.88, -0.03, F, 'metal', MARCO);
  }
  caja(4.14, 4.26, 0, 3.27, -0.03, F, 'metal', MARCO);
  caja(9.74, 9.86, 0, 3.27, -0.03, F, 'metal', MARCO);

  // Glass strip left of the wide column
  ventana('frente', 0, 0.7, 0.12, 3.2, F, {vidrio: 0x66757c, marco: 0x55585b, grosor: 0.05, ny: 2});
  ventana('frente', 0, 0.7, 3.25, 4.95, F, {vidrio: 0x66757c, marco: 0x55585b, grosor: 0.05});

  // Four upper glass bays
  const bahias = [[1.4, 4.14], [4.26, 6.99], [7.11, 9.74], [9.86, 12.58]];
  for (const [a, b] of bahias) {
    ventana('frente', a, b, 3.45, 4.88, F, {vidrio: VID, marco: MARCO, grosor: 0.05});
  }

  // Vinyl lettering on the upper glass
  const VT = 0x50595e, zv = F - 0.075;
  aviso('frente', 4.65, 6.45, 4.22, 4.7, zv, 'COTIZA', {fondo: VT, tinta: 0xffffff});
  aviso('frente', 4.35, 6.9, 3.72, 4.2, zv, 'NUESTROS', {fondo: VT, tinta: 0xffffff});
  aviso('frente', 7.18, 9.67, 3.94, 4.42, zv, 'ELÉCTRICOS', {fondo: VT, tinta: 0xffffff});
  pano('frente', 7.2, 9.65, 4.57, 4.6, zv, 'liso', BLANCO);
  pano('frente', 7.6, 9.3, 4.49, 4.51, zv, 'liso', BLANCO);
  pano('frente', 7.2, 9.65, 3.72, 3.75, zv, 'liso', BLANCO);
  pano('frente', 7.6, 9.3, 3.82, 3.84, zv, 'liso', BLANCO);

  // Ground floor glazing
  ventana('frente', 1.4, 4.14, 0.12, 3.27, F, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2});
  ventana('frente', 4.26, E0, 0.12, 3.27, F, {vidrio: VID, marco: MARCO, grosor: 0.06});
  ventana('frente', E1, 9.74, 0.12, 3.27, F, {vidrio: VID, marco: MARCO, grosor: 0.04});
  ventana('frente', 9.86, 11.55, 0.12, 3.27, F, {vidrio: VID, marco: MARCO, grosor: 0.06});
  ventana('frente', 11.55, 12.58, 0.12, 3.27, F, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: 2});

  // Recessed entrance
  caja(E0 - 0.05, E0 + 0.06, 0, 3.3, -0.03, F + 0.02, 'metal', 0x3a3c40);
  caja(E1 - 0.06, E1 + 0.05, 0, 3.3, -0.03, F + 0.02, 'metal', 0x3a3c40);
  ventana('frente', E0, E1, 2.5, 3.3, R, {vidrio: VIDOSC, marco: MARCO, grosor: 0.06, nx: 2});
  ventana('frente', E0, E1, 0.06, 2.5, R, {vidrio: VIDOSC, marco: MARCO, grosor: 0.06, nx: 4});
  for (const x of [7.5, 7.8]) {
    caja(x - 0.02, x + 0.02, 0.9, 1.6, R - 0.1, R, 'metal', 0xb5b8ba);
  }
  pano('izq', F, R, 0.06, 3.3, E1 - 0.01, 'vidrio', VIDOSC);
  pano('der', F, R, 0.06, 3.3, E0 + 0.01, 'vidrio', VIDOSC);
  techo(6.2, 8.4, 0.3, 1.1, 0.07, 'liso', 0x1e1e20);

  // ---------- roof ----------
  const P = 6.95;
  caja(0, 0.18, 6.6, P, R, D, 'concreto', MURO);
  caja(W - 0.18, W, 6.6, P, R, D, 'concreto', MURO);
  caja(0.18, W - 0.18, 6.6, P, D - 0.18, D, 'concreto', MURO);
  techo(0.18, W - 0.18, R, D - 0.18, 6.62, 'concreto', LOSA);
  // Low-pitched metal deck with ribs and skylights
  const z0 = R + 0.05, z1 = D - 0.4;
  inclinado(0.3, W - 0.3, 6.88, z0, 6.65, z1, 'metal', 0x92979a);
  for (let x = 0.8; x < W - 0.4; x += 0.95) {
    inclinado(x - 0.03, x + 0.03, 6.905, z0, 6.675, z1, 'metal', 0x777c80);
  }
  for (const x of [2.2, 6.0, 9.8]) {
    inclinado(x, x + 0.8, 6.86, 4.4, 6.75, 12, 'vidrio', 0xb4c3c8);
  }
  caja(10.9, 12, 6.6, 7.3, 13.5, 14.6, 'metal', 0xb3b5b4);

  // ---------- sides: party walls ----------
  for (const z of [5.5, 9.7, 13.9]) {
    pano('izq', z - 0.02, z + 0.02, 0, P, -0.0 + 0, 'concreto', 0x8f8c86);
    pano('der', z - 0.02, z + 0.02, 0, P, W, 'concreto', 0x8f8c86);
  }

  // ---------- back ----------
  rejilla(0.8, 12.2, 3.9, 5.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: VID, marco: 0x55585b, saliente: 0, nx: 3});
  }, {margenX: 0.3, margenY: 0.1});
  pano('fondo', 1.4, 4.8, 0, 3.1, D, 'metal', 0x74787b);
  for (let y = 0.3; y < 3.1; y += 0.3) {
    pano('fondo', 1.4, 4.8, y, y + 0.03, D, 'metal', 0x5b5f62);
  }
  pano('fondo', 9.6, 10.6, 0, 2.2, D, 'metal', 0x4a4d50);
}
