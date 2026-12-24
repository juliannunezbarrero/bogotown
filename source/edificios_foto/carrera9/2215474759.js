export const medidas = { ancho: 16.0, fondo: 29.2, alto: 10.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const SLAT = 0xa89d89, RAIL = 0x7d7466, BRICK = 0x94604c, BRICK2 = 0x9a6a55;
  const CONC = 0x8f897c, GREY = 0x6f6d62, DARK = 0x24221f, SHADE = 0x5a5244, LIT = 0x9c8e76;
  const HB = 2.8, HR = 7.4, HT = 9.2, HN = 5.5, W = 0.35, ZM = 5.2;
  // oblique street line
  const f = (x, d) => 2.9 - 2.9 * x / 16 + d;
  const q = (x0, x1, y0, y1, d, m, c) =>
    cuad([x0, y0, f(x0, d)], [x1, y0, f(x1, d)], [x1, y1, f(x1, d)], [x0, y1, f(x0, d)], m, c);
  // horizontal strip between two depths
  const h = (x0, x1, y, d0, d1, m, c) =>
    cuad([x0, y, f(x0, d0)], [x1, y, f(x1, d0)], [x1, y, f(x1, d1)], [x0, y, f(x0, d1)], m, c);
  // wall perpendicular to the street, from facade depth d to z1
  const s = (x, y0, y1, d, z1, m, c) =>
    cuad([x, y0, f(x, d)], [x, y0, z1], [x, y1, z1], [x, y1, f(x, d)], m, c);

  // ---------- main mass ----------
  caja(0.02, 15.88, 0, HR, ZM, 27.8, 'ladrillo', BRICK2);
  techo(0.02, 15.88, ZM, 27.8, HR + 0.01, 'concreto', 0x8a867d);

  // oblique back
  const zb = x => 29.15 - 1.3 * x / 15.9;
  const b = (x0, x1, y0, y1, e, m, c) =>
    cuad([x0, y0, zb(x0) + e], [x1, y0, zb(x1) + e], [x1, y1, zb(x1) + e], [x0, y1, zb(x0) + e], m, c);
  b(0.02, 15.88, 0, HR, 0, 'ladrillo', BRICK2);
  cuad([0.02, 0, 27.8], [0.02, 0, zb(0.02)], [0.02, HR, zb(0.02)], [0.02, HR, 27.8], 'ladrillo', BRICK2);
  cuad([15.88, 0, 27.8], [15.88, 0, zb(15.88)], [15.88, HR, zb(15.88)], [15.88, HR, 27.8], 'ladrillo', BRICK2);
  cuad([0.02, HR, 27.8], [15.88, HR, 27.8], [15.88, HR, zb(15.88)], [0.02, HR, zb(0.02)], 'concreto', 0x8a867d);
  b(0.02, 15.88, HB, HB + 0.25, 0.015, 'concreto', CONC);
  for (let i = 0; i < 4; i++) {
    const x = 1.6 + i * 3.6;
    b(x - 0.07, x + 1.87, 4.43, 5.87, 0.02, 'metal', 0x55524c);
    b(x, x + 0.87, 4.5, 5.8, 0.035, 'vidrio', 0x4a5558);
    b(x + 0.93, x + 1.8, 4.5, 5.8, 0.035, 'vidrio', 0x4a5558);
  }

  // roof parapets on the party walls and at the back
  caja(0.02, 0.2, HR, HR + 0.5, 3.4, 27.8, 'ladrillo', BRICK2);
  caja(15.7, 15.88, HR, HR + 0.5, 0.6, 27.8, 'ladrillo', BRICK2);
  caja(0.2, 15.7, HR, HR + 0.5, 27.6, 27.8, 'ladrillo', BRICK2);

  // ---------- front wedge ----------
  s(0.02, 0, HR, W, ZM, 'ladrillo', BRICK2);
  s(15.88, 0, HR, W, ZM, 'ladrillo', BRICK2);
  h(0.02, 15.88, HR, W, 5.2 - 0, 'concreto', 0x8a867d);

  // ground floor walls
  q(0.02, 0.9, 0, HN, W, 'concreto', 0x99917f);
  q(5.0, 5.2, 0, HB, W - 0.02, 'concreto', CONC);
  q(5.0, 10.8, 0, HB, W, 'ladrillo', BRICK);
  q(12.1, 15.7, 0, HB, W, 'ladrillo', BRICK);
  q(15.7, 15.95, 0, HB, W - 0.03, 'concreto', CONC);
  q(5.0, 10.8, 2.6, HB, W - 0.02, 'concreto', 0x77705f);
  q(12.1, 15.7, 2.68, HB, W - 0.02, 'concreto', 0x77705f);

  // tall entrance recess on the left
  s(0.9, 0, HN, W, ZM, 'ladrillo', BRICK);
  s(5.0, 0, HN, W, ZM, 'ladrillo', BRICK);
  cuad([0.9, HN, f(0.9, 0)], [5.0, HN, f(5.0, 0)], [5.0, HN, ZM], [0.9, HN, ZM], 'concreto', 0x4c473d);
  caja(0.9, 5.0, 2.65, 2.9, 5.08, ZM, 'concreto', CONC);
  caja(2.75, 3.0, 0, HN, 5.05, ZM, 'concreto', CONC);
  ventana('frente', 1.05, 2.7, 0.05, 2.6, ZM, {vidrio: 0x1d2022, marco: 0x35322d, nx: 2, ny: 1});
  ventana('frente', 1.05, 2.7, 2.95, 5.3, ZM, {vidrio: 0x1d2022, marco: 0x35322d, nx: 2, ny: 2});
  pano('frente', 3.3, 4.2, 0, 2.15, ZM - 0.03, 'metal', 0x3a3630);
  pano('frente', 4.4, 4.95, 0, 2.6, ZM - 0.03, 'liso', DARK);

  // grey metal door, recessed, with a dark side strip
  s(10.8, 0, HB, W, f(10.8, W + 0.3), 'ladrillo', BRICK);
  s(12.1, 0, HB, W, f(12.1, W + 0.3), 'ladrillo', BRICK);
  q(10.8, 11.08, 0, HB, W + 0.3, 'vidrio', 0x1b1b1a);
  q(11.08, 12.1, 0, HB, W + 0.25, 'metal', GREY);
  q(11.08, 11.14, 0, HB, W + 0.23, 'metal', 0x45433c);
  q(11.94, 11.98, 0.95, 1.2, W + 0.23, 'metal', 0x2c2b28);

  // small grilled window
  q(14.33, 15.17, 1.03, 1.97, W - 0.02, 'metal', 0x4d5850);
  q(14.4, 15.1, 1.1, 1.9, W - 0.035, 'vidrio', 0x59645f);
  q(14.73, 14.77, 1.1, 1.9, W - 0.05, 'metal', 0x4d5850);
  q(14.4, 15.1, 1.48, 1.52, W - 0.05, 'metal', 0x4d5850);
  const bar = (xa, ya, xb, yb) => cuad(
    [xa, ya - 0.015, f(xa, W - 0.06)], [xb, yb - 0.015, f(xb, W - 0.06)],
    [xb, yb + 0.015, f(xb, W - 0.06)], [xa, ya + 0.015, f(xa, W - 0.06)], 'metal', 0x3c443e);
  bar(14.4, 1.5, 14.75, 1.9); bar(14.75, 1.9, 15.1, 1.5);
  bar(14.4, 1.5, 14.75, 1.1); bar(14.75, 1.1, 15.1, 1.5);
  bar(14.4, 1.1, 15.1, 1.9); bar(14.4, 1.9, 15.1, 1.1);

  // worn white paint on the brick
  const spots = [[12.65,13.1,0.12,0.2],[12.8,13.5,0.22,0.29],[13.0,13.75,0.31,0.38],[13.15,13.6,0.4,0.47],[13.3,13.55,0.49,0.55],[13.2,13.7,0.12,0.19]];
  for (const p of spots) q(p[0], p[1], p[2], p[3], W - 0.015, 'liso', 0xb9aaa0);

  // ---------- upper wall behind the screen ----------
  q(0.02, 0.9, HN, HR, W, 'liso', LIT);
  q(0.9, 5.0, HN, HR, W, 'liso', LIT);
  q(5.0, 15.88, HB, HR, W, 'liso', SHADE);
  // sunlit area with its stepped lower edge
  q(5.0, 8.0, 4.2, HR, W - 0.02, 'liso', LIT);
  for (let i = 0; i < 16; i++) {
    const x = 8.0 + i * 0.4;
    const y = x < 11 ? 4.4 + (x - 8) * 0.33 : 5.4 + (x - 11) * 0.6;
    if (y < HR - 0.05) q(x, x + 0.4, y, HR, W - 0.02, 'liso', LIT);
  }
  const zz = W - 0.025;
  cuad([12.0, 4.6, f(12.0, zz)], [13.3, 4.15, f(13.3, zz)], [13.65, 6.0, f(13.65, zz)], [12.7, 5.3, f(12.7, zz)], 'liso', LIT);
  cuad([10.95, 4.1, f(10.95, zz)], [12.25, 3.95, f(12.25, zz)], [11.75, 4.6, f(11.75, zz)], [11.4, 4.55, f(11.4, zz)], 'liso', LIT);

  // ---------- slatted screen ----------
  h(0.02, 1.2, HB, 0.02, W, 'metal', RAIL);
  h(4.0, 15.95, HB, 0.02, W, 'metal', RAIL);
  s(1.2, HB, HN, 0.02, f(1.2, W), 'metal', SLAT);
  s(4.0, HB, HN, 0.02, f(4.0, W), 'metal', SLAT);
  const n = 190, paso = 15.86 / n;
  for (let i = 0; i < n; i++) {
    const x = 0.02 + i * paso;
    const enVano = x > 1.18 && x < 3.98;
    const z = f(x, 0.01);
    caja(x, x + 0.047, enVano ? HN : HB, HT, z, z + 0.08, 'metal', i % 7 === 3 ? 0xa0957f : SLAT);
  }
  // rails that carry the slats
  const rail = (x0, x1, y) => q(x0, x1, y, y + 0.07, 0.085, 'metal', RAIL);
  rail(0.02, 1.2, HB + 0.03);
  rail(4.0, 15.95, HB + 0.03);
  rail(0.02, 1.2, 4.2);
  rail(4.0, 15.95, 4.2);
  rail(0.02, 15.95, HN + 0.03);
  rail(0.02, 15.95, 7.2);
  rail(0.02, 15.95, 8.75);
  // right end fin and left return of the screen
  s(15.95, HB, HT, 0.02, f(15.95, W), 'metal', SLAT);
  q(15.88, 15.96, HB, HT, 0.015, 'metal', SLAT);
  for (let i = 0; i < 5; i++) {
    const z = 2.98 + i * 0.085;
    caja(0.01, 0.06, HB, HT, z, z + 0.047, 'metal', SLAT);
  }
  // posts and raking braces above the roof
  for (let i = 0; i < 8; i++) {
    const x = 0.5 + i * 2.1;
    const z = f(x, 0.08);
    caja(x, x + 0.06, HN, 9.0, z, z + 0.32, 'metal', 0x6a6256);
    cuad([x, HR, f(x, 1.7)], [x + 0.06, HR, f(x + 0.06, 1.7)],
         [x + 0.06, 8.8, f(x + 0.06, 0.3)], [x, 8.8, f(x, 0.3)], 'metal', 0x6a6256);
  }

  // ---------- unfinished concrete frame on the roof ----------
  caja(13.55, 13.77, HR, HT, 1.5, 1.75, 'concreto', 0xa39b8a);
  caja(15.05, 15.3, HR, HT, 1.5, 1.75, 'concreto', 0xa39b8a);
  caja(13.77, 15.05, 8.98, HT, 1.52, 1.73, 'concreto', 0xa39b8a);
  caja(13.55, 13.77, HR, HT, 4.6, 4.85, 'concreto', 0xa39b8a);
  caja(15.05, 15.3, HR, HT, 4.6, 4.85, 'concreto', 0xa39b8a);
  caja(13.57, 13.75, 8.98, HT, 1.75, 4.6, 'concreto', 0xa39b8a);
  caja(15.07, 15.28, 8.98, HT, 1.75, 4.6, 'concreto', 0xa39b8a);
  const cols = [[13.57, 1.52, 9.75], [15.08, 1.52, 9.98], [13.57, 4.62, 9.7], [15.08, 4.62, 9.8]];
  for (const c of cols) {
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const x = c[0] + i * 0.15, z = c[1] + j * 0.17;
      caja(x, x + 0.025, HT, c[2], z, z + 0.025, 'metal', 0x5e4335);
    }
    for (let y = HT + 0.12; y < c[2] - 0.05; y += 0.14)
      caja(c[0], c[0] + 0.175, y, y + 0.015, c[1], c[1] + 0.195, 'metal', 0x5e4335);
  }
}
