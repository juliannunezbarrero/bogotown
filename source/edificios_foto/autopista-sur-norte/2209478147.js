export const medidas = { ancho: 5.0, fondo: 6.4, alto: 2.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2f5597, AZUL_OSC = 0x24406f, AZUL_CL = 0x6d8fc4;
  const BLANCO = 0xd6d6cf, JUNTA = 0xaeb0aa, TEJA = 0x9a978d, TEJA_OSC = 0x77756d;
  const VIDRIO = 0x2c3840;
  const X0 = 0.12, X1 = 4.88, ZF = 0, ZB = 6.25;
  const RZ0 = -0.15, RZ1 = 6.4;
  // roof height: high at the street, falling to the back
  const yr = z => 2.8 - (z - RZ0) * 0.42 / (RZ1 - RZ0);
  const H = 2.3;

  // main volume
  caja(X0, X1, 0, H, ZF, ZB, 'liso', BLANCO);

  // upper wedge closing the walls under the sloped roof
  const tf = yr(ZF) - 0.05, tb = yr(ZB) - 0.05;
  pano('frente', X0, X1, H, tf, ZF, 'ladrillo', AZUL);
  pano('fondo', X0, X1, H, tb, ZB, 'liso', BLANCO);
  cuad([X0, H, ZF], [X0, H, ZB], [X0, tb, ZB], [X0, tf, ZF], 'liso', BLANCO);
  cuad([X1, H, ZF], [X1, H, ZB], [X1, tb, ZB], [X1, tf, ZF], 'liso', BLANCO);

  // blue painted brick front, returning around the corners
  caja(X0, X1, 0, H, -0.03, 0.02, 'ladrillo', AZUL);
  caja(X1 - 0.02, X1 + 0.03, 0, H, -0.03, 0.3, 'ladrillo', AZUL);
  caja(X0 - 0.03, X0 + 0.02, 0, H, -0.03, 0.3, 'ladrillo', AZUL);

  // darker base course
  caja(X0 - 0.04, X1 + 0.04, 0, 0.22, -0.05, ZB + 0.03, 'concreto', AZUL_OSC);

  // front: metal door and attention window
  caja(0.5, 1.45, 0.05, 2.12, -0.07, 0, 'metal', AZUL_OSC);
  pano('frente', 0.57, 1.38, 0.24, 2.05, -0.075, 'metal', 0x3a62a6);
  ventana('frente', 0.7, 1.25, 1.3, 1.9, -0.075, {vidrio: VIDRIO, marco: AZUL_OSC, grosor: 0.05, saliente: 0.03});
  caja(1.27, 1.33, 1.0, 1.14, -0.11, -0.07, 'metal', 0xb0b3b5);
  ventana('frente', 2.3, 4.1, 1.05, 2.05, -0.03, {vidrio: VIDRIO, marco: AZUL_OSC, nx: 3, ny: 1});
  caja(2.22, 4.18, 0.97, 1.05, -0.12, 0, 'concreto', AZUL_OSC);

  // faded pale graffiti strokes on the blue wall
  const trazos = [
    [2.0, 0.42, 2.18, 0.82], [2.18, 0.82, 2.36, 0.42], [2.55, 0.42, 2.6, 0.84],
    [2.6, 0.84, 2.88, 0.62], [2.88, 0.62, 2.62, 0.48], [3.1, 0.45, 3.35, 0.8],
    [3.35, 0.8, 3.5, 0.45], [3.7, 0.8, 4.05, 0.72], [4.05, 0.72, 3.75, 0.45]
  ];
  for (const [xa, ya, xb, yb] of trazos) {
    cuad([xa, ya, -0.036], [xb, yb, -0.036], [xb + 0.05, yb + 0.02, -0.036], [xa + 0.05, ya + 0.02, -0.036], 'liso', AZUL_CL);
  }

  // side walls: pale panels with vertical joints
  for (let i = 1; i <= 5; i++) {
    const z = 0.3 + i * 0.99;
    caja(X1 - 0.01, X1 + 0.02, 0.22, H, z - 0.02, z + 0.02, 'metal', JUNTA);
    caja(X0 - 0.02, X0 + 0.01, 0.22, H, z - 0.02, z + 0.02, 'metal', JUNTA);
  }
  // top rail of the panels
  caja(X1 - 0.01, X1 + 0.025, H - 0.05, H, 0.3, ZB, 'metal', JUNTA);
  caja(X0 - 0.025, X0 + 0.01, H - 0.05, H, 0.3, ZB, 'metal', JUNTA);

  // back wall: joints and a small high window
  for (let i = 1; i <= 4; i++) {
    const x = X0 + i * (X1 - X0) / 5;
    caja(x - 0.02, x + 0.02, 0.22, H, ZB - 0.01, ZB + 0.02, 'metal', JUNTA);
  }
  ventana('fondo', 2.15, 2.85, 1.5, 2.0, ZB, {vidrio: VIDRIO, marco: 0x8b8f90, grosor: 0.05, nx: 2, ny: 1});

  // corrugated fibre-cement roof, sloping to the back
  const n = 24, paso = 5 / n, on = 0.04;
  for (let i = 0; i < n; i++) {
    const xa = i * paso, xm = xa + paso / 2, xb = Math.min(5, xa + paso);
    const a = yr(RZ0), b = yr(RZ1);
    cuad([xa, a - on, RZ0], [xm, a, RZ0], [xm, b, RZ1], [xa, b - on, RZ1], 'concreto', TEJA);
    cuad([xm, a, RZ0], [xb, a - on, RZ0], [xb, b - on, RZ1], [xm, b, RZ1], 'concreto', TEJA_OSC);
  }
  // underside and edges
  const e = 0.09;
  const a = yr(RZ0), b = yr(RZ1);
  cuad([0, a - e, RZ0], [5, a - e, RZ0], [5, b - e, RZ1], [0, b - e, RZ1], 'concreto', TEJA_OSC);
  cuad([0, a - e, RZ0], [5, a - e, RZ0], [5, a - on, RZ0], [0, a - on, RZ0], 'concreto', TEJA);
  cuad([0, b - e, RZ1], [5, b - e, RZ1], [5, b - on, RZ1], [0, b - on, RZ1], 'concreto', TEJA);
  cuad([0, a - e, RZ0], [0, b - e, RZ1], [0, b - on, RZ1], [0, a - on, RZ0], 'concreto', TEJA);
  cuad([5, a - e, RZ0], [5, b - e, RZ1], [5, b - on, RZ1], [5, a - on, RZ0], 'concreto', TEJA);
}
