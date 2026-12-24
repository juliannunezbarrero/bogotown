export const medidas = { ancho: 20.2, fondo: 38.6, alto: 20.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xcbb898, LAD = 0x8f765a, LADCLARO = 0xb3a896, LADROJO = 0x8a5a43;
  const OSC = 0x2d2729, MARRON = 0x4b3431, NEGRO = 0x1c1b1d, BLANCO = 0xe6e5e1;
  const VC = 0xbcc6cb, VM = 0x8b979f, VO = 0x55616b, MARCO = 0x1f2224;
  const X0 = 4.4, X1 = 20.0, ZM = 24, ZB = 38.4;
  const F = n => 3.2 + 2.9 * n;
  // box with a visible underside, for projecting pieces
  const barra = (x0, x1, y0, y1, z0, z1, m, c) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  };
  const v = (cara, a0, a1, y0, y1, p, vidrio, nx, ny) =>
    ventana(cara, a0, a1, y0, y1, p, { vidrio, marco: MARCO, nx: nx || 1, ny: ny || 1 });

  // ---------- MASSING ----------
  caja(X0, X1, 3.2, 17.7, 0, ZM, 'liso', CREMA);
  caja(X0, X1, 3.2, 15.3, ZM, ZB, 'ladrillo', 0x86705d);
  caja(X0, X1, 0, 3.2, 6, ZB, 'liso', 0xb5a68c);
  caja(4.1, X0, 3.0, 18.3, 5, ZM, 'ladrillo', LADCLARO);
  caja(0, X0, 0, 3.0, 0.9, ZB, 'ladrillo', LAD);
  techo(0.05, 4.05, 1, 38.3, 3.02, 'concreto', 0x8b8983);
  // overhang soffit
  barra(X0, X1, 2.98, 3.2, -0.1, 6, 'liso', 0xd6d2c8);

  // ---------- GARAGE, LEFT ----------
  caja(0, 0.55, 0, 4.3, 0.45, 0.9, 'ladrillo', LAD);
  barra(0.55, X0, 2.75, 4.3, 0.45, 0.9, 'ladrillo', LAD);
  caja(0, X0, 4.3, 4.38, 0.4, 0.95, 'ladrillo', 0x7a6049);
  pano('frente', 0.55, X0, 0, 2.75, 0.88, 'metal', NEGRO);
  for (let i = 0; i < 17; i++) {
    const y = 0.1 + i * 0.155;
    caja(0.6, 4.35, y, y + 0.08, 0.78, 0.88, 'metal', 0x383231);
  }
  [0.55, 2.4, 4.3].forEach(x => caja(x, x + 0.09, 0, 2.75, 0.72, 0.88, 'metal', NEGRO));
  pano('frente', 2.85, 3.1, 1.5, 1.9, 0.7, 'liso', 0xd8bd35);
  caja(2.84, 3.11, 1.49, 1.91, 0.71, 0.79, 'liso', 0xb89d25);
  baranda('izq', 1, 22, 3.0, 0.12, { alto: 1.7, color: NEGRO, cada: 0.4 });

  // ---------- GROUND FLOOR ----------
  caja(X0, 5.1, 0, 2.98, 0.1, 0.9, 'liso', OSC);
  pano('der', 0.9, 6, 0, 2.98, 4.42, 'liso', 0x353033);
  // vehicle access and beige back wall
  v('frente', 6.0, 7.7, 1.35, 2.0, 6, 0x24282b);
  pano('frente', 8.6, 11.9, 0, 2.75, 5.96, 'metal', NEGRO);
  for (let i = 0; i < 13; i++) {
    const y = 0.12 + i * 0.2;
    caja(8.65, 11.85, y, y + 0.09, 5.88, 6, 'metal', 0x373231);
  }
  // lobby with white portal
  caja(12.0, 19.8, 0, 2.98, 0.9, 6, 'liso', 0xcfccc5);
  pano('frente', 12.1, 19.7, 2.66, 2.96, 0.87, 'vidrio', 0x39424a);
  caja(11.9, 12.6, 0, 2.65, 0.2, 0.9, 'liso', BLANCO);
  caja(19.1, 19.9, 0, 2.65, 0.2, 0.9, 'liso', BLANCO);
  barra(12.6, 19.1, 2.3, 2.65, 0.2, 0.9, 'liso', BLANCO);
  caja(12.6, 19.1, 0, 0.6, 0.2, 0.9, 'liso', BLANCO);
  v('frente', 12.6, 19.1, 0.6, 2.3, 0.85, 0x3f4a50, 3, 1);
  pano('frente', 12.7, 19.0, 0.68, 1.0, 0.77, 'vidrio', 0xa3b0b2);
  v('izq', 1.6, 4.6, 0.1, 2.5, 12.0, 0x46525a, 2, 1);

  // ---------- FLOOR 1 ----------
  let f = F(0);
  v('frente', 4.45, 8.0, f + 0.3, f + 2.55, 0, 0x5f6263, 1, 1);
  v('frente', 8.0, 10.6, f + 1.0, f + 2.55, 0, VC);
  v('frente', 8.0, 10.6, f + 0.3, f + 1.0, 0, VC);
  v('frente', 10.6, 11.25, f + 0.3, f + 2.55, 0, VM);
  barra(X0, 8.8, 2.95, 4.45, -0.75, 0, 'ladrillo', LAD);
  // brown frame, right
  barra(11.3, 20.1, f + 2.5, f + 2.95, -0.7, 0, 'liso', OSC);
  barra(11.3, 20.1, 2.95, 3.4, -0.8, 0, 'liso', OSC);
  caja(11.3, 11.85, 3.4, f + 2.5, -0.7, 0, 'liso', OSC);
  caja(11.85, 14.4, 3.4, f + 2.5, -0.12, 0, 'liso', MARRON);
  v('frente', 12.6, 13.6, f + 1.0, f + 2.45, -0.12, VM);
  v('frente', 14.45, 19.9, f + 0.85, f + 2.45, 0, VC, 3, 1);
  v('frente', 14.45, 19.9, f + 0.22, f + 0.85, 0, VC, 3, 1);

  // ---------- FLOOR 2 ----------
  f = F(1);
  v('frente', 4.45, 10.9, f + 1.05, f + 2.65, 0, VC, 1, 1);
  v('frente', 4.45, 8.8, f + 0.4, f + 1.05, 0, VM);
  v('frente', 10.9, 11.6, f + 1.05, f + 2.65, 0, VM);
  caja(11.6, 14.4, f + 1.0, f + 2.7, -0.1, 0, 'liso', MARRON);
  v('frente', 14.45, 19.9, f + 1.05, f + 2.65, 0, VC, 2, 1);
  v('frente', 14.45, 19.9, f + 0.4, f + 1.05, 0, VM, 2, 1);

  // ---------- FLOOR 3 ----------
  f = F(2);
  v('frente', 4.45, 10.7, f + 1.1, f + 2.65, 0, 0xa9b0b3, 2, 1);
  v('frente', 4.45, 6.8, f + 0.45, f + 1.1, 0, VM);
  v('frente', 10.7, 12.6, f + 1.1, f + 2.65, 0, VM, 3, 1);
  caja(12.6, 14.4, f + 1.0, f + 2.65, -0.1, 0, 'liso', MARRON);
  v('frente', 14.45, 19.9, f + 1.1, f + 2.65, 0, VC, 2, 1);
  v('frente', 16.2, 19.9, f + 0.45, f + 1.1, 0, VM, 2, 1);
  barra(6.8, 16.2, f, f + 1.15, -0.4, 0, 'ladrillo', LAD);

  // ---------- FLOOR 4: wraparound dark frame ----------
  f = F(3);
  v('frente', 4.45, 7.7, f + 0.95, f + 2.6, 0, VC);
  v('frente', 7.7, 10.7, f + 0.95, f + 2.6, 0, VC);
  v('frente', 4.45, 7.7, f + 0.25, f + 0.95, 0, VC);
  v('frente', 7.7, 10.7, f + 0.25, f + 0.95, 0, VC);
  v('frente', 10.7, 11.2, f + 0.25, f + 2.6, 0, VM);
  caja(11.2, 14.2, f + 0.2, f + 2.6, -0.12, 0, 'liso', MARRON);
  v('frente', 11.4, 12.4, f + 0.95, f + 2.5, -0.12, VM, 2, 1);
  barra(3.75, 14.7, f - 0.25, f + 0.22, -0.65, 0, 'liso', OSC);
  barra(3.75, 14.7, f + 2.6, f + 3.05, -0.65, 0, 'liso', OSC);
  caja(14.2, 14.7, f + 0.22, f + 2.6, -0.65, 0, 'liso', OSC);
  barra(3.75, X0, f - 0.25, f + 0.22, 0, 5.4, 'liso', OSC);
  barra(3.75, X0, f + 2.6, f + 3.05, 0, 5.4, 'liso', OSC);
  caja(3.75, X0, f + 0.22, f + 2.6, 4.95, 5.4, 'liso', OSC);
  v('frente', 14.8, 19.9, f + 0.9, f + 2.5, 0, VM, 2, 1);
  barra(16.0, 20.1, f - 0.3, f + 0.95, -0.75, 0, 'ladrillo', LAD);

  // ---------- FLOOR 5 ----------
  f = F(4);
  v('frente', 4.45, 7.6, f + 0.95, f + 2.7, 0, VO);
  v('frente', 7.6, 10.8, f + 0.95, f + 2.7, 0, VO);
  v('frente', 4.45, 7.6, f + 0.2, f + 0.95, 0, VO);
  v('frente', 7.6, 10.8, f + 0.2, f + 0.95, 0, VO);
  v('frente', 10.8, 14.8, f + 1.15, f + 2.7, 0, VO);
  v('frente', 14.8, 19.9, f + 0.4, f + 2.7, 0, 0x46525e, 2, 1);
  barra(14.8, 20.05, f + 0.1, f + 0.4, -0.35, 0, 'liso', CREMA);
  baranda('frente', 14.85, 20.0, f + 0.4, -0.28, { alto: 0.75, color: MARCO, vidrio: 0x5d6b76 });

  // ---------- LEFT SIDE: glazed corner ----------
  for (let n = 0; n < 5; n++) {
    const y = F(n), c = n === 4 ? VM : (n === 0 ? 0x74787a : VC);
    v('izq', 0.06, 4.9, y + 1.0, y + 2.58, X0, c, 2, 1);
    v('izq', 0.06, 4.9, y + (n === 0 ? 0.1 : 0.4), y + 1.0, X0, c, 2, 1);
  }
  // pale brick wall with alternating openings
  for (let n = 0; n < 5; n++) {
    const y = F(n);
    if (n < 4) {
      v('izq', 6.2, 7.3, y + 0.9, y + 2.2, 4.1, VO);
      v('izq', 9.2, 11.6, y + 0.35, y + 2.45, 4.1, VC, 2, 1);
      v('izq', 13.2, 14.1, y + 0.9, y + 2.2, 4.1, VO);
      v('izq', 15.6, 16.5, y + 0.3, y + 2.4, 4.1, VM);
    } else {
      pano('izq', 7.0, 14.5, y + 1.3, y + 2.5, 4.07, 'metal', 0x5e5f64);
    }
    v('izq', 18.2, 21.8, y + 0.5, y + 2.45, 4.1, VC, 3, 1);
  }
  // rear body, left side
  for (let n = 0; n < 4; n++) {
    const y = F(n);
    v('izq', 25.4, 27.8, y + 0.5, y + 2.4, X0, VM, 2, 1);
    v('izq', 29.6, 30.6, y + 0.9, y + 2.3, X0, VO);
    v('izq', 32.4, 35.6, y + 0.5, y + 2.4, X0, VM, 2, 1);
  }
  caja(4.15, X0, 3.0, 15.5, 28.4, 28.9, 'ladrillo', 0x6d5847);
  caja(4.15, X0, 3.0, 15.5, 37.6, ZB, 'ladrillo', 0x6d5847);

  // ---------- RIGHT SIDE ----------
  caja(X1, 20.1, 0, 17.7, 4, ZM, 'ladrillo', LADCLARO);
  for (let n = 0; n < 5; n++) {
    const y = F(n);
    v('der', 0.8, 3.6, y + 0.95, y + 2.45, X1, VM, 2, 1);
    v('der', 8, 9.2, y + 0.9, y + 2.2, 20.1, VO);
    v('der', 14, 16, y + 0.9, y + 2.4, 20.1, VM, 2, 1);
    if (n < 4) {
      v('der', 27, 29, y + 0.9, y + 2.4, X1, VM, 2, 1);
      v('der', 33, 34.2, y + 0.9, y + 2.2, X1, VO);
    }
  }

  // ---------- BACK ----------
  rejilla(4.9, 19.5, 3.2, 14.8, 4, 4, (a0, a1, y0, y1, i, j) => {
    v('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.5, y0 + 2.45, ZB, VM, 2, 1);
  });
  v('fondo', 6, 9, 0.9, 2.4, ZB, VO, 2, 1);
  pano('fondo', 12, 13.2, 0, 2.3, 38.43, 'metal', OSC);
  v('fondo', 6, 11, F(4) + 0.8, F(4) + 2.5, ZM, VM, 3, 1);
  v('fondo', 13, 18, F(4) + 0.8, F(4) + 2.5, ZM, VM, 3, 1);

  // ---------- CROWN AND ROOF ----------
  barra(4.3, 20.1, 17.65, 18.0, -0.12, ZM, 'liso', CREMA);
  caja(4.3, 20.1, 18.0, 18.55, -0.12, ZM, 'ladrillo', LAD);
  techo(4.5, 19.9, 0.1, 23.8, 18.57, 'concreto', 0x9a958b);
  const vb = { alto: 1.0, color: 0xa9b8bc, vidrio: 0xb4c9cd };
  baranda('frente', 4.4, 20.0, 18.55, 0.02, vb);
  baranda('izq', 0.02, 23.8, 18.55, 4.42, vb);
  baranda('der', 0.02, 23.8, 18.55, 19.98, vb);
  baranda('fondo', 4.4, 20.0, 18.55, 23.85, vb);
  // stair and lift core, set back
  caja(10.5, 15.5, 18.55, 20.5, 14, 20, 'ladrillo', LADCLARO);
  caja(10.4, 15.6, 20.5, 20.6, 13.9, 20.1, 'concreto', 0x8f8b83);
  v('frente', 11.2, 13.2, 18.65, 20.3, 14, VO, 2, 1);
  // terrace planters
  caja(4.7, 5.4, 18.55, 19.05, 0.4, 3.0, 'concreto', 0x77706a);
  caja(4.7, 5.4, 18.55, 19.05, 9, 13, 'concreto', 0x77706a);
  // rear roof
  caja(X0, X1, 15.3, 15.7, 38.1, ZB, 'ladrillo', LADROJO);
  caja(X0, 4.7, 15.3, 15.7, ZM, 38.1, 'ladrillo', LADROJO);
  caja(19.7, X1, 15.3, 15.7, ZM, 38.1, 'ladrillo', LADROJO);
  techo(4.7, 19.7, ZM, 38.1, 15.33, 'concreto', 0x918d85);
  caja(8, 10, 15.3, 16.3, 29, 31, 'metal', 0x8c9092);
}
