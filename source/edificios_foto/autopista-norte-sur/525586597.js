export const medidas = { ancho: 41.3, fondo: 70.4, alto: 19.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb07a5a, BR2 = 0xa87253, GR = 0x8f9896, GR2 = 0x7f8886, TEJA = 0x9a5d44;
  const ALERO = 0x9a9f9d, MARCO = 0xd5d6d2, OSC = 0x3b454b, CLARO = 0xc3c9ca, MED = 0x7d8a90;
  const BAR = 0xb9b7a8, DUCTO = 0xa59c80, CAP = 0x8b8171;
  const H = 2.75, B0 = 0.3;
  const piso = i => B0 + H * i;
  const vid = k => [CLARO, OSC, CLARO, MED, CLARO][((k % 5) + 5) % 5];

  // hipped tile roof with grey eaves slab
  function cubierta(x0, x1, z0, z1, y, h, alero) {
    caja(x0, x1, y - 0.4, y, z0, z1, 'concreto', alero);
    const t = y + h, e = 0.15;
    if (z1 - z0 >= x1 - x0) {
      const m = (x0 + x1) / 2, r = (x1 - x0) / 2, a = z0 + r, b = Math.max(z1 - r, a + 0.3);
      cuad([x0, y, z0], [x1, y, z0], [m + e, t, a], [m - e, t, a], 'ladrillo', TEJA);
      cuad([x1, y, z1], [x0, y, z1], [m - e, t, b], [m + e, t, b], 'ladrillo', TEJA);
      cuad([x0, y, z1], [x0, y, z0], [m - e, t, a], [m - e, t, b], 'ladrillo', TEJA);
      cuad([x1, y, z0], [x1, y, z1], [m + e, t, b], [m + e, t, a], 'ladrillo', TEJA);
      techo(m - e, m + e, a, b, t, 'ladrillo', TEJA);
    } else {
      const m = (z0 + z1) / 2, r = Math.min((z1 - z0) / 2, (x1 - x0) / 2 - 0.2), a = x0 + r, b = x1 - r;
      cuad([x0, y, z0], [x1, y, z0], [b, t, m - e], [a, t, m - e], 'ladrillo', TEJA);
      cuad([x1, y, z1], [x0, y, z1], [a, t, m + e], [b, t, m + e], 'ladrillo', TEJA);
      cuad([x0, y, z1], [x0, y, z0], [a, t, m - e], [a, t, m + e], 'ladrillo', TEJA);
      cuad([x1, y, z0], [x1, y, z1], [b, t, m + e], [b, t, m - e], 'ladrillo', TEJA);
      techo(a, b, m - e, m + e, t, 'ladrillo', TEJA);
    }
  }

  // ===== RIGHT TOWER =====
  caja(29, 35, 0, 16.6, 0, 6.5, 'ladrillo', BR);
  caja(28.9, 35.1, 16.6, 16.8, -0.12, 6.6, 'concreto', CAP);
  for (let i = 0; i < 5; i++) {
    const y = piso(i);
    ventana('frente', 30.3, 31.15, y + 0.6, y + 2.2, 0, { vidrio: i === 3 ? OSC : CLARO, marco: MARCO, ny: 2 });
    ventana('der', 1.1, 2.5, y + 0.7, y + 2.1, 35, { vidrio: vid(i + 1), marco: MARCO, nx: 2 });
  }
  ventana('frente', 29.3, 34.75, 15.05, 16.5, 0, { vidrio: 0x56646b, marco: 0x6f7472, nx: 3 });
  ventana('der', 0.3, 5.6, 15.05, 16.5, 35, { vidrio: 0x56646b, marco: 0x6f7472, nx: 3 });
  caja(30.1, 33.9, 14.12, 14.24, -0.16, 0, 'concreto', BAR);
  baranda('frente', 30.1, 33.9, 14.24, -0.09, { alto: 0.85, color: BAR, cada: 0.17 });

  // ===== RIGHT WING ALONG THE SIDE STREET =====
  const EA = 14.5;
  caja(29, 39.2, 0, EA - 0.4, 3.5, 70, 'ladrillo', BR);
  cubierta(29, 41.3, 3.1, 70.4, EA, 3.7, ALERO);
  // downpipe on the blank front wall
  caja(39.05, 39.17, 0, EA - 0.4, 3.38, 3.5, 'metal', 0x8a5f48);

  const L = 22.16;
  for (let m = 0; m < 3; m++) {
    const z = 3.5 + m * L;
    // brick block with two window columns
    caja(39.2, 40.8, 0, EA - 0.4, z, z + 11, 'ladrillo', BR);
    for (let i = 0; i < 5; i++) {
      const y = piso(i);
      ventana('der', z + 1.7, z + 3.9, y + 0.65, y + 2.15, 40.8, { vidrio: vid(i + m), marco: MARCO, nx: 2 });
      ventana('der', z + 6.7, z + 8.9, y + 0.65, y + 2.15, 40.8, { vidrio: vid(i * 2 + m + 1), marco: MARCO, nx: 2 });
    }
    // recessed grey bay with balconies
    const a = z + 11, b = z + 17;
    pano('der', a, b, 0, EA - 0.4, 39.22, 'liso', GR);
    for (let i = 0; i < 5; i++) {
      const y = piso(i);
      ventana('der', a + 0.5, b - 0.5, y + 0.15, y + 2.3, 39.22, { vidrio: i % 2 ? MED : OSC, marco: MARCO, nx: 4 });
      if (i > 0) {
        caja(39.2, 40.6, y - 0.2, y, a, b, 'concreto', GR);
        caja(40.45, 40.6, y, y + 0.45, a, b, 'liso', GR);
        baranda('der', a, b, y + 0.45, 40.52, { alto: 0.5, color: BAR, cada: 0.3 });
      }
    }
    // stair / chimney tower with sloped top
    const c = b, d = Math.min(z + L, 70);
    caja(39.2, 40.8, 0, EA - 0.4, c, d, 'ladrillo', BR2);
    const c1 = c + 0.6, d1 = d - 0.6;
    caja(37.6, 40.8, EA - 0.4, 18.3, c1, d1, 'ladrillo', BR2);
    inclinado(37.6, 40.8, 18.35, c1, 19.6, d1, 'ladrillo', TEJA);
    pano('frente', 37.6, 40.8, 18.3, 18.35, c1, 'ladrillo', BR2);
    pano('fondo', 37.6, 40.8, 18.3, 19.6, d1, 'ladrillo', BR2);
    cuad([40.8, 18.3, c1], [40.8, 18.3, d1], [40.8, 19.6, d1], [40.8, 18.35, c1], 'ladrillo', BR2);
    cuad([37.6, 18.3, c1], [37.6, 18.3, d1], [37.6, 19.6, d1], [37.6, 18.35, c1], 'ladrillo', BR2);
    ventana('der', c1 + 1.2, d1 - 1.2, 16.4, 17.8, 40.8, { vidrio: OSC, marco: 0x6f7472 });
    for (let i = 0; i < 5; i++) {
      const y = piso(i);
      ventana('der', c + 2.1, c + 3, y + 0.7, y + 2.1, 40.8, { vidrio: vid(i + 3), marco: MARCO });
    }
  }
  // courtyard side of the wing
  for (let k = 0; k < 9; k++) {
    const z = 14 + k * 6.2;
    for (let i = 0; i < 5; i++) {
      const y = piso(i);
      ventana('izq', z, z + 2, y + 0.65, y + 2.15, 29, { vidrio: vid(i + k), marco: MARCO, nx: 2 });
      if (k % 2 === 0) ventana('izq', z + 3.4, z + 4.2, y + 1, y + 2.1, 29, { vidrio: MED, marco: MARCO });
    }
  }
  // rear end of the wing
  rejilla(30, 40, B0, B0 + H * 5, 3, 5, (a0, a1, y0, y1, i, j) => {
    const c = (a0 + a1) / 2;
    ventana('fondo', c - 1, c + 1, y0 + 0.65, y0 + 2.15, 70, { vidrio: vid(i + j), marco: MARCO, nx: 2 });
  });

  // ===== GREY RECESSED CORE =====
  caja(21.5, 29, 0, 15.6, 7.5, 11.5, 'liso', GR);
  caja(21.5, 29, 15.6, 15.8, 7.4, 11.5, 'concreto', GR2);
  for (let i = 0; i < 6; i++) {
    const y = piso(i);
    const t = i === 5 ? 1.35 : 2.15;
    ventana('frente', 23.75, 24.15, y + 0.5, y + 1.25, 7.5, { vidrio: OSC, marco: 0xa9afad, grosor: 0.05 });
    if (i > 0) {
      ventana('frente', 24.5, 25.6, y + 0.3, y + t, 7.5, { vidrio: i % 2 ? CLARO : MED, marco: MARCO, ny: 2 });
      ventana('frente', 26.1, 27.8, y + 0.45, y + (i === 5 ? 1.35 : 1.7), 7.5, { vidrio: OSC, marco: MARCO, nx: 3 });
      pano('frente', 24.4, 27.9, y - 0.12, y - 0.04, 7.47, 'liso', GR2);
    }
  }
  ventana('frente', 24.4, 25.6, 0.05, 2.5, 7.5, { vidrio: OSC, marco: 0x4a4f50, nx: 2 });
  ventana('frente', 26.1, 27.8, 1, 2.3, 7.5, { vidrio: OSC, marco: MARCO, nx: 2 });
  // tan ducts
  caja(28.1, 28.4, 0, 16.6, 7.15, 7.5, 'metal', DUCTO);
  caja(28.55, 28.85, 0, 16.6, 7.15, 7.5, 'metal', DUCTO);
  caja(28.05, 28.45, 16.6, 16.75, 7.1, 7.55, 'metal', GR2);
  caja(28.5, 28.9, 16.6, 16.75, 7.1, 7.55, 'metal', GR2);
  // satellite dishes
  for (const x of [25.4, 26.6]) {
    caja(x - 0.05, x + 0.05, 15.8, 16.6, 8.6, 8.7, 'metal', 0x4b4f52);
    cuad([x - 0.45, 16.1, 8.55], [x + 0.45, 16.1, 8.55], [x + 0.35, 16.95, 8.75], [x - 0.35, 16.95, 8.75], 'metal', 0x4b4f52);
  }

  // ===== LEFT WING: STEPPED BRICK BAYS =====
  // bay with glazed top storey and low tile roof
  function crujia(x0, x1, zf, v0, s) {
    caja(x0, x1, 0, 14.6, zf, 11.5, 'ladrillo', BR);
    caja(x0, x1, 14.6, 16.3, zf + 0.05, 11.45, 'liso', 0x737977);
    ventana('frente', x0 + 0.1, x1 - 0.05, 14.7, 16.2, zf + 0.05, { vidrio: 0x5c6869, marco: 0x6f7472, nx: 4 });
    caja(v0 - 0.2, v0 + 2.3, 13.6, 13.7, zf - 0.14, zf, 'concreto', BAR);
    baranda('frente', v0 - 0.2, v0 + 2.3, 13.7, zf - 0.08, { alto: 0.95, color: BAR, cada: 0.17 });
    for (let i = 0; i < 5; i++) {
      const y = piso(i);
      ventana('frente', v0, v0 + 2, y + (i ? 0.6 : 0.15), y + 2.1, zf, { vidrio: vid(i + s), marco: MARCO, nx: 2 });
    }
  }
  crujia(15.5, 21.5, 2.5, 16.5, 2);
  crujia(4, 9.5, 2.5, 5.9, 0);

  // projecting taller bay
  caja(9.5, 15.5, 0, 17, 0.8, 11.5, 'ladrillo', BR);
  caja(9.4, 15.6, 17, 17.15, 0.7, 11.5, 'concreto', CAP);
  caja(15.5, 16, 0, 14.6, 1.7, 2.5, 'ladrillo', BR2);
  caja(9, 9.5, 0, 14.6, 1.7, 2.5, 'ladrillo', BR2);
  for (let i = 0; i < 5; i++) {
    const y = piso(i);
    ventana('frente', 11.4, 13.6, y + (i ? 0.6 : 0.15), y + 2.15, 0.8, { vidrio: vid(i * 2 + 1), marco: MARCO, nx: 2 });
  }
  ventana('frente', 11.2, 13.8, 14.2, 16.5, 0.8, { vidrio: 0x8b979b, marco: MARCO, nx: 2 });
  caja(11.1, 13.9, 14.05, 14.17, 0.65, 0.8, 'concreto', BAR);
  baranda('frente', 11.1, 13.9, 14.17, 0.71, { alto: 0.95, color: BAR, cada: 0.17 });

  // oblique brick flank toward the grey core
  const P = [21.5, 2.5], Q = [23.5, 7.5];
  const pt = (t, y, o) => [P[0] + (Q[0] - P[0]) * t + 0.93 * o, y, P[1] + (Q[1] - P[1]) * t - 0.37 * o];
  const obl = (t0, t1, y0, y1, o, mat, col) =>
    cuad(pt(t0, y0, o), pt(t1, y0, o), pt(t1, y1, o), pt(t0, y1, o), mat, col);
  obl(0, 1, 0, 14.6, 0, 'ladrillo', BR2);
  obl(0, 1, 14.6, 16.3, 0, 'liso', 0x737977);
  for (let k = 0; k < 3; k++) obl(0.03 + k * 0.33, 0.31 + k * 0.33, 14.75, 16.15, 0.03, 'vidrio', 0x5c6869);
  for (let i = 0; i < 5; i++) {
    const y = piso(i);
    obl(0.38, 0.6, y + 0.55, y + 2.2, 0.02, 'liso', MARCO);
    obl(0.4, 0.58, y + 0.63, y + 2.12, 0.04, 'vidrio', OSC);
  }
  // tile roofs over the glazed bays
  cuad([21.5, 16.3, 2.5], [23.5, 16.3, 7.5], [21.5, 16.3, 7.5], [21.4, 16.3, 2.5], 'concreto', ALERO);
  cuad([21.5, 16.3, 2.5], [23.5, 16.3, 7.5], [18.7, 17.8, 7.1], [18.6, 17.8, 6.9], 'ladrillo', TEJA);
  cubierta(15.5, 21.7, 2.2, 11.5, 16.5, 1.4, CAP);
  cubierta(3.8, 9.5, 2.2, 11.5, 16.5, 1.4, CAP);

  // left end, set back
  caja(0.2, 4, 0, EA - 0.4, 5, 11.5, 'ladrillo', BR2);
  cubierta(0, 4, 4.7, 11.7, EA, 1.4, ALERO);
  for (let i = 0; i < 5; i++) {
    const y = piso(i);
    ventana('frente', 1.4, 2.8, y + 0.65, y + 2.1, 5, { vidrio: vid(i + 3), marco: MARCO, nx: 2 });
    ventana('izq', 7.4, 8.8, y + 0.65, y + 2.1, 0.2, { vidrio: vid(i), marco: MARCO, nx: 2 });
  }

  // rear face of the front wing
  for (let i = 0; i < 5; i++) {
    const y = piso(i);
    for (const x of [1.2, 5.7, 11.4, 17.4, 22.6, 26]) {
      ventana('fondo', x, x + 1.9, y + 0.65, y + 2.15, 11.5, { vidrio: vid(i + Math.floor(x)), marco: MARCO, nx: 2 });
    }
  }
}
