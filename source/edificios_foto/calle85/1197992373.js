export const medidas = { ancho: 18.9, fondo: 28.5, alto: 9.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e4de, BLANCO2 = 0xd6d3cb, ZOCALO = 0xb9b4a9;
  const MAD = 0x5a2723, MAD2 = 0x6e322b, MAD3 = 0x43201d;
  const TEJAS = [0xa8775c, 0x96664f, 0xb58a6e, 0x8b6250, 0xa58270];
  const CORTINA = 0xa9aaa4, OSC = 0x39434a, ORO = 0x8a7650;

  // clay tile slope with raised ribs, from (ya,za) to (yb,zb)
  function tejado(x0, x1, ya, za, yb, zb) {
    inclinado(x0, x1, ya, za, yb, zb, 'liso', 0x7d5443);
    const n = Math.max(1, Math.round((x1 - x0) / 0.27));
    const w = (x1 - x0) / n, h = 0.1;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, m = a + w * 0.45, b = a + w * 0.9;
      const c = TEJAS[(i * 7 + (i % 3)) % 5];
      cuad([a, ya, za], [m, ya + h, za], [m, yb + h, zb], [a, yb, zb], 'liso', c);
      cuad([m, ya + h, za], [b, ya, za], [b, yb, zb], [m, yb + h, zb], 'liso', c);
    }
  }

  // ---------- MAIN VOLUME ----------
  const X0 = 6.2, X1 = 18.7, ZF = 17;
  caja(X0, X1, 3.3, 7.2, 0, ZF, 'liso', BLANCO);
  caja(X0, 8.6, 0, 3.3, 0, ZF, 'liso', BLANCO);
  caja(17.5, X1, 0, 3.3, 0, ZF, 'liso', BLANCO);
  caja(8.6, 17.5, 0, 3.3, 1.6, ZF, 'liso', BLANCO2);
  caja(X0 - 0.03, 8.6, 0, 0.35, -0.04, 7, 'concreto', ZOCALO);
  caja(17.5, X1 + 0.03, 0, 0.35, -0.04, ZF, 'concreto', ZOCALO);

  // gable walls
  for (const x of [X0, X1]) {
    cuad([x, 7.2, 0], [x, 7.49, 0], [x, 9.3, 5.5], [x, 7.2, 5.5], 'liso', BLANCO);
    cuad([x, 7.2, 5.5], [x, 9.3, 5.5], [x, 7.3, ZF], [x, 7.2, ZF], 'liso', BLANCO);
  }
  pano('fondo', X0, X1, 7.2, 7.3, ZF, 'liso', BLANCO);

  // main roof: the right half of the eave projects further
  tejado(5.95, 11.1, 7.35, -0.45, 9.3, 5.5);
  tejado(11.1, 18.9, 7.2, -0.9, 9.3, 5.5);
  tejado(5.95, 18.9, 7.2, 17.6, 9.3, 5.5);
  caja(5.95, 18.9, 9.24, 9.44, 5.36, 5.64, 'liso', 0x9a6b54);
  caja(5.95, 11.1, 7.12, 7.33, -0.45, 0, 'liso', BLANCO2);
  caja(11.1, 18.9, 7.02, 7.19, -0.9, 0, 'liso', BLANCO2);
  caja(5.95, 18.9, 7.05, 7.19, ZF, 17.6, 'liso', BLANCO2);

  // chimney
  caja(17.3, 18.3, 7.9, 9.75, 3.9, 4.8, 'liso', BLANCO);
  caja(17.2, 18.4, 9.75, 9.9, 3.8, 4.9, 'liso', BLANCO2);

  // ---------- WOODEN BALCONY ----------
  const B0 = 11.6, B1 = 17.5, BP = -0.8;
  caja(B0, B1, 3.95, 7.02, BP, 0, 'liso', MAD);
  caja(B0 - 0.22, B1 + 0.22, 3.72, 3.97, -0.98, 0, 'liso', MAD2);
  caja(B0 - 0.1, B1 + 0.1, 5.05, 5.18, -0.9, 0, 'liso', MAD2);
  caja(B0 - 0.15, B1 + 0.15, 6.84, 7.02, -0.89, 0, 'liso', MAD3);
  ventana('frente', 11.8, 12.5, 5.25, 6.78, BP, {vidrio: OSC, marco: MAD2, nx: 3, ny: 4});
  ventana('frente', 12.62, 14.5, 5.25, 6.78, BP, {vidrio: CORTINA, marco: MAD2});
  ventana('frente', 14.58, 16.46, 5.25, 6.78, BP, {vidrio: CORTINA, marco: MAD2});
  ventana('frente', 16.58, 17.3, 5.25, 6.78, BP, {vidrio: OSC, marco: MAD2, nx: 3, ny: 4});
  ventana('izq', -0.7, -0.1, 5.25, 6.78, B0, {vidrio: OSC, marco: MAD2, nx: 2, ny: 4});
  ventana('der', -0.7, -0.1, 5.25, 6.78, B1, {vidrio: OSC, marco: MAD2, nx: 2, ny: 4});
  // carved parapet panels
  rejilla(B0 + 0.08, B1 - 0.08, 4.05, 5.0, 10, 1, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, BP - 0.05, BP, 'liso', MAD2);
    caja(a0 + 0.1, a1 - 0.1, y0 + 0.14, y1 - 0.14, BP - 0.09, BP - 0.05, 'liso', 0x7a3a31);
  }, {margenX: 0.04, margenY: 0});
  // corbels
  for (let i = 0; i < 6; i++) {
    const x = B0 + 0.05 + i * 1.13;
    caja(x, x + 0.16, 3.48, 3.72, -0.75, 0, 'liso', MAD3);
  }

  // ---------- SIGN ----------
  const S = {fondo: BLANCO, tinta: ORO};
  aviso('frente', 8.6, 10.6, 4.95, 5.25, -0.03, 'SEGUROS', S);
  aviso('frente', 8.6, 9.6, 4.63, 4.93, -0.03, 'DEL', S);
  aviso('frente', 8.6, 10.4, 4.31, 4.61, -0.03, 'ESTADO', S);
  caja(7.9, 8.4, 4.92, 5.0, -0.05, 0, 'metal', ORO);
  caja(7.78, 8.28, 4.77, 4.85, -0.05, 0, 'metal', ORO);
  caja(7.9, 8.4, 4.62, 4.7, -0.05, 0, 'metal', ORO);

  // ---------- GROUND FLOOR FRONT ----------
  ventana('frente', 6.95, 7.6, 1.9, 2.8, 0, {vidrio: OSC, marco: MAD, nx: 2});
  caja(8.6, 17.5, 3.02, 3.3, 0.02, 0.2, 'liso', MAD);
  caja(8.6, 8.74, 0, 3.02, 0.02, 0.2, 'liso', MAD);
  caja(17.36, 17.5, 0, 3.02, 0.02, 0.2, 'liso', MAD);
  caja(8.6, 15.7, 0, 0.45, 1.5, 1.6, 'liso', MAD);
  rejilla(8.65, 15.65, 0.5, 3.0, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.6, {vidrio: OSC, marco: MAD2, grosor: 0.09, nx: 2, ny: 3});
  }, {margenX: 0.04, margenY: 0});
  caja(15.7, 15.85, 0, 3.3, 1.42, 1.6, 'liso', MAD);
  ventana('frente', 15.9, 17.4, 0.05, 2.95, 1.6, {vidrio: 0x2b3338, marco: MAD, grosor: 0.12, nx: 2});
  caja(15.55, 15.98, 2.1, 2.6, 1.36, 1.44, 'liso', 0x2763b0);
  // wall lantern on the right pier
  caja(18.05, 18.13, 5.0, 5.55, -0.12, 0, 'metal', 0x25211f);
  caja(17.95, 18.23, 5.28, 5.36, -0.12, 0, 'metal', 0x25211f);

  // ---------- LEFT SIDE OF MAIN VOLUME ----------
  for (let i = 0; i < 3; i++) {
    const z = 1.3 + i * 1.75;
    ventana('izq', z, z + 0.6, 4.6, 6.1, X0, {vidrio: OSC, marco: MAD, ny: 2});
  }
  ventana('izq', 2.6, 4.2, 1.2, 2.5, X0, {vidrio: OSC, marco: MAD, nx: 3, ny: 2});

  // ---------- RIGHT SIDE ----------
  ventana('der', 8.0, 10.2, 4.6, 6.05, X1, {vidrio: OSC, marco: MAD2, grosor: 0.12, nx: 3});
  for (let i = 0; i < 4; i++) {
    const z = 10.9 + i * 1.05;
    ventana('der', z, z + 0.55, 4.6, 6.05, X1, {vidrio: OSC, marco: MAD});
  }
  ventana('der', 11.2, 13.2, 1.1, 2.4, X1, {vidrio: OSC, marco: MAD, nx: 3});

  // ---------- RECESSED LEFT WING ----------
  const W0 = 0.5, WZ = 7, WB = 16;
  caja(W0, X0, 0, 5.5, WZ, WB, 'liso', BLANCO);
  cuad([W0, 5.5, WZ], [W0, 5.66, WZ], [W0, 7.1, 11.5], [W0, 5.5, 11.5], 'liso', BLANCO);
  cuad([W0, 5.5, 11.5], [W0, 7.1, 11.5], [W0, 5.66, WB], [W0, 5.5, WB], 'liso', BLANCO);
  tejado(0.25, X0, 5.5, 6.5, 7.1, 11.5);
  tejado(0.25, X0, 5.5, 16.5, 7.1, 11.5);
  caja(0.25, X0, 7.04, 7.22, 11.37, 11.63, 'liso', 0x9a6b54);
  caja(0.25, X0, 5.34, 5.49, 6.5, WZ, 'liso', BLANCO2);
  caja(0.25, X0, 5.34, 5.49, WB, 16.5, 'liso', BLANCO2);
  ventana('frente', 2.1, 5.1, 4.0, 5.1, WZ, {vidrio: OSC, marco: MAD, grosor: 0.1, nx: 4});

  // tiled porch
  tejado(0.25, X0, 2.75, 4.9, 3.65, WZ);
  caja(0.35, X0, 2.55, 2.74, 4.95, 5.12, 'liso', MAD);
  for (const x of [0.5, 2.35, 4.2, 6.04]) caja(x, x + 0.16, 0, 2.6, 4.95, 5.11, 'liso', MAD);
  for (let i = 0; i < 8; i++) {
    const x = 0.55 + i * 0.77;
    cuad([x, 2.6, 5], [x + 0.1, 2.6, 5], [x + 0.1, 3.5, WZ], [x, 3.5, WZ], 'liso', MAD3);
  }
  caja(0.8, 5.9, 0, 0.7, WZ - 0.08, WZ, 'liso', MAD);
  ventana('frente', 0.8, 2.6, 0.75, 2.6, WZ, {vidrio: OSC, marco: MAD2, nx: 3, ny: 2});
  ventana('frente', 4.1, 5.9, 0.75, 2.6, WZ, {vidrio: OSC, marco: MAD2, nx: 3, ny: 2});
  caja(2.75, 3.95, 0, 2.6, WZ - 0.12, WZ, 'liso', MAD2);
  caja(3.32, 3.38, 0.1, 2.5, WZ - 0.15, WZ - 0.12, 'liso', MAD3);

  // wing side and back
  ventana('izq', 9, 10.4, 3.9, 5.0, W0, {vidrio: OSC, marco: MAD, nx: 2});
  ventana('izq', 12.4, 13.8, 3.9, 5.0, W0, {vidrio: OSC, marco: MAD, nx: 2});
  ventana('fondo', 1.4, 3.0, 3.9, 5.0, WB, {vidrio: OSC, marco: MAD, nx: 2});
  ventana('fondo', 3.8, 5.4, 3.9, 5.0, WB, {vidrio: OSC, marco: MAD, nx: 2});
  ventana('fondo', 2.4, 4.4, 1.0, 2.4, WB, {vidrio: OSC, marco: MAD, nx: 3});

  // ---------- LOW REAR VOLUME ----------
  caja(9, X1, 0, 3.05, ZF, 23, 'liso', BLANCO2);
  for (const x of [9, X1]) {
    cuad([x, 3.05, ZF], [x, 3.9, ZF], [x, 3.48, 20], [x, 3.05, 20], 'liso', BLANCO2);
    cuad([x, 3.05, 20], [x, 3.48, 20], [x, 3.06, 23], [x, 3.05, 23], 'liso', BLANCO2);
  }
  tejado(8.8, 18.9, 3.0, 23.4, 3.9, ZF);
  caja(8.8, 18.9, 2.86, 2.99, 23, 23.4, 'liso', BLANCO2);
  rejilla(9.4, 18.3, 0.9, 2.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 23, {vidrio: OSC, marco: MAD, nx: 2});
  }, {margenX: 0.35, margenY: 0});
  ventana('der', 18.6, 20.2, 1.1, 2.3, X1, {vidrio: OSC, marco: MAD, nx: 2});

  // upper rear windows of the main volume
  rejilla(6.8, 18.2, 4.7, 6.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: OSC, marco: MAD, nx: 2, ny: 2});
  }, {margenX: 0.5, margenY: 0});
}
