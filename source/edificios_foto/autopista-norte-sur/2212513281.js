export const medidas = { ancho: 23.3, fondo: 10.5, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9a5a43, BR2 = 0x84493a, GR = 0x9b9a96, TEJA = 0x858481;
  const VID = 0x39434a, MAR = 0x3b3835, CON = 0xa9a39a;
  const H = 2.6;

  // ---------- LEFT WING: low roof, ridge parallel to the street ----------
  const Lx0 = 0.2, Lx1 = 11.1, Lz0 = 0.9, Lz1 = 10.4, Le = 13.0, Lr = 14.1;
  const Lm = (Lz0 + Lz1) / 2;
  caja(Lx0, Lx1, 0, Le, Lz0, Lz1, 'ladrillo', BR);
  inclinado(Lx0, Lx1, Le, Lz0, Lr, Lm, 'liso', TEJA);
  inclinado(Lx0, Lx1, Le, Lz1, Lr, Lm, 'liso', TEJA);
  for (const x of [Lx0, Lx1]) {
    const q = (Lz0 + Lm) / 2, q2 = (Lz1 + Lm) / 2, hm = (Le + Lr) / 2;
    cuad([x, Le, Lz0], [x, Le, Lm], [x, Lr, Lm], [x, hm, q], 'ladrillo', BR);
    cuad([x, Le, Lz1], [x, Le, Lm], [x, Lr, Lm], [x, hm, q2], 'ladrillo', BR);
  }
  // pale eave edges
  caja(Lx0, Lx1, Le - 0.1, Le + 0.12, Lz0 - 0.12, Lz0 + 0.1, 'concreto', GR);
  caja(Lx0, Lx1, Le - 0.1, Le + 0.08, Lz1 - 0.1, Lz1 + 0.06, 'concreto', GR);

  // ---------- RIGHT WING: large brick gable facing the street ----------
  const Rx0 = 11.1, Rx1 = 22.9, Xn = 13.9, Rz0 = 1.0, Rzn = 8.7, Rz1 = 10.4;
  const E = 12.6, P = 15.4, Xp = 17.0;
  const h = x => x <= Xp ? E + (P - E) * (x - Rx0) / (Xp - Rx0)
                         : E + (P - E) * (Rx1 - x) / (Rx1 - Xp);
  caja(Rx0, Xn, 0, E, Rz0, Rzn, 'ladrillo', BR);
  caja(Xn, Rx1, 0, E, Rz0, Rz1, 'ladrillo', BR);

  const tramo = (a, b, z) =>
    cuad([a, E, z], [b, E, z], [b, h(b), z], [a, h(a), z], 'ladrillo', BR);
  const esquina = (a, b, z) => {
    const m = (a + b) / 2;
    cuad([a, E, z], [b, E, z], [b, h(b), z], [m, (h(a) + h(b)) / 2, z], 'ladrillo', BR);
  };
  // front gable
  esquina(Rx0, Xp, Rz0);
  esquina(Rx1, Xp, Rz0);
  // rear gable, following the notch in the lot
  esquina(Rx0, Xn, Rzn);
  tramo(Xn, Xp, Rz1);
  esquina(Rx1, Xp, Rz1);
  cuad([Xn, E, Rzn], [Xn, E, Rz1], [Xn, h(Xn), Rz1], [Xn, h(Xn), Rzn], 'ladrillo', BR);

  // sloping roof planes
  const falda = (a, b, z0, z1) =>
    cuad([a, h(a), z0], [b, h(b), z0], [b, h(b), z1], [a, h(a), z1], 'liso', TEJA);
  falda(Rx0, Xn, Rz0, Rzn);
  falda(Xn, Xp, Rz0, Rz1);
  falda(Xp, Rx1, Rz0, Rz1);

  // coping along the gable edges
  const remate = (a, b, z0, z1, zc) => {
    const t = 0.14, d = 0.12;
    cuad([a, h(a) - d, zc], [b, h(b) - d, zc], [b, h(b) + t, zc], [a, h(a) + t, zc], 'concreto', GR);
    cuad([a, h(a) + t, z0], [b, h(b) + t, z0], [b, h(b) + t, z1], [a, h(a) + t, z1], 'concreto', GR);
    const zi = zc === z0 ? z1 : z0;
    cuad([a, h(a), zi], [b, h(b), zi], [b, h(b) + t, zi], [a, h(a) + t, zi], 'concreto', GR);
  };
  remate(Rx0, Xp, Rz0 - 0.08, Rz0 + 0.22, Rz0 - 0.08);
  remate(Xp, Rx1, Rz0 - 0.08, Rz0 + 0.22, Rz0 - 0.08);
  remate(Rx0, Xn, Rzn - 0.22, Rzn + 0.08, Rzn + 0.08);
  remate(Xn, Xp, Rz1 - 0.22, Rz1 + 0.08, Rz1 + 0.08);
  remate(Xp, Rx1, Rz1 - 0.22, Rz1 + 0.08, Rz1 + 0.08);
  caja(Rx1 - 0.1, Rx1 + 0.08, E - 0.12, E + 0.06, Rz0, Rz1, 'metal', GR);

  // ---------- PROJECTING STAIR AND ENTRANCE BAY ----------
  const Bx0 = 13.3, Bx1 = 16.0, Bh = 10.6;
  caja(Bx0, Bx1, 0, Bh, 0.05, Rz0, 'ladrillo', BR);
  caja(Bx0 - 0.05, Bx1 + 0.05, Bh, Bh + 0.14, 0.0, Rz0, 'concreto', GR);
  ventana('frente', 13.85, 15.45, 0.05, 2.25, 0.05, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
  caja(13.5, 15.8, 2.4, 2.56, -0.7, 0.1, 'concreto', CON);
  for (let i = 1; i < 4; i++) {
    ventana('frente', 14.15, 15.15, i * H + 0.7, i * H + 2.0, 0.05, {vidrio: VID, marco: MAR, nx: 2});
  }

  // ---------- STREET WINDOWS: five storeys ----------
  const vent = (cara, a, b, y0, y1, p, nx) => {
    ventana(cara, a, b, y0, y1, p, {vidrio: VID, marco: MAR, nx: nx, ny: 1});
    // brick sill
    const s = 0.1;
    if (cara === 'frente') caja(a - 0.06, b + 0.06, y0 - 0.12, y0, p - s, p + 0.02, 'ladrillo', BR2);
    if (cara === 'fondo') caja(a - 0.06, b + 0.06, y0 - 0.12, y0, p - 0.02, p + 0.08, 'ladrillo', BR2);
  };
  for (let i = 0; i < 5; i++) {
    const y0 = i * H + 0.95, y1 = i * H + 2.2;
    // left wing: pairs made of a narrow and a wide window
    for (const a of [0.9, 4.4, 7.9]) {
      vent('frente', a, a + 0.85, y0, y1, Lz0, 1);
      vent('frente', a + 1.2, a + 2.6, y0, y1, Lz0, 2);
    }
    // right wing
    vent('frente', 11.7, 12.8, y0, y1, Rz0, 2);
    vent('frente', 17.2, 18.6, y0, y1, Rz0, 2);
    vent('frente', 20.2, 21.6, y0, y1, Rz0, 2);

    // rear
    for (const a of [1.2, 4.6, 8.0]) vent('fondo', a, a + 1.5, y0, y1, Lz1, 2);
    vent('fondo', 12.0, 13.0, y0 + 0.3, y1, Rzn, 1);
    for (const a of [14.8, 17.6, 20.4]) vent('fondo', a, a + 1.4, y0, y1, Rz1, 2);

    // right side: small openings in a mostly blank brick wall
    ventana('der', 3.2, 4.0, y0 + 0.2, y1, Rx1, {vidrio: VID, marco: MAR});
    ventana('der', 7.2, 8.0, y0 + 0.2, y1, Rx1, {vidrio: VID, marco: MAR});
  }
  // window above the stair bay
  vent('frente', 14.15, 15.15, 4 * H + 0.95, 4 * H + 2.0, Rz0, 2);

  // small twin windows under the gable peak
  ventana('frente', 16.1, 16.85, 13.25, 13.95, Rz0, {vidrio: VID, marco: MAR});
  ventana('frente', 17.15, 17.9, 13.25, 13.95, Rz0, {vidrio: VID, marco: MAR});
  ventana('fondo', 16.1, 16.85, 13.25, 13.95, Rz1, {vidrio: VID, marco: MAR});
  ventana('fondo', 17.15, 17.9, 13.25, 13.95, Rz1, {vidrio: VID, marco: MAR});

  // ---------- DARK BRICK PLINTH ----------
  caja(Lx0, Bx0, 0, 0.4, Lz0 - 0.05, Lz0 + 0.12, 'ladrillo', BR2);
  caja(Bx1, Rx1, 0, 0.4, Rz0 - 0.05, Rz0 + 0.02, 'ladrillo', BR2);
  pano('der', Rz0, Rz1, 0, 0.4, Rx1 + 0.02, 'ladrillo', BR2);

  // downpipe at the joint between the two wings
  caja(11.05, 11.17, 0, E, 0.8, 1.02, 'metal', 0x6f6a66);
}
