export const medidas = { ancho: 18, fondo: 22, alto: 16.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xdcdce0, W2 = 0xd2d2d7, SOF = 0xb4b3b4, DARK = 0x34363d, CAP = 0x55565c;
  const FR = 0x3b342f, GL = 0x59636d, BLIND = 0xa9b8bc, GREEN = 0x93a796, SPAN = 0x3d4049;
  const P = 2.7, S0 = 2.3;

  // box with a visible soffit
  const vol = (x0, x1, y0, y1, z0, z1, c) => {
    caja(x0, x1, y0, y1, z0, z1, 'liso', c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], 'liso', SOF);
  };

  // ---------- main mass ----------
  caja(0, 17.8, 0, 15.0, 1.0, 21.7, 'liso', W2);
  techo(0.2, 17.6, 1.2, 21.5, 15.02, 'concreto', 0x8b8a87);
  // roof parapets
  caja(0, 0.2, 15.0, 15.5, 1.0, 21.7, 'liso', W2);
  caja(17.6, 17.8, 15.0, 15.5, 1.0, 21.7, 'liso', W2);
  caja(0.2, 17.6, 15.0, 15.5, 21.5, 21.7, 'liso', W2);
  caja(8.9, 12.6, 15.0, 15.3, 1.0, 1.2, 'liso', W);
  caja(8.9, 12.6, 15.3, 15.36, 0.97, 1.23, 'metal', CAP);

  // ---------- base ----------
  caja(0, 5.5, 0, 2.1, 0.1, 1.1, 'liso', DARK);
  caja(5.5, 15.9, 0, 1.6, 0.1, 1.1, 'liso', DARK);
  caja(5.5, 15.9, 1.6, 2.3, 0.1, 1.1, 'liso', W);
  caja(0, 5.5, 2.1, 2.3, 0.1, 1.1, 'liso', W);
  caja(15.9, 17.95, 0, 0.9, 0.3, 1.1, 'liso', DARK);
  // garage door
  pano('frente', 2.6, 5.2, 0, 1.95, 0.08, 'metal', 0x5a3524);
  for (let i = 1; i < 6; i++) caja(2.6, 5.2, i * 0.32, i * 0.32 + 0.03, 0.05, 0.1, 'metal', 0x3a2218);

  // ---------- left narrow bay ----------
  caja(0, 1.55, 2.3, 15.2, 0.5, 1.1, 'liso', W);
  for (let k = 0; k < 5; k++) {
    const s = S0 + P * k;
    ventana('frente', 0.12, 1.45, s, s + 1.35, 0.5, {vidrio: k % 2 ? BLIND : 0xb5bcbd, marco: FR, nx: 2});
    if (k > 0) vol(0.02, 1.4, s - 1.35, s, 0.1, 0.6, W);
  }
  // glazed rooftop room on the left
  caja(0.05, 1.8, 15.0, 16.35, 0.55, 3.8, 'vidrio', 0x8d999e);
  caja(0, 1.85, 16.35, 16.47, 0.5, 3.85, 'metal', 0x77746e);
  for (let i = 0; i < 4; i++) {
    const x = 0.05 + i * 0.56;
    caja(x, x + 0.06, 15.0, 16.35, 0.51, 0.58, 'metal', 0x77746e);
  }

  // ---------- long balcony bay ----------
  caja(2.15, 8.85, 2.3, 14.5, 0.5, 1.1, 'liso', W);
  for (let k = 0; k < 5; k++) {
    const s = S0 + P * k, t = s + 1.35;
    const g = [GL, GL, 0x7b868b, BLIND, 0x4d5058][k];
    ventana('frente', 2.35, 5.15, s, t, 0.5, {vidrio: k === 0 ? GL : 0xb3b7b4, marco: FR});
    caja(4.7, 4.76, s, t, 0.44, 0.5, 'metal', FR);
    ventana('frente', 5.4, 8.85, s, t, 0.5, {vidrio: g, marco: FR});
    // glazed corner return
    pano('der', 0.52, 0.99, s + 0.05, t - 0.05, 8.87, 'vidrio', g);
    caja(8.8, 8.9, s, t, 0.94, 1.0, 'metal', FR);
    if (k > 0) vol(1.9, 9.1, s - 1.35, s, 0.1, 1.1, W);
  }
  vol(1.9, 9.1, 14.45, 15.6, 0.1, 1.2, W);
  caja(1.87, 9.13, 15.6, 15.67, 0.07, 1.23, 'metal', CAP);
  caja(1.9, 9.1, 15.17, 15.2, 0.08, 0.11, 'liso', SOF);

  // ---------- small box column (recessed wall, projecting boxes) ----------
  for (let k = 0; k < 5; k++) {
    const s = S0 + P * k, t = s + 1.35;
    const g = [GREEN, 0x3f474e, BLIND, 0x565a60, 0xb9bdbb][k];
    ventana('frente', 9.25, 11.5, s, t, 1.0, {vidrio: g, marco: FR});
    caja(11.0, 11.07, s, t, 0.93, 1.0, 'metal', FR);
    if (k === 0) {
      caja(11.07, 11.45, s + 0.62, s + 0.7, 0.93, 1.0, 'metal', FR);
    } else {
      vol(9.5, 11.6, s - 1.35, s, 0.1, 1.1, W);
    }
  }

  // ---------- right window tower ----------
  caja(14.9, 15.95, 2.3, 15.7, 0.1, 1.2, 'liso', W);
  caja(12.8, 14.9, 2.3, 14.6, 0.28, 1.1, 'liso', W2);
  for (let k = 0; k < 5; k++) {
    const s = S0 + P * k, t = s + 1.35;
    const g = [GREEN, 0x6b757f, 0xb7c5ca, 0xa3adb4, 0xb4c0c3][k];
    ventana('frente', 12.82, 14.9, s, t, 0.28, {vidrio: g, marco: FR});
    if (k > 0) {
      pano('izq', 0.32, 0.95, s + 0.04, t - 0.04, 12.78, 'vidrio', g);
      vol(12.0, 14.9, s - 1.35, s, 0.1, 1.1, W);
    }
  }
  vol(12.0, 14.9, 14.45, 15.7, 0.1, 1.2, W);
  caja(11.97, 15.98, 15.7, 15.77, 0.07, 1.23, 'metal', CAP);
  // tower mass behind the parapet and terrace awning
  caja(12.2, 15.9, 15.0, 15.6, 1.1, 4.4, 'liso', W2);
  caja(12.35, 15.8, 15.6, 16.55, 1.0, 4.2, 'liso', 0xcfc3ae);
  for (let i = 0; i < 5; i++) {
    const x = 12.35 + i * 0.848;
    caja(x, x + 0.05, 15.6, 16.6, 0.94, 1.0, 'metal', 0x8a857b);
  }
  caja(12.2, 15.95, 16.55, 16.65, 0.7, 4.3, 'metal', 0x8f8c86);
  inclinado(12.2, 15.95, 16.65, 0.7, 16.85, 4.3, 'liso', 0xd8cfbd);
  cuad([12.2, 16.65, 4.3], [15.95, 16.65, 4.3], [15.95, 16.85, 4.3], [12.2, 16.85, 4.3], 'liso', 0xd8cfbd);

  // ---------- stair wall with dark vertical glazing ----------
  caja(15.95, 17.95, 0.9, 15.1, 0.3, 1.2, 'liso', W);
  caja(15.95, 17.97, 15.1, 15.17, 0.27, 1.23, 'metal', CAP);
  pano('frente', 16.6, 17.93, 4.7, 14.4, 0.28, 'liso', SPAN);
  for (let k = 0; k < 4; k++) {
    const y = 4.7 + P * k;
    ventana('frente', 16.6, 17.93, y, y + 1.6, 0.27, {vidrio: 0x5b5f69, marco: 0x26282d, grosor: 0.05});
    caja(16.98, 17.03, y, y + 1.6, 0.21, 0.27, 'metal', 0x26282d);
    if (k < 3) pano('frente', 16.65, 17.88, y + 1.65, y + P - 0.05, 0.26, 'vidrio', 0x3a3e48);
  }
  // ground window with blinds and bars
  ventana('frente', 16.7, 17.93, 1.75, 3.4, 0.3, {vidrio: 0x77756f, marco: 0x24262a});
  for (let i = 1; i < 8; i++) {
    caja(16.95, 17.88, 1.75 + i * 0.2, 1.8 + i * 0.2, 0.25, 0.3, 'liso', 0x4a4744);
  }
  for (let i = 0; i < 3; i++) {
    const x = 16.8 + i * 0.12;
    caja(x, x + 0.025, 1.8, 3.35, 0.23, 0.3, 'metal', 0x24262a);
  }
  // small wall camera
  caja(15.97, 16.07, 3.75, 3.85, 0.12, 0.32, 'metal', 0x4a4a4c);

  // ---------- back facade ----------
  pano('fondo', 0, 17.8, 0, 1.6, 21.72, 'liso', DARK);
  rejilla(0.6, 17.2, S0, S0 + P * 5, 5, 5, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.45, a1 - 0.45, y0, y0 + 1.35, 21.7, {vidrio: (i + j) % 3 ? GL : BLIND, marco: FR, nx: 2});
  });

  // ---------- roof details ----------
  caja(13.2, 17.0, 15.0, 16.7, 8.5, 12.5, 'liso', W2);
  techo(13.2, 17.0, 8.5, 12.5, 16.72, 'concreto', 0x8b8a87);
  ventana('izq', 9.4, 10.4, 15.05, 16.5, 13.2, {vidrio: 0x4a4e55, marco: FR});
  caja(4.0, 6.4, 15.0, 15.7, 9.0, 12.0, 'vidrio', 0x8d999e);
  caja(8.6, 9.4, 15.0, 16.2, 14.5, 15.3, 'concreto', 0xa3a19c);
}
