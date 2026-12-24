export const medidas = { ancho: 10.1, fondo: 32.3, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 10.1, D = 32.3;
  const AM = 0xe3a51c, AMO = 0xc98d17, MARR = 0x4a3524, NEGRO = 0x24211f;
  const VID = 0x39454c, BLANCO = 0xe6e6e0, AZUL = 0x1f3f78, GRIS = 0x8b8a84;
  const V = -0.9;   // plane of the projecting upper floor
  const ZS = 4;     // start of the rear shed

  // ---------- front volume ----------
  caja(0, W, 0, 3.35, 0.5, ZS, 'liso', AM);
  caja(0, 4.5, 0, 3.35, 0, 0.5, 'liso', AM);
  caja(7.3, W, 0, 3.35, 0, 0.5, 'liso', AM);
  caja(4.5, 7.3, 2.75, 3.35, 0, 0.5, 'liso', AM);
  caja(0, W, 3.35, 6.72, V, ZS, 'liso', AM);
  // top edge
  caja(0, W, 6.72, 6.8, V - 0.12, ZS, 'liso', AMO);
  caja(0, W, 6.8, 6.9, V - 0.2, ZS, 'metal', MARR);
  techo(0.05, W - 0.05, V, ZS, 6.91, 'metal', 0x77736b);
  // lower edge of the overhang
  caja(0, W, 3.3, 3.4, V - 0.03, V + 0.1, 'liso', AMO);

  // ---------- upper windows ----------
  const wy0 = 5.0, wy1 = 6.45, o = {vidrio: VID, marco: MARR, grosor: 0.06};
  function vent(a0, a1, ny){
    ventana('frente', a0, a1, wy0, wy1, V, {vidrio: VID, marco: MARR, grosor: 0.06, nx: 1, ny: ny});
  }
  vent(1.0, 1.65, 2);
  vent(1.65, 3.2, 1);
  vent(3.2, 3.75, 2);
  vent(5.8, 6.25, 2);
  vent(6.25, 7.9, 1);
  vent(7.9, 8.6, 2);
  caja(0.95, 3.75, 4.92, 5.0, V - 0.1, V, 'liso', AMO);
  caja(5.8, 8.65, 4.92, 5.0, V - 0.1, V, 'liso', AMO);

  // ---------- arrow signs ----------
  function flecha(x0, x1, yc, h, z, col){
    const xm = x0 + h * 0.9;
    cuad([x0, yc, z], [xm, yc + h / 2, z], [xm, yc, z], [xm, yc - h / 2, z], 'liso', col);
    pano('frente', xm, x1, yc - h * 0.3, yc + h * 0.3, z, 'liso', col);
  }
  // tall hanging sign
  caja(3.55, 5.95, 3.95, 6.55, V - 0.12, V, 'liso', BLANCO);
  flecha(3.85, 5.7, 5.95, 0.62, V - 0.135, 0xb9ab2a);
  flecha(3.93, 5.65, 5.95, 0.5, V - 0.15, 0xe9df45);
  pano('frente', 3.85, 5.65, 5.36, 5.42, V - 0.135, 'liso', 0xb8bab4);
  pano('frente', 4.05, 5.45, 5.2, 5.25, V - 0.135, 'liso', 0xb8bab4);
  // QR code
  pano('frente', 4.5, 5.0, 4.38, 4.88, V - 0.13, 'liso', 0xf4f4f0);
  rejilla(4.52, 4.98, 4.4, 4.86, 7, 7, (a0, a1, y0, y1, i, j) => {
    const esquina = (i < 2 && j < 2) || (i < 2 && j > 4) || (i > 4 && j > 4);
    if (esquina || (i * 3 + j * 5 + i * j) % 3 === 0)
      pano('frente', a0, a1, y0, y1, V - 0.145, 'liso', 0x55585a);
  }, {margenX: 0, margenY: 0});
  // long low sign
  caja(2.65, 7.65, 3.38, 4.12, V - 0.2, V, 'liso', BLANCO);
  flecha(2.75, 4.65, 3.75, 0.6, V - 0.215, 0xb9ab2a);
  flecha(2.83, 4.6, 3.75, 0.48, V - 0.23, 0xe9df45);
  aviso('frente', 4.75, 7.55, 3.63, 3.95, V - 0.215, '310 7777777 - 317 7777077', {fondo: BLANCO, tinta: 0x2b2b2b});
  pano('frente', 5.0, 7.3, 3.5, 3.55, V - 0.215, 'liso', 0x6d6d6d);

  // floodlights on the top edge
  for (const x of [0.6, 5.35]) {
    caja(x - 0.03, x + 0.03, 6.62, 6.74, V - 0.3, V, 'metal', NEGRO);
    caja(x - 0.12, x + 0.12, 6.58, 6.74, V - 0.4, V - 0.28, 'metal', 0xd8d8d2);
  }

  // ---------- ground floor ----------
  // left shop window with grille
  ventana('frente', 0.55, 4.0, 0.75, 2.65, 0, {vidrio: 0x2b3338, marco: NEGRO, grosor: 0.08, nx: 4, ny: 2});
  for (let i = 1; i < 16; i++) {
    const x = 0.6 + i * 0.21;
    caja(x - 0.012, x + 0.012, 0.8, 2.6, -0.07, 0, 'metal', NEGRO);
  }
  caja(0.45, 4.1, 0.65, 0.75, -0.08, 0, 'liso', AMO);
  // recessed entrance: grille door and display
  ventana('frente', 4.6, 5.85, 0.05, 2.7, 0.5, {vidrio: 0x2b3338, marco: 0x3a3733, nx: 2, ny: 3});
  ventana('frente', 5.85, 7.2, 0.05, 2.7, 0.5, {vidrio: 0x262b2e, marco: 0x3a3733, nx: 2, ny: 1});
  for (let i = 1; i < 9; i++) {
    const x = 4.6 + i * 0.14;
    caja(x - 0.012, x + 0.012, 0.05, 2.7, 0.42, 0.5, 'metal', 0xb9b6ac);
  }
  caja(4.5, 7.3, 0, 0.06, 0, 0.5, 'concreto', GRIS);
  // blue metal door
  caja(7.72, 9.18, 0, 2.7, -0.05, 0, 'metal', 0x162c56);
  pano('frente', 7.8, 8.43, 0.06, 2.62, -0.06, 'metal', AZUL);
  pano('frente', 8.47, 9.1, 0.06, 2.62, -0.06, 'metal', AZUL);
  rejilla(7.8, 9.1, 0.1, 2.6, 2, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.07, 'metal', 0x274c8c);
  }, {margenX: 0.1, margenY: 0.1});
  caja(8.36, 8.4, 1.05, 1.25, -0.12, -0.05, 'metal', 0xc8c8c0);
  // small shop signs under the overhang
  caja(4.55, 7.25, 2.76, 3.28, -0.06, 0, 'liso', BLANCO);
  aviso('frente', 4.6, 7.2, 2.8, 3.24, -0.07, 'TORNILLOS', {fondo: 0xf0e6d2, tinta: 0xe0641a});
  caja(7.7, 9.2, 2.76, 3.28, -0.06, 0, 'liso', BLANCO);
  aviso('frente', 7.74, 9.16, 2.8, 3.24, -0.07, 'TORNILLOS', {fondo: 0xf0e6d2, tinta: 0xe0641a});
  // meter box and base course
  caja(9.45, 9.85, 1.0, 1.6, -0.06, 0, 'metal', 0xc9c7bd);
  caja(0, 4.5, 0, 0.3, -0.03, 0, 'liso', 0x8a6a2a);
  caja(9.2, W, 0, 0.3, -0.03, 0, 'liso', 0x8a6a2a);

  // ---------- rear shed with sloping corrugated roof ----------
  const HI = 9.2, HD = 7.2, HB = 6.7;
  const alt = x => HI + (HD - HI) * x / W;
  caja(0, W, 0, HB, ZS, D, 'ladrillo', 0x9a7a62);
  // rusty corrugated upper faces
  const OX = [0x7b5644, 0x8d6a56, 0x6a4a3c, 0x94786a, 0x805b48];
  const n = 34;
  for (let i = 0; i < n; i++) {
    const a = W * i / n, b = W * (i + 1) / n;
    const c = OX[(i * 7 + (i % 3)) % 5];
    cuad([a, HB, ZS], [b, HB, ZS], [b, alt(b), ZS], [a, alt(a), ZS], 'metal', c);
    cuad([a, HB, D], [b, HB, D], [b, alt(b), D], [a, alt(a), D], 'metal', c);
  }
  pano('izq', ZS, D, HB, HI, 0, 'metal', 0x80604f);
  pano('der', ZS, D, HB, HD, W, 'metal', 0x80604f);
  // roof sheets and translucent strips
  const m = 12, zr0 = ZS - 0.2;
  for (let k = 0; k < m; k++) {
    const z0 = zr0 + (D - zr0) * k / m, z1 = zr0 + (D - zr0) * (k + 1) / m;
    cuad([0, HI + 0.05, z0], [W, HD + 0.05, z0], [W, HD + 0.05, z1], [0, HI + 0.05, z1],
      'metal', k % 2 ? 0x7d7c74 : 0x86847b);
    if (k % 3 === 1)
      cuad([2.5, alt(2.5) + 0.08, z0 + 0.6], [7.5, alt(7.5) + 0.08, z0 + 0.6],
        [7.5, alt(7.5) + 0.08, z0 + 1.5], [2.5, alt(2.5) + 0.08, z0 + 1.5], 'liso', 0xb9c2b8);
  }
  // dark green roof edge facing the street
  cuad([0, HI - 0.1, zr0], [W, HD - 0.1, zr0], [W, HD + 0.06, zr0], [0, HI + 0.06, zr0], 'metal', 0x4b5648);
  cuad([0, HI - 0.1, zr0], [W, HD - 0.1, zr0], [W, HD - 0.1, ZS], [0, HI - 0.1, ZS], 'metal', 0x4b5648);
  // ridge flashing along the high side
  caja(0, 0.2, HI - 0.05, HI + 0.12, zr0, D, 'metal', 0x5d6058);

  // ---------- party walls and back ----------
  for (let z = 8; z < D - 1; z += 4.8) {
    pano('izq', z, z + 0.3, 0, HB, -0 + 0.0, 'concreto', GRIS);
    pano('der', z, z + 0.3, 0, HB, W, 'concreto', GRIS);
  }
  rejilla(0.6, 9.5, 4.0, 5.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: VID, marco: 0x4c4a46, nx: 3, ny: 2, saliente: 0.06});
    pano('fondo', a0 + 0.08, a1 - 0.08, y0 + 0.08, y1 - 0.08, D, 'vidrio', VID);
  }, {margenX: 0.4, margenY: 0});
  pano('fondo', 3.6, 6.5, 0, 3.0, D, 'metal', 0x5f6668);
}
