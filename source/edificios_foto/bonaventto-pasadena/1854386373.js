export const medidas = { ancho: 92.3, fondo: 24.8, alto: 13.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8957a, BR2 = 0x94826a, CREMA = 0xc8baa0, GRIS = 0x949284, CON = 0x8f8c82, CONC = 0xa9a598;
  const NEG = 0x24272b, VC = 0xa9b4ba, VM = 0x75838c, VO = 0x3d474e, SILL = 0xb3aa98;
  const sill = [4.1, 6.8, 9.5];
  const top = [5.55, 8.25, 10.9];
  const vid = [VC, VM, VC, VO, VM];

  // Brick wing: recessed panel/window strip between projecting brick bands
  function ala(a, b, z0, zb, wins, k, ultimo) {
    caja(a, b, 2.75, 10.9, z0 + 0.15, zb, 'liso', GRIS);
    const bandas = [[2.75, 4.1], [5.55, 6.8], [8.25, 9.5]];
    if (ultimo) bandas.push([10.9, ultimo]);
    bandas.forEach(([y0, y1], i) => {
      caja(a, b, y0, y1, z0, zb, 'ladrillo', BR);
      if (i < 3) caja(a, b, y1 - 0.07, y1, z0 - 0.05, z0 + 0.15, 'concreto', SILL);
      // soldier course at the foot of every band
      pano('frente', a, b, y0 + 0.02, y0 + 0.36, z0 - 0.012, 'ladrillo', BR2);
      for (let x = a + 0.2; x < b - 0.05; x += 0.42)
        pano('frente', x, x + 0.03, y0 + 0.02, y0 + 0.36, z0 - 0.02, 'liso', 0x7d6d58);
    });
    for (let f = 0; f < 3; f++)
      wins.forEach(([w0, w1], i) =>
        ventana('frente', w0, w1, sill[f], top[f], z0 + 0.15,
          { vidrio: vid[(f * 2 + i + k) % 5], marco: NEG, grosor: 0.09, nx: 1, ny: 1 }));
  }

  function pergola(a, b, z0, z1, y) {
    const n = Math.max(2, Math.round((b - a) / 1.3));
    for (let i = 0; i <= n; i++) {
      const x = a + (b - a - 0.08) * i / n;
      caja(x, x + 0.08, y + 1.22, y + 1.34, z0, z1, 'metal', NEG);
      if (i % 2 === 0 || i === n) {
        caja(x, x + 0.08, y, y + 1.24, z0, z0 + 0.08, 'metal', NEG);
        caja(x, x + 0.08, y, y + 1.24, z1 - 0.08, z1, 'metal', NEG);
      }
    }
    caja(a, b, y + 1.22, y + 1.36, z0, z0 + 0.08, 'metal', NEG);
    caja(a, b, y + 1.22, y + 1.36, z1 - 0.08, z1, 'metal', NEG);
    techo(a, b, z0, z1, y + 1.35, 'liso', 0xbfa98c);
    cuad([a, y + 1.23, z0], [b, y + 1.23, z0], [b, y + 1.23, z1], [a, y + 1.23, z1], 'liso', 0xcbb79c);
  }

  // Rear facade (not visible from the street: wider, fewer windows)
  function trasera(a, b, z) {
    const n = Math.max(2, Math.round((b - a) / 4.2));
    rejilla(a + 0.5, b - 0.5, 0, 1, n, 1, (x0, x1, q0, q1, i) => {
      ventana('fondo', x0, x1, 0.9, 2.35, z, { vidrio: VO, marco: NEG, nx: 2 });
      for (let f = 0; f < 3; f++)
        ventana('fondo', x0, x1, sill[f], top[f] - 0.05, z, { vidrio: vid[(i + f) % 5], marco: NEG, nx: 2 });
    }, { margenX: 0.6, margenY: 0 });
    [2.75, 5.75, 8.45].forEach(y => caja(a, b, y, y + 0.2, z - 0.1, z + 0.06, 'concreto', CON));
  }

  // Large symmetrical block: windows - twin balconies - windows
  function bloque(x0, x1, z0, zb, k, tipo) {
    const s = (x1 - x0) / 23.2, X = v => x0 + v * s, zc = z0 + 0.9;
    caja(x0, x1, 0, 2.75, zc, zb, 'liso', CREMA);
    caja(x0, x1, 2.75, 11.2, zc, zb, 'ladrillo', BR);
    caja(X(5.8), X(17.3), 4.1, 10.9, zc - 0.08, zc + 0.1, 'liso', CREMA);
    for (let y = 4.35; y < 10.8; y += 0.3) {
      pano('frente', X(5.9), X(7.2), y, y + 0.02, zc - 0.09, 'liso', 0xa09379);
      pano('frente', X(16.05), X(17.2), y, y + 0.02, zc - 0.09, 'liso', 0xa09379);
    }
    ala(X(0), X(5.86), z0, zc + 0.1, [[X(1.26), X(2.8)], [X(4.2), X(5.83)]], k);
    ala(X(17.2), X(23.2), z0, zc + 0.1, [[X(17.23), X(18.7)], [X(20.1), X(21.7)]], k + 2);
    // brick end piers, rising above the roof as deep fins
    caja(X(0), X(1.2), 2.75, 12.6, z0 - 0.02, z0 + 3.6, 'ladrillo', BR);
    caja(X(21.8), X(23.2), 2.75, 12.6, z0 - 0.02, z0 + 3.6, 'ladrillo', BR);
    // corner glazing on the wing returns
    for (let f = 0; f < 3; f++) {
      ventana('der', z0 + 0.2, zc - 0.12, sill[f], top[f], X(5.86), { vidrio: VM, marco: NEG });
      ventana('izq', z0 + 0.2, zc - 0.12, sill[f], top[f], X(17.2), { vidrio: VM, marco: NEG });
    }
    // continuous band under the second floor
    caja(X(5.8), X(17.3), 2.75, 4.1, z0, zc + 0.1, 'ladrillo', BR);
    caja(X(5.8), X(17.3), 4.03, 4.1, z0 - 0.05, z0 + 0.2, 'concreto', SILL);
    pano('frente', X(5.2), X(17.1), 3.3, 3.98, z0 - 0.015, 'ladrillo', BR2);
    for (let x = X(5.2); x < X(17.1); x += 0.3)
      pano('frente', x, x + 0.03, 3.3, 3.98, z0 - 0.022, 'liso', 0x7a6a55);
    // central pier
    caja(X(10.9), X(11.85), 4.1, 10.9, z0 + 0.05, zc + 0.1, 'liso', CREMA);
    for (let y = 4.35; y < 10.8; y += 0.3)
      pano('frente', X(10.9), X(11.85), y, y + 0.02, z0 + 0.04, 'liso', 0xa09379);
    // glazing and balconies
    [[7.24, 10.85, 5], [11.95, 16, 5]].forEach(([a, b, n], i) => {
      ventana('frente', X(a), X(b), 4.12, 5.7, zc - 0.08, { vidrio: i ? VM : VO, marco: NEG, nx: n });
      ventana('frente', X(a), X(b), 6.3, 8.4, zc - 0.08, { vidrio: VM, marco: NEG, nx: n });
      ventana('frente', X(a), X(b), 9.0, 10.85, zc - 0.08, { vidrio: i ? VC : VM, marco: NEG, nx: n });
    });
    [5.9, 8.6].forEach(y => {
      caja(X(5.6), X(17.45), y, y + 0.4, z0 - 0.32, zc, 'concreto', CON);
      [[5.65, 10.88], [11.87, 17.4]].forEach(([a, b]) =>
        baranda('frente', X(a), X(b), y + 0.4, z0 - 0.26, { alto: 0.85, color: NEG, vidrio: 0xa9bfc0 }));
      baranda('izq', z0 - 0.26, z0, y + 0.4, X(5.65), { alto: 0.85, color: NEG, vidrio: 0xa9bfc0 });
      baranda('der', z0 - 0.26, z0, y + 0.4, X(17.4), { alto: 0.85, color: NEG, vidrio: 0xa9bfc0 });
    });
    caja(X(9.4), X(10.5), 6.3, 6.95, z0 - 0.1, z0 + 0.25, 'liso', 0xc09a4c);
    caja(X(9.6), X(10.6), 9.0, 9.5, z0 - 0.1, z0 + 0.25, 'liso', 0x8f3440);
    caja(X(9.2), X(10.4), 4.1, 4.32, z0 + 0.25, z0 + 0.5, 'liso', 0x9a5238);

    // ground floor
    const W = (a, b, n, c) => ventana('frente', X(a), X(b), 0.35, 2.65, zc, { vidrio: c, marco: NEG, nx: n });
    const P = (a, b) => pano('frente', X(a), X(b), 0.1, 2.7, zc - 0.02, 'liso', 0x77736b);
    if (tipo === 'garaje') {
      pano('frente', X(0.3), X(4), 0, 2.6, zc - 0.02, 'metal', 0x15181b);
      for (let x = X(0.35); x < X(3.95); x += 0.2)
        caja(x, x + 0.09, 0, 2.6, zc - 0.1, zc, 'metal', 0x2b3036);
      aviso('frente', X(1.4), X(3.2), 2.35, 2.65, zc - 0.12, 'ENTRADA', { fondo: 0xd9982c, tinta: 0x1c1c1c });
    } else W(1.2, 4.4, 3, VM);
    W(4.6, 5.7, 1, VO);
    W(6.6, 7.8, 2, VO); P(7.8, 9.2); W(9.2, 10.6, 2, VM); P(10.6, 12);
    W(12, 13.5, 2, VO); P(13.5, 14.8); W(14.8, 16.1, 1, VO);
    if (tipo === 'garaje') { W(17.4, 19.6, 3, VO); W(20, 22.9, 3, VO); }
    else { W(17.3, 18.8, 2, VC); P(18.8, 20.2); W(20.2, 22.8, 3, VC); }

    // roof slab, parapets and terrace
    caja(X(1.2), X(21.8), 10.9, 11.4, z0 - 0.06, zc + 0.6, 'concreto', CON);
    caja(X(5.4), X(17.6), 11.4, 11.75, z0 + 0.35, z0 + 0.6, 'concreto', CONC);
    techo(x0, x1, z0 + 1.5, zb, 11.21, 'concreto', 0x85827a);
    caja(x0, x0 + 0.2, 11.2, 11.75, z0 + 3.5, zb, 'concreto', CON);
    caja(x1 - 0.2, x1, 11.2, 11.75, z0 + 3.5, zb, 'concreto', CON);
    caja(x0, x1, 11.2, 11.75, zb - 0.2, zb, 'concreto', CON);
    trasera(x0, x1, zb);
  }

  // ---- Block A (left), C (centre), D (right)
  bloque(0, 21.4, 1.45, 19.2, 1, 'normal');
  bloque(40.2, 63.3, 2.1, 19.6, 0, 'garaje');
  bloque(66.5, 89.7, 2.1, 19.7, 3, 'normal');

  // rear-left extension of block A
  caja(1.75, 9.6, 0, 11.2, 19.1, 24.6, 'ladrillo', BR);
  caja(1.75, 9.6, 11.2, 11.6, 19.1, 24.6, 'concreto', CON);
  trasera(1.75, 9.6, 24.6);

  // right-hand side strip and side elevation
  caja(89.6, 91.1, 0, 11.2, 3.3, 19.7, 'ladrillo', BR);
  caja(89.6, 91.1, 11.2, 11.6, 3.3, 19.7, 'concreto', CON);
  [5.2, 9.6, 14.2].forEach((z, i) => {
    for (let f = 0; f < 3; f++)
      ventana('der', z, z + 1.7, sill[f], top[f], 91.1, { vidrio: vid[(i + f) % 5], marco: NEG, nx: 2 });
    ventana('der', z, z + 1.7, 0.9, 2.4, 91.1, { vidrio: VO, marco: NEG, nx: 2 });
  });

  // ---- Block B (narrow, single balcony stack)
  {
    const z0 = 2.8, zc = 3.8, zb = 19.1;
    caja(23.8, 36.9, 0, 2.75, zc, zb, 'liso', CREMA);
    caja(23.8, 36.9, 2.75, 11.2, zc, zb, 'ladrillo', BR);
    ala(23.8, 26.9, z0, zc + 0.1, [[25.0, 25.9]], 1, 12.6);
    ala(31.1, 36.9, z0, zc + 0.1, [[32.65, 33.85], [35.4, 36.5]], 2, 12.6);
    caja(23.8, 25.0, 2.75, 12.6, z0 - 0.02, zc + 2, 'ladrillo', BR);
    caja(31.1, 32.6, 2.75, 12.6, z0 - 0.02, zc + 2, 'ladrillo', BR);
    caja(36.55, 36.9, 2.75, 12.6, z0 - 0.02, zc + 2, 'ladrillo', BR);
    caja(26.6, 26.9, 2.75, 12.6, z0 + 0.02, zc + 2, 'ladrillo', BR);
    caja(26.9, 31.1, 2.75, 10.9, zc - 0.06, zc + 0.1, 'liso', CREMA);
    [3.2, 5.9, 8.6].forEach((y, i) => {
      const f = i === 0 ? 3.6 : y + 0.4;
      caja(26.8, 31.15, y, f, z0 - 0.02, zc, 'concreto', CON);
      baranda('frente', 26.92, 31.08, f, z0 + 0.05, { alto: 0.85, color: NEG, vidrio: 0xa9bfc0 });
      ventana('frente', 27.9, 31.05, f, [5.7, 8.4, 10.85][i], zc - 0.06, { vidrio: i ? VM : VC, marco: NEG, nx: 4 });
      caja(28.2, 29.5, f, f + 0.6, z0 + 0.2, z0 + 0.55, 'liso', [0x64843c, 0xc09a4c, 0x8f3440][i]);
    });
    caja(26.8, 31.2, 10.9, 11.4, z0 - 0.02, zc + 1, 'concreto', CON);
    baranda('frente', 26.92, 31.08, 11.4, z0 + 0.15, { alto: 1.05, color: NEG, vidrio: 0xb5c7c8 });
    ventana('frente', 24.1, 26.7, 0.2, 2.6, zc, { vidrio: VO, marco: NEG, nx: 3 });
    ventana('frente', 27.8, 30.8, 0.2, 2.65, zc, { vidrio: VC, marco: NEG, nx: 4 });
    ventana('frente', 31.4, 33.8, 0.2, 2.65, zc, { vidrio: VC, marco: NEG, nx: 3 });
    techo(23.8, 36.9, zc + 0.1, zb, 11.21, 'concreto', 0x85827a);
    caja(23.8, 24, 11.2, 11.75, zc + 1.9, zb, 'concreto', CON);
    caja(36.7, 36.9, 11.2, 11.75, zc + 1.9, zb, 'concreto', CON);
    caja(23.8, 36.9, 11.2, 11.75, zb - 0.2, zb, 'concreto', CON);
    trasera(23.8, 36.9, zb);
  }

  // ---- Garage exit gate beneath B and the grey service core
  pano('frente', 34.1, 38.6, 0, 2.6, 3.72, 'metal', 0x15181b);
  caja(34.0, 38.75, 2.55, 2.75, 3.5, 3.85, 'concreto', CON);
  caja(38.55, 38.85, 0, 2.75, 3.4, 5.1, 'concreto', CONC);
  caja(34.05, 38.6, 0, 0.12, 3.6, 3.85, 'metal', NEG);
  for (let x = 34.1; x < 38.5; x += 0.2)
    caja(x, x + 0.09, 0.05, 2.6, 3.6, 3.72, 'metal', 0x2b3036);
  aviso('frente', 34.9, 36.8, 2.4, 2.66, 3.47, 'GARAJE', { fondo: 0xd9982c, tinta: 0x1c1c1c });
  aviso('frente', 36.4, 37.1, 1.85, 2.15, 3.57, 'SALIDA', { fondo: 0xd9982c, tinta: 0x1c1c1c });
  aviso('frente', 35.3, 36.2, 1.85, 2.15, 3.57, 'UNICAMENTE', { fondo: 0xd9982c, tinta: 0x1c1c1c });

  // Recessed cores joining the blocks: back wall, slabs, parapets
  function nucleo(a, b, zf, zw, zb) {
    caja(a - 0.05, b + 0.05, 0, 11.2, zw, zb, 'concreto', CON);
    [2.75, 5.45, 8.15].forEach((y, i) => {
      caja(a - 0.05, b + 0.05, y, y + 0.25, zf, zw + 0.1, 'concreto', CON);
      caja(a - 0.05, b + 0.05, y + 0.2, y + 1.15, zf, zf + 0.14, 'concreto', CONC);
      ventana('frente', a + 0.3, b - 0.3, y + 0.3, y + 2.25, zw, { vidrio: VO, marco: NEG, nx: 3 });
      caja(b - 1.1, b - 0.2, y + 1.1, y + 1.3, zf + 0.01, zf + 0.13, 'liso', 0x4e6b34);
    });
    caja(a - 0.05, b + 0.05, 10.85, 11.45, zf, zw + 0.5, 'concreto', CON);
    baranda('frente', a, b, 11.45, zf + 0.1, { alto: 0.7, color: NEG, cada: 0.2 });
    for (let f = 0; f < 3; f++)
      ventana('fondo', a + 0.4, b - 0.4, sill[f], top[f], zb, { vidrio: VO, marco: NEG });
    // stair and lift head on the roof
    caja(a - 0.6, b + 0.6, 11.1, 13.2, 9, 13.5, 'concreto', CONC);
    ventana('frente', a + 0.3, b - 0.3, 11.7, 12.7, 9, { vidrio: VO, marco: NEG, nx: 2 });
  }
  nucleo(21.4, 23.8, 4.0, 5.6, 19.1);
  nucleo(36.9, 40.2, 4.2, 5.6, 19.1);
  nucleo(63.3, 66.5, 3.8, 5.6, 19.6);
  // full-height fin dividing the exit core
  caja(38.5, 38.8, 2.7, 11.45, 3.75, 5.7, 'concreto', CONC);

  // Pedestrian entrances with address fascias
  [[21.4, 23.8, 3.0, 'CRA 47 N° 106A'], [63.3, 66.5, 2.5, 'CRA 47 N° 106A-63']].forEach(([a, b, z, t]) => {
    caja(a - 0.05, b + 0.05, 2.5, 3.0, z, 4.2, 'concreto', CONC);
    aviso('frente', a + 0.1, b - 0.1, 2.56, 2.94, z - 0.02, t, { fondo: 0xa9a598, tinta: 0x222222 });
    ventana('frente', a + 0.1, b - 0.1, 0.05, 2.5, 5.6, { vidrio: VM, marco: NEG, nx: 3 });
  });

  // ---- Roof terraces
  pergola(2, 8.5, 3.2, 6.4, 11.2);
  pergola(41.6, 50.8, 3.8, 7, 11.2);
  pergola(56.6, 61.9, 3.8, 7, 11.2);
  pergola(68, 72, 3.8, 7, 11.2);
  pergola(77.3, 80.4, 4.2, 7, 11.2);
  // planted boxes at the right end of block D
  caja(82, 87.5, 11.2, 11.85, 3.3, 4.1, 'concreto', CONC);
  caja(82.2, 87.3, 11.85, 12.15, 3.4, 4.0, 'liso', 0x4e6b34);
}
