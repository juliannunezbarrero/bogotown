export const medidas = { ancho: 19.0, fondo: 20.8, alto: 20.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x8c7b62, CON2 = 0x7b6d59, CONO = 0x6b6152, GRIS = 0x9b9087;
  const LAD = 0xc09468, LADO = 0xa9774c, VID = 0x5d6b78, MAR = 0x25262a;
  const GAR = 0x4a2a26, GAR2 = 0x3b201e, OSC = 0x303136;
  const W = 19, ZF = 20.6, ZT = 6, TOP = 16.9;

  // ---------- PODIUM ----------
  caja(0, 6.6, 0, 5.5, 0, ZT, 'concreto', CON);
  // entrance porch: high lintel, then lower lintel, brick walls inside
  caja(6.6, 11.3, 4.0, 5.5, 0, ZT, 'concreto', CON);
  caja(11.3, 15.4, 2.5, 5.5, 0, ZT, 'concreto', CON);
  caja(15.4, W, 2.5, 5.5, 0, ZT, 'concreto', CON2);
  caja(15.38, 15.42, 2.5, 5.5, -0.01, 0.05, 'liso', 0x3d372e);
  caja(6.6, 12.9, 0, 4.0, 5.0, ZT, 'ladrillo', LAD);
  pano('der', 0.3, 5.0, 0, 4.0, 6.62, 'ladrillo', LAD);
  caja(12.5, 12.9, 0, 2.5, 0.15, 5.0, 'ladrillo', LAD);
  caja(10.6, 12.5, 0, 2.6, 3.4, 5.0, 'ladrillo', LADO);
  // entrance door
  ventana('frente', 7.2, 9.2, 0.1, 2.5, 4.98, {vidrio: 0x3c4348, marco: 0x3a2a20, nx: 2});
  pano('frente', 6.65, 10.6, 2.75, 2.95, 4.97, 'concreto', CONO);
  // planters
  caja(9.5, 12.5, 0, 0.8, 2.5, 3.4, 'ladrillo', LAD);
  caja(9.6, 12.4, 0.8, 1.05, 2.6, 3.3, 'liso', 0x3f5a2c);
  for (let i = 0; i < 9; i++) {
    const x = 9.7 + i * 0.3;
    caja(x, x + 0.12, 1.0, 1.15, 2.65 + (i % 3) * 0.18, 2.8 + (i % 3) * 0.18, 'liso', i % 2 ? 0xb43a4c : 0xc9707c);
  }
  // garages
  caja(12.9, W, 0, 2.5, 0.5, ZT, 'liso', GAR);
  caja(15.9, 16.5, 0.5, 2.5, 0.05, 0.5, 'ladrillo', LAD);
  caja(15.88, 16.52, 0, 0.5, 0.03, 0.5, 'concreto', CONO);
  caja(18.75, W, 0, 2.5, 0.05, 0.5, 'ladrillo', LAD);
  rejilla(13.05, 15.8, 0.1, 2.4, 2, 5, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.46, 0.5, 'liso', GAR2);
    caja(a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, 0.43, 0.46, 'liso', GAR);
  }, {margenX: 0.1, margenY: 0.07});
  caja(12.9, 13.0, 0, 2.5, 0.4, 0.5, 'liso', GAR2);
  caja(16.5, 16.62, 0, 2.5, 0.38, 0.5, 'liso', GAR2);
  caja(17.0, 17.04, 0, 2.5, 0.46, 0.5, 'liso', GAR2);
  for (let i = 1; i < 5; i++) caja(17.04, 18.75, i * 0.5, i * 0.5 + 0.025, 0.47, 0.5, 'liso', GAR2);
  aviso('frente', 17.75, 18.15, 1.65, 2.2, 0.44, 'GARAJE P', {fondo: 0xe9e7e2, tinta: 0xa3262a});

  // house number 84-30 in thin metal bars
  const seg = {
    '8': [1, 1, 1, 1, 1, 1, 1], '4': [0, 1, 1, 0, 0, 1, 1],
    '3': [1, 1, 1, 1, 0, 0, 1], '0': [1, 1, 1, 1, 1, 1, 0], '-': [0, 0, 0, 0, 0, 0, 1]
  };
  const num = ['8', '4', '-', '3', '0'];
  for (let i = 0; i < 5; i++) {
    const x = 3.8 + i * 0.5, y = 2.4, w = 0.3, h = 1.0, t = 0.045, s = seg[num[i]];
    const b = (a, c, d, e) => caja(a, c, d, e, -0.07, 0, 'metal', 0x2a2d2e);
    if (s[0]) b(x, x + w, y + h - t, y + h);
    if (s[1]) b(x + w - t, x + w, y + h / 2, y + h);
    if (s[2]) b(x + w - t, x + w, y, y + h / 2);
    if (s[3]) b(x, x + w, y, y + t);
    if (s[4]) b(x, x + t, y, y + h / 2);
    if (s[5]) b(x, x + t, y + h / 2, y + h);
    if (s[6]) b(x, x + w, y + h / 2 - t / 2, y + h / 2 + t / 2);
  }
  // podium terrace and coping
  techo(0.3, W - 0.3, 0.3, 5.0, 5.51, 'concreto', 0x85796a);
  caja(0, W, 5.5, 5.62, 0, 0.3, 'concreto', CONO);
  caja(0, 0.25, 5.5, 5.62, 0.3, 5.0, 'concreto', CONO);
  caja(W - 0.25, W, 5.5, 5.62, 0.3, 5.0, 'concreto', CONO);

  // ---------- MAIN BODY ----------
  caja(0, W, 0, TOP, ZT, ZF, 'concreto', CON);

  // vertical concrete ends
  caja(0, 1.4, 5.5, 18.2, 5, ZT, 'concreto', CON);
  caja(17.6, 18.1, 5.5, 18.7, 5, ZT, 'concreto', CON);

  let prev = 5.5;
  for (let k = 0; k < 4; k++) {
    const F = 5.6 + k * 2.8;
    // brick spandrel, recessed behind the concrete and in front of the glass
    caja(1.4, 17.6, Math.max(5.5, F - 0.3), F + 0.9, 5.45, ZT, 'ladrillo', LAD);
    caja(1.4, 3.9, F + 0.9, F + 1.5, 5.45, ZT, 'ladrillo', LAD);
    caja(15.9, 17.6, F + 0.9, F + 1.5, 5.45, ZT, 'ladrillo', LAD);
    // stepped concrete blocks, left and right
    caja(1.4, 3.9, F + 1.5, F + 2.5, 5, ZT, 'concreto', CON);
    caja(1.4, 2.6, F + 0.7, F + 1.5, 5, 5.45, 'concreto', CON);
    caja(15.9, 17.6, F + 1.5, F + 2.5, 5, ZT, 'concreto', CON);
    caja(16.7, 17.6, F + 0.7, F + 1.5, 5, 5.45, 'concreto', CON);
    // small lamps beneath the steps
    caja(3.15, 3.3, F + 1.38, F + 1.5, 5.25, 5.45, 'liso', 0x33271f);
    caja(16.2, 16.35, F + 1.38, F + 1.5, 5.25, 5.45, 'liso', 0x33271f);
    // strip glazing: four bays, narrow sashes flanking a wide pane
    pano('frente', 3.9, 15.9, F + 0.9, F + 2.5, 5.98, 'liso', OSC);
    for (let i = 0; i < 4; i++) {
      const a = 3.9 + i * 3.0 + (i ? 0.17 : 0.02);
      const b = 3.9 + (i + 1) * 3.0 - (i < 3 ? 0.17 : 0.02);
      const L = b - a, y0 = F + 0.92, y1 = F + 2.42;
      const o = {vidrio: VID, marco: MAR, grosor: 0.05};
      ventana('frente', a, a + L * 0.27, y0, y1, 5.96, {...o, nx: 2});
      ventana('frente', a + L * 0.27, a + L * 0.73, y0, y1, 5.96, {...o, vidrio: (i + k) % 3 ? VID : 0x7c8488});
      ventana('frente', a + L * 0.73, b, y0, y1, 5.96, {...o, nx: 2});
    }
    // deep small openings at the right end
    caja(18.1, W, prev, F + 1.1, 5, ZT, 'concreto', CON);
    pano('frente', 18.1, W, F + 1.1, F + 1.45, 5.9, 'ladrillo', LADO);
    ventana('frente', 18.12, W - 0.06, F + 1.45, F + 2.1, 5.94, {vidrio: 0x3f4850, marco: MAR});
    prev = F + 2.1;
  }
  caja(18.1, W, prev, 18.7, 5, ZT, 'concreto', CON);

  // ---------- TOP BALCONY ----------
  caja(1.4, 17.6, 16.5, TOP, 5.45, ZT, 'ladrillo', LAD);
  caja(1.4, 2.6, TOP, 18.2, 5, ZT, 'concreto', CON);
  caja(2.6, 17.0, TOP, 18.2, 3.9, ZT, 'concreto', GRIS);
  caja(17.0, 17.6, TOP, 18.7, 5, ZT, 'concreto', CON);
  caja(2.6, 17.0, 18.2, 18.25, 3.9, 4.15, 'concreto', 0xaba196);

  // ---------- ROOF ----------
  techo(0.2, W - 0.2, ZT, ZF - 0.2, TOP + 0.01, 'concreto', 0x7d766c);
  caja(0, W, TOP, 17.6, ZF - 0.2, ZF, 'concreto', CON);
  caja(0, 0.2, TOP, 17.6, 14, ZF - 0.2, 'concreto', CON);
  // right concrete mass
  caja(16.4, W, TOP, 18.7, ZT, 14, 'concreto', CON);
  caja(W - 0.2, W, TOP, 17.6, 14, ZF - 0.2, 'concreto', CON);
  baranda('frente', 17.0, W, 18.7, 5.1, {alto: 0.7, color: MAR, cada: 0.6});
  baranda('der', 5.1, 14, 18.7, W - 0.06, {alto: 0.7, color: MAR, cada: 1.0});
  // glazed penthouse on the left
  caja(0.2, 11, TOP, 19.8, ZT, 14, 'liso', 0x55534f);
  caja(0.2, 11, 19.8, 20.6, 8.5, 14, 'liso', 0x55534f);
  for (let i = 0; i < 6; i++) {
    const a = 0.25 + i * 1.785;
    ventana('frente', a, a + 1.75, 18.2, 19.8, 5.98, {vidrio: 0x66757f, marco: MAR, nx: i % 2 ? 2 : 1});
  }
  inclinado(0.2, 11, 19.82, 5.9, 20.65, 8.5, 'vidrio', 0x56636c);
  cuad([0.2, 19.8, 5.98], [0.2, 19.8, 8.5], [0.2, 20.63, 8.5], [0.2, 19.84, 5.98], 'vidrio', 0x56636c);
  cuad([11, 19.8, 5.98], [11, 19.8, 8.5], [11, 20.63, 8.5], [11, 19.84, 5.98], 'vidrio', 0x56636c);
  caja(0.1, 11.1, 19.76, 19.9, 5.5, 6.0, 'metal', MAR);
  for (let i = 0; i <= 6; i++) {
    const x = 0.2 + i * 1.785;
    cuad([x, 19.88, 5.9], [x + 0.08, 19.88, 5.9], [x + 0.08, 20.7, 8.5], [x, 20.7, 8.5], 'metal', MAR);
  }
  caja(0.1, 11.1, 20.6, 20.75, 8.4, 14.1, 'metal', MAR);
  for (let i = 0; i < 3; i++) {
    ventana('der', 6.5 + i * 2.4, 8.5 + i * 2.4, 17.3, 19.5, 11.02, {vidrio: 0x66757f, marco: MAR, nx: 2});
  }
  // set-back rooftop room and terrace railing
  caja(11, 16.4, TOP, 19.5, 10, 14, 'concreto', CON);
  ventana('frente', 11.5, 15.9, 17.1, 19.1, 9.98, {vidrio: VID, marco: MAR, nx: 4});
  baranda('frente', 11, 16.95, 18.2, 3.98, {alto: 0.95, color: 0x77787a, cada: 0.9});
  baranda('der', 3.98, 5.0, 18.2, 16.94, {alto: 0.95, color: 0x77787a, cada: 0.9});
  // stair / lift core
  caja(8, 12, TOP, 19.9, 14, 17.5, 'ladrillo', LADO);

  // ---------- BACK (inferred) ----------
  for (let k = 0; k < 6; k++) {
    const F = k * 2.8;
    if (k > 0) caja(1.4, 17.6, F - 0.3, F + 0.9, ZF, ZF + 0.12, 'ladrillo', LAD);
    for (let i = 0; i < 5; i++) {
      const a = 1.7 + i * 3.2;
      ventana('fondo', a, a + 2.8, F + 0.95, F + 2.4, ZF + 0.02, {vidrio: VID, marco: MAR, nx: 3});
    }
  }

  // ---------- SIDES: party walls with slab joints and a few small windows ----------
  for (let k = 1; k < 6; k++) {
    const F = k * 2.8;
    pano('izq', ZT, ZF, F - 0.04, F + 0.02, -0.0, 'liso', CONO);
    pano('der', ZT, ZF, F - 0.04, F + 0.02, W, 'liso', CONO);
    if (k > 1) {
      for (let i = 0; i < 2; i++) {
        const z = 10 + i * 5;
        ventana('izq', z, z + 1.2, F + 1.0, F + 2.2, 0.06, {vidrio: VID, marco: MAR, nx: 2});
        ventana('der', z, z + 1.2, F + 1.0, F + 2.2, W - 0.06, {vidrio: VID, marco: MAR, nx: 2});
      }
    }
  }
}
