export const medidas = { ancho: 13.5, fondo: 17.5, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xe2d8b8, CREMA2 = 0xd3c8a6, TEJA = 0xa5674a, TEJA2 = 0x874d36;
  const MARCO = 0x4d3a2e, VID = 0x46525a, LAD = 0x8a4b38, NEGRO = 0x24272a, BLANCO = 0xe9e8e2;
  const X0 = 0.5, X1 = 13.4, R0 = 0.42, R1 = 13.48;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, 0.1, -1.4, 1.5, 'concreto', 0x9b958a);          // front yard slab
  caja(X0, X1, 0, 2.6, 1.4, 15.6, 'liso', CREMA);                 // recessed ground floor
  caja(X0, X1, 2.5, 5.1, 0, 15.6, 'liso', CREMA);                 // projecting second floor
  caja(X0, X0 + 0.25, 0, 2.6, 0, 1.5, 'liso', CREMA);             // side returns
  caja(X1 - 0.25, X1, 0, 2.6, 0, 1.5, 'liso', CREMA);
  caja(7.6, 7.95, 0, 2.6, 0.05, 0.4, 'liso', CREMA2);             // porch column
  caja(3.5, 10.5, 0, 2.7, 15.5, 17.3, 'liso', CREMA2);            // rear extension
  caja(3.42, 10.58, 2.7, 2.85, 15.6, 17.4, 'concreto', 0x9d8f80);

  // Third floor below the gabled roof
  pano('frente', X0, X1, 5.0, 7.8, 0.6, 'liso', CREMA);
  for (const x of [X0, X1]) {
    cuad([x, 5.1, 0.6], [x, 7.8, 0.6], [x, 9.3, 4.5], [x, 5.1, 15.6], 'liso', CREMA);
  }

  // ---------- Main roof: short front slope, long rear slope ----------
  const ZF = -0.1, YF = 7.62, ZR = 4.5, YR = 9.39, ZB = 15.75, YB = 5.13;
  inclinado(R0, R1, YF, ZF, YR, ZR, 'liso', TEJA);
  inclinado(R0, R1, YR, ZR, YB, ZB, 'liso', TEJA);
  inclinado(R0, R1, YF - 0.13, ZF, 7.75, 0.62, 'liso', CREMA2);
  for (let i = 0; i < 32; i++) {
    const a = R0 + 0.06 + i * 0.41, b = a + 0.17;
    inclinado(a, b, YF + 0.05, ZF, YR + 0.05, ZR, 'liso', i % 3 ? TEJA2 : 0xb97b5c);
    inclinado(a, b, YR + 0.05, ZR, YB + 0.05, ZB, 'liso', i % 3 ? TEJA2 : 0xb97b5c);
  }
  caja(R0, R1, YR - 0.08, YR + 0.12, ZR - 0.14, ZR + 0.14, 'liso', TEJA2);
  caja(R0, R1, YF - 0.16, YF + 0.03, ZF - 0.04, ZF + 0.06, 'liso', 0x6b4634);
  caja(R0, R1, YB - 0.16, YB + 0.03, ZB - 0.15, ZB, 'liso', 0x6b4634);
  // verge boards on both gables
  for (const x of [R0, R1]) {
    cuad([x, YF - 0.18, ZF], [x, YF + 0.05, ZF], [x, YR + 0.05, ZR], [x, YR - 0.18, ZR], 'liso', 0xeee7d2);
    cuad([x, YR - 0.18, ZR], [x, YR + 0.05, ZR], [x, YB + 0.05, ZB], [x, YB - 0.18, ZB], 'liso', 0xeee7d2);
  }

  // Chimney
  caja(5.6, 6.6, 8.4, 10.05, 4.6, 5.4, 'liso', CREMA);
  caja(5.5, 6.7, 10.05, 10.2, 4.5, 5.5, 'liso', TEJA2);

  // ---------- Tiled skirt roof between second and third floors ----------
  inclinado(R0, R1, 4.8, -0.9, 5.5, 0.6, 'liso', TEJA);
  for (let i = 0; i < 32; i++) {
    const a = R0 + 0.06 + i * 0.41;
    inclinado(a, a + 0.17, 4.85, -0.9, 5.55, 0.6, 'liso', i % 3 ? TEJA2 : 0xb97b5c);
  }
  caja(R0, R1, 4.66, 4.83, -0.94, -0.84, 'liso', 0x6b4634);
  inclinado(R0, R1, 4.68, -0.9, 4.85, 0.02, 'liso', CREMA2);
  for (const x of [R0, R1]) {
    cuad([x, 4.66, -0.9], [x, 4.83, -0.9], [x, 5.53, 0.6], [x, 4.8, 0.6], 'liso', CREMA);
  }

  // ---------- Main facade windows ----------
  const op = (nx, ny) => ({ vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.07, nx, ny });
  // third floor
  ventana('frente', 2.9, 6.0, 5.95, 7.35, 0.6, op(4, 1));
  ventana('frente', 7.4, 10.5, 5.95, 7.35, 0.6, op(4, 1));
  caja(2.8, 6.1, 5.84, 5.95, 0.48, 0.62, 'liso', CREMA2);
  caja(7.3, 10.6, 5.84, 5.95, 0.48, 0.62, 'liso', CREMA2);
  // second floor
  ventana('frente', 2.7, 7.6, 2.95, 4.5, 0, op(5, 1));
  ventana('frente', 10.1, 12.8, 2.95, 4.5, 0, op(3, 1));
  caja(2.6, 7.7, 2.83, 2.95, -0.13, 0.02, 'liso', CREMA2);
  caja(10.0, 12.9, 2.83, 2.95, -0.13, 0.02, 'liso', CREMA2);
  caja(X0, X1, 2.45, 2.62, -0.06, 0.1, 'liso', CREMA2);

  // ---------- Recessed ground floor ----------
  ventana('frente', 1.4, 4.9, 0.8, 2.2, 1.4, op(4, 1));
  caja(5.7, 6.8, 0.1, 2.25, 1.32, 1.42, 'liso', 0x5a3a28);
  ventana('frente', 6.85, 7.3, 0.3, 2.25, 1.4, op(1, 3));
  caja(8.3, 12.7, 0.1, 2.35, 1.32, 1.42, 'liso', 0x65493a);
  for (let i = 0; i <= 10; i++) {
    const a = 8.3 + i * 0.432;
    caja(a, a + 0.05, 0.1, 2.35, 1.27, 1.34, 'liso', 0x432e24);
  }
  caja(8.3, 12.7, 1.2, 1.28, 1.26, 1.34, 'liso', 0x432e24);

  // ---------- Front fence: white gate at left, dark bars and brick piers ----------
  const zF = -1.3;
  const pil = [0.5, 4.5, 7.8, 13.0];
  for (const a of pil) {
    caja(a, a + 0.4, 0, 1.95, zF - 0.1, zF + 0.3, 'ladrillo', LAD);
    caja(a, a + 0.4, 1.95, 2.05, zF - 0.12, zF + 0.32, 'concreto', 0xb3aca0);
  }
  const tramo = (a0, a1, color, base, paso) => {
    if (base > 0.15) caja(a0, a1, 0, base, zF, zF + 0.2, 'ladrillo', LAD);
    caja(a0, a1, base, base + 0.07, zF + 0.05, zF + 0.13, 'metal', color);
    caja(a0, a1, 1.68, 1.76, zF + 0.05, zF + 0.13, 'metal', color);
    const n = Math.floor((a1 - a0) / paso);
    for (let i = 0; i <= n; i++) {
      const c = a0 + 0.03 + (a1 - a0 - 0.06) * i / n;
      caja(c - 0.022, c + 0.022, base, 1.85, zF + 0.07, zF + 0.11, 'metal', color);
    }
  };
  tramo(0.9, 4.5, BLANCO, 0.1, 0.16);
  tramo(4.9, 7.8, NEGRO, 0.45, 0.16);
  tramo(8.2, 13.0, NEGRO, 0.1, 0.16);
  // low side walls tying the fence to the house
  caja(X0, X0 + 0.18, 0, 1.6, -1.1, 0.05, 'ladrillo', LAD);
  caja(X1 - 0.18, X1, 0, 1.6, -1.1, 0.05, 'ladrillo', LAD);

  // ---------- Left side: mostly blank gable wall ----------
  ventana('izq', 6.2, 7.4, 6.0, 7.1, X0, op(2, 1));
  ventana('izq', 9.4, 10.6, 3.3, 4.4, X0, op(2, 1));

  // ---------- Back ----------
  ventana('fondo', 1.2, 3.8, 3.2, 4.5, 15.6, op(3, 1));
  ventana('fondo', 5.6, 8.4, 3.2, 4.5, 15.6, op(3, 1));
  ventana('fondo', 10.0, 12.6, 3.2, 4.5, 15.6, op(3, 1));
  ventana('fondo', 4.2, 6.6, 0.9, 2.2, 17.3, op(3, 1));
  caja(7.8, 8.8, 0, 2.2, 17.25, 17.36, 'metal', 0x5b5048);
}
