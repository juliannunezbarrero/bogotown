export const medidas = { ancho: 10.1, fondo: 15.4, alto: 12.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8a4c40, LAD2 = 0x7b4238, CON = 0xa3967c, CON2 = 0x8d8676, MAR = 0x3a302b;
  const VID = 0x59656b, OSC = 0x1b1a1a, BLANCO = 0xe4e4de, AZUL = 0x1c55a5, AMA = 0xe9df3f;
  const X0 = 0.02, X1 = 10.08, ZF = 15.38;

  // ---------- Ground floor, set back under the upper storeys ----------
  caja(X0, X1, 0, 4.4, 3.3, ZF, 'concreto', CON2);
  caja(X0, 1.65, 0, 4.4, 0.8, 3.3, 'concreto', CON2);
  caja(4.55, X1, 0, 4.4, 0.8, 3.3, 'concreto', CON2);
  caja(1.65, 4.55, 2.75, 4.4, 0.8, 3.3, 'concreto', CON2);

  // Open garage bay: dark lining and some stock
  pano('frente', 1.65, 4.55, 0, 2.75, 3.28, 'liso', OSC);
  pano('der', 0.8, 3.3, 0, 2.75, 1.67, 'liso', 0x3b3632);
  pano('izq', 0.8, 3.3, 0, 2.75, 4.53, 'liso', 0x2b2826);
  techo(1.65, 4.55, 0.8, 3.3, 0.02, 'concreto', 0x55514b);
  caja(1.7, 2.0, 0, 1.5, 1.5, 2.2, 'liso', 0xa5764a);
  caja(2.05, 2.4, 0, 0.9, 2.2, 2.7, 'liso', 0xd0b03a);
  caja(2.05, 2.4, 0.9, 1.3, 2.2, 2.7, 'liso', 0xd8d5c8);
  // Steel door frame and shutter box
  caja(1.55, 1.68, 0, 2.8, 0.7, 0.85, 'metal', 0x9a9a94);
  caja(4.5, 4.6, 0, 2.8, 0.7, 0.85, 'metal', 0x77736c);
  caja(1.55, 4.6, 2.68, 3.05, 0.66, 0.85, 'metal', 0x8b8a83);
  aviso('frente', 1.6, 4.55, 2.72, 3.02, 0.64, 'DOMICILIOS 3102037574', {fondo: 0xe6dfa0, tinta: 0x1c1c1c});

  // Left bay: narrow barred door with goods on display
  caja(X0, 0.22, 0, 3.3, 0.68, 0.85, 'ladrillo', LAD2);
  ventana('frente', 0.25, 1.5, 0.1, 2.65, 0.8, {vidrio: 0x2b3033, marco: 0x8c8c86, nx: 2, ny: 1});
  for (let i = 0; i < 7; i++) {
    const x = 0.36 + i * 0.165;
    caja(x, x + 0.025, 0.1, 2.65, 0.71, 0.8, 'metal', 0xb5b3aa);
  }
  caja(0.28, 0.62, 0, 1.8, 0.58, 0.8, 'liso', 0x4b4560);
  caja(0.32, 0.58, 1.05, 1.6, 0.56, 0.6, 'liso', 0xd9d4cc);
  cuad([0.8, 0, 0.5], [0.88, 0, 0.5], [1.18, 1.7, 0.78], [1.1, 1.7, 0.78], 'liso', 0xc9642c);
  cuad([1.2, 0, 0.5], [1.28, 0, 0.5], [1.4, 1.7, 0.78], [1.32, 1.7, 0.78], 'liso', 0xc9642c);

  // Brick pier, small barred window, concrete column
  caja(4.6, 4.9, 0, 3.1, 0.66, 0.85, 'ladrillo', LAD);
  caja(4.9, 5.88, 0, 0.95, 0.66, 0.85, 'ladrillo', LAD);
  ventana('frente', 4.92, 5.86, 0.97, 2.75, 0.8, {vidrio: 0x48504f, marco: 0xc6c5ba, nx: 2, ny: 2});
  for (let i = 0; i < 6; i++) {
    const x = 5.02 + i * 0.15;
    caja(x, x + 0.025, 0.95, 2.78, 0.69, 0.8, 'metal', 0xd4d3c8);
  }
  aviso('frente', 5.15, 5.6, 2.05, 2.4, 0.67, 'ABIERTO', {fondo: 0xd9b36a, tinta: 0x3c5a2c});
  caja(5.88, 6.3, 0, 4.35, 0.6, 0.85, 'concreto', CON);
  pano('frente', 5.95, 6.23, 1.75, 2.15, 0.58, 'liso', 0xa9c93f);
  caja(6.3, 6.58, 0, 3.1, 0.66, 0.85, 'ladrillo', LAD);

  // Right shop window with its grille
  caja(6.58, 9.72, 0, 0.6, 0.66, 0.85, 'ladrillo', LAD);
  ventana('frente', 6.6, 9.7, 0.62, 2.7, 0.8, {vidrio: 0x3f4a4d, marco: 0xd0d0c6, nx: 4, ny: 1});
  for (let i = 0; i < 19; i++) {
    const x = 6.72 + i * 0.158;
    caja(x, x + 0.025, 0.6, 2.7, 0.69, 0.8, 'metal', 0xdad9cf);
  }
  caja(6.6, 9.7, 1.6, 1.64, 0.68, 0.8, 'metal', 0xdad9cf);
  caja(6.58, 9.72, 2.72, 3.12, 0.66, 0.85, 'liso', 0xb9b5aa);
  aviso('frente', 6.8, 9.5, 2.76, 3.08, 0.64, 'LASKONE', {fondo: 0xb9b5aa, tinta: 0x34343a});
  caja(9.72, X1, 0, 4.35, 0.6, 0.85, 'ladrillo', LAD);

  // ---------- Upper storeys ----------
  caja(X0, X1, 4.4, 10, 0.6, ZF, 'concreto', CON2);
  // Front brick layer, leaving the real recesses open
  caja(X0, 2.85, 4.7, 10, 0, 0.6, 'ladrillo', LAD);
  caja(4.7, X1, 4.7, 10, 0, 0.6, 'ladrillo', LAD);
  caja(2.85, 4.7, 4.7, 5.5, 0, 0.6, 'ladrillo', LAD);
  caja(2.85, 4.7, 7.2, 8.05, 0, 0.6, 'ladrillo', LAD);
  caja(2.85, 4.7, 9.75, 10, 0, 0.6, 'ladrillo', LAD);
  // Brick return on both side walls
  pano('izq', 0.6, 1.6, 4.75, 10, 0.005, 'ladrillo', LAD2);
  pano('der', 0.6, 1.6, 4.75, 10, 10.095, 'ladrillo', LAD2);

  // Concrete slab edge and bands
  caja(0, 10.1, 4.3, 4.78, -0.12, 0.85, 'concreto', CON);
  caja(0, 10.1, 7.2, 7.45, -0.06, 0.25, 'concreto', CON);
  caja(0, 10.1, 9.75, 10.02, -0.06, 0.25, 'concreto', CON);

  // Windows: flush + recessed pair on the left, wide flush one on the right
  for (let f = 0; f < 2; f++) {
    const b = 5.62 + f * 2.55, t = b + 1.56;
    ventana('frente', 0.95, 2.8, b, t, 0, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    ventana('frente', 2.87, 4.68, b - 0.04, t - 0.02, 0.6, {vidrio: 0x858a86, marco: MAR, nx: 2, ny: 1});
    pano('der', 0, 0.6, b - 0.1, t, 2.865, 'liso', 0x40302b);
    pano('izq', 0, 0.6, b - 0.1, t, 4.685, 'liso', 0x40302b);
    caja(2.75, 4.8, b - 0.14, b - 0.05, -0.12, 0.58, 'concreto', 0x857a68);
    caja(0.9, 2.75, b - 0.08, b, -0.07, 0.05, 'ladrillo', LAD2);
    if (f === 1) {
      ventana('frente', 6.4, 7.8, b, t, 0, {vidrio: 0x74303b, marco: MAR, nx: 2, ny: 1});
      ventana('frente', 7.8, 9.25, b, t, 0, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    } else {
      ventana('frente', 6.4, 9.25, b, t, 0, {vidrio: VID, marco: MAR, nx: 4, ny: 1});
    }
    caja(6.35, 9.3, b - 0.08, b, -0.07, 0.05, 'ladrillo', LAD2);
  }

  // ---------- Shop signs hanging under the slab ----------
  caja(0.05, 6.6, 3.3, 4.32, -0.14, 0.05, 'metal', 0x4a4a48);
  caja(6.6, 9.85, 3.3, 4.32, -0.14, 0.05, 'metal', 0x4a4a48);
  pano('frente', 0.08, 6.58, 3.33, 4.3, -0.15, 'liso', AMA);
  // blue lower swoosh
  cuad([0.08, 3.33, -0.16], [6.58, 3.33, -0.16], [6.58, 3.62, -0.16], [0.08, 3.42, -0.16], 'liso', AZUL);
  cuad([4.7, 3.5, -0.16], [6.58, 3.5, -0.16], [6.58, 4.3, -0.16], [5.95, 4.3, -0.16], 'liso', AZUL);
  aviso('frente', 0.35, 5.95, 3.95, 4.27, -0.175, 'MATERIALES PARA CONSTRUCCIÓN', {fondo: AMA, tinta: 0x15171c});
  aviso('frente', 0.72, 2.5, 3.6, 3.86, -0.175, 'CIRCULO COMERCIAL', {fondo: AMA, tinta: AZUL});
  aviso('frente', 2.6, 4.75, 3.58, 3.9, -0.175, 'PINTURAS - TUBERIA - CEMENTO', {fondo: 0xf3eda0, tinta: 0x8a7a20});
  aviso('frente', 5.15, 6.5, 3.72, 3.9, -0.175, 'DOMICILIOS', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 5.05, 6.5, 3.54, 3.71, -0.175, 'Tel: 2589050', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 5.0, 6.5, 3.35, 3.53, -0.175, '3102037574', {fondo: AZUL, tinta: 0xffffff});
  aviso('frente', 1.9, 4.7, 3.34, 3.5, -0.175, 'www.circulocomercial.com', {fondo: AZUL, tinta: 0xf2ec62});
  // double "C" logo
  const arco = (cx, cy, r0, r1, col, z) => {
    const n = 10, ini = 0.75, fin = Math.PI * 2 - 0.75;
    for (let i = 0; i < n; i++) {
      const a = ini + (fin - ini) * i / n, b = ini + (fin - ini) * (i + 1) / n;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z],
           [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z],
           [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', col);
    }
  };
  arco(0.42, 3.69, 0.17, 0.25, AZUL, -0.18);
  arco(0.47, 3.69, 0.07, 0.13, 0x17365f, -0.18);

  // Light blue + PAVCO sign
  pano('frente', 6.62, 8.35, 3.33, 4.3, -0.15, 'liso', 0x3f8fd0);
  aviso('frente', 6.75, 8.2, 3.98, 4.24, -0.165, 'DEPÓSITO', {fondo: 0x3f8fd0, tinta: 0xffffff});
  aviso('frente', 6.75, 8.2, 3.78, 3.95, -0.165, 'CIRCULO COMERCIAL', {fondo: 0x3f8fd0, tinta: 0xffffff});
  aviso('frente', 6.75, 8.2, 3.4, 3.68, -0.165, 'Tel: 258 9050', {fondo: 0x2467ad, tinta: 0xffffff});
  pano('frente', 8.35, 9.83, 3.33, 4.3, -0.15, 'liso', 0xeef2f4);
  aviso('frente', 8.55, 9.7, 3.83, 4.18, -0.165, 'PAVCO', {fondo: 0xeef2f4, tinta: 0x1d3f7c});
  aviso('frente', 8.95, 9.7, 3.57, 3.8, -0.165, 'wavin', {fondo: 0x3a8ed0, tinta: 0xffffff});
  cuad([8.35, 3.33, -0.16], [8.85, 3.33, -0.16], [8.35, 3.85, -0.16], [8.35, 3.85, -0.16], 'liso', 0x2467ad);

  // ---------- Roof, parapets and rear rooftop volume ----------
  techo(0.2, 9.9, 0.2, 15.2, 10.03, 'concreto', 0x77736b);
  caja(X0, X1, 10, 11, 0, 0.2, 'ladrillo', LAD);
  caja(X0, 0.2, 10, 11, 0.2, 10, 'ladrillo', LAD2);
  caja(9.9, X1, 10, 11, 0.2, ZF, 'ladrillo', LAD2);
  caja(5, 9.9, 10, 11, 15.2, ZF, 'ladrillo', LAD2);
  caja(0, 10.1, 11, 11.06, -0.03, 0.23, 'concreto', 0x6b5148);
  caja(0, 0.23, 11, 11.06, 0.23, 10, 'concreto', 0x6b5148);
  caja(9.87, 10.1, 11, 11.06, 0.23, 15.4, 'concreto', 0x6b5148);

  caja(X0, 5, 10, 12.6, 10, ZF, 'ladrillo', LAD);
  caja(0, 5.05, 12.6, 12.7, 9.95, 15.4, 'concreto', 0x7d6a5e);
  ventana('frente', 0.7, 2.3, 11.1, 12.2, 10, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  caja(3.3, 4.2, 10, 12.1, 9.94, 10.02, 'metal', 0x6a6d6c);
  ventana('der', 11.6, 13.6, 11.1, 12.2, 5, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});

  // Blue water tank on its plinth
  caja(0.7, 1.9, 10, 10.5, 6.6, 7.8, 'concreto', CON2);
  caja(0.75, 1.85, 10.5, 11.35, 6.75, 7.65, 'liso', 0x2465b5);
  caja(0.87, 1.73, 10.5, 11.35, 6.63, 7.77, 'liso', 0x2465b5);
  caja(1.05, 1.55, 11.35, 11.45, 6.95, 7.45, 'liso', 0x1c4f92);

  // ---------- Back facade (inferred) ----------
  caja(0, 10.1, 4.4, 4.65, 15.3, 15.4, 'concreto', CON);
  caja(0, 10.1, 7.2, 7.45, 15.3, 15.4, 'concreto', CON);
  for (let f = 0; f < 2; f++) {
    const b = 5.65 + f * 2.55;
    rejilla(0.8, 9.3, b, b + 1.35, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: VID, marco: MAR, nx: 2, ny: 1, saliente: 0.02});
    }, {margenX: 0.45, margenY: 0});
  }
  pano('fondo', 1.2, 2.2, 0, 2.2, 15.39, 'metal', 0x5a5c5a);
  ventana('fondo', 4, 6, 1.1, 2.4, ZF, {vidrio: VID, marco: MAR, nx: 2, ny: 1, saliente: 0.02});
}
