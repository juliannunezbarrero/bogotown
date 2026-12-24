export const medidas = { ancho: 13.7, fondo: 21.7, alto: 17.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9694b, BR2 = 0x98593f, CON = 0xb9b2a6, DARK = 0x2b2c2f, WHITE = 0xe4e3de;
  const GL = 0x4a5a66, GLC = 0xb4bcbd, GLD = 0x2f3a43, ROOF = 0x8b8780;
  const PB = 2.7, H = 2.8, TOP = PB + 4 * H, PAR = TOP + 0.5;
  const f = i => PB + H * i;

  // ---------- Stepped massing ----------
  caja(0.2, 13.5, 0, TOP, 8.7, 21.5, 'ladrillo', BR);
  caja(5.3, 13.5, 0, TOP, 4.2, 8.7, 'ladrillo', BR);
  caja(7.2, 13.4, 0, TOP, 1.3, 4.2, 'ladrillo', BR);
  caja(8.3, 13.0, PB, TOP, 0, 1.3, 'ladrillo', BR);
  // oblique right corner
  cuad([13.0, 0, 0], [13.4, 0, 1.3], [13.4, PAR, 1.3], [13.0, PAR, 0], 'ladrillo', BR2);
  cuad([13.0, TOP, 0], [13.4, TOP, 1.3], [13.2, TOP, 1.3], [13.0, TOP, 1.3], 'concreto', ROOF);

  // ---------- Ground floor: recessed garage ----------
  caja(8.3, 8.7, 0, PB, 0, 1.3, 'ladrillo', BR2);
  caja(12.6, 13.0, 0, PB, 0, 1.3, 'ladrillo', BR2);
  caja(8.7, 12.6, 2.4, PB, 0.1, 1.3, 'concreto', 0x55514d);
  pano('frente', 8.7, 12.6, 0, 2.4, 1.27, 'liso', 0x1d1e20);
  for (let i = 0; i <= 26; i++) {
    const x = 8.72 + i * 0.147;
    caja(x, x + 0.035, 0, 2.4, 0.3, 0.34, 'metal', DARK);
  }
  for (const y of [0.05, 1.15, 2.3]) caja(8.7, 12.6, y, y + 0.07, 0.27, 0.36, 'metal', DARK);
  caja(10.6, 10.72, 0, 2.4, 0.26, 0.38, 'metal', DARK);

  // ---------- Main facade ----------
  // floor 2: long band of curtained windows
  ventana('frente', 8.6, 12.8, f(0) + 0.75, f(0) + 2.35, 0, {vidrio: GLC, marco: WHITE, nx: 5});
  caja(8.45, 12.95, f(0) + 2.4, f(0) + 2.52, -0.28, 0, 'concreto', DARK);
  caja(8.45, 12.95, f(0) + 0.63, f(0) + 0.73, -0.12, 0, 'concreto', CON);
  // floor 3
  ventana('frente', 10.1, 12.8, f(1) + 0.55, f(1) + 2.35, 0, {vidrio: GLC, marco: WHITE, nx: 3});
  caja(9.95, 12.95, f(1) + 2.4, f(1) + 2.52, -0.28, 0, 'concreto', DARK);
  caja(9.95, 12.95, f(1) + 0.43, f(1) + 0.53, -0.12, 0, 'concreto', CON);
  // floor 4: darker opening with white railing
  ventana('frente', 10.1, 12.8, f(2) + 0.3, f(2) + 2.35, 0, {vidrio: GLD, marco: WHITE, nx: 3});
  caja(9.95, 12.95, f(2) + 2.4, f(2) + 2.52, -0.28, 0, 'concreto', DARK);
  caja(9.95, 12.95, f(2) + 0.16, f(2) + 0.28, -0.3, 0, 'concreto', CON);
  baranda('frente', 10.0, 12.9, f(2) + 0.28, -0.22, {alto: 0.6, color: WHITE, cada: 0.25});
  // floor 5
  ventana('frente', 8.8, 10.7, f(3) + 0.8, f(3) + 2.3, 0, {vidrio: GL, marco: WHITE, nx: 3});
  ventana('frente', 11.2, 12.8, f(3) + 0.8, f(3) + 2.3, 0, {vidrio: GL, marco: WHITE, nx: 2});
  caja(8.65, 12.95, f(3) + 2.35, f(3) + 2.45, -0.2, 0, 'concreto', DARK);

  // ---------- Recessed steps on the left ----------
  for (let i = 0; i < 4; i++) {
    const y = f(i);
    ventana('frente', 7.4, 8.15, y + 0.8, y + 2.3, 1.3, {vidrio: GL, marco: WHITE});
    ventana('frente', 5.5, 7.0, y + 0.7, y + 2.3, 4.2, {vidrio: i % 2 ? GL : GLC, marco: WHITE, nx: 2});
    caja(5.4, 7.2, y + 2.35, y + 2.45, 4.0, 4.2, 'concreto', DARK);
    ventana('frente', 0.7, 2.5, y + 0.9, y + 2.2, 8.7, {vidrio: GLD, marco: WHITE, nx: 2});
    ventana('frente', 3.1, 4.7, y + 0.9, y + 2.2, 8.7, {vidrio: GL, marco: WHITE, nx: 2});
    caja(0.6, 4.8, y + 2.25, y + 2.35, 8.5, 8.7, 'concreto', DARK);
    // left-facing returns
    ventana('izq', 2.0, 3.6, y + 0.8, y + 2.3, 7.2, {vidrio: GL, marco: WHITE, nx: 2});
    ventana('izq', 5.4, 7.4, y + 0.8, y + 2.3, 5.3, {vidrio: GL, marco: WHITE, nx: 2});
  }
  // downpipe
  caja(5.1, 5.2, 0, TOP, 8.58, 8.7, 'metal', 0xc9c8c3);
  // entrance on the recessed left step
  ventana('frente', 5.6, 6.9, 0.05, 2.3, 4.2, {vidrio: GLD, marco: DARK, nx: 2});
  caja(5.35, 7.2, 2.42, 2.56, 3.5 + 0.7, 4.3, 'concreto', CON);
  // ground-floor windows of the left wing
  ventana('frente', 0.8, 2.4, 0.9, 2.2, 8.7, {vidrio: GLD, marco: DARK, nx: 3});
  ventana('frente', 3.1, 4.7, 0.9, 2.2, 8.7, {vidrio: GLD, marco: DARK, nx: 3});

  // ---------- Left party wall: small service windows ----------
  for (let i = 0; i < 4; i++) {
    ventana('izq', 13.2, 14.2, f(i) + 1.2, f(i) + 2.2, 0.2, {vidrio: GL, marco: WHITE});
    ventana('izq', 16.6, 17.6, f(i) + 1.2, f(i) + 2.2, 0.2, {vidrio: GL, marco: WHITE});
  }

  // ---------- Back ----------
  rejilla(0.6, 13.1, PB, TOP, 4, 4, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.5, a1 - 0.5, y0 + 0.9, y0 + 2.3, 21.5, {vidrio: (i + j) % 2 ? GL : GLC, marco: WHITE, nx: 2});
  });
  ventana('fondo', 1.2, 3.2, 0.9, 2.2, 21.5, {vidrio: GLD, marco: DARK, nx: 2});
  ventana('fondo', 10.4, 12.4, 0.9, 2.2, 21.5, {vidrio: GLD, marco: DARK, nx: 2});
  pano('fondo', 6.2, 7.3, 0, 2.2, 21.52, 'metal', 0x4a4b4d);

  // ---------- Roof surface ----------
  techo(0.4, 13.3, 8.7, 21.3, TOP + 0.02, 'concreto', ROOF);
  techo(5.5, 13.3, 4.2, 8.7, TOP + 0.02, 'concreto', ROOF);
  techo(7.4, 13.2, 1.3, 4.2, TOP + 0.02, 'concreto', ROOF);
  techo(8.5, 12.9, 0.2, 1.3, TOP + 0.02, 'concreto', ROOF);

  // ---------- Parapets with coping ----------
  const par = (x0, x1, z0, z1) => {
    caja(x0, x1, TOP, PAR, z0, z1, 'ladrillo', BR);
    caja(x0, x1, PAR, PAR + 0.07, z0, z1, 'concreto', CON);
  };
  par(8.3, 13.0, 0, 0.2);
  par(8.3, 8.5, 0.2, 1.3);
  par(7.2, 8.5, 1.3, 1.5);
  par(7.2, 7.4, 1.5, 4.2);
  par(5.3, 7.4, 4.2, 4.4);
  par(5.3, 5.5, 4.4, 8.7);
  par(0.2, 5.5, 8.7, 8.9);
  par(0.2, 0.4, 8.9, 21.3);
  par(0.2, 13.5, 21.3, 21.5);
  par(13.3, 13.5, 4.2, 21.3);
  par(13.2, 13.4, 1.3, 4.2);

  // ---------- Set-back penthouse ----------
  const P1 = 16.4;
  caja(7.8, 13.0, TOP, P1, 2.4, 13.0, 'liso', 0xcfccc4);
  caja(7.6, 13.15, P1, P1 + 0.3, 2.0, 13.2, 'liso', DARK);
  ventana('frente', 8.0, 10.3, TOP + 0.45, P1 - 0.1, 2.4, {vidrio: GL, marco: WHITE, nx: 3});
  ventana('frente', 10.6, 12.8, TOP + 0.45, P1 - 0.1, 2.4, {vidrio: GL, marco: WHITE, nx: 3});
  ventana('izq', 3.0, 5.8, TOP + 0.45, P1 - 0.1, 7.8, {vidrio: GL, marco: WHITE, nx: 3});
  ventana('fondo', 8.6, 12.2, TOP + 0.45, P1 - 0.1, 13.0, {vidrio: GL, marco: WHITE, nx: 4});
  baranda('frente', 8.5, 12.9, PAR + 0.07, 0.1, {alto: 0.45, color: DARK, cada: 0.4});

  caja(2.0, 7.8, TOP, 16.1, 10.2, 17.0, 'liso', 0xc4c0b7);
  caja(1.8, 7.8, 16.1, 16.35, 9.9, 17.2, 'liso', DARK);
  ventana('frente', 2.4, 7.2, TOP + 0.45, 16.0, 10.2, {vidrio: GL, marco: WHITE, nx: 5});
  ventana('izq', 11.2, 15.8, TOP + 0.45, 16.0, 2.0, {vidrio: GL, marco: WHITE, nx: 4});
  ventana('fondo', 2.6, 7.0, TOP + 0.45, 16.0, 17.0, {vidrio: GL, marco: WHITE, nx: 4});

  // stair / tank block, chimney and vents
  caja(8.8, 12.0, TOP, 17.2, 13.2, 16.6, 'ladrillo', BR2);
  caja(8.7, 12.1, 17.2, 17.35, 13.1, 16.7, 'concreto', CON);
  pano('fondo', 9.8, 10.7, TOP + 0.02, TOP + 2.1, 16.62, 'metal', 0x55585a);
  caja(12.1, 12.7, P1 + 0.3, 17.6, 9.0, 9.6, 'ladrillo', BR2);
  caja(12.0, 12.8, 17.6, 17.75, 8.9, 9.7, 'concreto', DARK);
  caja(4.0, 4.5, 16.35, 16.95, 14.0, 14.5, 'metal', 0x8d8f90);
}
