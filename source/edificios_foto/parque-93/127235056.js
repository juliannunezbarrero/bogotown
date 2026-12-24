export const medidas = { ancho: 18, fondo: 35, alto: 9.6 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2b2e, NEGRO2 = 0x37363a, BANDA = 0x443b3a;
  const BLANCO = 0xd9dbdc, BLANCO2 = 0xc9cbcc, AZUL = 0x2f5878, AZUL2 = 0x264a67;
  const PERSIANA = 0x3b8fc4, PAPEL = 0xa07c5a, ROSA = 0xc23c8c, MADERA = 0x8f5a38;
  const ACERO = 0x9a9a94, LADR = 0xa8604a, VID = 0x2c3f55, GRIS = 0x77787a;

  // ---------- Low white volumes ----------
  caja(3.6, 6, 0, 4.25, 8, 9.6, 'liso', BLANCO);
  caja(15, 17.9, 0, 4.25, 7, 9.6, 'liso', BLANCO);
  caja(0.1, 17.9, 0, 4.25, 9.2, 34.9, 'liso', BLANCO);
  techo(0.35, 17.65, 9.5, 34.65, 4.27, 'concreto', GRIS);
  // parapets of the low rear roof
  caja(0.1, 0.3, 4.25, 4.6, 9.2, 34.9, 'liso', BLANCO2);
  caja(17.7, 17.9, 4.25, 4.6, 9.2, 34.9, 'liso', BLANCO2);
  caja(0.3, 17.7, 4.25, 4.6, 34.7, 34.9, 'liso', BLANCO2);
  caja(0.3, 5.5, 4.25, 4.6, 9.2, 9.4, 'liso', BLANCO2);
  caja(15.5, 17.7, 4.25, 4.6, 9.2, 9.4, 'liso', BLANCO2);

  // ---------- Two-storey house ----------
  caja(5.5, 15.5, 0, 6.6, 6, 20, 'liso', BLANCO);
  caja(9.4, 13.95, 0, 7.0, 5, 18, 'liso', BLANCO);
  // brick panel on the central volume
  caja(9.34, 10.85, 3.5, 6.92, 4.92, 6.1, 'ladrillo', LADR);

  // deep blue fascia with stepped cornice
  function cornisa(x0, x1, z0, z1, y0, y1){
    caja(x0 - 0.1, x1 + 0.1, y0, y1 - 0.3, z0 - 0.1, z1 + 0.1, 'liso', AZUL);
    caja(x0 - 0.18, x1 + 0.18, y1 - 0.3, y1 - 0.2, z0 - 0.18, z1 + 0.18, 'liso', AZUL2);
    caja(x0 - 0.28, x1 + 0.28, y1 - 0.2, y1 - 0.08, z0 - 0.28, z1 + 0.28, 'liso', AZUL);
    caja(x0 - 0.38, x1 + 0.38, y1 - 0.08, y1, z0 - 0.38, z1 + 0.38, 'liso', AZUL2);
    techo(x0, x1, z0, z1, y1 + 0.015, 'concreto', GRIS);
  }
  cornisa(5.5, 15.5, 6, 20, 6.5, 7.75);
  cornisa(9.4, 13.95, 5, 18, 6.9, 8.35);

  // upper windows with blue sills
  function venta(cara, a0, a1, y0, y1, p){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: 0x20262c, grosor: 0.06});
    if (cara === 'frente') {
      caja(a0 - 0.1, a1 + 0.1, y0 - 0.12, y0, p - 0.16, p + 0.02, 'liso', AZUL);
      caja(a0, a0 + 0.12, y0 - 0.22, y0 - 0.12, p - 0.1, p + 0.02, 'liso', AZUL2);
      caja(a1 - 0.12, a1, y0 - 0.22, y0 - 0.12, p - 0.1, p + 0.02, 'liso', AZUL2);
    } else if (cara === 'izq') {
      caja(p - 0.16, p + 0.02, y0 - 0.12, y0, a0 - 0.1, a1 + 0.1, 'liso', AZUL);
    } else if (cara === 'der') {
      caja(p - 0.02, p + 0.16, y0 - 0.12, y0, a0 - 0.1, a1 + 0.1, 'liso', AZUL);
    } else {
      caja(a0 - 0.1, a1 + 0.1, y0 - 0.12, y0, p - 0.02, p + 0.16, 'liso', AZUL);
    }
  }
  venta('frente', 6.05, 6.95, 4.2, 5.85, 6);
  venta('frente', 7.25, 8.15, 4.2, 5.85, 6);
  venta('frente', 8.42, 9.28, 4.2, 5.85, 6);
  venta('frente', 11.1, 12.1, 4.45, 6.25, 5);
  venta('frente', 12.45, 13.45, 4.45, 6.25, 5);
  // downpipes
  caja(13.86, 13.96, 3.7, 6.95, 4.92, 5.02, 'metal', AZUL2);
  caja(10.88, 10.93, 3.7, 6.95, 4.95, 5.02, 'metal', 0x55585c);
  // side and rear upper windows
  for (let i = 0; i < 4; i++) {
    const z = 10.2 + i * 2.4;
    venta('izq', z, z + 0.95, 4.75, 6.1, 5.5);
    if (i > 0) venta('der', z, z + 0.95, 4.75, 6.1, 15.5);
  }
  for (let i = 0; i < 4; i++) {
    const x = 6.3 + i * 2.35;
    venta('fondo', x, x + 1.1, 4.75, 6.1, 20);
  }

  // ---------- Rooftop dark structure and equipment ----------
  caja(7.5, 12, 7.7, 9.25, 9, 13.5, 'metal', 0x34383d);
  caja(7.35, 12.15, 9.25, 9.37, 8.85, 13.65, 'metal', 0x24272b);
  for (let i = 0; i < 6; i++) caja(7.5, 9.1, 7.9 + i * 0.2, 7.96 + i * 0.2, 8.93, 9.02, 'metal', 0x4c5157);
  caja(7.75, 8.75, 7.7, 8.7, 7.9, 8.6, 'metal', 0xa79f93);
  ventana('frente', 7.85, 8.65, 7.95, 8.6, 7.9, {vidrio: 0x3a3a3a, marco: 0x8d867c, nx: 2, ny: 4, saliente: 0.03});
  caja(10.6, 11.7, 9.37, 9.55, 9.2, 10, 'metal', 0x8b9094);
  for (let i = 0; i < 7; i++) caja(12 + i * 0.3, 12.06 + i * 0.3, 8.33, 8.45, 4.9, 4.98, 'metal', 0x8b9094);
  caja(12.6, 13.6, 8.35, 8.95, 13, 14, 'metal', 0x9a9c9c);

  // ---------- Front black pavilion ----------
  caja(3.6, 14.1, 0, 3.42, 0.12, 8, 'liso', BANDA);
  caja(14.1, 17.9, 0, 3.42, 4.6, 7.1, 'liso', BLANCO);
  // flat roof with thick metal edge
  caja(3.5, 18, 3.42, 3.68, -0.2, 8, 'metal', NEGRO);
  caja(3.5, 18, 3.68, 3.76, -0.32, 0.1, 'metal', 0x3d3e42);
  caja(3.5, 18, 3.3, 3.42, -0.05, 0.12, 'metal', NEGRO2);
  // black box above the entrance side
  caja(15.7, 17.95, 3.68, 4.7, 5.2, 7.1, 'liso', 0x25262c);
  for (let i = 0; i < 4; i++) caja(15.7, 17.95, 3.85 + i * 0.22, 3.89 + i * 0.22, 5.16, 5.22, 'liso', 0x34353c);

  // plinths
  caja(3.52, 6.75, 0, 0.92, 0, 0.3, 'liso', NEGRO);
  caja(8.15, 14.3, 0, 0.92, 0, 0.3, 'liso', NEGRO);
  caja(11.6, 14.35, 0.92, 0.98, -0.06, 0.3, 'liso', 0xbdb3a4);
  for (let i = 1; i < 6; i++) pano('frente', 8.15 + i * 1.02, 8.165 + i * 1.02, 0, 0.92, -0.008, 'liso', 0x3b3b3f);
  for (let i = 1; i < 3; i++) pano('frente', 3.52 + i * 1.07, 3.535 + i * 1.07, 0, 0.92, -0.008, 'liso', 0x3b3b3f);
  pano('frente', 4.25, 4.4, 0.35, 0.6, -0.01, 'liso', 0x111113);
  pano('frente', 11.65, 11.83, 0.3, 0.6, -0.01, 'liso', 0x111113);
  ventana('frente', 12.5, 13.2, 0.55, 0.75, 0, {vidrio: 0x151517, marco: 0x3b3b3f, nx: 6, grosor: 0.03, saliente: 0.03});

  // shop glazing: tinted by the blue shutters behind it
  const V1 = 0x3f80a8, V2 = 0x4e97c2;
  const paneles = [
    [3.6, 4.45, V1], [4.45, 5.55, V1], [5.55, 6.75, 0x4b7f9c],
    [8.2, 8.75, V2], [8.75, 9.8, V1], [9.8, 11.2, V1]
  ];
  for (const [a, b, c] of paneles) {
    ventana('frente', a, b, 0.92, 2.55, 0.1, {vidrio: c, marco: ACERO, grosor: 0.03, saliente: 0.04});
    // lower grey shutter slats
    for (let k = 0; k < 4; k++) caja(a + 0.04, b - 0.04, 1.0 + k * 0.12, 1.03 + k * 0.12, 0.07, 0.13, 'liso', 0x5d6b74);
  }
  // lowered blue corrugated shutter
  caja(11.2, 12.42, 0.98, 2.5, 0.07, 0.14, 'liso', PERSIANA);
  for (let k = 0; k < 17; k++) caja(11.22, 12.4, 1.02 + k * 0.087, 1.05 + k * 0.087, 0.045, 0.08, 'liso', 0x2d77a8);
  // brown paper
  caja(12.42, 12.72, 0.98, 2.5, 0.06, 0.14, 'liso', 0x8d6b4c);
  caja(12.72, 14.1, 0.98, 2.58, 0.05, 0.14, 'liso', PAPEL);
  pano('frente', 13.38, 13.4, 1, 2.56, 0.04, 'liso', 0x84644a);
  pano('frente', 12.74, 14.08, 1.78, 1.8, 0.04, 'liso', 0x8c6b4f);
  // leaning cardboard and stickers
  cuad([8.95, 1.0, 0.03], [9.4, 1.0, 0.03], [9.05, 1.85, 0.03], [8.72, 1.78, 0.03], 'liso', 0xa58468);
  pano('frente', 8.47, 8.68, 2.2, 2.43, 0.03, 'liso', 0xe3c92c);
  pano('frente', 13.55, 13.78, 1.55, 1.78, 0.03, 'liso', 0x23568c);
  // steel uprights
  for (const x of [4.45, 5.55, 8.75, 9.8, 11.2, 12.7, 14.07]) caja(x - 0.025, x + 0.025, 0.9, 2.65, 0.0, 0.12, 'metal', ACERO);
  // dark upper band and structural posts
  pano('frente', 3.6, 14.1, 2.6, 3.32, 0.1, 'liso', BANDA);
  for (const x of [3.55, 5.8, 8.75, 13.15]) caja(x, x + 0.13, 2.55, 3.42, -0.03, 0.14, 'metal', NEGRO);
  caja(3.52, 3.64, 0, 3.42, 0, 0.14, 'metal', NEGRO);

  // black street door
  caja(6.75, 8.15, 0, 2.62, 0.02, 0.2, 'metal', NEGRO);
  caja(6.88, 8.02, 0.18, 2.5, -0.02, 0.06, 'metal', NEGRO2);
  ventana('frente', 7.05, 7.85, 1.35, 2.35, -0.02, {vidrio: 0x34485a, marco: NEGRO, nx: 2, ny: 2, grosor: 0.05, saliente: 0.03});
  caja(7.88, 7.93, 1.05, 1.3, -0.07, 0, 'metal', ACERO);
  caja(6.75, 8.15, 0, 0.16, -0.08, 0.1, 'liso', 0x232326);

  // left return of the pavilion
  caja(3.53, 3.7, 0, 0.92, 0.1, 8, 'liso', NEGRO);
  for (let i = 0; i < 5; i++) {
    const z = 0.2 + i * 1.5;
    ventana('izq', z, z + 1.45, 0.92, 2.55, 3.6, {vidrio: V1, marco: ACERO, grosor: 0.04, saliente: 0.04});
  }

  // security posts on the pavilion roof
  caja(9.9, 9.95, 3.66, 5.0, 3.4, 3.45, 'metal', NEGRO);
  caja(13.5, 13.55, 3.66, 5.0, 3.4, 3.45, 'metal', NEGRO);
  for (let i = 0; i < 8; i++) caja(10.3 + i * 0.4, 10.33 + i * 0.4, 3.66, 4.05, 3.4, 3.43, 'metal', NEGRO);
  caja(9.9, 13.55, 3.8, 3.82, 3.41, 3.43, 'metal', NEGRO);

  // ---------- Recessed entrance ----------
  // landing, steps and ramp
  caja(14.1, 17.8, 0, 0.48, 3.0, 4.6, 'concreto', 0x65625f);
  caja(15.65, 17.8, 0, 0.32, 2.6, 3.0, 'concreto', 0x55524f);
  caja(15.65, 17.8, 0, 0.16, 2.2, 2.6, 'concreto', 0x65625f);
  inclinado(14.3, 15.6, 0.02, 0.3, 0.48, 3.0, 'concreto', 0x77736e);
  cuad([15.6, 0, 0.3], [15.6, 0, 3.0], [15.6, 0.48, 3.0], [15.6, 0.02, 0.3], 'concreto', 0x55524f);
  // handrails
  for (let i = 0; i < 4; i++) {
    const z = 0.7 + i * 0.75, y = 0.02 + (z - 0.3) * 0.17;
    caja(15.58, 15.63, 0, y + 0.92, z, z + 0.05, 'metal', 0xb5b5b0);
  }
  for (const h of [0.45, 0.88]) {
    cuad([15.605, 0.08 + h, 0.7], [15.605, 0.47 + h, 3.0], [15.605, 0.52 + h, 3.0], [15.605, 0.13 + h, 0.7], 'metal', 0xb5b5b0);
    cuad([15.57, 0.13 + h, 0.7], [15.64, 0.13 + h, 0.7], [15.64, 0.52 + h, 3.0], [15.57, 0.52 + h, 3.0], 'metal', 0xb5b5b0);
  }
  // magenta portal
  caja(17.15, 17.55, 0.3, 3.0, 2.85, 3.3, 'liso', ROSA);
  caja(14.1, 17.55, 2.72, 3.0, 2.85, 3.3, 'liso', ROSA);
  caja(14.1, 17.8, 3.12, 3.42, 3.0, 3.2, 'liso', 0xa83279);
  caja(14.1, 14.4, 0.48, 2.72, 3.0, 3.3, 'liso', ROSA);
  caja(17.1, 17.6, 0, 0.35, 2.8, 3.35, 'concreto', 0xb7b5b0);
  // blue inner side wall
  caja(17.0, 17.2, 0.48, 2.75, 3.3, 4.6, 'liso', 0x2f6f9c);
  // glazed double door
  ventana('frente', 14.7, 16.4, 0.5, 2.6, 4.6, {vidrio: 0x7a5648, marco: 0xc9c6bf, nx: 2, grosor: 0.09});
  caja(15.45, 15.49, 1.2, 1.7, 4.48, 4.6, 'metal', ACERO);
  caja(15.61, 15.65, 1.2, 1.7, 4.48, 4.6, 'metal', ACERO);
  // plant pot by the door
  caja(16.55, 16.85, 0.48, 0.75, 4.1, 4.4, 'liso', 0x3a3a38);
  caja(16.5, 16.9, 0.75, 1.05, 4.05, 4.45, 'liso', 0x3f5737);
  // glass inner side of the shop towards the ramp
  ventana('der', 0.35, 2.9, 0.95, 2.55, 14.1, {vidrio: 0x7b7770, marco: ACERO, nx: 2, grosor: 0.04});

  // right boundary: timber fence, glass sheets, black steel frame
  caja(17.8, 17.95, 0, 3.42, 0, 7, 'liso', 0x8d8984);
  caja(17.76, 17.82, 0.15, 2.1, 0.15, 4.5, 'liso', 0x6e432a);
  for (let i = 0; i < 29; i++) caja(17.73, 17.78, 0.15, 2.1, 0.17 + i * 0.15, 0.27 + i * 0.15, 'liso', MADERA);
  for (const z of [0, 1.5, 3.0]) caja(17.66, 17.82, 0, 3.42, z, z + 0.13, 'metal', NEGRO);
  caja(17.66, 17.98, 0, 3.42, -0.02, 0.16, 'metal', NEGRO);
  // exposed beams below the canopy
  for (let i = 0; i < 4; i++) caja(14.1, 17.8, 3.28, 3.42, 0.5 + i * 0.65, 0.58 + i * 0.65, 'metal', NEGRO);

  // ---------- Left street side, low rear wing ----------
  caja(0.04, 0.2, 0, 0.6, 9.2, 34.9, 'liso', NEGRO2);
  caja(0.02, 0.25, 4.02, 4.25, 9.15, 34.9, 'liso', AZUL);
  for (let i = 0; i < 9; i++) {
    const z = 10.1 + i * 2.72;
    if (i === 3) {
      caja(0.04, 0.2, 0, 2.6, z, z + 1.5, 'metal', NEGRO);
      ventana('izq', z + 0.2, z + 1.3, 1.2, 2.4, 0.1, {vidrio: VID, marco: NEGRO2, nx: 2, saliente: 0.08});
    } else {
      ventana('izq', z, z + 1.5, 1.1, 2.9, 0.1, {vidrio: VID, marco: 0x20262c, nx: 2});
      caja(0.01, 0.15, 0.98, 1.1, z - 0.1, z + 1.6, 'liso', AZUL);
    }
  }
  // set-back front of the wing
  ventana('frente', 1.0, 2.6, 1.1, 2.9, 9.2, {vidrio: VID, marco: 0x20262c, nx: 2});
  caja(0.9, 2.7, 0.98, 1.1, 9.08, 9.22, 'liso', AZUL);

  // ---------- Rear elevation ----------
  for (let i = 0; i < 5; i++) {
    const x = 1.5 + i * 3.4;
    if (i === 2) {
      caja(x, x + 1.2, 0, 2.3, 34.85, 34.95, 'metal', NEGRO2);
    } else {
      ventana('fondo', x, x + 1.5, 1.1, 2.7, 34.9, {vidrio: VID, marco: 0x20262c, nx: 2});
    }
  }
  // skylights and equipment on the low roof
  for (let i = 0; i < 3; i++) {
    caja(4 + i * 4, 6 + i * 4, 4.25, 4.6, 25, 27, 'metal', 0x8b9094);
    techo(4.1 + i * 4, 5.9 + i * 4, 25.1, 26.9, 4.62, 'vidrio', 0x6f8796);
  }
  caja(13, 14.4, 4.25, 5.2, 30, 31, 'metal', 0x9a9c9c);
}
