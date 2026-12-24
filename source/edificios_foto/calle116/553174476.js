export const medidas = { ancho: 9.8, fondo: 24.3, alto: 11 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const crema = 0xd9d3c5, crema2 = 0xc9c2b2, negro = 0x2b2c30, torre = 0x383b43;
  const teja = 0x9a5646, teja2 = 0x7d4035, gris = 0x67635c, gris2 = 0x4b4843;
  const marco = 0x3b3835, blanco = 0xe6e4de, cortina = 0x8f9290, oscuro = 0x48525a;
  const X0 = 0.03, X1 = 9.67, ZP = 2.2;

  // ---------- Front block: recessed ground floor and two overhanging storeys ----------
  caja(X0, X1, 0, 2.35, 0.9, 6.95, 'liso', crema2);
  caja(X0, X1, 2.3, 8.1, 0, 6.95, 'liso', crema);
  caja(X0, 0.2, 0, 2.35, 0.1, 0.95, 'liso', crema);
  // black right-hand party wall
  pano('der', 0.9, 6.95, 0, 2.3, X1 + 0.01, 'liso', negro);
  pano('der', 0.02, 6.95, 2.3, 8.1, X1 + 0.01, 'liso', negro);
  // thin shadow lines on the facade
  caja(X0, 4.95, 2.3, 2.38, -0.03, 0.05, 'liso', 0xb5ae9f);
  caja(6.75, X1, 2.3, 2.38, -0.03, 0.05, 'liso', 0xb5ae9f);

  // ---------- Ground floor ----------
  // panelled garage door
  caja(1.3, 3.95, 0, 2.16, 0.84, 0.95, 'liso', 0xcfccc4);
  rejilla(1.36, 3.89, 0.05, 2.1, 6, 5, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.825, 'liso', blanco);
  }, {margenX: 0.03, margenY: 0.03});
  // white double entrance door
  caja(4.1, 5.45, 0, 2.16, 0.84, 0.95, 'liso', 0xcac7bf);
  for (let i = 0; i < 4; i++) {
    pano('frente', 4.15 + i * 0.32, 4.43 + i * 0.32, 0.05, 2.1, 0.825, 'liso', blanco);
  }
  caja(4.72, 4.77, 0.95, 1.15, 0.78, 0.86, 'metal', 0x77736a);
  // barred window on the right
  ventana('frente', 6.6, 9.1, 0.85, 2.05, 0.9, {vidrio: oscuro, marco: 0x4a4642, nx: 12, ny: 2, grosor: 0.05});
  caja(6.5, 9.2, 0.75, 0.85, 0.8, 0.95, 'liso', crema);
  // house number and lamp
  caja(5.65, 5.95, 1.55, 1.75, 0.86, 0.95, 'liso', 0x55524d);

  // ---------- Second storey ----------
  ventana('frente', 0.45, 2.7, 3.55, 5.15, 0, {vidrio: cortina, marco, nx: 4, ny: 1});
  ventana('frente', 2.7, 4.92, 3.55, 5.15, 0, {vidrio: cortina, marco, nx: 4, ny: 1});
  ventana('frente', 6.95, 9.4, 3.55, 5.15, 0, {vidrio: cortina, marco, nx: 4, ny: 1});
  caja(0.35, 4.95, 3.46, 3.55, -0.09, 0.05, 'liso', crema2);
  caja(6.85, 9.5, 3.46, 3.55, -0.09, 0.05, 'liso', crema2);

  // ---------- Third storey ----------
  ventana('frente', 0.4, 2.7, 6.3, 7.85, 0, {vidrio: 0xa9aca6, marco: 0x6b655c, nx: 2, ny: 1});
  ventana('frente', 2.85, 4.92, 6.3, 7.85, 0, {vidrio: 0x5d666a, marco, nx: 3, ny: 1});
  ventana('frente', 6.95, 9.4, 6.3, 7.85, 0, {vidrio: 0x979b62, marco, nx: 3, ny: 1});
  caja(0.3, 4.95, 6.21, 6.3, -0.09, 0.05, 'liso', crema2);
  caja(6.85, 9.5, 6.21, 6.3, -0.09, 0.05, 'liso', crema2);

  // ---------- Front tiled eave ----------
  const alero = (a, b, c1, c2) => {
    caja(a, b, 8.0, 8.12, -0.3, 0.1, 'liso', gris2);
    inclinado(a, b, 8.13, -0.3, 8.65, ZP, 'liso', c1);
    const n = Math.round((b - a) / 0.26), w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const x = a + i * w;
      inclinado(x + w * 0.25, x + w * 0.75, 8.17, -0.32, 8.69, ZP, 'liso', c2);
      caja(x + w * 0.2, x + w * 0.8, 8.08, 8.17, -0.33, -0.25, 'liso', c2);
    }
  };
  alero(X0, 4.95, teja, teja2);
  alero(6.75, X1, gris, gris2);
  cuad([X0, 8.05, 0], [X0, 8.05, ZP], [X0, 8.65, ZP], [X0, 8.19, 0], 'liso', crema);
  cuad([X1, 8.05, 0], [X1, 8.05, ZP], [X1, 8.65, ZP], [X1, 8.19, 0], 'liso', negro);
  pano('fondo', X0, 1.7, 8.05, 8.65, ZP, 'liso', crema2);
  techo(X0, 1.7, ZP, 6.95, 8.12, 'concreto', 0x8d8981);

  // ---------- Dark projecting tower ----------
  caja(4.95, 6.75, 2.15, 9.35, -0.45, 2.3, 'liso', torre);
  caja(4.87, 6.83, 9.35, 9.43, -0.53, 2.25, 'liso', gris2);
  for (let i = 0; i < 7; i++) {
    caja(4.91 + i * 0.275, 5.09 + i * 0.275, 9.43, 9.51, -0.55, 2.2, 'liso', gris);
  }
  for (let i = 0; i < 3; i++) {
    pano('frente', 5.15 + i * 0.52, 5.5 + i * 0.52, 9.08, 9.22, -0.46, 'liso', 0x17181b);
  }
  aviso('frente', 5.2, 6.45, 3.0, 3.95, -0.47, 'SE VENDE EDIFICIO', {fondo: 0xeeeae6, tinta: 0xb02a35});

  // ---------- Set-back top storey ----------
  const P0 = 1.7, ZR = 3.8, ZB = 6.9;
  caja(P0, X1, 8.1, 9.3, ZP, ZB, 'liso', crema);
  pano('frente', P0, X1, 9.3, 10.4, ZP, 'liso', crema);
  for (const [x, c] of [[P0, crema], [X1, negro]]) {
    cuad([x, 9.3, ZP], [x, 9.3, ZR], [x, 10.75, ZR], [x, 10.4, ZP], 'liso', c);
    cuad([x, 9.3, ZR], [x, 9.3, ZB], [x, 9.35, ZB], [x, 10.75, ZR], 'liso', c);
  }
  pano('der', ZP, ZB, 8.1, 9.3, X1 + 0.01, 'liso', negro);
  pano('fondo', P0, X1, 9.25, 9.36, ZB, 'liso', crema);
  ventana('frente', 2.0, 4.6, 9.0, 10.1, ZP, {vidrio: 0x3f474c, marco, nx: 2, ny: 1});
  ventana('frente', 5.3, 9.25, 9.0, 10.15, ZP, {vidrio: 0x9da3a3, marco: 0x6b655c, nx: 5, ny: 1});
  // gabled fibre-cement roof
  caja(P0 - 0.1, X1 + 0.02, 10.33, 10.42, ZP - 0.25, ZP + 0.08, 'liso', gris2);
  inclinado(P0 - 0.1, X1 + 0.02, 10.42, ZP - 0.25, 10.8, ZR, 'liso', gris);
  cuad([P0 - 0.1, 10.8, ZR], [X1 + 0.02, 10.8, ZR], [X1 + 0.02, 9.38, ZB + 0.04], [P0 - 0.1, 9.38, ZB + 0.04], 'liso', gris);
  for (let i = 0; i < 28; i++) {
    const x = P0 - 0.06 + i * 0.285;
    inclinado(x, x + 0.14, 10.46, ZP - 0.27, 10.84, ZR, 'liso', gris2);
    caja(x, x + 0.14, 10.39, 10.46, ZP - 0.28, ZP - 0.2, 'liso', gris2);
    cuad([x, 10.84, ZR], [x + 0.14, 10.84, ZR], [x + 0.14, 9.42, ZB + 0.04], [x, 9.42, ZB + 0.04], 'liso', gris2);
  }
  // satellite dish on its mast
  caja(1.5, 1.56, 8.1, 10.95, 2.5, 2.56, 'metal', 0x6d6d6b);
  cuad([1.2, 10.5, 2.5], [1.55, 10.4, 2.5], [1.75, 10.8, 2.5], [1.4, 10.9, 2.5], 'metal', 0x77797a);

  // ---------- Link between the two side courtyards ----------
  caja(2.33, 7.47, 0, 7.9, 6.9, 11.8, 'liso', crema2);
  techo(2.33, 7.47, 6.95, 11.75, 7.92, 'concreto', 0x8d8981);
  for (let f = 0; f < 3; f++) {
    const y = 0.95 + f * 2.7;
    ventana('izq', 7.7, 9.1, y, y + 1.3, 2.33, {vidrio: oscuro, marco, nx: 2});
    ventana('izq', 9.6, 11.0, y, y + 1.3, 2.33, {vidrio: oscuro, marco, nx: 2});
    ventana('der', 7.7, 9.1, y, y + 1.3, 7.47, {vidrio: oscuro, marco, nx: 2});
    ventana('der', 9.6, 11.0, y, y + 1.3, 7.47, {vidrio: oscuro, marco, nx: 2});
    ventana('fondo', 0.5, 1.8, y, y + 1.3, 6.95, {vidrio: oscuro, marco, nx: 2});
    ventana('fondo', 7.9, 9.3, y, y + 1.3, 6.95, {vidrio: oscuro, marco, nx: 2});
  }

  // ---------- Rear block ----------
  const B0 = 0.12, B1 = 9.65, F0 = 11.75, F1 = 24.1;
  caja(B0, B1, 0, 8.0, F0, F1, 'liso', crema2);
  techo(B0, B1, F0, F1, 8.02, 'concreto', 0x89857d);
  caja(B0, B1, 8.0, 8.4, F0, F0 + 0.15, 'liso', crema);
  caja(B0, B1, 8.0, 8.4, F1 - 0.15, F1, 'liso', crema);
  caja(B0, B0 + 0.15, 8.0, 8.4, F0, F1, 'liso', crema);
  caja(B1 - 0.15, B1, 8.0, 8.4, F0, F1, 'liso', crema);
  caja(4.0, 5.6, 8.0, 9.0, 15.5, 17.5, 'concreto', 0x9b978e);
  for (let f = 0; f < 3; f++) {
    const y = 0.95 + f * 2.7;
    ventana('frente', 0.5, 1.8, y, y + 1.3, F0, {vidrio: oscuro, marco, nx: 2});
    ventana('frente', 7.9, 9.3, y, y + 1.3, F0, {vidrio: oscuro, marco, nx: 2});
    ventana('fondo', 0.8, 3.4, y, y + 1.4, F1, {vidrio: oscuro, marco, nx: 3});
    ventana('fondo', 6.3, 8.9, y, y + 1.4, F1, {vidrio: oscuro, marco, nx: 3});
    if (f > 0) ventana('fondo', 4.3, 5.4, y + 0.2, y + 1.2, F1, {vidrio: oscuro, marco, nx: 2});
  }
  caja(4.35, 5.35, 0, 2.15, F1 - 0.05, F1 + 0.04, 'metal', 0x6a655d);
}
