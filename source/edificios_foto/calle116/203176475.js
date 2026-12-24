export const medidas = { ancho: 33.1, fondo: 20.6, alto: 19.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa87350, BR2 = 0x9c6747, OSC = 0x2a2624, GRIS = 0x8f8a80, BLANCO = 0xd6d3ca;
  const VID = 0x474d54, VID2 = 0x858279, VID3 = 0x5f6266, PANEL = 0x7d8894;
  const ZW = 1.2, ZV = 1.45, ZG = 1.9;
  const sills = [6.0, 8.8, 11.6, 14.4];
  const HV = 1.55, SOF = 4.75, TOP = 17.2;

  // box that also has an underside
  const solido = (x0, x1, y0, y1, z0, z1, m, c, cb) => {
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, cb === undefined ? c : cb);
  };

  // ---------- main volumes ----------
  caja(0.3, 22, 0, SOF, ZG, 20.4, 'ladrillo', BR);
  caja(22, 24.1, 0, SOF, ZG, 17.5, 'ladrillo', BR);
  caja(24.1, 28.6, 0, SOF, 5, 17.5, 'ladrillo', BR2);
  solido(0, 22, SOF, 16.9, ZV, 20.4, 'ladrillo', BR, GRIS);
  solido(22, 28.6, SOF, 16.9, ZV, 17.5, 'ladrillo', BR, GRIS);
  techo(0.2, 21.9, 1.6, 20.2, 16.92, 'concreto', 0x85807a);
  techo(21.9, 28.4, 1.6, 17.3, 16.92, 'concreto', 0x85807a);
  // set-back right rear volume
  caja(28.6, 30.6, 0, 16.4, 9, 16, 'ladrillo', BR2);

  // side and back parapets
  caja(0, 0.2, 16.9, TOP, ZV, 20.4, 'ladrillo', BR);
  caja(28.4, 28.6, 16.9, TOP, ZV, 17.5, 'ladrillo', BR);
  caja(0, 22, 16.9, TOP, 20.2, 20.4, 'ladrillo', BR);
  caja(21.8, 22, 16.9, TOP, 17.5, 20.2, 'ladrillo', BR);
  caja(22, 28.6, 16.9, TOP, 17.3, 17.5, 'ladrillo', BR);

  // ---------- front: brick bands in front of the recessed glazing ----------
  const bahias = [[0.6, 6.1], [7.3, 21.2], [22.5, 28.0]];
  const bandas = [[SOF, 6.0], [7.55, 8.8], [10.35, 11.6], [13.15, 14.4], [15.95, TOP]];
  for (const [a, b] of bahias)
    for (const [y0, y1] of bandas) {
      solido(a, b, y0, y1, ZW, ZV + 0.02, 'ladrillo', BR, y0 === SOF ? GRIS : OSC);
      if (y1 < TOP) caja(a, b, y1, y1 + 0.05, ZW - 0.03, ZV, 'metal', OSC);
    }
  // end pilasters
  solido(0, 0.6, SOF, 17.35, 0.9, ZV + 0.1, 'ladrillo', BR);
  solido(28.0, 28.6, SOF, 17.35, 0.9, ZV + 0.1, 'ladrillo', BR);
  // two large pilasters rising as chimneys
  for (const [a, b] of [[6.1, 7.3], [21.2, 22.5]]) {
    solido(a, b, SOF, 16.9, 0.6, ZV + 0.1, 'ladrillo', BR, GRIS);
    caja(a, b, 16.9, 19.3, 0.6, 2.8, 'ladrillo', BR);
    caja(a, b, 19.3, 19.4, 0.6, 2.8, 'concreto', 0x8d7462);
    for (let k = 0; k < 4; k++) {
      const z = 0.9 + k * 0.45;
      pano('izq', z, z + 0.3, 18.6, 19.1, a - 0.012, 'liso', OSC);
      pano('der', z, z + 0.3, 18.6, 19.1, b + 0.012, 'liso', OSC);
    }
  }
  // pale edge line below the overhang
  for (const [a, b] of bahias) caja(a, b, SOF, SOF + 0.08, ZW - 0.02, ZW + 0.05, 'concreto', GRIS);

  // ---------- upper front windows ----------
  const O = { marco: OSC, grosor: 0.06, saliente: 0.06 };
  const fila = (panes, y0, y1, p, s) => {
    panes.forEach(([a, b, t], i) => {
      let v = VID;
      if (t === 'p') v = PANEL;
      else if (t === 'g') v = [VID, VID2, VID3][(i * 2 + s * 5 + (i >> 1)) % 3];
      ventana('frente', a, b, y0, y1, p, { ...O, vidrio: v });
    });
  };
  const izqP = [[0.62, 1.0, 'n'], [1.0, 3.75, 'g'], [3.75, 4.1, 'n'], [4.32, 6.08, 'g']];
  const cenP = [[7.32, 7.9, 'n'], [7.9, 10.45, 'g'], [10.7, 13.6, 'g'], [13.6, 13.95, 'n'],
    [13.98, 14.42, 'p'], [14.45, 14.8, 'n'], [14.8, 17.7, 'g'], [17.95, 20.75, 'g'], [20.75, 21.18, 'n']];
  const derP = [[22.52, 24.4, 'g'], [24.65, 24.95, 'n'], [24.95, 27.55, 'g'], [27.55, 27.98, 'n']];
  sills.forEach((s, f) => {
    const y0 = s + 0.03, y1 = s + HV;
    for (const [a, b] of bahias) pano('frente', a, b, s, y1, ZV - 0.012, 'liso', OSC);
    fila(izqP, y0, y1, ZV - 0.02, f);
    fila(cenP, y0, y1, ZV - 0.02, f + 1);
    fila(derP, y0, y1, ZV - 0.02, f + 2);
  });

  // ---------- ground floor: continuous dark strip window ----------
  pano('frente', 0.5, 22.2, 3.1, 4.7, ZG - 0.012, 'liso', OSC);
  const baja = [[0.55, 3.2], [3.45, 6.6], [6.85, 10.6], [10.85, 13.7], [13.7, 14.2], [14.4, 14.9],
    [14.9, 17.8], [17.8, 18.25], [18.45, 21.5], [21.5, 22.15]];
  baja.forEach(([a, b]) =>
    ventana('frente', a, b, 3.1, 4.7, ZG - 0.02, { ...O, vidrio: 0x35383a }));
  caja(0.5, 22.2, 3.02, 3.1, ZG - 0.08, ZG, 'metal', OSC);

  // signs
  aviso('frente', 15.1, 19.2, 5.08, 5.68, ZW - 0.025, "edificio mejia's", { fondo: BR, tinta: 0x2b2522 });
  aviso('frente', 22.35, 24.0, 3.75, 4.1, ZG - 0.02, 'CL 116 No 11C-15', { fondo: BR, tinta: 0x2b2522 });

  // ---------- raised planter with brick retaining wall ----------
  caja(0, 24.2, 0, 1.4, -1.4, ZG, 'ladrillo', BR2);
  caja(0, 24.2, 1.4, 1.52, -1.42, -1.15, 'ladrillo', BR);
  techo(0, 24.2, -1.15, ZG, 1.42, 'liso', 0x4a3d2c);
  const verdes = [0x46602f, 0x3a5228, 0x56703a, 0x5b4038, 0x4c6633];
  for (let i = 0; i < 24; i++) {
    const h = 0.25 + ((i * 7) % 5) * 0.05;
    caja(i + 0.05, i + 1.05, 1.4, 1.4 + h, -1.1 + ((i * 3) % 4) * 0.05, 0.1, 'liso', verdes[i % 3]);
    if (i % 2 === 0) caja(i + 0.2, i + 1.6, 1.4, 1.65 + ((i * 5) % 4) * 0.09, 0.3, 1.2, 'liso', verdes[(i * 3 + 1) % 5]);
  }

  // ---------- entrance: steps, recessed porch, door ----------
  caja(24.1, 28.6, 0, 1.6, 1.6, 5, 'concreto', 0x9a948a);
  for (let i = 0; i < 8; i++)
    caja(24.2, 28.2, 0, 0.2 * (i + 1), -1.4 + i * 0.375, 1.62, 'concreto', i % 2 ? 0xa39d92 : 0x99938a);
  // sloping brick cheek wall on the right
  caja(28.2, 28.6, 0, 0.7, -1.4, 1.6, 'ladrillo', BR);
  for (const x of [28.2, 28.6])
    cuad([x, 0.7, -1.4], [x, 0.7, 1.6], [x, 2.4, 1.6], [x, 0.9, -1.4], 'ladrillo', BR);
  cuad([28.2, 0.7, -1.4], [28.6, 0.7, -1.4], [28.6, 0.9, -1.4], [28.2, 0.9, -1.4], 'ladrillo', BR);
  inclinado(28.2, 28.6, 0.9, -1.4, 2.4, 1.6, 'ladrillo', BR2);
  // supporting pier
  caja(28.0, 28.6, 1.6, SOF, 1.6, 2.4, 'ladrillo', BR);
  // handrails
  for (const x of [25.6, 27.4]) {
    for (const [z, y] of [[-1.2, 0.2], [0.1, 0.8], [1.5, 1.6]])
      caja(x - 0.025, x + 0.025, y, y + 0.92, z - 0.025, z + 0.025, 'metal', 0xb4b6b8);
    cuad([x, 1.06, -1.2], [x, 2.46, 1.5], [x, 2.54, 1.5], [x, 1.14, -1.2], 'metal', 0xc0c2c4);
    cuad([x - 0.03, 1.13, -1.2], [x + 0.03, 1.13, -1.2], [x + 0.03, 2.53, 1.5], [x - 0.03, 2.53, 1.5], 'metal', 0xc0c2c4);
  }
  // door and glazing at the back of the porch
  caja(24.5, 25.9, 1.6, 4.1, 4.92, 5, 'liso', 0x4b2630);
  caja(25.17, 25.23, 1.6, 4.1, 4.89, 4.93, 'liso', 0x2c171c);
  aviso('frente', 24.75, 25.05, 2.8, 3.15, 4.9, '11C-15', { fondo: 0xb59a5a, tinta: 0x2b2522 });
  ventana('frente', 26.1, 28.4, 1.65, 4.2, 4.98, { vidrio: 0x2f3336, marco: OSC, nx: 2 });

  // ---------- canopy: brick band with white splayed underside ----------
  caja(23.8, 29.2, 5.4, 6.05, -1.4, ZW + 0.05, 'ladrillo', BR);
  techo(23.95, 29.05, -1.25, 0.85, 6.06, 'concreto', 0x8b857b);
  cuad([23.8, 5.4, -1.4], [29.2, 5.4, -1.4], [28.7, 4.7, 0.9], [24.3, 4.7, 0.9], 'liso', BLANCO);
  cuad([24.3, 4.7, 0.9], [28.7, 4.7, 0.9], [28.7, 4.7, 1.9], [24.3, 4.7, 1.9], 'liso', BLANCO);
  cuad([23.8, 5.4, -1.4], [24.3, 4.7, 0.9], [24.3, 4.7, 1.25], [23.8, 5.4, 1.25], 'ladrillo', BR);
  cuad([29.2, 5.4, -1.4], [28.7, 4.7, 0.9], [28.7, 4.7, 1.25], [29.2, 5.4, 1.25], 'ladrillo', BR);
  cuad([23.8, 5.4, 1.25], [29.2, 5.4, 1.25], [28.7, 4.7, 1.25], [24.3, 4.7, 1.25], 'ladrillo', BR);

  // ---------- low garage wing on the right ----------
  caja(28.6, 33.0, 0, 5.3, 2, 14, 'ladrillo', BR);
  techo(28.8, 32.8, 2.2, 13.8, 5.32, 'concreto', 0x85807a);
  caja(28.6, 33.0, 5.3, 5.5, 2, 2.2, 'ladrillo', BR);
  caja(32.8, 33.0, 5.3, 5.5, 2.2, 14, 'ladrillo', BR);
  pano('frente', 29.0, 32.4, 0, 2.35, 1.98, 'metal', 0x3a302b);
  for (let i = 1; i < 8; i++) caja(29.0, 32.4, i * 0.29, i * 0.29 + 0.03, 1.95, 2, 'metal', 0x211c1a);
  caja(28.6, 33.0, 2.6, 3.0, 1.6, 2, 'ladrillo', BR2);
  ventana('frente', 28.9, 32.7, 3.1, 4.7, 1.98, { vidrio: 0x3b4044, marco: OSC, nx: 3 });

  // ---------- right side ----------
  for (const s of sills) {
    ventana('der', 4.2, 5.4, s, s + HV, 28.61, { vidrio: VID, marco: OSC });
    ventana('der', 6.6, 7.8, s, s + HV, 28.61, { vidrio: VID3, marco: OSC });
    ventana('frente', 29.0, 30.2, s, s + HV, 8.99, { vidrio: VID, marco: OSC });
    ventana('der', 10, 12, s, s + HV, 30.61, { vidrio: VID3, marco: OSC, nx: 2 });
    ventana('der', 13, 15, s, s + HV, 30.61, { vidrio: VID, marco: OSC, nx: 2 });
  }
  // ---------- left side: mostly blank wall, small rear windows ----------
  for (const s of sills) {
    ventana('izq', 12.5, 13.7, s + 0.3, s + HV, -0.0 + 0.0, { vidrio: VID, marco: OSC, saliente: 0.03 });
    ventana('izq', 16.5, 17.7, s + 0.3, s + HV, 0, { vidrio: VID3, marco: OSC, saliente: 0.03 });
  }
  // ---------- back ----------
  for (const s of [3.1, ...sills]) {
    for (let i = 0; i < 4; i++)
      ventana('fondo', 1 + i * 5.2, 5 + i * 5.2, s, s + HV, 20.41, { vidrio: i % 2 ? VID3 : VID, marco: OSC, nx: 3 });
    ventana('fondo', 23, 27.6, s, s + HV, 17.51, { vidrio: VID, marco: OSC, nx: 3 });
  }
  ventana('fondo', 29.0, 30.2, 6, 7.55, 16.01, { vidrio: VID, marco: OSC });

  // ---------- roof ----------
  const RB = { alto: 0.5, color: 0x25211f, cada: 0.3 };
  for (const [a, b] of bahias) baranda('frente', a, b, TOP, 1.33, RB);
  baranda('izq', 1.6, 20.2, TOP, 0.1, { alto: 0.5, color: 0x25211f, cada: 0.6 });
  baranda('der', 1.6, 17.3, TOP, 28.5, { alto: 0.5, color: 0x25211f, cada: 0.6 });
  // set-back rooftop storey
  caja(2.5, 24, 16.9, 18.9, 6.5, 16, 'ladrillo', BR2);
  caja(2.4, 24.1, 18.9, 19.05, 6.4, 16.1, 'concreto', 0x8d7462);
  caja(2.5, 7.6, 16.9, 18.5, 4, 6.5, 'ladrillo', BR2);
  for (let i = 0; i < 4; i++)
    ventana('frente', 8.6 + i * 3.6, 11.6 + i * 3.6, 17.0, 18.4, 6.49, { vidrio: VID, marco: OSC, nx: 2 });
  // pergola with tilted pale louvres
  caja(8, 19.6, 18.35, 18.5, 3.4, 3.55, 'metal', 0x6b665f);
  caja(8, 19.6, 18.35, 18.5, 6.35, 6.5, 'metal', 0x6b665f);
  for (const x of [8, 11.8, 15.6, 19.45]) caja(x, x + 0.15, 16.9, 18.4, 3.4, 3.55, 'metal', 0x6b665f);
  for (let i = 0; i < 10; i++) {
    const x = 8.05 + i * 1.15;
    cuad([x, 18.48, 3.4], [x + 0.5, 18.85, 3.4], [x + 0.5, 18.85, 6.5], [x, 18.48, 6.5], 'liso', 0xc3beb2);
    cuad([x + 0.5, 18.85, 3.4], [x + 1.1, 18.95, 3.4], [x + 1.1, 18.95, 6.5], [x + 0.5, 18.85, 6.5], 'liso', 0xb2ada1);
  }
}
