export const medidas = { ancho: 21.2, fondo: 12.1, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 21.2, D = 12.1, XM = 12.4;
  const CREMA = 0xb9aa90, LADR = 0x8a624b, LADR2 = 0x7b5644, OSC = 0x2c2a29;
  const VID = 0x39444a, MARCO = 0x4a4038, LOSA = 0xc4b8a2, CUB = 0x8b8780;

  // ---------- main volumes ----------
  caja(0, W, 0, 3.0, 0.6, D, 'concreto', 0x9c9080);          // recessed ground floor
  caja(0, XM, 3.0, 5.6, 0, D, 'ladrillo', LADR);             // left wing, lower
  caja(XM, W, 3.0, 6.4, 0, D, 'ladrillo', LADR2);            // right wing, taller
  cuad([0, 2.99, 0], [W, 2.99, 0], [W, 2.99, 0.6], [0, 2.99, 0.6], 'liso', 0x6d655b);

  // plastered party walls and back
  pano('izq', 0, D, 3.0, 5.6, -0.0 + 0.0, 'concreto', CREMA);
  caja(0, XM, 3.0, 5.58, D - 0.06, D, 'concreto', CREMA);
  caja(XM, W, 3.0, 6.38, D - 0.06, D, 'concreto', CREMA);

  // ---------- left roof: projecting pale slab and parapet ----------
  caja(0, XM, 5.6, 5.82, -0.55, 0.5, 'concreto', LOSA);
  cuad([0, 5.59, -0.55], [XM, 5.59, -0.55], [XM, 5.59, 0], [0, 5.59, 0], 'liso', 0x8d8474);
  techo(0.2, XM, 0.5, D - 0.2, 5.64, 'concreto', CUB);
  caja(0, 0.2, 5.6, 5.95, 0.5, D, 'concreto', CREMA);
  caja(0.2, XM, 5.6, 5.95, D - 0.2, D, 'concreto', CREMA);
  // roof sheet joints
  for (let i = 1; i < 8; i++) {
    const x = 0.2 + i * 1.52;
    caja(x - 0.04, x + 0.04, 5.6, 5.72, 0.5, D - 0.2, 'metal', 0x77746e);
  }

  // ---------- right roof ----------
  techo(XM + 0.2, W - 0.2, 0.2, D - 0.2, 6.44, 'concreto', CUB);
  caja(XM, W, 6.4, 6.75, -0.12, 0.2, 'concreto', 0xa08d78);
  caja(XM, W, 6.4, 6.75, D - 0.2, D, 'concreto', CREMA);
  caja(XM, XM + 0.2, 6.4, 6.75, 0.2, D - 0.2, 'concreto', CREMA);
  caja(W - 0.2, W, 6.4, 6.75, 0.2, D - 0.2, 'concreto', CREMA);
  caja(17.6, 19.2, 6.4, 6.9, 7.2, 8.8, 'concreto', 0xa79d8c);

  // ---------- upper floor, left: long glazed band ----------
  caja(0, XM, 3.62, 3.84, -0.14, 0, 'concreto', 0xa3937c);
  rejilla(0.25, XM - 0.2, 3.95, 5.4, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 2, saliente: 0.05});
  }, {margenX: 0.16, margenY: 0});
  for (let i = 0; i <= 5; i++) {
    const x = 0.25 + i * (XM - 0.45) / 5;
    caja(Math.max(0, x - 0.13), x + 0.13, 3.84, 5.6, -0.13, 0, 'ladrillo', 0x94705a);
  }

  // ---------- upper floor, right: brown brick, two wide windows ----------
  caja(XM, XM + 0.35, 3.0, 6.4, -0.12, 0, 'ladrillo', LADR);
  caja(W - 0.35, W, 3.0, 6.4, -0.12, 0, 'ladrillo', LADR);
  caja(16.62, 16.98, 3.62, 6.4, -0.12, 0, 'ladrillo', LADR);
  for (const [a, b] of [[13.15, 16.25], [17.35, 20.45]]) {
    ventana('frente', a, b, 4.1, 5.65, 0, {vidrio: VID, marco: 0x5b4c40, nx: 3, ny: 2, grosor: 0.08});
    caja(a - 0.12, b + 0.12, 3.96, 4.1, -0.16, 0, 'concreto', 0xb0a18a);
    caja(a - 0.12, b + 0.12, 5.65, 5.83, -0.16, 0, 'concreto', 0xb0a18a);
  }

  // ---------- ground floor: shops ----------
  const locales = [
    {a: 0.0,  b: 4.2,  s: 0xa5231f, t: 'Hornitos', tinta: 0xffffff, toldo: 0x7c1f1c},
    {a: 4.2,  b: 8.3,  s: 0x2b302b, t: null, toldo: 0x2f6b48},
    {a: 8.3,  b: 12.4, s: 0x3b2a22, t: null, toldo: 0x2f6b48},
    {a: 12.4, b: 16.8, s: 0xc02a2b, t: null, toldo: null},
    {a: 16.8, b: 21.2, s: 0x24478f, t: null, toldo: null}
  ];
  locales.forEach((l, k) => {
    // piers
    caja(l.a, l.a + 0.2, 0, 3.0, 0, 0.6, 'concreto', 0x85786a);
    caja(l.b - 0.2, l.b, 0, 3.0, 0, 0.6, 'concreto', 0x85786a);
    // dark shopfront lining
    caja(l.a + 0.2, l.b - 0.2, 0, 3.0, 0.52, 0.6, 'liso', OSC);
    const x0 = l.a + 0.35, x1 = l.b - 0.35, m = k % 2 ? x0 + 1.2 : x1 - 1.2;
    const v0 = k % 2 ? m + 0.1 : x0, v1 = k % 2 ? x1 : m - 0.1;
    const d0 = k % 2 ? x0 : m, d1 = k % 2 ? m : x1;
    caja(v0, v1, 0, 0.45, 0.42, 0.52, 'liso', k === 0 ? 0x5c1e1a : 0x55483d);
    ventana('frente', v0, v1, 0.5, 2.6, 0.52, {vidrio: 0x2f393d, marco: 0x24211f, nx: 2, ny: 1});
    ventana('frente', d0, d1, 0.03, 2.6, 0.52, {vidrio: 0x242c30, marco: 0x5d5750, nx: 2, ny: 1});
    // sign fascia
    caja(l.a + 0.06, l.b - 0.06, 2.95, 3.58, -0.18, 0, 'liso', l.s);
    if (l.t) aviso('frente', l.a + 0.3, l.b - 0.3, 3.0, 3.53, -0.2, l.t, {fondo: l.s, tinta: l.tinta});
    // awning
    if (l.toldo !== null) {
      const a = l.a + 0.1, b = l.b - 0.1, c = l.toldo;
      cuad([a, 2.96, -0.1], [b, 2.96, -0.1], [b, 2.55, -1.25], [a, 2.55, -1.25], 'liso', c);
      cuad([a, 2.55, -1.25], [b, 2.55, -1.25], [b, 2.33, -1.25], [a, 2.33, -1.25], 'liso', c);
      cuad([a, 2.96, -0.1], [a, 2.55, -1.25], [a, 2.55, -0.1], [a, 2.55, -0.1], 'liso', c);
      cuad([b, 2.96, -0.1], [b, 2.55, -1.25], [b, 2.55, -0.1], [b, 2.55, -0.1], 'liso', c);
    }
  });
  // red and white panels on the right-hand shops
  caja(12.7, 16.5, 2.68, 2.95, -0.1, 0.52, 'liso', 0xd8d2c6);
  caja(17.1, 20.9, 2.68, 2.95, -0.1, 0.52, 'liso', 0x9e2526);

  // ---------- back facade ----------
  rejilla(0.8, XM - 0.4, 3.9, 5.1, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07 + 0.0, {vidrio: VID, marco: 0x6a6259, nx: 2, saliente: 0.06});
  }, {margenX: 0.7, margenY: 0});
  rejilla(XM + 0.4, W - 0.4, 4.1, 5.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: VID, marco: 0x6a6259, nx: 2, saliente: 0.06});
  }, {margenX: 0.6, margenY: 0});
  pano('fondo', 9.6, 10.6, 0, 2.2, D, 'metal', 0x5a5650);
}
