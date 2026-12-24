export const medidas = { ancho: 24.0, fondo: 14.7, alto: 4.02 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8684a, LAD2 = 0x965a40, CONC = 0x9a948a;
  const TEJA = 0x5b5e5c, BORDE = 0x343a37, VERDE = 0x24463a, VID = 0x1f3430, BLANCO = 0xd8d8d0;

  const X0 = 0.2, X1 = 23.7, ZF = 0.8, ZB = 7.7;   // front bar
  const W0 = 16.15, WB = 14.5;                     // rear wing
  const ZR = 4.2, YR = 3.92, YE = 3.0;             // ridge and eaves

  // ---------- massing ----------
  caja(X0, X1, 0, YE, ZF, ZB, 'ladrillo', LAD);
  caja(W0, X1, 0, 2.6, ZB, WB, 'ladrillo', LAD);

  // gable ends of the front bar
  for (const x of [X0, X1]) {
    cuad([x, YE, ZF], [x, YR - 0.04, ZR], [x, YE, ZB], [x, YE, ZR], 'ladrillo', LAD);
  }
  // sloping tops of the wing side walls
  for (const x of [W0, X1]) {
    cuad([x, 2.6, ZB], [x, 3.0, ZB], [x, 2.62, WB], [x, 2.6, WB], 'ladrillo', LAD);
  }

  // ---------- roofs ----------
  const R0 = 0.06, R1 = 23.85;
  cuad([R0, YE, 0.56], [R1, YE, 0.56], [R1, YR, ZR], [R0, YR, ZR], 'metal', TEJA);
  cuad([R0, YR, ZR], [R1, YR, ZR], [R1, YE, 7.76], [R0, YE, 7.76], 'metal', TEJA);
  cuad([16.05, 3.04, 7.6], [R1, 3.04, 7.6], [R1, 2.62, 14.62], [16.05, 2.62, 14.62], 'metal', TEJA);
  caja(R0, R1, YR - 0.06, YR + 0.08, ZR - 0.14, ZR + 0.14, 'metal', BORDE);

  // sheet joints on the visible front slope
  for (let i = 1; i < 16; i++) {
    const x = R0 + (R1 - R0) * i / 16;
    cuad([x - 0.03, YE + 0.02, 0.57], [x + 0.03, YE + 0.02, 0.57],
         [x + 0.03, YR + 0.02, ZR], [x - 0.03, YR + 0.02, ZR], 'metal', 0x4a4e4c);
  }

  // dark eaves and verge trims
  caja(R0, R1, 2.82, 3.02, 0.56, ZF + 0.02, 'metal', BORDE);
  caja(R0, 16.1, 2.84, 3.01, ZB - 0.02, 7.77, 'metal', BORDE);
  caja(16.05, R1, 2.45, 2.63, WB - 0.02, 14.62, 'metal', BORDE);
  for (const x of [R0, R1]) {
    cuad([x, YE - 0.16, 0.56], [x, YE + 0.02, 0.56], [x, YR + 0.02, ZR], [x, YR - 0.16, ZR], 'metal', BORDE);
    cuad([x, YR - 0.16, ZR], [x, YR + 0.02, ZR], [x, YE + 0.02, 7.76], [x, YE - 0.16, 7.76], 'metal', BORDE);
  }
  for (const x of [16.05, R1]) {
    cuad([x, 2.86, 7.6], [x, 3.06, 7.6], [x, 2.64, 14.62], [x, 2.45, 14.62], 'metal', BORDE);
  }

  // ---------- main facade ----------
  caja(X0, X1, 0, 0.25, ZF - 0.05, ZF + 0.02, 'concreto', CONC);
  caja(X0, X1, 2.64, 2.82, ZF - 0.06, ZF + 0.02, 'concreto', 0x857e74);

  const N = 6, paso = (X1 - X0) / N;
  for (let i = 0; i <= N; i++) {
    const c = X0 + paso * i;
    const a = Math.max(X0, c - 0.2), b = Math.min(X1, c + 0.2);
    caja(a, b, 0, 2.82, ZF - 0.18, ZF + 0.02, 'ladrillo', LAD2);
  }

  const op = { vidrio: VID, marco: VERDE, grosor: 0.08, saliente: 0.06 };
  for (let i = 0; i < N; i++) {
    const a = X0 + paso * i + 0.3, b = X0 + paso * (i + 1) - 0.3;
    if (i === 2) {
      // mostly solid bay with a green metal door
      caja(a + 0.25, a + 1.35, 0, 2.3, ZF - 0.07, ZF + 0.02, 'metal', VERDE);
      caja(a + 0.77, a + 0.83, 0.05, 2.25, ZF - 0.09, ZF, 'metal', BORDE);
      ventana('frente', a + 1.8, b - 0.1, 1.75, 2.5, ZF, { ...op, nx: 2 });
    } else if (i === 5) {
      // brick bay with a high strip window
      ventana('frente', a + 0.3, b - 0.3, 1.9, 2.5, ZF, { ...op, nx: 4 });
    } else {
      ventana('frente', a, b, 1.1, 2.6, ZF, { ...op, nx: 4, ny: 2 });
      caja(a - 0.05, b + 0.05, 1.0, 1.1, ZF - 0.1, ZF + 0.02, 'concreto', CONC);
    }
  }

  // ---------- right side ----------
  caja(X1 - 0.02, X1 + 0.05, 0, 0.25, ZF, WB, 'concreto', CONC);
  caja(X1 - 0.02, X1 + 0.07, 1.1, 2.1, 1.5, 2.5, 'liso', BLANCO);
  for (const z of [4.6, 8.4]) {
    caja(X1 - 0.02, X1 + 0.08, 0, 2.15, z, z + 1.1, 'metal', VERDE);
    caja(X1, X1 + 0.1, 0.05, 2.1, z + 0.52, z + 0.58, 'metal', BORDE);
  }
  ventana('der', 6.3, 7.6, 1.5, 2.2, X1, { ...op, nx: 2 });
  ventana('der', 10.4, 11.8, 1.5, 2.2, X1, { ...op, nx: 2 });
  ventana('der', 12.5, 13.9, 1.5, 2.2, X1, { ...op, nx: 2 });

  // ---------- left side ----------
  caja(X0 - 0.05, X0 + 0.02, 0, 0.25, ZF, ZB, 'concreto', CONC);
  ventana('izq', 1.6, 3.6, 1.5, 2.5, X0, { ...op, nx: 3 });
  ventana('izq', 4.8, 6.8, 1.5, 2.5, X0, { ...op, nx: 3 });

  // ---------- back ----------
  rejilla(0.5, 15.9, 1.6, 2.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.7, a1 - 0.7, y0, y1, ZB, { ...op, nx: 3 });
  }, { margenX: 0, margenY: 0 });
  ventana('fondo', 16.9, 18.9, 1.5, 2.25, WB, { ...op, nx: 3 });
  ventana('fondo', 21.0, 23.0, 1.5, 2.25, WB, { ...op, nx: 3 });
  caja(19.4, 20.5, 0, 2.15, WB - 0.02, WB + 0.07, 'metal', VERDE);

  // inner side of the rear wing
  ventana('izq', 8.8, 10.6, 1.5, 2.25, W0, { ...op, nx: 3 });
  ventana('izq', 11.8, 13.6, 1.5, 2.25, W0, { ...op, nx: 3 });
}
