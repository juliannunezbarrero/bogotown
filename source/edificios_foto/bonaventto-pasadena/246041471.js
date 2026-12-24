export const medidas = { ancho: 9.9, fondo: 24, alto: 10.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.9, D = 24;
  const blanco = 0xe9eaec, blanco2 = 0xdcdee1, remate = 0xb4b7ba;
  const negro = 0x211f22, marron = 0x3a302c, vidrio = 0x59534c;
  const lateral = 0x4a5254, cubierta = 0xc3c8cb;
  const X1 = 6.6;   // end of the projecting upper volume
  const R = 1.0;    // recess depth
  const H1 = 2.8, H2 = 5.45, HP = 6.2;

  // ---------- Massing ----------
  caja(0.04, W, 0, H1, R, D, 'liso', blanco);
  caja(0.04, X1, H1, H2, 0, D, 'liso', blanco);
  caja(X1, W, H1, H2, R, D, 'liso', blanco);
  caja(0, 0.04, 0, H2, 0, 1.6, 'liso', blanco);

  // Dark cladding on the left side
  caja(0, 0.04, 0, H2, 1.6, D, 'metal', lateral);
  for (let z = 2.6; z < D - 0.5; z += 1.5) {
    pano('izq', z, z + 0.06, 0.1, H2, -0.005, 'metal', 0x363d3f);
  }

  // ---------- Continuous parapet / cornice ----------
  caja(0, W, H2, HP, -0.25, R + 0.3, 'liso', blanco);
  caja(0, W, HP, HP + 0.07, -0.31, R + 0.35, 'metal', remate);
  caja(0, W, H2 - 0.05, H2 + 0.03, -0.28, 0.02, 'liso', blanco2);

  // ---------- Upper floor windows ----------
  function ventanaAlta(a0, a1, p, lado) {
    const y0 = 3.55, y1 = 5.2;
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vidrio, marco: marron, grosor: 0.08, saliente: 0.06});
    const w = a1 - a0;
    const m = lado > 0 ? a0 + w * 0.7 : a0 + w * 0.3;
    caja(m - 0.035, m + 0.035, y0, y1, p - 0.05, p + 0.01, 'metal', marron);
    caja(a0, a1, y1 - 0.4, y1 - 0.34, p - 0.05, p + 0.01, 'metal', marron);
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.08, y0, p - 0.09, p + 0.02, 'liso', blanco2);
  }
  ventanaAlta(0.55, 2.05, 0, 1);
  ventanaAlta(2.45, 3.95, 0, 1);
  ventanaAlta(4.4, 5.9, 0, -1);
  ventanaAlta(7.55, 9.05, R, 1);

  // ---------- Ground floor under the overhang ----------
  caja(0, 0.3, 0, H1, 0, R, 'liso', blanco);
  caja(4.9, 5.25, 0, H1, 0, R, 'liso', blanco);
  caja(6.3, X1, 0, H1, 0, R, 'liso', blanco);

  // Dark garage gates
  caja(0.3, 4.9, 0, H1, 0.32, 0.4, 'metal', negro);
  for (let i = 0; i <= 30; i++) {
    const x = 0.32 + i * (4.52 / 30);
    caja(x, x + 0.045, 0.08, 2.7, 0.27, 0.33, 'metal', 0x37302f);
  }
  for (const y of [0.06, 1.25, 2.1, 2.66]) {
    caja(0.3, 4.9, y, y + 0.07, 0.24, 0.33, 'metal', negro);
  }
  for (const x of [1.8, 3.35]) {
    caja(x, x + 0.09, 0, H1, 0.22, 0.33, 'metal', negro);
  }

  // Narrow entrance with ornamental grille
  caja(5.25, 6.3, 0, H1, 0.4, 0.46, 'vidrio', 0x34383b);
  for (let i = 0; i < 6; i++) {
    const x = 5.28 + i * 0.19;
    caja(x, x + 0.035, 0, 2.75, 0.34, 0.41, 'metal', negro);
  }
  for (let j = 0; j < 7; j++) {
    const y = 0.05 + j * 0.43;
    caja(5.25, 6.3, y, y + 0.04, 0.34, 0.41, 'metal', negro);
    if (j < 6) {
      cuad([5.27, y, 0.335], [5.33, y, 0.335], [6.28, y + 0.43, 0.335], [6.22, y + 0.43, 0.335], 'metal', negro);
      cuad([6.22, y, 0.335], [6.28, y, 0.335], [5.33, y + 0.43, 0.335], [5.27, y + 0.43, 0.335], 'metal', negro);
    }
  }

  // Large barred window in the recessed bay
  ventana('frente', 7.2, 9.4, 0.6, 2.45, R, {vidrio: 0x34383b, marco: negro, nx: 3, ny: 1});
  for (let i = 1; i < 14; i++) {
    const x = 7.2 + i * (2.2 / 14);
    caja(x - 0.012, x + 0.012, 0.6, 2.45, R - 0.06, R - 0.02, 'metal', negro);
  }

  // Black fence closing the recessed bay, on a low white wall
  caja(X1, W, 0, 0.35, 0.05, 0.2, 'liso', blanco);
  caja(X1, X1 + 0.12, 0, 2.55, 0.03, 0.17, 'metal', negro);
  caja(W - 0.12, W, 0, 2.55, 0.03, 0.17, 'metal', negro);
  for (const y of [0.5, 2.15]) {
    caja(X1, W, y, y + 0.08, 0.07, 0.15, 'metal', negro);
  }
  for (let i = 1; i < 21; i++) {
    const x = X1 + i * (3.3 / 21);
    caja(x - 0.018, x + 0.018, 0.33, 2.55, 0.09, 0.13, 'metal', negro);
  }

  // White downpipe at the right end
  caja(W - 0.2, W - 0.1, 0, H2, R - 0.1, R + 0.01, 'liso', blanco2);

  // ---------- Low-pitched metal roof ----------
  const zc = 12, yb = 5.9, yc = 6.7, zf = R + 0.3;
  inclinado(0, W, yb, zf, yc, zc, 'metal', cubierta);
  cuad([0, yc, zc], [W, yc, zc], [W, yb, D], [0, yb, D], 'metal', cubierta);
  for (const x of [0, W]) {
    const c = x === 0 ? lateral : blanco2;
    cuad([x, H2, zf], [x, H2, zc], [x, yc, zc], [x, yb, zf], 'liso', c);
    cuad([x, H2, zc], [x, H2, D], [x, yb, D], [x, yc, zc], 'liso', c);
  }
  pano('fondo', 0, W, H2, yb, D, 'liso', blanco2);
  // Sheet ribs and ridge cap
  for (let i = 1; i < 16; i++) {
    const x = i * W / 16;
    inclinado(x - 0.03, x + 0.03, yb + 0.02, zf, yc + 0.02, zc, 'metal', 0xa7adb1);
    cuad([x - 0.03, yc + 0.02, zc], [x + 0.03, yc + 0.02, zc], [x + 0.03, yb + 0.02, D], [x - 0.03, yb + 0.02, D], 'metal', 0xa7adb1);
  }
  caja(0, W, yc - 0.05, yc + 0.05, zc - 0.15, zc + 0.15, 'metal', remate);

  // Dark roof equipment close to the right end
  caja(8.6, 9.6, 5.6, 6.55, 1.8, 2.8, 'liso', 0x2c2d2f);

  // ---------- Dark glazed roof turret ----------
  const tx0 = 0.9, tx1 = 3.1, tz0 = 10, tz1 = 12.2;
  caja(tx0, tx1, H2, 7.7, tz0, tz1, 'metal', 0x34393b);
  caja(tx0 + 0.1, tx1 - 0.1, 7.7, 10.0, tz0 + 0.1, tz1 - 0.1, 'vidrio', 0x8b999d);
  for (const x of [tx0, (tx0 + tx1) / 2 - 0.05, tx1 - 0.1]) {
    caja(x, x + 0.1, 7.7, 10.0, tz0, tz0 + 0.12, 'metal', negro);
    caja(x, x + 0.1, 7.7, 10.0, tz1 - 0.12, tz1, 'metal', negro);
  }
  for (const x of [tx0, tx1 - 0.12]) {
    caja(x, x + 0.12, 7.7, 10.0, (tz0 + tz1) / 2 - 0.05, (tz0 + tz1) / 2 + 0.05, 'metal', negro);
  }
  caja(tx0, tx1, 8.8, 8.9, tz0, tz1, 'metal', negro);
  caja(tx0 - 0.1, tx1 + 0.1, 10.0, 10.2, tz0 - 0.1, tz1 + 0.1, 'metal', negro);

  // ---------- Back facade (inferred) ----------
  rejilla(0.5, W - 0.5, 3.5, 5.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: vidrio, marco: marron, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0.05});
  ventana('fondo', 1.0, 3.4, 1.0, 2.4, D, {vidrio: vidrio, marco: marron, nx: 3, ny: 1});
  ventana('fondo', 6.4, 8.8, 1.0, 2.4, D, {vidrio: vidrio, marco: marron, nx: 3, ny: 1});
  pano('fondo', 4.4, 5.4, 0, 2.2, D + -0.0 , 'metal', negro);
}
