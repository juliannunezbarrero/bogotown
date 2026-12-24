export const medidas = { ancho: 9.1, fondo: 30.8, alto: 6.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MARRON = 0x46332f, TORRE = 0x3b2c2b, NEGRO = 0x222326, BLANCO = 0xe4e5e6;
  const LISTON = 0x7d4a38, REJA = 0xa8694c, MURO = 0xb9b2a6, TEJA = 0x8b8780, ROJO = 0x9c1f28;

  // ---------- Front volume ----------
  caja(1.6, 8.0, 0, 5.45, 0.25, 11.3, 'liso', NEGRO);
  // upper facade band that carries the sign
  caja(1.6, 8.0, 2.75, 5.45, 0, 0.25, 'liso', NEGRO);
  // brown wall, lower left
  caja(1.6, 4.9, 0, 2.75, 0, 0.25, 'liso', MARRON);
  // dark jamb and white pillar, lower right
  caja(7.5, 7.76, 0, 2.75, 0, 0.25, 'liso', NEGRO);
  caja(7.76, 8.0, 0, 2.8, -0.06, 0.25, 'liso', 0xd9d7d2);
  // projecting black frame around the sign
  caja(7.15, 8.0, 2.8, 5.45, -0.1, 0, 'liso', 0x1c1d20);
  caja(1.6, 7.15, 2.72, 2.84, -0.1, 0, 'metal', 0x1c1d20);
  caja(1.6, 8.0, 5.45, 5.6, -0.3, 0.3, 'metal', 0x1b1c1f);
  // parapets and roof
  caja(1.6, 1.75, 5.45, 5.6, 0.3, 11.3, 'liso', NEGRO);
  caja(7.85, 8.0, 5.45, 5.6, 0.3, 11.3, 'liso', NEGRO);
  caja(1.75, 7.85, 5.45, 5.6, 11.15, 11.3, 'liso', NEGRO);
  techo(1.75, 7.85, 0.3, 11.15, 5.47, 'concreto', 0x85827c);

  // ---------- Sign ----------
  caja(1.7, 7.1, 2.88, 5.36, -0.08, 0, 'liso', BLANCO);
  aviso('frente', 1.95, 6.85, 3.78, 4.85, -0.09, 'Discípulos de Cristo', {fondo: BLANCO, tinta: 0x202124});
  aviso('frente', 1.95, 6.85, 3.4, 3.7, -0.09, 'IGLESIA CRISTIANA (DISCÍPULOS DE CRISTO) NORTE', {fondo: BLANCO, tinta: 0x44474c});

  // ---------- Ground floor ----------
  // framed panel in the brown wall
  ventana('frente', 2.45, 3.85, 1.35, 2.2, 0, {vidrio: 0x2a2323, marco: 0x33241f, grosor: 0.08, saliente: 0.05});
  // recessed black entrance, four leaves
  rejilla(4.95, 7.45, 0.06, 2.68, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.25, {vidrio: 0x17191c, marco: 0x26282b, grosor: 0.09, saliente: 0.05, ny: 3});
  }, {margenX: 0.02, margenY: 0});
  caja(4.9, 7.5, 0, 0.05, 0.02, 0.25, 'concreto', 0x6d6963);
  caja(6.14, 6.18, 0.95, 1.4, 0.12, 0.22, 'metal', 0x8a8c8e);

  // ---------- Left tower with the chalice ----------
  caja(0, 1.6, 0, 6.15, -0.15, 2.2, 'ladrillo', TORRE);
  caja(0, 1.6, 6.15, 6.25, -0.2, 2.2, 'liso', 0x2c2222);
  const zl = -0.17;
  const q = (a, b, c, d) => cuad([a[0], a[1], zl], [b[0], b[1], zl], [c[0], c[1], zl], [d[0], d[1], zl], 'liso', ROJO);
  q([0.38, 4.98], [1.22, 4.98], [1.1, 4.66], [0.5, 4.66]);
  q([0.5, 4.66], [1.1, 4.66], [0.87, 4.42], [0.73, 4.42]);
  q([0.74, 4.42], [0.86, 4.42], [0.86, 4.02], [0.74, 4.02]);
  q([0.74, 4.02], [0.86, 4.02], [1.12, 3.86], [0.48, 3.86]);
  // St Andrew's cross above the cup
  q([0.44, 5.62], [0.56, 5.62], [1.12, 5.05], [1.0, 5.05]);
  q([1.04, 5.62], [1.16, 5.62], [0.6, 5.05], [0.48, 5.05]);

  // low side wing behind the tower
  caja(0, 1.6, 0, 4.3, 2.2, 11.3, 'ladrillo', 0x7b3a33);
  techo(0, 1.6, 2.2, 11.3, 4.32, 'concreto', 0x85827c);

  // ---------- Timber-slat strip and gate on the right ----------
  caja(8.0, 9.04, 0, 4.7, 1.6, 11.3, 'liso', 0xc9c2b6);
  techo(8.0, 9.04, 1.6, 11.3, 4.72, 'concreto', 0x85827c);
  ventana('frente', 8.18, 8.88, 0.05, 2.2, 1.6, {vidrio: 0x30363a, marco: 0x5a3a2e, ny: 2});
  // posts
  caja(8.0, 8.08, 0, 6.1, 0.16, 0.26, 'metal', 0x5b382c);
  caja(8.96, 9.04, 0, 6.1, 0.16, 0.26, 'metal', 0x5b382c);
  caja(8.96, 9.04, 2.6, 5.6, 1.55, 1.65, 'metal', 0x5b382c);
  caja(8.96, 9.04, 0, 5.1, 2.95, 3.05, 'metal', 0x5b382c);
  // slats, front and side, stepping down toward the back
  for (let i = 0; i < 22; i++) {
    const y = 2.68 + i * 0.156;
    caja(8.0, 9.1, y, y + 0.095, 0.1, 0.16, 'liso', LISTON);
    const fin = y < 4.95 ? 3.05 : (y < 5.45 ? 1.65 : 0.26);
    caja(9.04, 9.1, y, y + 0.095, 0.16, fin, 'liso', LISTON);
  }
  // gate
  caja(8.0, 9.1, 2.5, 2.6, 0.1, 0.18, 'metal', REJA);
  caja(8.0, 9.1, 0.1, 0.2, 0.1, 0.18, 'metal', REJA);
  caja(8.0, 9.1, 1.25, 1.32, 0.1, 0.18, 'metal', REJA);
  for (let i = 0; i < 9; i++) {
    const x = 8.02 + i * 0.128;
    caja(x, x + 0.04, 0, 2.5, 0.12, 0.16, 'metal', REJA);
  }

  // ---------- Hall behind, with gabled roof ----------
  caja(0, 9.1, 0, 4.5, 11.3, 24.2, 'ladrillo', 0x94604c);
  const cx = 4.55, yc = 5.6, ya = 4.52;
  cuad([0, ya, 11.3], [cx, yc, 11.3], [cx, yc, 24.2], [0, ya, 24.2], 'metal', TEJA);
  cuad([9.1, ya, 11.3], [cx, yc, 11.3], [cx, yc, 24.2], [9.1, ya, 24.2], 'metal', TEJA);
  for (const z of [11.31, 24.19]) {
    cuad([0, 4.48, z], [cx, yc, z], [9.1, 4.48, z], [cx, 4.48, z], 'liso', MURO);
  }
  caja(cx - 0.12, cx + 0.12, yc - 0.06, yc + 0.05, 11.3, 24.2, 'metal', 0x6f6c67);
  // translucent roof sheets
  for (let i = 0; i < 3; i++) {
    const z = 13.4 + i * 3.7;
    const h = (x) => ya + (yc - ya) * (x / cx) + 0.03;
    cuad([1.2, h(1.2), z], [3.4, h(3.4), z], [3.4, h(3.4), z + 0.9], [1.2, h(1.2), z + 0.9], 'vidrio', 0xa9b8bd);
    cuad([7.9, h(1.2), z], [5.7, h(3.4), z], [5.7, h(3.4), z + 0.9], [7.9, h(1.2), z + 0.9], 'vidrio', 0xa9b8bd);
  }

  // ---------- Rear wing around the back patio ----------
  caja(5.25, 9.1, 0, 3.2, 24.2, 28.8, 'liso', MURO);
  caja(0.1, 9.1, 0, 3.2, 28.8, 30.65, 'liso', MURO);
  techo(5.25, 9.1, 24.2, 28.8, 3.22, 'concreto', 0x8d8982);
  techo(0.1, 9.1, 28.8, 30.65, 3.22, 'concreto', 0x8d8982);
  caja(0.1, 9.1, 3.2, 3.4, 30.5, 30.65, 'liso', 0xa39c91);
  // patio openings
  rejilla(0.5, 4.9, 1.0, 2.4, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 24.2, {vidrio: 0x3b4850, marco: 0xd8d5ce, nx: 2});
  }, {margenX: 0.25, margenY: 0});
  ventana('izq', 24.9, 26.5, 1.0, 2.4, 5.25, {vidrio: 0x3b4850, marco: 0xd8d5ce, nx: 2});
  ventana('izq', 27.2, 28.1, 0.05, 2.2, 5.25, {vidrio: 0x3b4850, marco: 0x5a3a2e, ny: 2});
  // back facade
  rejilla(0.5, 8.7, 1.1, 2.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 30.65, {vidrio: 0x3b4850, marco: 0xd8d5ce, nx: 2});
  }, {margenX: 0.5, margenY: 0});
}
