export const medidas = { ancho: 6.1, fondo: 14.2, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.1;
  const BLANCO = 0xe4e2db, REJA = 0xf0efea, LADRILLO = 0x8c5140, TEJA = 0xa5654a,
        TEJA2 = 0xb97a5c, GRIS = 0x8d8a84, OSCURO = 0x4a3a31, VID = 0x36424a;

  // ---------- Main volumes ----------
  caja(0, W, 0, 2.6, 0.35, 11.2, 'liso', BLANCO);
  caja(0, W, 2.6, 5.2, 1.4, 11.2, 'ladrillo', LADRILLO);
  // rear patio walls
  caja(0, 0.15, 0, 2.4, 11.2, 14.2, 'ladrillo', LADRILLO);
  caja(W - 0.15, W, 0, 2.4, 11.2, 14.2, 'ladrillo', LADRILLO);
  caja(0.15, W - 0.15, 0, 2.4, 14.05, 14.2, 'ladrillo', LADRILLO);
  caja(0.15, W - 0.15, 0, 0.06, 11.2, 14.05, 'concreto', GRIS);

  // ---------- Ground floor: piers, beam and plinth ----------
  caja(0, 0.25, 0, 2.6, 0, 0.35, 'liso', BLANCO);
  caja(3.1, 3.35, 0, 2.6, 0, 0.35, 'liso', OSCURO);
  caja(W - 0.25, W, 0, 2.6, 0, 0.35, 'liso', BLANCO);
  caja(0.25, 3.1, 2.3, 2.6, 0, 0.35, 'liso', BLANCO);
  caja(3.35, W - 0.25, 2.3, 2.6, 0, 0.35, 'liso', BLANCO);
  caja(4.5, W - 0.25, 0, 0.75, 0.12, 0.35, 'ladrillo', LADRILLO);

  // white garage gate: solid lower panels, glazed top, vertical bars
  caja(0.25, 3.1, 0.03, 2.3, 0.27, 0.35, 'metal', REJA);
  rejilla(0.3, 3.05, 1.3, 2.2, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 0.27, {vidrio: VID, marco: REJA, grosor: 0.05, saliente: 0.03});
  }, {margenX: 0.04, margenY: 0.02});
  rejilla(0.3, 3.05, 0.12, 1.22, 4, 1, (a, b, c, d) => {
    caja(a, b, c, d, 0.24, 0.27, 'metal', 0xd6d4cc);
  }, {margenX: 0.06, margenY: 0.04});
  for (let i = 0; i <= 18; i++) {
    const x = 0.32 + i * 0.15;
    caja(x - 0.012, x + 0.012, 0.03, 2.3, 0.17, 0.195, 'metal', REJA);
  }
  for (const y of [0.1, 1.24, 2.2]) caja(0.25, 3.1, y, y + 0.05, 0.16, 0.2, 'metal', REJA);

  // entrance door
  caja(3.45, 4.35, 0, 2.2, 0.28, 0.35, 'metal', REJA);
  ventana('frente', 3.62, 4.18, 1.2, 2.05, 0.28, {vidrio: VID, marco: REJA, grosor: 0.05, saliente: 0.03, ny: 3});
  caja(3.6, 4.2, 0.2, 1.05, 0.25, 0.28, 'metal', 0xd6d4cc);
  caja(3.35, 4.45, 0, 0.1, 0, 0.28, 'concreto', GRIS);

  // ground floor window with white security grille
  ventana('frente', 4.55, 5.8, 0.85, 2.2, 0.35, {vidrio: VID, marco: REJA, nx: 3});
  for (let i = 0; i <= 9; i++) {
    const x = 4.58 + i * 0.132;
    caja(x - 0.012, x + 0.012, 0.75, 2.3, 0.15, 0.175, 'metal', REJA);
  }
  for (const y of [0.95, 1.55, 2.12]) caja(4.5, W - 0.25, y, y + 0.03, 0.145, 0.18, 'metal', REJA);

  // ---------- Lean-to roof above the ground floor ----------
  caja(0, W, 2.45, 2.65, -0.4, 0, 'liso', BLANCO);
  caja(0, W, 2.6, 2.65, 0, 1.4, 'liso', BLANCO);
  inclinado(0, W, 2.66, -0.42, 3.05, 1.4, 'liso', 0xb9b2a6);
  for (const x of [0, W])
    cuad([x, 2.6, -0.4], [x, 2.66, -0.4], [x, 3.05, 1.4], [x, 2.6, 1.4], 'liso', BLANCO);
  for (let i = 0; i <= 12; i++) {
    const x = 0.05 + i * 0.5;
    cuad([x - 0.04, 2.67, -0.42], [x, 2.71, -0.42], [x, 3.1, 1.4], [x - 0.04, 3.06, 1.4], 'liso', 0xa79f93);
    cuad([x + 0.04, 2.67, -0.42], [x, 2.71, -0.42], [x, 3.1, 1.4], [x + 0.04, 3.06, 1.4], 'liso', 0xa79f93);
  }

  // ---------- Upper floor, brick ----------
  const altas = [[0.55, 2.65], [3.45, 5.55]];
  for (const [a, b] of altas) {
    ventana('frente', a, b, 3.5, 4.75, 1.4, {vidrio: VID, marco: REJA, nx: 3});
    caja(a - 0.1, b + 0.1, 3.38, 3.5, 1.28, 1.4, 'concreto', 0xb5aea2);
    caja(a - 0.1, b + 0.1, 4.75, 4.9, 1.34, 1.4, 'concreto', 0xb5aea2);
  }
  caja(0, W, 5.02, 5.2, 1.32, 1.4, 'liso', OSCURO);

  // ---------- Rear facade ----------
  for (const [a, b] of altas)
    ventana('fondo', a + 0.2, b - 0.2, 3.5, 4.7, 11.2, {vidrio: VID, marco: REJA, nx: 2});
  ventana('fondo', 0.6, 2.6, 0.9, 2.1, 11.2, {vidrio: VID, marco: REJA, nx: 2});
  ventana('fondo', 3.7, 4.7, 0.06, 2.2, 11.2, {vidrio: VID, marco: REJA, ny: 2});

  // ---------- Gabled clay tile roof ----------
  const zF = 0.9, zR = 6.3, zB = 11.7, yE = 5.12, yR = 6.92;
  for (const x of [0, W])
    cuad([x, 5.2, zR], [x, 5.2, 1.4], [x, 6.86, zR], [x, 5.2, 11.2], 'ladrillo', LADRILLO);
  inclinado(0, W, yE, zF, yR, zR, 'liso', TEJA);
  inclinado(0, W, yE, zB, yR, zR, 'liso', TEJA);
  for (const z of [zF, zB]) {
    const s = z === zF ? 1 : -1;
    // underside, eave fascia and verge boards
    cuad([0, yE - 0.1, z], [W, yE - 0.1, z], [W, yR - 0.1, zR], [0, yR - 0.1, zR], 'liso', OSCURO);
    cuad([0, yE - 0.1, z], [W, yE - 0.1, z], [W, yE, z], [0, yE, z], 'liso', OSCURO);
    for (const x of [0, W])
      cuad([x, yE - 0.1, z], [x, yE, z], [x, yR, zR], [x, yR - 0.1, zR], 'liso', TEJA);
    // rows of barrel tiles
    const n = 24, paso = W / n;
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * paso, r = 0.08, h = 0.06;
      const col = i % 3 === 1 ? TEJA2 : TEJA;
      cuad([x - r, yE, z], [x, yE + h, z], [x, yR + h, zR], [x - r, yR, zR], 'liso', col);
      cuad([x + r, yE, z], [x, yE + h, z], [x, yR + h, zR], [x + r, yR, zR], 'liso', col);
    }
    // horizontal tile courses
    for (let k = 1; k < 12; k++) {
      const t = k / 12, zz = z + s * 5.4 * t, yy = yE + 1.8 * t;
      cuad([0, yy + 0.005, zz], [W, yy + 0.005, zz], [W, yy + 0.035, zz + s * 0.04], [0, yy + 0.035, zz + s * 0.04], 'liso', 0x8a503b);
    }
  }
  caja(0, W, 6.84, 7.0, zR - 0.12, zR + 0.12, 'liso', TEJA2);
}
