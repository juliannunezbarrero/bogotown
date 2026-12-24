export const medidas = { ancho: 6.2, fondo: 26.2, alto: 4.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d4cc, SUCIO = 0xb9b6ac, TEAL = 0x2b7f8c, LADR = 0xa5583c;
  const NEGRO = 0x1d1d1f, ZINC = 0x8d8f8c, VERDE = 0x6fa04a, OXIDO = 0x6b4a38;
  const H = 2.8, ZF = 1.15, ZB = 25.85;
  const xd = z => 5.5 + 0.7 * (z - 1.1) / 24.8; // oblique right boundary

  // ---- Main volumes, stepped to follow the oblique right side ----
  const n = 6, paso = (ZB - ZF) / n;
  for (let i = 0; i < n; i++) {
    const z0 = ZF + i * paso, z1 = z0 + paso;
    const alto = i < 2 ? H : 3.5;
    caja(0.02, xd(z0) - 0.03, 0, alto, z0, z1, i < 2 ? 'concreto' : 'ladrillo', i < 2 ? BLANCO : LADR);
  }
  const zr = ZF + 2 * paso;
  // Continuous right party wall
  cuad([xd(ZF) - 0.01, 0, ZF], [xd(zr) - 0.01, 0, zr], [xd(zr) - 0.01, H, zr], [xd(ZF) - 0.01, H, ZF], 'concreto', SUCIO);
  cuad([xd(zr) - 0.01, 0, zr], [xd(ZB) - 0.01, 0, ZB], [xd(ZB) - 0.01, 3.5, ZB], [xd(zr) - 0.01, 3.5, zr], 'ladrillo', LADR);

  // ---- Roofs: corrugated sheets over both volumes ----
  cuad([0.02, H + 0.02, ZF], [xd(ZF) - 0.01, H + 0.02, ZF], [xd(zr) - 0.01, H + 0.02, zr], [0.02, H + 0.02, zr], 'metal', ZINC);
  cuad([0.02, 3.52, zr], [xd(zr) - 0.01, 3.52, zr], [xd(ZB) - 0.01, 3.52, ZB], [0.02, 3.52, ZB], 'metal', 0x86796d);
  for (let i = 0; i < 11; i++) {
    const x = 0.25 + i * 0.5;
    caja(x, x + 0.06, H, H + 0.06, ZF + 0.3, zr, 'metal', 0x9b9c98);
    caja(x, x + 0.06, 3.5, 3.57, zr, ZB, 'metal', 0x92857a);
  }
  // Parapets and weights on the sheets
  caja(0.02, 0.17, H, 3.0, ZF, zr, 'ladrillo', LADR);
  caja(5.33, 5.48, H, 3.0, ZF, zr, 'ladrillo', LADR);
  caja(0.02, 0.17, 3.5, 3.7, zr, ZB, 'ladrillo', LADR);
  caja(0.02, 5.7, 3.5, 3.7, zr, zr + 0.15, 'ladrillo', LADR);
  caja(0.02, 6.1, 3.5, 3.7, ZB - 0.15, ZB, 'ladrillo', LADR);
  caja(1.2, 1.5, 3.5, 3.68, 14, 14.4, 'ladrillo', 0x8d4a34);
  caja(3.8, 4.1, 3.5, 3.68, 18, 18.4, 'ladrillo', 0x8d4a34);

  // ---- Shop: recessed opening behind the oblique front ----
  caja(0, 0.14, 0, H, 0.04, ZF, 'concreto', TEAL);
  caja(1.94, 2.1, 0, H, 0.4, ZF, 'concreto', BLANCO);
  caja(0.14, 1.94, 2.3, H, 0.4, ZF, 'concreto', SUCIO);
  cuad([0, 2.3, 0.01], [2.1, 2.3, 0.4], [2.1, H, 0.4], [0, H, 0.01], 'liso', 0x33363a);
  cuad([0, 2.3, 0.01], [2.1, 2.3, 0.4], [2.1, 2.3, 0.6], [0, 2.3, 0.6], 'liso', 0x4b4b48);
  cuad([0, H, 0.01], [2.1, H, 0.4], [2.1, H, ZF], [0, H, ZF], 'metal', ZINC);
  // Dark shopfront glazing and display shelves
  ventana('frente', 0.16, 1.28, 0.1, 2.28, ZF, {vidrio: 0x25302f, marco: 0x4a3a32, nx: 2, ny: 3});
  ventana('frente', 1.28, 1.93, 0.02, 2.28, ZF, {vidrio: 0x1d2526, marco: 0x4a3a32, nx: 1, ny: 2});
  caja(0.14, 1.28, 0, 0.1, 0.75, ZF, 'concreto', 0x77736b);
  for (let k = 0; k < 3; k++) {
    caja(0.14, 1.2, 0.45 + k * 0.45, 0.49 + k * 0.45, 0.8, ZF, 'metal', 0x7a4a35);
  }
  caja(1.16, 1.2, 0, 1.4, 0.8, 0.84, 'metal', 0x7a4a35);

  // Corrugated canopy under the sign
  inclinado(0, 2.1, 2.5, -0.65, 2.76, 0.4, 'metal', 0x8a8780);
  caja(0, 2.1, 2.45, 2.51, -0.67, -0.62, 'metal', OXIDO);
  caja(0, 0.05, 2.45, 2.51, -0.65, 0.1, 'metal', OXIDO);
  caja(2.05, 2.1, 2.45, 2.51, -0.65, 0.45, 'metal', OXIDO);
  // LED sign hanging below the canopy
  caja(0.35, 1.75, 2.22, 2.46, -0.1, 0.4, 'metal', NEGRO);
  aviso('frente', 0.38, 1.72, 2.24, 2.44, -0.11, '3187802033', {fondo: 0x0b0d0c, tinta: 0xff3b30});

  // ---- Large RADIADORES GYM sign ----
  const S = -0.32;
  caja(0, 2.4, 2.74, 3.84, S, S + 0.16, 'metal', 0xc9c9cb);
  aviso('frente', 0.03, 2.37, 3.45, 3.81, S - 0.01, 'RADIADORES', {fondo: 0xd9d8de, tinta: 0xb5303c});
  aviso('frente', 0.03, 2.37, 3.08, 3.45, S - 0.01, 'GYM', {fondo: 0xd9d8de, tinta: 0x4a55a8});
  aviso('frente', 0.03, 2.37, 2.77, 3.08, S - 0.01, 'REPARACION Y VENTA', {fondo: 0xd9d8de, tinta: 0x1c2760});
  for (const x of [0.2, 1.9]) {
    caja(x, x + 0.06, 2.72, 2.8, S + 0.1, 1.3, 'metal', OXIDO);
    caja(x, x + 0.06, 3.5, 3.56, S + 0.1, 1.3, 'metal', OXIDO);
    caja(x, x + 0.06, 2.75, 3.56, 1.24, 1.3, 'metal', OXIDO);
  }
  // Yellow and black lamp box above the sign
  caja(1.75, 2.02, 3.83, 4.26, S, S + 0.3, 'metal', 0xc58b22);
  caja(2.02, 2.38, 3.83, 4.2, S, S + 0.35, 'metal', 0x2a2a2a);
  pano('frente', 1.8, 1.97, 3.93, 4.16, S - 0.01, 'liso', 0x4a3513);

  // ---- Oblique return between shop and yard wall ----
  cuad([2.1, 0, 0.41], [2.4, 0, 1.11], [2.4, H, 1.11], [2.1, H, 0.41], 'concreto', BLANCO);
  cuad([2.1, H, 0.41], [2.4, H, 1.11], [2.4, H, ZF], [2.1, H, ZF], 'concreto', SUCIO);
  caja(2.13, 2.27, 1.45, 1.95, 0.85, 1.16, 'metal', 0x777b7c);

  // ---- White ribbed metal door ----
  pano('frente', 2.44, 3.3, 0.03, 2.4, ZF - 0.01, 'metal', 0xcfd0ce);
  for (let i = 0; i < 9; i++) {
    const x = 2.5 + i * 0.088;
    caja(x, x + 0.03, 0.06, 2.36, ZF - 0.035, ZF, 'metal', 0xe1e1dd);
  }
  caja(2.41, 2.47, 0, 2.45, 1.105, ZF, 'metal', 0xb6b7b4);
  caja(3.26, 3.32, 0, 2.45, 1.105, ZF, 'metal', 0xb6b7b4);
  caja(2.41, 3.32, 2.39, 2.45, 1.105, ZF, 'metal', 0xb6b7b4);
  caja(3.17, 3.22, 1.05, 1.2, 1.1, ZF, 'metal', 0x3b3b3b);

  // ---- Painted block wall ----
  const W = ZF - 0.01, G = ZF - 0.018, D = ZF - 0.026;
  for (let k = 1; k < 13; k++) {
    pano('frente', 3.34, 5.48, k * 0.21, k * 0.21 + 0.012, W, 'liso', 0xb5b2a9);
  }
  pano('frente', 3.34, 5.48, 0, 0.22, G, 'liso', 0x827f75);
  pano('frente', 4.35, 5.48, 0.22, 0.55, G, 'liso', 0x3f8580);
  pano('frente', 4.35, 5.48, 0.55, 0.85, G, 'liso', VERDE);
  // Slanted yellow and black stripes
  const franja = (x, w, c) => cuad([x, 1.25, D], [x + w, 1.25, D], [x + w + 0.42, 2.4, D], [x + 0.42, 2.4, D], 'liso', c);
  franja(4.25, 0.13, 0xd9a32c);
  franja(4.38, 0.12, 0x2a2623);
  franja(4.50, 0.13, 0xd9a32c);
  franja(4.63, 0.12, 0x2a2623);
  franja(4.75, 0.10, 0xd9a32c);
  pano('frente', 4.62, 5.1, 2.48, 2.62, D, 'liso', 0xd8b765);
  // Rabbit mural
  const GR = 0x55565a;
  pano('frente', 3.64, 4.0, 1.35, 1.85, D, 'liso', GR);
  pano('frente', 3.69, 3.95, 1.42, 1.78, D - 0.006, 'liso', 0xc4c3be);
  pano('frente', 3.66, 3.98, 1.85, 2.12, D, 'liso', GR);
  pano('frente', 3.71, 3.93, 1.9, 2.07, D - 0.006, 'liso', 0xc4c3be);
  cuad([3.7, 2.12, D], [3.78, 2.12, D], [3.72, 2.5, D], [3.65, 2.46, D], 'liso', GR);
  cuad([3.86, 2.12, D], [3.94, 2.12, D], [3.99, 2.46, D], [3.92, 2.5, D], 'liso', GR);
  pano('frente', 3.75, 3.79, 1.97, 2.02, D - 0.01, 'liso', NEGRO);
  pano('frente', 3.85, 3.89, 1.97, 2.02, D - 0.01, 'liso', NEGRO);

  // Exposed brick coping
  caja(2.42, 5.48, H, 2.96, ZF, ZF + 0.18, 'ladrillo', LADR);
  for (let i = 0; i < 6; i++) {
    const x = 2.55 + i * 0.48;
    caja(x, x + 0.25, 2.96, 3.04, ZF + 0.02, ZF + 0.16, 'ladrillo', i % 2 ? 0x8f4d37 : 0xb56a49);
  }
  // Barbed wire
  for (let i = 0; i < 5; i++) {
    const x = 2.46 + i * 0.74;
    caja(x, x + 0.03, 2.9, 3.4, ZF + 0.07, ZF + 0.1, 'metal', 0x77736c);
  }
  for (let k = 0; k < 3; k++) {
    caja(2.46, 5.45, 3.13 + k * 0.11, 3.142 + k * 0.11, ZF + 0.08, ZF + 0.092, 'metal', 0x9a9b9a);
  }
  for (let i = 0; i < 16; i++) {
    const x = 2.48 + i * 0.18;
    cuad([x, 3.13, ZF + 0.085], [x + 0.012, 3.13, ZF + 0.085], [x + 0.18, 3.37, ZF + 0.085], [x + 0.168, 3.37, ZF + 0.085], 'metal', 0x9a9b9a);
  }
  // Tyres stored on the roof
  for (let k = 0; k < 4; k++) {
    const d = k % 2 ? 0.03 : 0;
    caja(3.75 + d, 4.35 + d, H + k * 0.2, H + 0.18 + k * 0.2, 1.7, 2.3, 'liso', NEGRO);
    caja(3.82, 4.28, H + 0.17 + k * 0.2, H + 0.2 + k * 0.2, 1.77, 2.23, 'liso', 0x343434);
  }
  for (let k = 0; k < 2; k++) {
    caja(4.5, 5.08, H + k * 0.2, H + 0.2 + k * 0.2, 1.8, 2.38, 'liso', k ? 0x2b2b2c : NEGRO);
  }

  // ---- Left side: teal wall with a weathered gate ----
  pano('izq', ZF, zr, 0, H, 0.01, 'concreto', TEAL);
  pano('izq', ZF, zr, 0, 0.3, 0.005, 'liso', 0x24606b);
  caja(0, 0.05, 0, 2.35, 3.2, 5.6, 'metal', 0xc3c5c0);
  for (let i = 0; i < 9; i++) {
    pano('izq', 3.3 + i * 0.27, 3.34 + i * 0.27, 0.05, 2.3, 0, 'metal', 0x989c98);
  }
  // Concrete frame on the rear brick volume
  for (let i = 0; i <= 4; i++) {
    const z = zr + i * (ZB - zr - 0.25) / 4;
    pano('izq', z, z + 0.25, 0, 3.5, 0.01, 'concreto', 0x9b968c);
  }
  pano('izq', zr, ZB, 3.25, 3.5, 0.005, 'concreto', 0x9b968c);

  // ---- Rear face ----
  pano('fondo', 0.02, 5.95, 3.25, 3.5, ZB + 0.01, 'concreto', 0x9b968c);
  pano('fondo', 0.6, 1.5, 0, 2.1, ZB + 0.01, 'metal', 0x6d7472);
  ventana('fondo', 2.4, 3.6, 1.1, 2.2, ZB, {vidrio: 0x3b4a50, marco: 0x8b8d8b, nx: 2});
  ventana('fondo', 4.2, 5.2, 1.1, 2.2, ZB, {vidrio: 0x3b4a50, marco: 0x8b8d8b, nx: 2});
}
