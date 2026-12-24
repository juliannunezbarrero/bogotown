export const medidas = { ancho: 20.1, fondo: 37.6, alto: 17.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 20.1, LAD = 0xa96b4c, LAD2 = 0x985c40, AZUL = 0x35475f, AZUL2 = 0x2c3c52;
  const BLANCO = 0xd6d4cc, GRIS = 0x8f8d86, MARCO = 0x3a3d40, ALU = 0xb9bcbd;
  const VID = [0x5d6a74, 0x8b949a, 0x46525c, 0xa3a9aa];
  const BASE = 4.1, AZT = 14.95, LT = 15.4, TERR = 14.3, PH = 16.8, ZB = 22;
  const sill = [5.2, 7.75, 10.3, 12.85], VH = 1.4;

  // box with underside, for everything that overhangs the ground floor
  const vuelo = (x0, x1, y0, y1, z0, z1, mat, col) => {
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], mat, col);
  };
  // the facade is symmetric: run each piece on both halves
  const dos = (a, b, fn) => { fn(a, b, 0); fn(W - b, W - a, 1); };

  // ---------- main volumes ----------
  caja(0, W, 0, BASE, 3, ZB, 'ladrillo', LAD2);
  vuelo(0, W, BASE, TERR, 1, ZB, 'ladrillo', LAD);
  techo(0, W, 1, ZB, TERR + 0.01, 'concreto', GRIS);
  // rear wing
  caja(6, 14, 0, TERR, ZB, 37.4, 'ladrillo', LAD);
  techo(6.2, 13.8, ZB, 37.2, TERR + 0.02, 'concreto', GRIS);
  caja(6, 6.2, TERR, 14.9, ZB, 37.4, 'ladrillo', LAD);
  caja(13.8, 14, TERR, 14.9, ZB, 37.4, 'ladrillo', LAD);
  caja(6.2, 13.8, TERR, 14.9, 37.2, 37.4, 'ladrillo', LAD);

  // ---------- upper facade: end piers with oblique brick faces ----------
  dos(0, 0.6, (a, b) => vuelo(a, b, BASE, LT + 0.2, 0, 1, 'ladrillo', LAD));
  for (const s of [0, 1]) {
    const X = x => s ? W - x : x;
    const T = LT + 0.2;
    cuad([X(0.6), BASE, 0], [X(1.75), BASE, 0.85], [X(1.75), T, 0.85], [X(0.6), T, 0], 'ladrillo', LAD);
    cuad([X(0.6), T, 0], [X(1.75), T, 0.85], [X(1.75), T, 1], [X(0.6), T, 1], 'ladrillo', LAD2);
    cuad([X(0.6), BASE, 0], [X(1.75), BASE, 0.85], [X(1.75), BASE, 1], [X(0.6), BASE, 1], 'ladrillo', LAD2);
    cuad([X(0.6), TERR, 1], [X(1.75), TERR, 1], [X(1.75), T, 1], [X(0.6), T, 1], 'ladrillo', LAD2);
    cuad([X(1.75), BASE, 0.85], [X(1.75), BASE, 1], [X(1.75), T, 1], [X(1.75), T, 0.85], 'ladrillo', LAD2);
  }

  // narrow blue window strips
  dos(1.75, 3.05, (a, b, s) => {
    vuelo(a, b, 5.05, AZT - 0.1, 0.9, 1, 'liso', AZUL);
    vuelo(a, b, BASE, 5.05, 0.8, 1, 'ladrillo', LAD);
    baranda('frente', a, b, AZT - 0.1, 0.95, { alto: 0.6, color: ALU, cada: 0.25 });
    sill.forEach((y, i) => ventana('frente', a + 0.06, b - 0.06, y, y + VH, 0.9,
      { vidrio: VID[(i + s * 3 + 1) % 4], marco: i % 2 ? MARCO : ALU, nx: 2, ny: 1 }));
  });

  // stepped brick bays: rib, panel with window, projecting fin
  dos(3.05, 3.5, (a, b) => vuelo(a, b, BASE, LT - 0.1, 0.6, 1, 'ladrillo', LAD));
  dos(3.5, 4.0, (a, b) => vuelo(a, b, BASE, LT, 0.42, 1, 'ladrillo', LAD2));
  dos(4.0, 7.1, (a, b) => vuelo(a, b, BASE, LT, 0.25, 1, 'ladrillo', LAD));
  dos(7.1, 7.38, (a, b) => vuelo(a, b, BASE, LT + 0.05, 0.12, 1, 'ladrillo', LAD2));
  dos(7.38, 7.65, (a, b) => vuelo(a, b, BASE, LT + 0.05, 0, 1, 'ladrillo', LAD));
  dos(5.0, 6.3, (a, b, s) => {
    sill.forEach((y, i) => {
      ventana('frente', a, b, y, y + VH, 0.25,
        { vidrio: VID[(i * 3 + s + 2) % 4], marco: MARCO, nx: 2, ny: 1 });
      caja(a - 0.05, b + 0.05, y - 0.1, y, 0.17, 0.25, 'ladrillo', LAD2);
    });
  });

  // central blue bay with paired wide windows
  vuelo(7.65, 12.45, 4.75, AZT, 0.6, 1, 'liso', AZUL);
  vuelo(7.65, 12.45, BASE, 4.75, 0.7, 1, 'liso', AZUL2);
  dos(7.88, 9.86, (a, b, s) => {
    sill.forEach((y, i) => {
      ventana('frente', a, b, y, y + VH, 0.6,
        { vidrio: VID[(i + s * 2 + 3) % 4], marco: i % 2 ? MARCO : ALU, saliente: 0.1, nx: 3, ny: 1 });
      pano('frente', a + 0.07, b - 0.07, y + 1.02, y + 1.07, 0.53, 'metal', MARCO);
      caja(a - 0.04, b + 0.04, y - 0.1, y, 0.46, 0.6, 'liso', AZUL2);
    });
  });
  caja(7.65, 12.45, AZT, AZT + 0.07, 0.55, 1, 'concreto', GRIS);

  // ---------- set-back top floor ----------
  caja(0, W, TERR, PH, 3, 20, 'ladrillo', LAD);
  techo(0.2, W - 0.2, 3.2, 19.8, PH + 0.01, 'concreto', GRIS);
  caja(0, W, 16.2, PH + 0.06, 2.85, 3, 'liso', AZUL);
  pano('frente', 0, W, TERR, 16.2, 2.98, 'liso', AZUL);
  for (const [a, b] of [[0, 0.5], [2.9, 3.6], [4.9, 6.2]])
    dos(a, b, (p, q) => caja(p, q, TERR, PH + 0.07, 2.78, 3, 'ladrillo', LAD));
  dos(0.7, 2.7, (a, b) => ventana('frente', a, b, 14.6, 16.1, 2.98, { vidrio: VID[1], marco: ALU, nx: 2 }));
  dos(3.75, 4.75, (a, b) => ventana('frente', a, b, 14.9, 16.1, 2.98, { vidrio: VID[0], marco: ALU }));
  dos(6.5, 9.8, (a, b) => ventana('frente', a, b, 14.6, 16.1, 2.98, { vidrio: VID[1], marco: ALU, nx: 4 }));
  // terrace side parapets
  dos(0, 0.2, (a, b) => caja(a, b, TERR, LT + 0.2, 1, 3, 'ladrillo', LAD));
  // rear terrace parapet
  caja(0, W, TERR, 14.9, ZB - 0.2, ZB, 'ladrillo', LAD);
  dos(0, 0.2, (a, b) => caja(a, b, TERR, 14.9, 20, ZB - 0.2, 'ladrillo', LAD));
  // roof equipment: stair head, skylight, antenna and dish
  caja(8.2, 11.6, PH, 17.4, 11, 15, 'ladrillo', LAD2);
  caja(3.5, 5.5, PH, 17.05, 8, 10, 'vidrio', 0x7f929c);
  caja(4.7, 4.74, PH, 17.5, 3.4, 3.44, 'metal', MARCO);
  caja(16.4, 16.46, PH, 17.2, 3.4, 3.46, 'metal', MARCO);
  cuad([16.1, 17.02, 3.36], [16.76, 17.02, 3.36], [16.76, 17.42, 3.52], [16.1, 17.42, 3.52], 'metal', 0x55585a);

  // ---------- raised ground floor under the overhang ----------
  caja(0, 12.6, 0, 1, 0.5, 3, 'concreto', GRIS);
  caja(15, W, 0, 1, 0.5, 3, 'concreto', GRIS);
  caja(12.6, 15, 0, 1, 1.5, 3, 'concreto', GRIS);
  for (let i = 0; i < 5; i++)
    caja(12.6, 15, 0, 0.2 * (i + 1), 0.3 * i, 1.5, 'concreto', i % 2 ? 0x96938b : 0x86837b);
  // planter walls: brick above a blue plinth
  for (const [a, b] of [[1.2, 12.6], [15, 18.9]]) {
    caja(a, b, 0, 0.55, 0.12, 0.5, 'liso', AZUL);
    caja(a, b, 0.55, 1.35, 0, 0.5, 'ladrillo', LAD2);
  }
  // end piers down to the ground
  dos(0, 1.2, (a, b) => caja(a, b, 0, BASE, 0, 3, 'ladrillo', LAD));
  // pale columns
  for (const x of [2.9, 6.3, 10.1, 15.4])
    caja(x - 0.2, x + 0.2, 1, BASE, 1.3, 1.75, 'liso', BLANCO);
  // beam over the shopfronts
  caja(1.2, 18.9, 3.6, BASE, 2.8, 3, 'liso', AZUL2);

  // shopfronts
  pano('frente', 1.2, 18.9, 1, 3.6, 2.98, 'liso', 0x37332f);
  ventana('frente', 1.5, 2.9, 1.02, 3.45, 2.97, { vidrio: 0x2b3135, marco: MARCO, nx: 2 });
  ventana('frente', 3.2, 6.1, 1.02, 3.45, 2.97, { vidrio: 0x343c42, marco: MARCO, nx: 3, ny: 2 });
  ventana('frente', 6.6, 8.2, 1.02, 3.1, 2.97, { vidrio: 0x3c464c, marco: ALU, nx: 2 });
  ventana('frente', 8.4, 10.8, 1.3, 3.1, 2.97, { vidrio: 0x4a555c, marco: ALU, nx: 3 });
  aviso('frente', 6.6, 10.8, 3.15, 3.65, 2.76, 'MINIMERCADO', { fondo: 0xc4532c, tinta: 0xffffff });
  ventana('frente', 11.1, 12.3, 1.02, 3.4, 2.97, { vidrio: 0x2e363b, marco: ALU });
  ventana('frente', 12.6, 14.9, 1.02, 3.4, 2.97, { vidrio: 0x3a454d, marco: BLANCO, nx: 2 });
  pano('frente', 11.1, 14.9, 3.62, 4.02, 2.77, 'liso', 0x2d5f96);
  ventana('frente', 15.7, 18.7, 1.3, 3.4, 2.97, { vidrio: 0x3f4a51, marco: MARCO, nx: 4 });
  // security grille on the right-hand shop
  for (let i = 0; i <= 12; i++) {
    const x = 15.75 + i * 0.24;
    pano('frente', x, x + 0.03, 1.3, 3.4, 2.9, 'metal', 0x25282a);
  }
  // small white notice panels
  pano('frente', 11.2, 11.9, 1.5, 2.7, 2.9, 'liso', BLANCO);
  pano('frente', 16, 17.1, 1.5, 2.5, 2.88, 'liso', BLANCO);

  // rainwater pipe on the left boundary
  caja(0.03, 0.14, 0, LT + 0.2, -0.1, 0, 'metal', 0xb4b7b8);

  // ---------- back and rear wing ----------
  const filas = [1.3, 5.2, 7.75, 10.3, 12.85];
  filas.forEach((y, i) => {
    for (const [a, b] of [[0.9, 2.4], [3.6, 5.1], [15, 16.5], [17.7, 19.2]])
      ventana('fondo', a, b, y, y + 1.35, ZB, { vidrio: VID[i % 4], marco: MARCO, nx: 2 });
    for (const [a, b] of [[6.8, 9.2], [10.8, 13.2]])
      ventana('fondo', a, b, y, y + 1.35, 37.4, { vidrio: VID[(i + 1) % 4], marco: MARCO, nx: 3 });
    for (const z of [24, 27.6, 31.2, 34.8]) {
      ventana('izq', z, z + 1.4, y, y + 1.35, 6, { vidrio: VID[(i + 2) % 4], marco: MARCO, nx: 2 });
      ventana('der', z, z + 1.4, y, y + 1.35, 14, { vidrio: VID[i % 4], marco: MARCO, nx: 2 });
    }
  });
  dos(1.5, 5.5, (a, b) => ventana('fondo', a, b, 14.6, 16.2, 20, { vidrio: VID[0], marco: ALU, nx: 4 }));
  ventana('fondo', 7.5, 12.6, 14.6, 16.2, 20, { vidrio: VID[1], marco: ALU, nx: 5 });

  // concrete slab lines on the blank party walls
  for (const y of [4.0, 6.95, 9.5, 12.05]) {
    pano('izq', 3, ZB, y, y + 0.12, -0.005 + 0.005, 'concreto', GRIS);
    pano('der', 3, ZB, y, y + 0.12, W, 'concreto', GRIS);
  }
}
