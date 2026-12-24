export const medidas = { ancho: 13.0, fondo: 6.0, alto: 10.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x5f6063, GRIS2 = 0x6b6b6c, LAD = 0xa9674c, LAD2 = 0x8f5a45;
  const VERDE = 0x6f9a3c, VERDE2 = 0x47663a, TEJA = 0x9c4a35, LOSA = 0x8d8a80;
  const BLANCO = 0xdcdcd6, VID = 0x46525a;
  const X0 = 0.42, X1 = 9.35, X2 = 12.9, Z0 = 0.1, ZS = 3.05, Z1 = 5.95;
  // oblique left facade
  const xi = z => 0.42 - 0.3 * (z - Z0) / (Z1 - Z0);

  // ---- main volumes ----
  caja(0.75, X1, 0, 2.5, Z0, Z1, 'concreto', GRIS);
  caja(X0, 0.75, 0, 2.5, Z0, 0.3, 'concreto', GRIS);
  caja(X0, X1, 2.5, 7.4, Z0, Z1, 'concreto', GRIS);
  caja(X1, X2, 0, 9.8, ZS, Z1, 'concreto', GRIS);
  caja(2.8, X1, 7.4, 9.8, Z0, Z1, 'concreto', GRIS);
  // walls enclosing the covered terrace
  caja(X0, 2.8, 7.4, 9.8, Z0, 0.3, 'concreto', GRIS);
  caja(X0, 2.8, 7.4, 9.8, 5.75, Z1, 'ladrillo', LAD2);
  pano('izq', 0.3, 5.75, 7.4, 9.8, 2.78, 'ladrillo', LAD2);
  techo(X0, 2.78, 0.3, 5.75, 7.42, 'concreto', LOSA);

  // ---- brick left facade, slightly oblique, overhanging the ground floor ----
  const tira = (y0, y1, d, mat, col) => cuad(
    [xi(Z0) - d, y0, Z0], [xi(Z1) - d, y0, Z1],
    [xi(Z1) - d, y1, Z1], [xi(Z0) - d, y1, Z0], mat, col);
  tira(2.5, 8.4, 0, 'ladrillo', LAD);
  cuad([xi(Z1), 2.5, Z1], [X0, 2.5, Z1], [X0, 8.4, Z1], [xi(Z1), 8.4, Z1], 'ladrillo', LAD2);
  cuad([X0, 2.5, Z0], [xi(Z1), 2.5, Z1], [0.8, 2.5, Z1], [0.8, 2.5, Z0], 'concreto', LOSA);
  // parapet body and coping
  caja(X0, 0.56, 7.4, 8.4, 0.3, 5.75, 'ladrillo', LAD);
  cuad([X0 - 0.03, 8.41, Z0], [xi(Z1) - 0.03, 8.41, Z1], [0.6, 8.41, Z1], [0.6, 8.41, Z0], 'concreto', LOSA);
  // green slab bands
  for (const y of [2.5, 4.92, 7.32]) {
    tira(y, y + 0.2, 0.03, 'liso', VERDE);
    cuad([X0 - 0.03, y + 0.2, Z0], [xi(Z1) - 0.03, y + 0.2, Z1],
         [X0, y + 0.2, Z1], [X0, y + 0.2, Z0], 'liso', VERDE);
  }
  // two windows on each upper floor
  for (const y of [3.0, 5.5]) {
    for (const z of [0.75, 3.35]) {
      const a = z, b = z + 1.65, p = xi(b) - 0.01;
      caja(p, 0.46, y - 0.1, y + 1.45, a - 0.08, b + 0.08, 'liso', LOSA);
      ventana('izq', a, b, y, y + 1.35, p, {vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.04, nx: 3, ny: 1});
    }
  }
  // terrace posts and railing
  caja(0.36, 0.6, 8.4, 9.84, 2.85, 3.1, 'ladrillo', LAD);
  caja(0.2, 0.44, 8.4, 9.81, 5.65, Z1, 'ladrillo', LAD);
  baranda('izq', 0.3, 5.7, 8.4, 0.5, {alto: 0.4, color: 0x3d3f40, cada: 0.3});

  // ---- recessed ground floor on the left street ----
  pano('izq', 0.3, Z1, 0, 2.5, 0.74, 'liso', VERDE);
  pano('izq', 0.3, Z1, 0, 0.45, 0.73, 'liso', VERDE2);
  caja(0.69, 0.76, 0, 2.15, 0.7, 1.6, 'metal', VERDE2);
  ventana('izq', 2.0, 3.3, 0.95, 2.1, 0.73, {vidrio: VID, marco: BLANCO, saliente: 0.05, nx: 2});
  caja(0.69, 0.76, 0, 2.2, 3.7, 5.6, 'metal', 0x4b504c);
  for (let i = 1; i < 5; i++) {
    caja(0.66, 0.7, 0.05, 2.15, 3.7 + i * 0.38 - 0.02, 3.7 + i * 0.38 + 0.02, 'metal', 0x353a37);
  }

  // ---- grey rendered main facade ----
  caja(4.55, 6.45, 3.13, 3.25, 0.03, 0.12, 'concreto', 0x9a9993);
  ventana('frente', 4.6, 6.4, 3.25, 4.5, Z0, {vidrio: 0x7b858a, marco: BLANCO, saliente: 0.06, nx: 4, ny: 2});
  caja(4.85, 6.45, 1.08, 1.18, 0.03, 0.12, 'concreto', 0x9a9993);
  ventana('frente', 4.9, 6.4, 1.18, 2.1, Z0, {vidrio: 0x687277, marco: BLANCO, saliente: 0.06, nx: 4, ny: 1});
  // long pale blue and white strip near the left corner
  caja(0.55, 3.7, 4.3, 4.58, 0.05, 0.12, 'liso', 0xb9d3dc);
  pano('frente', 0.55, 3.7, 4.3, 4.37, 0.04, 'liso', 0x5b93b5);
  // damp, paler base
  pano('frente', X0, X1, 0, 0.5, 0.09, 'concreto', GRIS2);
  // set-back stretch at the right
  for (const y of [3.3, 5.8]) {
    ventana('frente', 10.4, 11.8, y, y + 1.15, ZS, {vidrio: VID, marco: BLANCO, saliente: 0.05, nx: 2});
  }
  pano('frente', X1, X2, 0, 0.5, ZS - 0.01, 'concreto', GRIS2);

  // ---- blank party walls ----
  pano('fondo', 0.75, X2, 0, 2.5, 5.96, 'ladrillo', LAD2);
  pano('fondo', X0, X2, 2.5, 9.8, 5.96, 'ladrillo', LAD2);
  for (const y of [2.5, 4.95, 7.35]) pano('fondo', X0, X2, y, y + 0.18, 5.97, 'concreto', LOSA);

  // ---- low asymmetric gable ----
  const XP = 7.0, YP = 10.6;
  const yr = x => x <= XP ? 9.82 + (YP - 9.82) * (x - X0) / (XP - X0)
                          : YP - 0.7 * (x - XP) / (X2 - XP);
  const hastial = (a, b, z, mat, col) => cuad(
    [a, 9.8, z], [b, 9.8, z], [b, yr(b), z], [a, yr(a), z], mat, col);
  hastial(X0, XP, Z0, 'concreto', GRIS);
  hastial(XP, X1, Z0, 'concreto', GRIS);
  hastial(X1, X2, ZS, 'concreto', GRIS);
  hastial(X0, XP, Z1, 'ladrillo', LAD2);
  hastial(XP, X2, Z1, 'ladrillo', LAD2);
  cuad([X1, 9.8, Z0], [X1, 9.8, ZS], [X1, yr(X1), ZS], [X1, yr(X1), Z0], 'concreto', GRIS);
  cuad([X2, 9.8, ZS], [X2, 9.8, Z1], [X2, yr(X2), Z1], [X2, yr(X2), ZS], 'concreto', GRIS);

  // reddish roof sheets with a thin visible edge
  const faldon = (a, b, z0, z1) => {
    const ya = yr(a) + 0.05, yb = yr(b) + 0.05;
    cuad([a, ya, z0], [b, yb, z0], [b, yb, z1], [a, ya, z1], 'liso', TEJA);
    for (const z of [z0, z1]) {
      cuad([a, ya - 0.13, z], [b, yb - 0.13, z], [b, yb, z], [a, ya, z], 'liso', 0x84402f);
    }
  };
  faldon(0.03, XP, 0.02, 5.99);
  faldon(XP, X1 + 0.04, 0.02, 5.99);
  faldon(X1 + 0.04, 12.96, 3.01, 5.99);
  const borde = (x, z0, z1) => {
    const y = yr(x) + 0.05;
    cuad([x, y - 0.13, z0], [x, y - 0.13, z1], [x, y, z1], [x, y, z0], 'liso', 0x84402f);
  };
  borde(0.03, 0.02, 5.99);
  borde(X1 + 0.04, 0.02, 3.01);
  borde(12.96, 3.01, 5.99);
  // sheet ribs
  for (let x = 0.8; x < 12.8; x += 0.8) {
    const z0 = x > X1 ? 3.03 : 0.04, y = yr(x);
    caja(x - 0.03, x + 0.03, y, y + 0.09, z0, 5.97, 'liso', 0x8c4331);
  }
  // ridge cap
  caja(XP - 0.12, XP + 0.12, YP - 0.02, YP + 0.12, 0.02, 5.99, 'liso', 0x84402f);
}
