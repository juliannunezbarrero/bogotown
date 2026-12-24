export const medidas = { ancho: 10.1, fondo: 17.7, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8a5140, LADOSC = 0x6e4033, PAL = 0xc9b3a2, PALOSC = 0xa9826e;
  const HORM = 0x9a938a, NEGRO = 0x2b2c2d, VERDE = 0x54706a, OSC = 0x2f3a3d;
  const ORO = 0x9c8152, MORADO = 0x4b2a78, AMAR = 0xf0b81c, ROJO = 0xb91f2c, GRIS = 0x8d8f90;

  // ---------- MASSING ----------
  caja(0.02, 9.98, 0, 7.4, 1.2, 17.6, 'ladrillo', LAD);
  // left upper volume
  caja(0.02, 5.1, 3.2, 7.4, 0.65, 1.2, 'ladrillo', LAD);
  // recessed joint between both volumes
  caja(5.1, 5.7, 3.2, 7.6, 0.95, 1.2, 'ladrillo', LADOSC);
  // right upper volume, further forward and taller
  caja(5.7, 9.98, 3.2, 7.9, 0.3, 1.2, 'ladrillo', PALOSC);
  caja(5.7, 9.98, 7.4, 7.9, 1.2, 7.0, 'ladrillo', LAD);

  // ---------- PARAPETS AND ROOF ----------
  techo(0.2, 9.8, 1.2, 17.4, 7.42, 'concreto', 0x85817a);
  techo(5.85, 9.83, 0.5, 6.85, 7.92, 'concreto', 0x8d8981);
  caja(0.02, 5.1, 7.4, 7.9, 0.65, 0.87, 'ladrillo', LAD);
  caja(0.02, 0.24, 7.4, 7.9, 0.87, 17.6, 'ladrillo', LAD);
  caja(9.76, 9.98, 7.4, 7.9, 7.0, 17.6, 'ladrillo', LAD);
  caja(0.24, 9.76, 7.4, 7.9, 17.38, 17.6, 'ladrillo', LAD);
  caja(5.1, 5.7, 7.6, 7.9, 0.95, 1.2, 'ladrillo', LADOSC);
  caja(5.7, 9.98, 7.9, 8.4, 0.3, 0.52, 'ladrillo', PALOSC);
  caja(5.7, 5.92, 7.9, 8.4, 0.52, 7.0, 'ladrillo', LAD);
  caja(9.76, 9.98, 7.9, 8.4, 0.52, 7.0, 'ladrillo', LAD);
  caja(5.92, 9.76, 7.9, 8.4, 6.78, 7.0, 'ladrillo', LAD);

  // left cornice: bands and brick dentils
  caja(0.02, 5.12, 7.78, 7.94, 0.55, 0.88, 'ladrillo', LADOSC);
  caja(0.02, 5.1, 7.5, 7.57, 0.6, 0.66, 'ladrillo', LADOSC);
  for (let i = 0; i < 23; i++) {
    const x = 0.06 + i * 0.22;
    caja(x, x + 0.11, 7.65, 7.78, 0.58, 0.66, 'ladrillo', LADOSC);
  }
  // pale, weathered brick face of the right parapet
  pano('frente', 5.7, 9.98, 6.75, 8.02, 0.285, 'ladrillo', PAL);
  caja(5.68, 10.0, 8.28, 8.44, 0.2, 0.53, 'ladrillo', PALOSC);
  caja(5.7, 9.98, 8.02, 8.09, 0.24, 0.31, 'ladrillo', PALOSC);
  for (let i = 0; i < 20; i++) {
    const x = 5.73 + i * 0.217;
    caja(x, x + 0.11, 8.15, 8.28, 0.23, 0.31, 'ladrillo', PALOSC);
  }
  caja(5.7, 9.98, 6.7, 6.78, 0.24, 0.31, 'concreto', HORM);
  // damp stains running down the pale brick
  const manchas = [5.8, 6.35, 7.5, 8.7, 9.45, 9.8];
  for (let i = 0; i < manchas.length; i++) {
    pano('frente', manchas[i], manchas[i] + 0.09, 7.35 - (i % 3) * 0.2, 8.02, 0.275, 'liso', 0xa38b7b);
  }

  // roof equipment
  caja(1.4, 3.8, 7.4, 7.65, 3.2, 5.6, 'concreto', HORM);
  techo(1.5, 3.7, 3.3, 5.5, 7.67, 'vidrio', 0xa9c2c4);
  caja(1.2, 2.6, 7.4, 8.1, 9.0, 10.0, 'metal', 0xb2b4b3);
  caja(3.2, 4.2, 7.4, 8.0, 9.1, 9.9, 'metal', 0xa5a8a8);
  caja(6.6, 9.0, 7.4, 8.9, 12.6, 15.2, 'ladrillo', LADOSC);
  pano('frente', 7.3, 8.2, 7.45, 8.7, 12.58, 'metal', 0x5c6062);
  // small light metal canopy at the right corner of the roof
  caja(9.1, 9.16, 7.9, 8.55, 1.5, 1.56, 'metal', GRIS);
  caja(9.1, 9.16, 7.9, 8.7, 3.4, 3.46, 'metal', GRIS);
  inclinado(9.05, 10.0, 8.55, 1.4, 8.72, 3.5, 'metal', 0x9fb0b8);
  caja(9.85, 9.91, 8.4, 8.7, 3.4, 3.46, 'metal', GRIS);

  // ---------- LEFT BAY: SECOND FLOOR ----------
  ventana('frente', 0.45, 4.32, 4.22, 6.52, 0.65, {vidrio: VERDE, marco: NEGRO, grosor: 0.06, nx: 3, ny: 1});
  ventana('frente', 4.4, 5.04, 4.22, 6.52, 0.65, {vidrio: VERDE, marco: NEGRO, grosor: 0.06});
  caja(0.02, 5.1, 4.08, 4.2, 0.57, 0.66, 'ladrillo', LADOSC);
  caja(0.02, 5.1, 6.54, 6.64, 0.59, 0.66, 'ladrillo', LADOSC);

  // ---------- JOINT: NARROW WINDOW AND DOWNPIPES ----------
  ventana('frente', 5.38, 5.68, 4.1, 6.4, 0.95, {vidrio: OSC, marco: NEGRO, grosor: 0.04});
  caja(5.12, 5.2, 0, 7.85, 0.83, 0.96, 'metal', 0xc9b48f);
  caja(5.25, 5.33, 0, 7.85, 0.83, 0.96, 'metal', 0xb9a27c);
  caja(5.1, 5.35, 5.2, 5.26, 0.81, 0.96, 'metal', GRIS);
  caja(5.1, 5.35, 6.8, 6.86, 0.81, 0.96, 'metal', GRIS);

  // ---------- RIGHT BAY: SECOND FLOOR ----------
  ventana('frente', 5.8, 9.92, 6.17, 6.7, 0.3, {vidrio: 0x66777a, marco: NEGRO, grosor: 0.06, nx: 4});
  ventana('frente', 5.8, 9.92, 4.86, 6.17, 0.3, {vidrio: 0x46565a, marco: NEGRO, grosor: 0.06, nx: 4});
  caja(5.8, 9.92, 5.14, 5.19, 0.23, 0.31, 'metal', NEGRO);
  // glazed return at the right corner
  ventana('der', 0.38, 1.7, 4.86, 6.7, 9.98, {vidrio: 0x46565a, marco: NEGRO, grosor: 0.06, nx: 2, ny: 2});
  // sill
  caja(5.7, 9.98, 4.76, 4.85, 0.2, 0.31, 'metal', NEGRO);

  // ---------- SIGNS ----------
  // Drogueria Colsubsidio
  caja(0.02, 4.4, 3.2, 3.86, 0.47, 0.66, 'liso', MORADO);
  aviso('frente', 1.3, 3.75, 3.42, 3.84, 0.455, 'Droguería', {fondo: MORADO, tinta: 0xffffff});
  aviso('frente', 2.3, 3.7, 3.22, 3.42, 0.455, 'Colsubsidio', {fondo: MORADO, tinta: 0xffffff});
  cuad([0.03, 3.21, 0.455], [0.32, 3.21, 0.455], [0.6, 3.85, 0.455], [0.03, 3.85, 0.455], 'liso', AMAR);
  cuad([3.8, 3.85, 0.455], [4.39, 3.85, 0.455], [4.39, 3.21, 0.455], [4.15, 3.21, 0.455], 'liso', AMAR);
  cuad([0.92, 3.53, 0.45], [1.16, 3.77, 0.45], [1.28, 3.77, 0.45], [1.06, 3.53, 0.45], 'liso', AMAR);
  cuad([0.92, 3.53, 0.45], [1.06, 3.53, 0.45], [1.28, 3.29, 0.45], [1.16, 3.29, 0.45], 'liso', AMAR);
  // Presto
  caja(5.75, 9.98, 3.74, 4.74, 0.12, 0.31, 'liso', ROJO);
  aviso('frente', 5.95, 7.4, 3.88, 4.62, 0.105, 'Presto', {fondo: ROJO, tinta: 0xffffff});
  // round white logo
  const cx = 9.5, cy = 4.24, r = 0.25;
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
    cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), 0.1], [cx + r * Math.cos(b), cy + r * Math.sin(b), 0.1],
         [cx - r * Math.cos(a), cy - r * Math.sin(a), 0.1], [cx - r * Math.cos(b), cy - r * Math.sin(b), 0.1], 'liso', 0xf6eeee);
  }
  aviso('frente', 9.39, 9.61, 4.1, 4.38, 0.09, 'P', {fondo: 0xf6eeee, tinta: ROJO});

  // ---------- CANOPY ----------
  caja(4.42, 10.0, 3.5, 3.6, -0.75, 0.66, 'metal', 0x8b867d);
  caja(4.42, 10.0, 3.44, 3.64, -0.8, -0.74, 'metal', 0xaaa59b);
  for (let i = 0; i < 6; i++) {
    const x = 4.55 + i * 1.06;
    caja(x, x + 0.05, 3.42, 3.5, -0.74, 0.66, 'metal', 0x5e5c58);
  }

  // ---------- GROUND FLOOR ----------
  // piers
  caja(0.02, 0.5, 0, 3.2, 0.65, 1.2, 'ladrillo', LAD);
  caja(4.98, 5.1, 0, 3.2, 0.75, 1.2, 'ladrillo', LAD);
  caja(5.34, 5.6, 0, 3.2, 0.75, 1.2, 'ladrillo', LAD);
  caja(9.8, 9.98, 0, 3.2, 0.45, 1.2, 'ladrillo', LAD);
  caja(5.1, 5.34, 0, 0.9, 0.78, 1.2, 'concreto', 0xa08c7d);
  // yellow and purple vertical banner on the left pier
  pano('frente', 0.06, 0.28, 0.1, 2.0, 0.635, 'liso', AMAR);
  pano('frente', 0.08, 0.26, 0.7, 1.5, 0.625, 'liso', MORADO);

  // rolled shutters
  caja(0.5, 4.98, 2.62, 3.2, 0.8, 1.2, 'metal', ORO);
  caja(5.6, 9.8, 2.62, 3.2, 0.7, 1.2, 'metal', ORO);
  for (let i = 0; i < 5; i++) {
    const y = 2.68 + i * 0.1;
    caja(0.5, 4.98, y, y + 0.035, 0.77, 0.81, 'metal', 0x7d6640);
    caja(5.6, 9.8, y, y + 0.035, 0.67, 0.71, 'metal', 0x7d6640);
  }

  // drugstore shopfront
  caja(0.5, 4.98, 0, 0.1, 1.05, 1.2, 'concreto', HORM);
  ventana('frente', 0.52, 1.22, 0.1, 2.6, 1.2, {vidrio: 0x6d7f82, marco: 0xb8bcbd, grosor: 0.06, nx: 2});
  ventana('frente', 1.24, 2.34, 0.1, 2.6, 1.2, {vidrio: 0x20282b, marco: 0xb8bcbd, grosor: 0.06, nx: 2});
  ventana('frente', 2.36, 3.64, 0.1, 2.6, 1.2, {vidrio: 0x3f4d50, marco: 0xb8bcbd, grosor: 0.05});
  ventana('frente', 3.66, 4.96, 0.1, 2.6, 1.2, {vidrio: 0x3f4d50, marco: 0xb8bcbd, grosor: 0.05, nx: 2});
  // promotional posters
  aviso('frente', 2.56, 3.36, 1.55, 2.2, 1.12, '35% 25%', {fondo: 0x2374c6, tinta: 0xffffff});
  pano('frente', 2.56, 3.36, 0.8, 1.55, 1.12, 'liso', 0x2f86d4);
  pano('frente', 2.66, 3.26, 0.95, 1.4, 1.11, 'liso', 0xbfdcf0);
  aviso('frente', 3.5, 3.92, 1.5, 2.3, 1.11, '25%', {fondo: 0x2374c6, tinta: 0xffffff});
  pano('frente', 3.5, 3.92, 0.2, 1.5, 1.11, 'liso', 0x5b3b80);
  pano('frente', 3.56, 3.86, 0.35, 0.75, 1.1, 'liso', 0xe3d6dd);

  // Presto shopfront
  caja(5.6, 9.8, 0, 0.12, 1.05, 1.2, 'concreto', HORM);
  ventana('frente', 5.62, 7.1, 0.12, 2.6, 1.2, {vidrio: 0x2c3537, marco: NEGRO, grosor: 0.06, nx: 2});
  ventana('frente', 7.12, 8.5, 0.12, 2.6, 1.2, {vidrio: 0x262e30, marco: NEGRO, grosor: 0.06, nx: 2});
  ventana('frente', 8.52, 9.78, 0.12, 2.6, 1.2, {vidrio: 0x2c3537, marco: NEGRO, grosor: 0.06});
  aviso('frente', 5.9, 6.65, 1.65, 1.95, 1.12, 'Presto', {fondo: 0x2c3537, tinta: 0xe8dcdc});
  // burger poster
  pano('frente', 8.56, 9.74, 0.2, 2.5, 1.12, 'liso', 0x7c1f21);
  aviso('frente', 8.6, 9.7, 2.12, 2.46, 1.11, 'ESENCIALES', {fondo: 0x7c1f21, tinta: 0xf3e2cf});
  caja(8.85, 9.45, 1.55, 1.75, 1.09, 1.13, 'liso', 0xc98540);
  caja(8.82, 9.48, 1.43, 1.55, 1.09, 1.13, 'liso', 0x4c2a1b);
  caja(8.82, 9.48, 1.36, 1.43, 1.09, 1.13, 'liso', 0xe0a92f);
  caja(8.87, 9.43, 1.22, 1.36, 1.09, 1.13, 'liso', 0xc98540);
  aviso('frente', 8.6, 9.7, 0.4, 0.82, 1.11, '$20.900', {fondo: 0x7c1f21, tinta: 0xffffff});

  // ---------- SIDES: PARTY WALLS WITH CONCRETE BANDS ----------
  pano('izq', 1.2, 17.6, 3.3, 3.55, 0.01, 'concreto', HORM);
  pano('der', 1.75, 17.6, 3.3, 3.55, 9.99, 'concreto', HORM);

  // ---------- BACK ----------
  pano('fondo', 0.02, 9.98, 3.3, 3.55, 17.62, 'concreto', HORM);
  rejilla(0.6, 9.4, 4.3, 6.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.3, a1 - 0.3, y0, y1, 17.6, {vidrio: OSC, marco: NEGRO, nx: 2, saliente: 0.05});
  });
  pano('fondo', 1.0, 2.1, 0, 2.3, 17.63, 'metal', 0x5a5e60);
  ventana('fondo', 3.3, 5.2, 1.2, 2.5, 17.6, {vidrio: OSC, marco: NEGRO, nx: 2, saliente: 0.05});
  ventana('fondo', 6.6, 8.5, 1.2, 2.5, 17.6, {vidrio: OSC, marco: NEGRO, nx: 2, saliente: 0.05});
}
