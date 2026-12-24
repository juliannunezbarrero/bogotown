export const medidas = { ancho: 16.2, fondo: 22.8, alto: 13.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5640, LAD2 = 0x874a38, BLANCO = 0xd2d0c8, TEJA = 0x3b3a3e;
  const VID = 0x6f7c82, CORT = 0xb9bdb8, MARCO = 0xe0dfd8, OSC = 0x34363a;
  const X0 = 0.1, X1 = 16.1, Z1 = 22.7, W = 16.2, D = 22.8;
  const EAVE = 8.75, TOP = 11.1, ZA = 6, ZB = 16.8;
  const R0 = 11.5, R1 = 14.9, RZ = 1.3; // recessed balcony bay

  // Massing
  caja(X0, X1, 0, 8.4, RZ, Z1, 'ladrillo', LAD);
  caja(X0, X1, 0, 2.8, 0, RZ, 'ladrillo', LAD);
  caja(X0, R0, 2.8, 8.4, 0, RZ, 'ladrillo', LAD);
  caja(R1, X1, 2.8, 8.4, 0, RZ, 'ladrillo', LAD);

  // Concrete plinth, floor bands and eaves
  caja(0.04, 16.16, 0, 0.35, -0.06, 22.76, 'concreto', 0x85807a);
  caja(0, W, 2.75, 3.05, -0.18, D, 'concreto', BLANCO);
  caja(0, W, 5.6, 5.88, -0.18, D, 'concreto', BLANCO);
  caja(0, W, 8.35, EAVE, -0.45, D, 'concreto', BLANCO);

  // Dark pitched roof with flat crown
  inclinado(0, W, EAVE, -0.45, TOP, ZA, 'liso', TEJA);
  techo(0, W, ZA, ZB, TOP, 'liso', 0x46454a);
  inclinado(0, W, EAVE, D, TOP, ZB, 'liso', TEJA);
  for (const x of [0.03, 16.17]) {
    cuad([x, EAVE, -0.45], [x, EAVE, D], [x, TOP, ZB], [x, TOP, ZA], 'ladrillo', LAD);
  }
  const ry = z => EAVE + (z + 0.45) * (TOP - EAVE) / (ZA + 0.45);
  // Roof sheet seams
  for (let i = 1; i < 14; i++) {
    const x = i * W / 14;
    cuad([x - 0.03, ry(-0.4) + 0.025, -0.4], [x + 0.03, ry(-0.4) + 0.025, -0.4],
         [x + 0.03, ry(5.95) + 0.025, 5.95], [x - 0.03, ry(5.95) + 0.025, 5.95], 'liso', 0x2f2e32);
  }
  // Skylights on the front slope
  const claraboya = (a, b, z0, z1) => {
    cuad([a - 0.1, ry(z0 - 0.1) + 0.04, z0 - 0.1], [b + 0.1, ry(z0 - 0.1) + 0.04, z0 - 0.1],
         [b + 0.1, ry(z1 + 0.1) + 0.04, z1 + 0.1], [a - 0.1, ry(z1 + 0.1) + 0.04, z1 + 0.1], 'metal', 0x8b8d90);
    cuad([a, ry(z0) + 0.07, z0], [b, ry(z0) + 0.07, z0],
         [b, ry(z1) + 0.07, z1], [a, ry(z1) + 0.07, z1], 'vidrio', 0xa4adb3);
  };
  claraboya(4.7, 7.1, 2.2, 4.4);
  claraboya(8.2, 8.9, 1.6, 2.7);

  // Chimneys, flue and antenna
  caja(3.1, 4.0, 9.5, 12.4, 5.0, 6.0, 'ladrillo', LAD);
  caja(3.02, 4.08, 12.4, 12.52, 4.92, 6.08, 'concreto', 0x9b9690);
  caja(3.45, 3.67, 12.5, 13.6, 5.4, 5.62, 'metal', 0x55565a);
  caja(3.38, 3.74, 13.6, 13.7, 5.33, 5.69, 'metal', 0x45464a);
  caja(1.1, 2.8, 9.5, 11.5, 5.3, 6.3, 'ladrillo', LAD2);
  caja(10.2, 12.4, 10.2, 11.7, 5.6, 6.8, 'ladrillo', LAD);
  caja(10.12, 12.48, 11.7, 11.8, 5.52, 6.88, 'concreto', 0x9b9690);
  caja(10.6, 10.64, 11.8, 13.0, 6.1, 6.14, 'metal', 0x77797c);
  caja(10.1, 11.1, 12.85, 12.89, 6.1, 6.14, 'metal', 0x77797c);
  caja(6.5, 8.3, 11.0, 11.8, 13, 14.6, 'ladrillo', LAD2);

  // Front: upper floors
  const vanos = [[0.7, 3.4], [4.3, 7.0], [7.8, 8.7], [9.2, 11.0]];
  for (const y of [3.05, 5.88]) {
    vanos.forEach(([a, b], i) => {
      const chico = i === 2;
      const s = y + (chico ? 1.1 : 0.85);
      ventana('frente', a, b, s, y + 2.3, 0,
        {vidrio: i % 2 ? VID : CORT, marco: MARCO, nx: chico ? 1 : 3, ny: 1});
      caja(a - 0.08, b + 0.08, s - 0.12, s, -0.12, 0, 'concreto', BLANCO);
    });
    // Recessed balcony
    ventana('frente', R0 + 0.3, R1 - 0.3, y + 0.05, y + 2.25, RZ,
      {vidrio: VID, marco: MARCO, nx: 3});
    baranda('frente', R0, R1, y, 0.05, {alto: 0.95, color: OSC, cada: 0.16});
    ventana('frente', 15.2, 15.8, y + 1.1, y + 2.3, 0, {vidrio: VID, marco: MARCO});
  }

  // Front: ground floor, wide windows with security bars
  for (const [a, b] of [[0.7, 3.4], [4.3, 7.0], [7.8, 11.0]]) {
    ventana('frente', a, b, 1.05, 2.4, 0, {vidrio: CORT, marco: MARCO, nx: 4});
    caja(a - 0.08, b + 0.08, 0.93, 1.05, -0.14, 0, 'concreto', BLANCO);
    const n = Math.round((b - a) / 0.3);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.012, x + 0.012, 1.05, 2.4, -0.07, 'metal', OSC);
    }
    pano('frente', a, b, 1.7, 1.73, -0.075, 'metal', OSC);
  }
  // Entrance
  ventana('frente', 12.0, 14.4, 0.12, 2.35, -0.07, {vidrio: 0x4c565b, marco: OSC, nx: 3, grosor: 0.09});
  caja(11.6, 14.8, 2.5, 2.75, -0.9, 0, 'concreto', BLANCO);
  caja(11.8, 14.6, 0, 0.12, -0.6, 0, 'concreto', 0x97928a);

  // Side facades
  for (const [cara, p] of [['izq', X0], ['der', X1]]) {
    for (const y of [0, 3.05, 5.88]) {
      for (const [a, b, alto] of [[2.2, 4.4, 0], [6.6, 7.5, 1], [9.4, 11.8, 0], [14.0, 14.9, 1], [17.6, 20.2, 0]]) {
        ventana(cara, a, b, y + (alto ? 1.4 : 1.0), y + 2.35, p,
          {vidrio: alto ? VID : CORT, marco: MARCO, nx: alto ? 1 : 2});
      }
    }
  }

  // Back facade
  for (const y of [0, 3.05, 5.88]) {
    rejilla(0.5, 15.7, y + 0.95, y + 2.35, 5, 1, (a0, a1, y0, y1, i) => {
      const m = (a0 + a1) / 2, h = i === 2 ? 0.5 : 1.05;
      if (y === 0 && i === 2) {
        pano('fondo', m - 0.5, m + 0.5, 0, 2.2, 22.78, 'metal', 0x4a4c50);
      } else {
        ventana('fondo', m - h, m + h, y + 0.95, y + 2.35, Z1,
          {vidrio: i % 2 ? CORT : VID, marco: MARCO, nx: i === 2 ? 1 : 2});
      }
    });
  }

  // Downpipes on the front
  for (const x of [3.85, 15.05]) {
    caja(x - 0.05, x + 0.05, 0.1, 8.4, -0.1, 0, 'metal', 0x8a8780);
  }
}
