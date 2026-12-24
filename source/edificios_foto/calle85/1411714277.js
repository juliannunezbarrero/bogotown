export const medidas = { ancho: 15, fondo: 18.5, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8744f, GRIS = 0x5b5861, CON = 0xa39e92, NEG = 0x17171a, MAR = 0x2b2826;
  const ROJO = 0x7d1f28, VID = 0x20282c, VERDE = 0x3f7a66, CREMA = 0xb9b19f;
  const T = 8.4; // roof slab level

  // ---------- main masses ----------
  caja(0.3, 15, 0, T, 1.0, 17.8, 'ladrillo', LAD);
  caja(3.5, 15, 2.7, T, 0.3, 1.0, 'liso', GRIS);
  techo(0.3, 15, 1.0, 17.8, T + 0.02, 'concreto', 0x8d8a83);

  // ---------- brick corner, main facade ----------
  caja(0, 0.85, 0, 3.85, 0.6, 1.0, 'ladrillo', LAD);
  caja(3.0, 3.5, 0, 3.85, 0.6, 1.0, 'ladrillo', LAD);
  caja(0, 3.5, 3.85, 9.4, 0.6, 1.0, 'ladrillo', LAD);
  caja(0.85, 3.0, 2.7, 3.85, 0.64, 1.0, 'concreto', CON);
  ventana('frente', 0.85, 3.0, 0.03, 2.7, 0.98, {vidrio: VID, marco: 0x8b8d8c, nx: 3, ny: 1});
  caja(0.85, 0.93, 0, 2.7, 0.66, 1.0, 'metal', 0x9a9c9a);
  caja(2.25, 2.31, 0, 2.7, 0.8, 1.0, 'metal', 0x9a9c9a);
  // gef sign
  caja(0.98, 2.67, 3.87, 5.48, 0.5, 0.62, 'liso', 0xe6e6e4);
  pano('frente', 1.02, 2.63, 3.91, 5.44, 0.49, 'liso', 0x0b0b0c);
  aviso('frente', 1.06, 2.59, 4.2, 5.24, 0.48, 'gef', {fondo: 0x0b0b0c, tinta: 0xffffff});
  aviso('frente', 1.06, 2.59, 3.94, 4.16, 0.48, 'F R A N C E', {fondo: 0x0b0b0c, tinta: 0xffffff});
  [0x2b4fa0, 0xf2f2f2, 0xc8283a].forEach((c, i) =>
    pano('frente', 1.4 + i * 0.12, 1.52 + i * 0.12, 5.26, 5.38, 0.47, 'liso', c));

  // ---------- projecting grey volume ----------
  const bays = [[4.25, 7.15], [7.9, 10.7], [11.4, 14.2]];
  const piers = [[3.5, 4.25], [7.15, 7.9], [10.7, 11.4], [14.2, 15]];
  for (const [a, b] of piers) {
    caja(a, b, 2.7, T, 0, 0.3, 'liso', GRIS);
    caja(a, b, 0, 2.7, 0.6, 1.0, 'ladrillo', LAD);
  }
  bays.forEach(([a, b], i) => {
    // ground floor shopfront
    caja(a, b, 0, 0.12, 0.7, 1.0, 'concreto', 0x6d6a65);
    caja(a, b, 2.55, 2.7, 0.7, 1.0, 'metal', MAR);
    ventana('frente', a, b, 0.12, 2.55, 0.97, {vidrio: VID, marco: MAR, nx: 2, ny: 1});
    // bands around the deep window openings
    caja(a, b, 2.7, 3.3, -0.03, 0.3, 'concreto', CON);
    caja(a, b, 5.35, 6.35, 0, 0.3, 'liso', GRIS);
    inclinado(a, b, 6.35, 0, 6.6, 0.3, 'liso', 0x65626b);
    caja(a, b, 7.95, T, 0, 0.3, 'liso', GRIS);
    ventana('frente', a, b, 3.3, 5.35, 0.29, {vidrio: ROJO, marco: MAR, grosor: 0.09});
    ventana('frente', a, b, 6.6, 7.95, 0.29, {vidrio: i === 1 ? 0x8b706b : ROJO, marco: i === 1 ? 0x8a7f69 : MAR, grosor: 0.09});
    caja(a + 0.05, b - 0.05, 5.2, 5.27, 0.2, 0.3, 'metal', 0x4a4540);
  });

  // simplified posters
  const Z = 0.22;
  const q = (pts, c, z = Z) => cuad([pts[0], pts[1], z], [pts[2], pts[3], z], [pts[4], pts[5], z], [pts[6], pts[7], z], 'liso', c);
  const SKIN = 0xb98670, PELO = 0x2a1718;
  // upper portrait with sunglasses
  q([5.3, 6.7, 6.3, 6.7, 6.05, 7.02, 5.5, 7.02], 0x4a151b);
  q([5.38, 6.95, 5.75, 6.95, 5.95, 7.82, 5.45, 7.7], PELO);
  q([5.6, 7.05, 5.85, 7.05, 6.02, 7.68, 5.6, 7.72], SKIN, 0.21);
  q([5.62, 7.36, 6.06, 7.36, 6.08, 7.5, 5.62, 7.52], 0x141114, 0.2);
  // seated woman
  q([5.45, 3.42, 6.15, 3.42, 6.2, 4.05, 5.55, 4.15], 0x8a8078);
  q([5.6, 4.1, 6.35, 3.6, 6.3, 4.3, 5.95, 4.7], 0x8f2430, 0.21);
  q([5.3, 4.2, 5.65, 4.05, 5.95, 4.6, 5.6, 4.72], SKIN, 0.2);
  q([5.55, 4.65, 5.85, 4.65, 5.82, 5.1, 5.55, 5.1], PELO, 0.21);
  q([5.6, 4.7, 5.76, 4.7, 5.76, 5.0, 5.6, 5.0], SKIN, 0.2);
  // ES GEF
  aviso('frente', 8.35, 10.2, 7.05, 7.68, Z, 'ES GEF', {fondo: 0x8b706b, tinta: 0xf1e9e4});
  aviso('frente', 8.95, 9.65, 6.86, 7.02, Z, 'GEF.CO', {fondo: 0x8b706b, tinta: 0xf1e9e4});
  // leopard shoe
  q([8.35, 4.0, 10.15, 3.98, 10.2, 4.15, 8.4, 4.5], 0xb58d62);
  q([9.1, 4.1, 10.15, 4.05, 10.2, 4.2, 9.3, 4.36], 0xb58d62, 0.21);
  q([8.35, 3.95, 10.15, 3.93, 10.18, 4.01, 8.35, 4.03], 0x24150f, 0.2);
  q([8.7, 4.25, 9.2, 4.2, 9.15, 4.36, 8.65, 4.46], 0x321c15, 0.2);
  q([9.0, 4.1, 9.12, 4.1, 9.2, 4.55, 9.08, 4.58], 0x2a1a14, 0.19);
  for (let i = 0; i < 12; i++) {
    const x = 8.5 + i * 0.135, y = 4.07 + (i % 2) * 0.07;
    pano('frente', x, x + 0.05, y, y + 0.045, 0.19, 'liso', 0x3a2418);
  }
  // third bay posters
  q([12.3, 6.7, 13.4, 6.7, 13.2, 7.3, 12.5, 7.35], 0xa62c34);
  q([12.1, 7.2, 12.8, 7.3, 12.7, 7.85, 12.15, 7.85], 0x4c3a44, 0.21);
  q([12.4, 3.45, 13.2, 3.45, 13.0, 4.6, 12.55, 4.6], 0x9e6f58);
  q([12.6, 4.6, 12.95, 4.6, 12.95, 5.05, 12.6, 5.05], PELO);

  // grey parapet with railing opening over the first bay
  caja(3.5, 4.25, T, 9.35, 0, 0.3, 'liso', GRIS);
  caja(4.25, 7.0, T, 8.65, 0, 0.3, 'liso', GRIS);
  caja(7.0, 15, T, 9.35, 0, 0.3, 'liso', GRIS);
  baranda('frente', 4.25, 7.0, 8.65, 0.15, {alto: 0.65, color: 0x35343a, cada: 0.14});
  techo(3.5, 15, 0.3, 1.0, T + 0.02, 'concreto', 0x8d8a83);
  caja(7.0, 11.6, T, 9.43, 0.3, 0.55, 'ladrillo', LAD);
  caja(3.5, 3.75, T, 9.35, 0.3, 1.0, 'liso', GRIS);

  // ---------- left facade: brick skin with recessed openings ----------
  // [z0, z1, [[y0, y1, type], ...]]
  const cols = [
    [2.0, 5.0, [[0, 2.65, 's'], [3.25, 5.4, 'd'], [6.5, 8.0, 'd']]],
    [5.9, 9.4, [[0, 2.7, 's'], [3.2, 5.35, 'v'], [6.5, 7.95, 'v']]],
    [10.4, 12.0, [[0, 2.7, 'p'], [3.2, 5.35, 'd'], [5.75, 8.0, 'd']]],
    [12.9, 14.5, [[0.6, 2.6, 'n'], [3.3, 5.2, 'n'], [6.5, 7.9, 'n']]],
    [15.7, 17.3, [[0.6, 2.6, 'n'], [3.3, 5.2, 'n'], [6.5, 7.9, 'n']]]
  ];
  let zp = 1.0;
  for (const [a, b, vs] of cols) {
    caja(0, 0.3, 0, T, zp, a, 'ladrillo', LAD);
    let yp = 0;
    vs.forEach(([y0, y1, t], k) => {
      if (y0 > yp) {
        const conc = k === 1 && t !== 'n';
        caja(conc ? -0 : 0, 0.3, yp, y0, a, b, conc ? 'concreto' : 'ladrillo', conc ? CON : LAD);
      }
      const vid = t === 'v' ? VERDE : VID;
      ventana('izq', a, b, Math.max(y0, 0.03), y1, 0.28, {
        vidrio: vid, marco: MAR,
        nx: t === 'p' ? 2 : (t === 'd' && b - a > 2 ? 2 : 1), ny: 1
      });
      if (t === 's') {
        const n = 15, w = (b - a) / n;
        for (let i = 0; i < n; i++)
          caja(0.17, 0.3, 0.08, y1 - 0.12, a + i * w + w * 0.25, a + i * w + w * 0.72, 'liso', CREMA);
        caja(0.12, 0.3, 0, 0.1, a, b, 'metal', MAR);
      }
      yp = y1;
    });
    caja(0, 0.3, yp, T, a, b, 'ladrillo', LAD);
    zp = b;
  }
  caja(0, 0.3, 0, T, zp, 17.8, 'ladrillo', LAD);

  // Punto Blanco sign
  caja(0.0, 0.3, 2.66, 3.24, 2.0, 5.0, 'liso', NEG);
  pano('izq', 2.0, 5.0, 2.66, 3.24, -0.01, 'liso', NEG);
  aviso('izq', 2.2, 4.8, 2.75, 3.15, -0.02, 'PUNTO BLANCO', {fondo: NEG, tinta: 0xf4f4f2});

  // white disc over the slats
  const cz = 7.65, cy = 1.6, R = 0.62;
  for (let i = 0; i < 8; i++) {
    const t0 = i * Math.PI / 4, t1 = t0 + Math.PI / 8, t2 = t0 + Math.PI / 4;
    const pt = t => [0.15, cy + R * Math.sin(t), cz + R * Math.cos(t)];
    cuad([0.15, cy, cz], pt(t0), pt(t1), pt(t2), 'liso', 0xdedfd9);
  }
  // green poster figures
  const g = (pts, c) => cuad([0.2, pts[1], pts[0]], [0.2, pts[3], pts[2]], [0.2, pts[5], pts[4]], [0.2, pts[7], pts[6]], 'liso', c);
  g([6.3, 3.4, 9.0, 3.4, 8.3, 3.62, 6.7, 3.75], 0x1f3a33);
  g([6.5, 3.6, 7.05, 3.6, 6.95, 4.5, 6.6, 4.5], 0x1f3a33);
  g([6.65, 4.5, 6.92, 4.5, 6.92, 4.85, 6.65, 4.85], 0x1f3a33);
  for (const z of [7.2, 7.85]) {
    g([z, 6.62, z + 0.42, 6.62, z + 0.48, 7.4, z - 0.04, 7.4], 0xa9b49c);
    g([z + 0.1, 7.4, z + 0.34, 7.4, z + 0.34, 7.75, z + 0.1, 7.75], 0x2a3a33);
    pano('izq', z, z + 0.44, 6.95, 7.08, 0.19, 'liso', 0x15201d);
  }

  // left parapet: tall corner, planted notch with railing, lower rear run
  caja(0, 0.3, T, 9.4, 1.0, 5.7, 'ladrillo', LAD);
  caja(0, 0.3, T, 8.6, 5.7, 9.6, 'ladrillo', LAD);
  baranda('izq', 5.7, 9.6, 8.6, 0.12, {alto: 0.7, color: 0x3a3a3a, cada: 0.16});
  caja(0, 0.3, T, 8.75, 9.6, 17.8, 'ladrillo', LAD);
  caja(0, 0.35, 8.75, 9.0, 9.6, 17.8, 'concreto', 0x85827b);

  // ---------- back facade ----------
  caja(0, 15, 0, 9.0, 17.8, 18.1, 'ladrillo', LAD);
  rejilla(0.6, 14.4, 3.0, 8.4, 5, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 18.1, {vidrio: VID, marco: MAR, nx: 2});
  }, {margenX: 0.5, margenY: 0.55});
  ventana('fondo', 1.2, 2.3, 0.05, 2.3, 18.1, {vidrio: 0x3a3d3f, marco: MAR});
  ventana('fondo', 10.0, 13.0, 0.05, 2.5, 18.1, {vidrio: 0x4a4d4f, marco: MAR, nx: 3});

  // ---------- right party wall parapet ----------
  caja(14.75, 15, T, 9.2, 0.3, 17.8, 'ladrillo', LAD);

  // ---------- roof ----------
  caja(2.3, 6.2, T, 9.95, 3.2, 7.4, 'ladrillo', LAD);
  caja(2.2, 6.3, 9.95, 10.05, 3.1, 7.5, 'concreto', 0x85827b);
  ventana('frente', 4.4, 5.4, T + 0.05, 9.75, 3.2, {vidrio: VID, marco: MAR});
  caja(3.3, 3.38, 10.05, 10.9, 3.4, 3.48, 'metal', 0x8a8c8e);
  caja(8.5, 12.5, T, 9.25, 9.5, 13.5, 'concreto', 0x97938a);
  caja(9.2, 10.4, 9.25, 9.75, 10.4, 11.6, 'metal', 0x9a9c9d);

  // planters and tufts of grass
  caja(0.3, 3.4, T, 9.25, 1.0, 1.5, 'concreto', 0x77736b);
  caja(0.35, 0.85, T, 8.95, 5.9, 9.4, 'concreto', 0x8c887f);
  const mata = (x, y, z, h, c) => {
    caja(x - 0.2, x + 0.2, y, y + h * 0.5, z - 0.18, z + 0.18, 'liso', c);
    for (let i = 0; i < 5; i++) {
      const t = i * Math.PI / 5, dx = Math.cos(t), dz = Math.sin(t);
      cuad([x - 0.12 * dx, y, z - 0.12 * dz], [x + 0.12 * dx, y, z + 0.12 * dz],
        [x + 0.32 * dx, y + h, z + 0.2 * dz], [x - 0.32 * dx, y + h * 0.88, z - 0.2 * dz], 'liso', c);
    }
  };
  for (let i = 0; i < 6; i++)
    mata(0.7 + i * 0.46, 9.25, 1.25, 0.42 + (i % 3) * 0.07, i % 2 ? 0x6f8440 : 0x5c7338);
  for (let i = 0; i < 7; i++)
    mata(0.62, 8.95, 6.15 + i * 0.5, 0.55 + (i % 3) * 0.08, i % 2 ? 0x66803c : 0x527034);
}
