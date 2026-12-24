export const medidas = { ancho: 17.2, fondo: 33, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8c6a55, LAD2 = 0x74523f, CON = 0x87877d, NEG = 0x1b1b1d, MAR = 0x35322f;
  const ROOF = 14.5, PAR = 15.0, PB = 3.4;

  // ---------- MASSING ----------
  // front block (ground floor set back behind the awnings)
  caja(5.2, 15.4, 0, PB, 1.2, 14.48, 'ladrillo', LAD);
  caja(5.2, 15.4, PB, ROOF, 0.18, 14.48, 'ladrillo', LAD);
  caja(6.1, 16.4, 0, ROOF, 14.48, 15.6, 'ladrillo', LAD);
  // oblique party walls following the lot
  cuad([5.2, 0, 0], [2.81, 0, 14.48], [2.81, PAR, 14.48], [5.2, PAR, 0], 'ladrillo', LAD);
  cuad([15.4, 0, 0.1], [16.4, 0, 14.48], [16.4, PAR, 14.48], [15.4, PAR, 0.1], 'ladrillo', LAD);
  pano('fondo', 2.81, 5.25, 0, PAR, 14.48, 'ladrillo', LAD);
  cuad([5.2, ROOF + 0.02, 0.1], [15.4, ROOF + 0.02, 0.1], [16.4, ROOF + 0.02, 14.48], [2.81, ROOF + 0.02, 14.48], 'concreto', 0x77756f);
  techo(6.1, 16.4, 14.48, 15.6, ROOF + 0.02, 'concreto', 0x77756f);
  // rear parapet of the front block
  caja(12.3, 16.4, ROOF, PAR, 15.4, 15.6, 'ladrillo', LAD);

  // connecting stair block
  caja(6.1, 12.3, 0, ROOF, 15.6, 21, 'ladrillo', LAD);
  techo(6.1, 12.3, 15.6, 21, ROOF + 0.02, 'concreto', 0x77756f);

  // rear block
  caja(1.84, 12.6, 0, ROOF, 21, 32.85, 'ladrillo', LAD);
  caja(12.6, 17.0, 0, ROOF, 23.25, 32.85, 'ladrillo', LAD);
  cuad([1.84, 0, 21], [0.03, 0, 32.85], [0.03, PAR, 32.85], [1.84, PAR, 21], 'ladrillo', LAD);
  pano('fondo', 0.03, 1.9, 0, ROOF, 32.85, 'ladrillo', LAD);
  cuad([1.84, ROOF + 0.02, 21], [1.95, ROOF + 0.02, 21], [1.95, ROOF + 0.02, 32.85], [0.03, ROOF + 0.02, 32.85], 'concreto', 0x77756f);
  techo(1.84, 12.6, 21, 32.85, ROOF + 0.02, 'concreto', 0x77756f);
  techo(12.6, 17.0, 23.25, 32.85, ROOF + 0.02, 'concreto', 0x77756f);
  caja(0.1, 17.0, ROOF, PAR, 32.65, 32.85, 'concreto', CON);
  caja(16.8, 17.0, ROOF, PAR, 23.25, 32.65, 'ladrillo', LAD);

  // ---------- MAIN FACADE: brick skin with recessed windows ----------
  const sills = [4.5, 7.1, 9.7, 12.3], H = 1.45;
  const cols = [[6.25, 7.9], [8.05, 9.7], [11.25, 12.9], [13.05, 14.7]];
  let y = PB;
  for (let r = 0; r < 4; r++) {
    caja(5.2, 15.4, y, sills[r], 0, 0.2, 'ladrillo', LAD);
    let x = 5.2;
    for (let c = 0; c < 4; c++) {
      caja(x, cols[c][0], sills[r], sills[r] + H, 0, 0.2, 'ladrillo', LAD);
      x = cols[c][1];
    }
    caja(x, 15.4, sills[r], sills[r] + H, 0, 0.2, 'ladrillo', LAD);
    y = sills[r] + H;
  }
  caja(5.2, 15.4, y, 14.1, 0, 0.2, 'ladrillo', LAD);

  // glass tones: pale where curtains are drawn, dark elsewhere
  const W = 0xc3c8c8, G = 0x7d8587, D = 0x454d51;
  const tonos = [
    [W, W, G, W],
    [W, G, W, D],
    [D, G, G, G],
    [G, G, D, W]
  ];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      ventana('frente', cols[c][0], cols[c][1], sills[r], sills[r] + H, 0.17,
        {vidrio: tonos[r][c], marco: MAR, grosor: 0.06, saliente: 0.06, nx: 2, ny: 1});
    }
    // brick sills under each pair
    caja(6.18, 9.77, sills[r] - 0.1, sills[r], -0.06, 0.1, 'ladrillo', LAD2);
    caja(11.18, 14.77, sills[r] - 0.1, sills[r], -0.06, 0.1, 'ladrillo', LAD2);
  }
  // white bars on one window, yellow poster on another
  baranda('frente', 6.3, 7.85, sills[1], 0.08, {alto: 1.15, color: 0xe4e4e0, cada: 0.22});
  pano('frente', 8.2, 9.55, sills[2] + 0.35, sills[2] + 0.85, 0.1, 'liso', 0xb9bd45);

  // projecting brick pilaster at the left joint
  caja(5.2, 5.7, 0, 14.1, -0.25, 0.2, 'ladrillo', LAD2);

  // projecting concrete crown
  caja(5.2, 15.4, 14.05, 15.2, -0.45, 0.2, 'concreto', CON);
  caja(5.2, 15.4, 15.2, 15.27, -0.5, 0.25, 'metal', 0x6d6e69);

  // building name on the brick
  aviso('frente', 8.7, 10.5, 3.75, 4.0, -0.03, 'EDIFICIO', {fondo: LAD, tinta: 0x2b2523});

  // ---------- GROUND FLOOR ----------
  // brick plinth and step
  caja(5.2, 15.4, 0, 0.16, -0.6, 1.2, 'ladrillo', 0x7a4436);
  caja(5.2, 15.4, 0, 0.08, -0.95, -0.6, 'ladrillo', 0x7a4436);
  // piers
  caja(5.2, 5.7, 0, PB, 0, 1.2, 'ladrillo', LAD2);
  caja(10.2, 10.55, 0, PB, 0, 1.2, 'ladrillo', LAD2);
  caja(15.05, 15.4, 0, PB, 0, 1.2, 'ladrillo', LAD);
  // left premises: glass, reddish door
  ventana('frente', 5.75, 6.6, 0.16, 2.9, 1.19, {vidrio: 0x23282b, marco: NEG, nx: 1, ny: 2});
  caja(6.65, 7.95, 0.16, 2.9, 1.08, 1.2, 'liso', 0x7c3022);
  caja(7.27, 7.32, 0.16, 2.9, 1.05, 1.1, 'liso', 0x4c1d16);
  caja(7.4, 7.45, 1.0, 1.5, 1.02, 1.1, 'metal', 0xb0b0ac);
  ventana('frente', 8.0, 10.15, 0.16, 2.9, 1.19, {vidrio: 0x23282b, marco: NEG, nx: 3, ny: 1});
  // right premises: cafe
  ventana('frente', 10.6, 13.6, 0.9, 2.9, 1.19, {vidrio: 0x23282b, marco: NEG, nx: 4, ny: 1});
  caja(10.6, 13.6, 0.16, 0.9, 1.1, 1.2, 'liso', 0x2a2422);
  ventana('frente', 13.65, 15.0, 0.16, 2.9, 1.19, {vidrio: 0x23282b, marco: NEG, nx: 2, ny: 1});
  // timber counters
  caja(8.1, 10.1, 0.95, 1.05, 0.75, 1.2, 'liso', 0x79482c);
  caja(10.65, 13.5, 0.95, 1.05, 0.75, 1.2, 'liso', 0x79482c);
  // soffit
  caja(5.7, 15.05, 2.95, PB, 0.05, 1.2, 'liso', 0x242325);

  // black awnings
  const toldos = [[5.75, 10.2], [10.5, 15.25]];
  for (const [a, b] of toldos) {
    caja(a, b, 3.02, 3.5, -0.12, 0.1, 'liso', NEG);
    inclinado(a, b, 2.5, -1.25, 3.06, -0.1, 'liso', 0x202022);
    pano('frente', a, b, 2.24, 2.5, -1.25, 'liso', NEG);
    for (const x of [a, b]) {
      cuad([x, 2.24, -1.25], [x, 2.5, -1.25], [x, 3.06, -0.1], [x, 2.8, -0.1], 'liso', NEG);
    }
  }
  aviso('frente', 10.7, 12.0, 3.1, 3.45, -0.14, 'CAFE', {fondo: NEG, tinta: 0xf2f2ee});

  // round red and white sign on the pilaster
  const disco = (cx, cy, rad, z, color) => {
    const p = [];
    for (let i = 0; i < 12; i++) {
      const t = i * Math.PI / 6;
      p.push([cx + rad * Math.cos(t), cy + rad * Math.sin(t), z]);
    }
    for (let i = 0; i < 5; i++) cuad(p[i], p[i + 1], p[10 - i], p[(11 - i) % 12], 'liso', color);
  };
  caja(5.4, 5.8, 3.3, 3.7, -0.33, -0.2, 'metal', 0x333333);
  disco(5.6, 3.5, 0.39, -0.34, 0xe9e4dc);
  disco(5.6, 3.5, 0.34, -0.355, 0xc23a2b);
  aviso('frente', 5.29, 5.91, 3.41, 3.59, -0.37, 'BURGER', {fondo: 0xe9e4dc, tinta: 0xb02a20});

  // ---------- REAR AND COURTYARD WINDOWS ----------
  const op = {vidrio: 0x667074, marco: MAR, nx: 2, ny: 1};
  const niveles = [1.2, 4.5, 7.1, 9.7, 12.3];
  for (const s of niveles) {
    for (const a of [1.2, 3.1, 6.0, 7.9, 10.8, 12.7, 15.0]) {
      ventana('fondo', a, a + 1.6, s, s + H, 32.85, op);
    }
    ventana('fondo', 12.8, 14.3, s, s + H, 15.6, op);
    ventana('fondo', 14.5, 16.0, s, s + H, 15.6, op);
    ventana('fondo', 3.4, 5.2, s, s + H, 14.48, op);
    ventana('frente', 13.9, 15.2, s, s + H, 23.25, op);
    ventana('frente', 15.4, 16.7, s, s + H, 23.25, op);
    ventana('frente', 2.4, 4.4, s, s + H, 21, op);
    ventana('izq', 17.2, 18.6, s, s + H, 6.1, op);
    ventana('der', 17.6, 19.0, s, s + H, 12.3, op);
  }

  // ---------- ROOF ----------
  caja(8.0, 11.2, ROOF, 16.5, 9.0, 13.0, 'ladrillo', LAD);
  caja(7.9, 11.3, 16.5, 16.6, 8.9, 13.1, 'concreto', CON);
  caja(9.2, 10.0, ROOF, 16.3, 8.94, 9.02, 'metal', 0x55585a);
  // extraction flue seen above the crown
  caja(7.4, 7.75, ROOF, 16.1, 2.0, 2.35, 'metal', 0x8d9294);
  caja(7.28, 7.87, 16.1, 16.4, 1.88, 2.47, 'metal', 0x777c7e);
  caja(13.0, 14.2, ROOF, 15.1, 5.0, 6.0, 'metal', 0x9a9d9c);
  caja(5.0, 7.5, ROOF, 15.6, 26.0, 28.5, 'concreto', CON);
}
