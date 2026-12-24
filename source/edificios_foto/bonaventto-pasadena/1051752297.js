export const medidas = { ancho: 9.0, fondo: 13.6, alto: 7.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.0, ZB = 13.4;
  const blanco = 0xe6e6e3, blanco2 = 0xd8d8d5, madera = 0x57291f, bronce = 0x40352e;
  const teja = 0xa6563f, teja2 = 0x8a4433, vid = 0x59656b, gris = 0x8b8a86, ladr = 0x8c4a38;

  // ---------- Massing ----------
  caja(0, W, 0, 2.5, 1.0, ZB, 'concreto', blanco);        // recessed ground floor
  caja(0, W, 2.45, 5.2, 0.45, ZB, 'concreto', blanco);    // upper floor
  // front stucco skin of the upper floor, leaving the balcony recess open
  caja(0, 0.55, 2.45, 5.2, 0, 0.45, 'concreto', blanco);
  caja(4.05, W, 2.45, 5.2, 0, 0.45, 'concreto', blanco);
  caja(0.55, 4.05, 4.95, 5.2, 0, 0.45, 'concreto', blanco);
  caja(0, W, 0, 0.1, 0.4, 1.0, 'ladrillo', 0x94604c);     // entrance step

  // ---------- Balcony window (left) ----------
  caja(0.5, 4.1, 2.45, 2.66, -0.3, 0.45, 'liso', blanco2);
  caja(0.55, 4.05, 2.66, 2.72, -0.26, 0.45, 'ladrillo', ladr);
  ventana('frente', 0.6, 4.0, 2.74, 4.93, 0.45, {vidrio: vid, marco: bronce, grosor: 0.08, nx: 3, ny: 1});
  baranda('frente', 0.6, 4.0, 2.72, -0.2, {alto: 0.8, color: gris, cada: 0.14});
  baranda('izq', -0.2, 0.0, 2.72, 0.6, {alto: 0.8, color: gris, cada: 0.1});
  baranda('der', -0.2, 0.0, 2.72, 4.0, {alto: 0.8, color: gris, cada: 0.1});

  // ---------- Timber bay window (right) ----------
  const bx0 = 4.75, bx1 = 7.55, bz = -0.6;
  caja(bx0, bx1, 3.2, 5.08, bz, 0, 'liso', madera);
  caja(bx0 - 0.05, bx1 + 0.05, 3.12, 3.24, bz - 0.07, 0, 'liso', madera);
  ventana('frente', bx0 + 0.04, bx0 + 0.42, 3.27, 5.0, bz, {vidrio: vid, marco: madera, grosor: 0.06});
  ventana('frente', bx0 + 0.42, bx1 - 0.42, 3.27, 5.0, bz, {vidrio: 0x6b777c, marco: madera, grosor: 0.07});
  ventana('frente', bx1 - 0.42, bx1 - 0.04, 3.27, 5.0, bz, {vidrio: vid, marco: madera, grosor: 0.06});
  ventana('der', bz + 0.03, -0.03, 3.27, 5.0, bx1, {vidrio: vid, marco: madera, grosor: 0.06, saliente: 0.04});
  ventana('izq', bz + 0.03, -0.03, 3.27, 5.0, bx0, {vidrio: vid, marco: madera, grosor: 0.06, saliente: 0.04});
  for (let i = 0; i < 3; i++) {
    const x = bx0 + 0.4 + i * 0.95;
    caja(x, x + 0.1, 3.02, 3.14, -0.45, 0, 'liso', madera);
  }

  // ---------- Ground floor ----------
  // barred window below the balcony
  ventana('frente', 0.7, 3.8, 0.75, 2.3, 1.0, {vidrio: 0x353c40, marco: bronce, grosor: 0.07, nx: 3, ny: 1});
  caja(0.65, 3.85, 0.66, 0.75, 0.82, 1.0, 'ladrillo', ladr);
  caja(0.65, 3.85, 2.3, 2.36, 0.84, 1.0, 'metal', 0x2e2c2b);
  baranda('frente', 0.7, 3.8, 0.75, 0.88, {alto: 1.57, color: 0x2e2c2b, cada: 0.14});
  // number plate
  aviso('frente', 0.12, 0.52, 1.75, 1.95, 0.98, '37', {fondo: 0x23402f, tinta: 0xf0f0ea});
  // entrance door
  caja(4.15, 5.2, 0.1, 2.35, 0.94, 1.0, 'metal', 0x37322f);
  ventana('frente', 4.25, 4.8, 0.3, 2.25, 0.94, {vidrio: 0x3c4549, marco: 0x4a443f, grosor: 0.05, nx: 1, ny: 3});
  caja(4.9, 5.1, 0.2, 2.25, 0.91, 0.95, 'metal', 0x4a443f);
  // wide dark opening with metal bars, below the bay
  ventana('frente', 5.5, 8.6, 0.35, 2.3, 1.0, {vidrio: 0x2f3539, marco: 0x35302d, grosor: 0.08, nx: 4, ny: 1});
  caja(5.45, 8.65, 0.27, 0.35, 0.82, 1.0, 'liso', blanco2);
  caja(5.45, 8.65, 2.3, 2.36, 0.84, 1.0, 'metal', 0x2e2c2b);
  baranda('frente', 5.5, 8.6, 0.35, 0.88, {alto: 1.97, color: 0x2e2c2b, cada: 0.14});

  // ---------- Eaves ----------
  caja(0, W, 5.08, 5.36, -0.5, 0.6, 'liso', blanco);
  caja(0.4, 7.95, 5.05, 5.3, -0.8, -0.5, 'liso', blanco2);
  caja(0, W, 5.36, 5.42, -0.53, 0.6, 'liso', 0x77766f);
  // clay tile strip over the windows
  const tx0 = 0.4, tx1 = 7.95, n = 34, dx = (tx1 - tx0) / n;
  const ya = 5.31, za = -0.86, yb = 5.56, zb = 0.2;
  inclinado(tx0, tx1, ya, za, yb, zb, 'liso', teja2);
  caja(tx0, tx1, 5.25, 5.31, -0.84, -0.5, 'liso', teja2);
  for (let i = 0; i < n; i++) {
    const a = tx0 + i * dx + 0.02, b = a + dx - 0.04, m = (a + b) / 2, h = 0.08;
    const c = i % 3 === 0 ? 0xb5654c : teja;
    cuad([a, ya, za], [m, ya + h, za], [m, yb + h, zb], [a, yb, zb], 'liso', c);
    cuad([m, ya + h, za], [b, ya, za], [b, yb, zb], [m, yb + h, zb], 'liso', c);
    cuad([a, ya, za], [b, ya, za], [m, ya + h, za], [m, ya + h, za], 'liso', teja2);
  }
  cuad([tx0, 5.3, za], [tx0, 5.3, zb], [tx0, yb, zb], [tx0, ya, za], 'liso', blanco2);
  cuad([tx1, 5.3, za], [tx1, 5.3, zb], [tx1, yb, zb], [tx1, ya, za], 'liso', blanco2);
  // rear eave
  caja(0, W, 5.1, 5.36, 13.0, 13.6, 'liso', blanco2);

  // ---------- Low-pitched roof ----------
  const rf = 0x9a958b;
  caja(0, W, 5.2, 5.36, 0.5, 13.2, 'liso', blanco2);
  inclinado(0, W, 5.4, 0.2, 6.15, 6.7, 'concreto', rf);
  inclinado(0, W, 5.36, 13.6, 6.15, 6.9, 'concreto', rf);
  techo(0, W, 6.7, 6.9, 6.15, 'concreto', 0x85807a);
  for (const x of [0, W]) {
    cuad([x, 5.3, 0.2], [x, 5.3, 13.6], [x, 6.15, 6.9], [x, 6.15, 6.7], 'concreto', blanco2);
  }
  for (let i = 1; i < 10; i++) {
    const x = i * 0.9;
    cuad([x, 5.4, 0.2], [x, 5.45, 0.2], [x, 6.19, 6.7], [x, 6.15, 6.7], 'liso', 0x7d786f);
  }

  // ---------- Blue water tanks ----------
  caja(5.6, 8.2, 5.5, 6.25, 7.4, 8.8, 'concreto', 0xbdbbb5);
  const tanque = (cx, cz) => {
    const N = 10, r0 = 0.45, r1 = 0.55, y0 = 6.25, y1 = 7.02, y2 = 7.16;
    for (let i = 0; i < N; i++) {
      const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
      const p = (r, t, y) => [cx + r * Math.cos(t), y, cz + r * Math.sin(t)];
      cuad(p(r0, a, y0), p(r0, b, y0), p(r1, b, y1), p(r1, a, y1), 'liso', 0x2f6ea8);
      cuad(p(r1, a, y1), p(r1, b, y1), p(0.15, b, y2), p(0.15, a, y2), 'liso', 0x27608f);
    }
    techo(cx - 0.14, cx + 0.14, cz - 0.14, cz + 0.14, y2, 'liso', 0x27608f);
  };
  tanque(6.25, 8.1);
  tanque(7.5, 8.1);

  // ---------- Back facade (inferred) ----------
  rejilla(0.5, 8.5, 3.2, 4.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: vid, marco: bronce, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0.05});
  ventana('fondo', 0.9, 4.2, 0.12, 2.25, ZB, {vidrio: vid, marco: bronce, nx: 3, ny: 1});
  ventana('fondo', 5.2, 6.8, 1.05, 2.25, ZB, {vidrio: vid, marco: bronce, nx: 2, ny: 1});
  caja(7.4, 8.3, 0, 2.15, ZB, ZB + 0.05, 'metal', 0x5a544e);
}
