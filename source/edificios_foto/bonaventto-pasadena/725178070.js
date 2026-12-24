export const medidas = { ancho: 16.4, fondo: 42.3, alto: 15.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const D = 42.15;
  const BRICK = 0xb5694a, STONE = 0xd6cdb9, TAN = 0xc6ae84, CONC = 0xa9a79f;
  const DARK = 0x1b1d20, SLAT = 0x3b3f44, GLASS = 0x55616b, PALE = 0xaab5b8, CREAM = 0xcfc4a4;
  const soffit = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', c || 0x8b8982);

  // ---------- main volumes ----------
  caja(0.05, 11.9, 0, 3.0, 1.0, D - 1.0, 'concreto', 0x77746c);
  caja(0.05, 11.9, 3.0, 12.05, 0.35, D - 2.2, 'liso', STONE);
  // back strip, leaving the recessed balconies open
  caja(0.05, 7.4, 3.0, 12.05, D - 2.2, D - 0.35, 'liso', TAN);
  caja(7.4, 9.8, 3.0, 5.95, D - 2.2, D - 0.35, 'liso', TAN);
  caja(7.4, 9.8, 11.3, 12.05, D - 2.2, D - 0.35, 'ladrillo', BRICK);
  soffit(7.4, 9.8, D - 2.2, D - 0.35, 11.29);
  // party wall
  caja(0, 0.05, 0, 3.0, 1.0, D - 1.0, 'concreto', 0x9a958a);
  caja(0, 0.05, 3.0, 12.05, 2.0, D - 2.0, 'ladrillo', BRICK);
  soffit(0.05, 14.2, 0, 1.05, 2.99);
  soffit(0.05, 14.2, D - 1.05, D, 2.99);

  // wings towards the park
  const wings = [[0.25, 7.1], [11.15, 14.85], [31.0, D - 0.25]];
  for (let i = 0; i < 3; i++) {
    const z0 = wings[i][0], z1 = wings[i][1];
    const x0 = i === 0 ? 10.9 : (i === 1 ? 11.8 : 9.8);
    const g0 = i === 0 ? 0.95 : z0 + 0.1, g1 = i === 2 ? D - 0.95 : z1 - 0.1;
    caja(x0, 13.8, 0, 3.0, g0, g1, 'liso', CREAM);
    caja(x0, 14.2, 3.0, 12.05, z0, z1, 'ladrillo', BRICK);
    soffit(x0, 14.2, z0, z1, 2.985);
    caja(14.0, 14.2, 12.05, 12.5, z0, z1, 'ladrillo', BRICK);
    caja(x0, 14.0, 12.05, 12.5, z0, z0 + 0.2, 'ladrillo', BRICK);
    caja(x0, 14.0, 12.05, 12.5, z1 - 0.2, z1, 'ladrillo', BRICK);
    // corner supports
    caja(13.8, 14.15, 0, 3.0, z0 + 0.1, z0 + 0.45, 'concreto', CONC);
    caja(13.8, 14.15, 0, 3.0, z1 - 0.45, z1 - 0.1, 'concreto', CONC);

    // balconies
    const b0 = i === 0 ? 0.6 : z0 + 0.1;
    const b1 = i === 0 ? 5.0 : (i === 1 ? z1 - 0.1 : D - 0.6);
    const ys = [3.1, 5.95, 8.7];
    for (let k = 0; k < 3; k++) {
      const y = ys[k];
      caja(14.2, 16.25, y, y + 0.2, b0, b1, 'concreto', CONC);
      soffit(14.2, 16.25, b0, b1, y - 0.005, 0x96948c);
      caja(16.1, 16.25, y + 0.2, y + 1.0, b0, b1, 'concreto', CONC);
      caja(14.2, 16.1, y + 0.2, y + 1.0, b0, b0 + 0.15, 'concreto', CONC);
      caja(14.2, 16.1, y + 0.2, y + 1.0, b1 - 0.15, b1, 'concreto', CONC);
      baranda('der', b0, b1, y + 1.0, 16.18, {alto: 0.4, color: DARK, cada: 0.3});
      baranda('frente', 14.2, 16.18, y + 1.0, b0 + 0.08, {alto: 0.4, color: DARK, cada: 0.3});
      baranda('fondo', 14.2, 16.18, y + 1.0, b1 - 0.08, {alto: 0.4, color: DARK, cada: 0.3});
      ventana('der', b0 + 0.4, b1 - 0.4, y + 0.25, y + 2.45, 14.2, {vidrio: GLASS, marco: DARK, nx: 3});
    }
    caja(14.2, 15.6, 11.65, 12.2, b0, b1, 'concreto', CONC);
    soffit(14.2, 15.6, b0, b1, 11.645, 0x96948c);
    ventana('der', g0 + 0.6, g1 - 0.6, 0.4, 2.6, 13.8, {vidrio: GLASS, marco: DARK, nx: 3});
  }
  // remaining side window strip of the front wing
  for (const y of [4.5, 7.3, 9.8])
    ventana('der', 5.4, 6.7, y, y + 1.35, 14.2, {vidrio: GLASS, marco: DARK, nx: 2});

  // ---------- helpers for the two street faces ----------
  const face = (cara) => {
    const f = cara === 'frente';
    const Z = d => f ? d : D - d;
    return {
      box: (x0, x1, y0, y1, d0, d1, m, c) =>
        caja(x0, x1, y0, y1, f ? d0 : D - d1, f ? d1 : D - d0, m, c),
      win: (x0, x1, y0, y1, d, nx, v, ny) =>
        ventana(cara, x0, x1, y0, y1, Z(d), {vidrio: v || GLASS, marco: DARK, nx: nx || 1, ny: ny || 1}),
      flat: (x0, x1, y0, y1, d, m, c) => pano(cara, x0, x1, y0, y1, Z(d), m, c),
      rail: (x0, x1, y, d, h) => baranda(cara, x0, x1, y, Z(d), {alto: h, color: DARK, cada: 0.25}),
      vent: (x0, x1, y) => pano(cara, x0, x1, y, y + 0.22, Z(-0.012), 'liso', 0x241a16),
      stone: (gaps, y0, y1, c) => {
        for (const g of gaps)
          for (let y = y0 + 0.16; y < y1 - 0.05; y += 0.18)
            pano(cara, g[0], g[1], y, y + 0.022, Z(0.338), 'liso', c);
      },
      gate: (x0, x1, y1) => {
        pano(cara, x0, x1, 0, y1, Z(0.93), 'metal', 0x15171a);
        for (let y = 0.08; y < y1 - 0.08; y += 0.14)
          pano(cara, x0, x1, y, y + 0.065, Z(0.91), 'metal', SLAT);
      }
    };
  };

  // ---------- FRONT ----------
  {
    const F = face('frente');
    // brick and concrete bands
    F.box(0.9, 9.1, 3.0, 4.5, 0, 0.36, 'ladrillo', BRICK);
    F.box(9.1, 10.9, 3.0, 4.5, 0, 0.36, 'concreto', CONC);
    F.box(0.9, 8.8, 5.95, 7.3, 0, 0.36, 'ladrillo', BRICK);
    F.box(0.9, 8.8, 8.7, 9.8, 0, 0.36, 'ladrillo', BRICK);
    F.box(0.05, 8.8, 11.3, 12.5, 0, 0.4, 'ladrillo', BRICK);
    F.box(8.8, 10.9, 5.95, 12.5, 0.08, 0.4, 'concreto', CONC);
    soffit(0.9, 8.8, 0, 0.36, 5.945, BRICK);
    soffit(0.9, 8.8, 0, 0.36, 8.695, BRICK);
    soffit(0.05, 8.8, 0, 0.36, 11.295, BRICK);
    F.flat(8.8, 10.9, 7.28, 7.31, 0.07, 'liso', 0x77756e);
    F.flat(8.8, 10.9, 9.78, 9.81, 0.07, 'liso', 0x77756e);
    F.flat(10.87, 10.93, 3.0, 12.4, 0.07, 'liso', 0x77756e);

    // second floor
    F.win(1.3, 2.8, 4.5, 5.93, 0.35, 1, PALE);
    F.win(3.8, 4.5, 4.5, 5.93, 0.35, 1, PALE);
    F.box(4.9, 10.6, 4.5, 5.95, 0.12, 0.36, 'liso', DARK);
    F.win(4.9, 10.6, 4.5, 5.93, 0.12, 3);
    F.rail(4.95, 10.55, 4.5, 0.05, 0.3);
    // third floor
    F.win(1.2, 2.7, 7.3, 8.68, 0.35, 2);
    F.win(3.7, 4.5, 7.98, 8.66, 0.35);
    F.win(4.9, 8.6, 7.3, 8.68, 0.35, 3, 0x7d878c);
    F.win(9.2, 10.05, 7.95, 8.65, 0.08);
    // fourth floor
    F.win(1.2, 2.7, 9.8, 11.28, 0.35, 3);
    F.win(4.95, 5.7, 9.8, 11.28, 0.35);
    F.win(6.3, 7.1, 9.8, 11.28, 0.35);
    F.win(7.6, 8.4, 9.8, 11.28, 0.35);
    F.win(8.95, 10.4, 9.85, 11.28, 0.08, 4);
    // light stone courses
    const J = 0xa69c88;
    F.stone([[0.06, 1.2], [2.9, 3.7], [4.6, 4.88]], 4.5, 5.95, J);
    F.stone([[0.06, 1.1], [2.8, 3.6], [4.6, 4.82]], 7.3, 8.7, J);
    F.stone([[0.06, 1.1], [2.8, 4.85], [5.8, 6.2], [7.2, 7.5], [8.5, 8.79]], 9.8, 11.3, J);
    F.stone([[0.06, 0.89]], 3.0, 4.5, J);
    F.stone([[0.06, 0.89]], 5.95, 7.3, J);
    F.stone([[0.06, 0.89]], 8.7, 9.8, J);
    // vents in the bands
    F.vent(3.8, 4.55, 3.98);
    F.vent(4.95, 5.7, 9.38);
    F.vent(6.3, 7.05, 9.38);
    F.vent(7.6, 8.35, 9.38);
    F.flat(11.6, 12.3, 3.95, 4.17, 0.235, 'liso', 0x241a16);
    // right-hand brick section, with its L-shaped window
    F.win(11.3, 12.0, 4.5, 5.9, 0.25);
    F.win(12.0, 14.1, 4.5, 4.98, 0.25, 2);
    F.win(11.3, 13.8, 7.3, 8.75, 0.25, 2);
    F.rail(11.3, 13.8, 7.3, 0.17, 0.25);
    F.win(11.3, 13.8, 9.8, 11.2, 0.25, 3, 0x7d878c);
    F.rail(10.95, 14.1, 12.5, 0.35, 0.55);
    // ground floor garage gates
    F.gate(0.15, 3.85, 2.85);
    F.gate(4.75, 9.6, 2.85);
    F.gate(9.8, 11.1, 2.85);
    F.box(3.88, 4.72, 1.4, 3.0, 0.75, 1.02, 'liso', 0x2a2c2f);
    F.box(3.88, 4.72, 0, 1.4, 0.45, 1.02, 'concreto', 0xc4c0b4);
    F.flat(4.08, 4.58, 0.32, 0.95, 0.44, 'metal', 0x25282b);
    F.flat(4.22, 4.58, 1.02, 1.28, 0.44, 'liso', 0x9b8455);
    F.box(9.6, 9.8, 0, 3.0, 0.75, 1.02, 'metal', 0x2a2c2f);
    F.box(11.1, 11.3, 0, 3.0, 0.75, 1.02, 'concreto', CONC);
    F.box(0.05, 0.17, 0, 3.0, 0.6, 1.02, 'liso', STONE);
    F.win(11.5, 13.6, 2.2, 2.85, 0.95, 3);
    // twin floodlight under the overhang
    F.box(5.95, 6.4, 2.86, 3.0, 0.1, 0.25, 'metal', 0xd5d5d0);
  }

  // ---------- BACK (second street face) ----------
  {
    const B = face('fondo');
    B.box(0.05, 8.1, 3.0, 4.5, 0, 0.36, 'ladrillo', BRICK);
    B.box(8.1, 10.3, 3.0, 4.5, 0, 0.36, 'concreto', CONC);
    B.box(0.75, 7.4, 5.95, 7.3, 0, 0.36, 'ladrillo', BRICK);
    B.box(0.75, 7.4, 8.7, 9.8, 0, 0.36, 'ladrillo', BRICK);
    B.box(0.05, 0.75, 6.0, 6.45, 0.2, 0.36, 'concreto', CONC);
    B.box(0.05, 0.75, 8.75, 9.2, 0.2, 0.36, 'concreto', CONC);
    B.box(0.05, 9.8, 11.3, 12.5, 0, 0.4, 'ladrillo', BRICK);
    soffit(0.75, 7.4, D - 0.36, D, 5.945, BRICK);
    soffit(0.75, 7.4, D - 0.36, D, 8.695, BRICK);
    soffit(0.05, 9.8, D - 0.36, D, 11.295, BRICK);
    // second floor
    B.win(1.0, 2.3, 4.5, 5.93, 0.35, 1, PALE);
    B.win(3.05, 3.75, 4.5, 5.93, 0.35, 1, PALE);
    B.box(4.1, 9.95, 4.5, 5.95, 0.12, 0.36, 'liso', DARK);
    B.win(4.1, 9.95, 4.5, 5.93, 0.12, 4, PALE);
    // third and fourth floors
    const lev = [[7.3, 8.68], [9.8, 11.28]];
    for (let k = 0; k < 2; k++) {
      const y0 = lev[k][0], y1 = lev[k][1], s = k === 0 ? 5.95 : 8.7;
      B.win(0.95, 2.25, y0, y1, 0.35);
      B.win(3.0, 3.7, y0, y1, 0.35);
      B.box(3.95, 7.35, y0, y1 + 0.02, 0.12, 0.36, 'liso', DARK);
      B.win(3.95, 7.35, y0, y1, 0.12, 3);
      B.rail(4.0, 7.3, y0, 0.05, 0.25);
      // recessed balcony
      B.box(7.4, 9.8, s, s + 0.2, 0.1, 2.2, 'concreto', CONC);
      soffit(7.4, 9.8, D - 2.2, D - 0.1, s - 0.005);
      B.box(7.4, 9.8, s + 0.2, s + 0.9, 0.1, 0.25, 'concreto', CONC);
      B.rail(7.4, 9.8, s + 0.9, 0.18, 0.5);
      B.win(7.7, 9.5, s + 0.22, s + 2.4, 2.2, 2);
    }
    const J = 0x9c8258;
    B.stone([[0.06, 0.9], [2.4, 2.95], [3.85, 4.08]], 4.5, 5.95, J);
    B.stone([[0.06, 0.85], [2.35, 2.9], [3.8, 3.94]], 7.3, 8.7, J);
    B.stone([[0.06, 0.85], [2.35, 2.9], [3.8, 3.94]], 9.8, 11.3, J);
    B.vent(3.05, 3.75, 3.98);
    B.vent(3.0, 3.7, 6.9);
    B.vent(3.0, 3.7, 9.4);
    // brick section beside the park
    for (const y of [4.5, 7.3, 9.8]) {
      B.win(11.4, 12.2, y, y + 1.4, 0.25);
      B.win(12.2, 14.0, y, y + 0.5, 0.25, 2);
      B.flat(11.4, 12.2, y - 0.5, y - 0.28, 0.235, 'liso', 0x241a16);
    }
    // ground floor
    B.gate(0.15, 4.2, 2.85);
    B.gate(4.5, 9.7, 2.85);
    B.box(4.2, 4.5, 0, 3.0, 0.7, 1.02, 'concreto', 0x6d6e6c);
    B.flat(4.22, 4.48, 1.05, 1.3, 0.69, 'liso', 0xd9a52c);
    B.box(9.7, 9.95, 0, 3.0, 0.7, 1.02, 'concreto', CONC);
    B.win(10.4, 13.4, 0.9, 2.6, 0.95, 3);
    B.rail(0.1, 3.8, 12.5, 0.2, 0.6);
    B.box(2.55, 2.63, 12.05, 13.7, 0.5, 0.58, 'metal', DARK);
  }

  // ---------- PARK SIDE between the wings ----------
  const runs = [[7.1, 11.15], [14.85, 31.0]];
  for (let r = 0; r < 2; r++) {
    const a = runs[r][0], b = runs[r][1], n = r === 0 ? 1 : 4;
    for (const q of [[3.0, 4.5], [5.95, 7.3], [8.7, 9.8], [11.3, 12.5]]) {
      caja(11.85, 12.15, q[0], q[1], a, b, 'ladrillo', BRICK);
      soffit(11.85, 12.15, a, b, q[0] - 0.005, BRICK);
    }
    const w = (b - a) / n;
    for (const q of [[4.5, 5.93], [7.3, 8.68], [9.8, 11.28]])
      for (let i = 0; i < n; i++) {
        const s = a + i * w;
        ventana('der', s + 0.4, s + w * 0.62, q[0], q[1], 11.9, {vidrio: GLASS, marco: DARK, nx: 2});
        ventana('der', s + w * 0.74, s + w * 0.92, q[0], q[1], 11.9, {vidrio: GLASS, marco: DARK});
      }
    for (let i = 0; i < n; i++)
      ventana('der', a + i * w + 0.6, a + (i + 1) * w - 0.6, 0.7, 2.5, 11.9, {vidrio: GLASS, marco: DARK, nx: 3});
  }

  // ---------- ROOF ----------
  caja(0, 0.2, 12.05, 12.5, 0.4, D - 0.4, 'ladrillo', BRICK);
  techo(0.2, 11.85, 0.4, D - 0.4, 12.07, 'concreto', 0x8f8c84);
  // set-back penthouse
  const PH = 0x4a515a;
  caja(4.0, 11.6, 12.05, 14.5, 5.0, 37.0, 'liso', PH);
  caja(3.8, 11.8, 14.5, 14.7, 4.8, 37.2, 'metal', 0x3a4048);
  soffit(3.8, 11.8, 4.8, 37.2, 14.495, 0x3a4048);
  for (let i = 0; i < 7; i++) {
    const s = 5.4 + i * 4.5;
    ventana('der', s, s + 3.6, 12.4, 14.25, 11.6, {vidrio: 0x7d8b95, marco: DARK, nx: 3});
  }
  ventana('frente', 5.0, 10.8, 12.4, 14.25, 5.0, {vidrio: GLASS, marco: DARK, nx: 4});
  ventana('fondo', 5.0, 10.8, 12.4, 14.25, 37.0, {vidrio: GLASS, marco: DARK, nx: 4});
  // stair and lift housing, skylights
  caja(5.0, 8.0, 14.7, 15.4, 18.0, 22.5, 'concreto', 0x96948c);
  for (const z of [9, 13, 27, 31])
    caja(6.5, 8.5, 14.7, 14.9, z, z + 1.4, 'vidrio', 0x8fa0aa);
  // terrace railings towards the park
  for (const g of wings)
    baranda('der', g[0], g[1], 12.5, 14.1, {alto: 0.55, color: DARK, cada: 0.3});
}
