export const medidas = { ancho: 39.5, fondo: 5.7, alto: 9.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x3f7cc4, AZULB = 0x2f5fb0, NEGRO = 0x1b1c1f, OSC = 0x101114;
  const LAD = 0xc07a55, LADR = 0xb5694a, CON = 0xa9a292, AMA = 0xe3b52c, NAVY = 0x1d2150;
  const BLA = 0xe6e6e2, ROJO = 0xb8202c, MARR = 0x5d4a3a, VID = 0x56636b, CORT = 0x9a9c9a;

  // flat octagon on a front-facing plane
  function disco(cx, cy, rx, ry, z, color){
    const p = [];
    for (let i = 0; i < 8; i++){
      const t = Math.PI * (i + 0.5) / 4;
      p.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t), z]);
    }
    cuad(p[0], p[1], p[2], p[3], 'liso', color);
    cuad(p[0], p[3], p[4], p[7], 'liso', color);
    cuad(p[4], p[5], p[6], p[7], 'liso', color);
  }
  function mamut(cx, cy, s, z){
    const g = 0x3b302c;
    disco(cx, cy, 0.42 * s, 0.3 * s, z, g);
    disco(cx - 0.42 * s, cy + 0.14 * s, 0.24 * s, 0.28 * s, z - 0.004, g);
    pano('frente', cx - 0.32 * s, cx - 0.16 * s, cy - 0.6 * s, cy, z, 'liso', g);
    pano('frente', cx + 0.16 * s, cx + 0.34 * s, cy - 0.6 * s, cy, z, 'liso', g);
    pano('frente', cx - 0.68 * s, cx - 0.56 * s, cy - 0.5 * s, cy + 0.12 * s, z, 'liso', g);
  }

  // ================= 1. BLUE BUILDING (x 0.2 - 19.3) =================
  caja(0.5, 19.3, 0, 3.55, 1.6, 5.7, 'liso', AZUL);
  caja(0.2, 19.3, 3.55, 6.2, 0, 5.7, 'liso', AZUL);
  cuad([0.2, 3.54, 0], [19.3, 3.54, 0], [19.3, 3.54, 1.6], [0.2, 3.54, 1.6], 'liso', 0x35527c);
  cuad([0.2, 3.54, 1.6], [0.5, 3.54, 1.6], [0.5, 3.54, 5.7], [0.2, 3.54, 5.7], 'liso', 0x35527c);

  // sloped corrugated roof with eave and gutter
  cuad([0.05, 6.33, -0.35], [19.3, 6.33, -0.35], [19.3, 6.85, 5.7], [0.2, 6.85, 5.7], 'metal', 0x6d6f70);
  cuad([0.2, 6.2, 0], [0.2, 6.36, 0], [0.2, 6.85, 5.7], [0.2, 6.2, 5.7], 'liso', AZUL);
  cuad([19.3, 6.2, 0], [19.3, 6.36, 0], [19.3, 6.85, 5.7], [19.3, 6.2, 5.7], 'liso', AZUL);
  pano('fondo', 0.2, 19.3, 6.2, 6.85, 5.7, 'liso', 0x8a8a86);
  caja(0.05, 19.3, 6.18, 6.34, -0.35, -0.2, 'metal', 0x4c5257);
  caja(0.05, 19.3, 6.18, 6.24, -0.2, 0.02, 'liso', 0x4a5968);
  for (let i = 0; i < 38; i++){
    const x = 0.45 + i * 0.5;
    cuad([x, 6.35, -0.35], [x + 0.12, 6.35, -0.35], [x + 0.12, 6.87, 5.68], [x, 6.87, 5.68], 'metal', 0x55585a);
  }

  // darker projecting band, wrapping the corner
  caja(0.1, 8.1, 3.5, 4.68, -0.14, 0, 'liso', AZULB);
  caja(0.1, 0.2, 3.5, 4.68, 0, 5.6, 'liso', AZULB);
  aviso('frente', 0.75, 6.8, 3.7, 4.45, -0.16, 'Multijacuzzis.com', {fondo: AZULB, tinta: 0xf0efe8});

  // upper windows
  const mv = {vidrio: VID, marco: MARR, grosor: 0.08};
  ventana('frente', 0.28, 1.45, 4.75, 5.9, 0, {...mv, nx: 3});
  ventana('frente', 4.4, 5.05, 5.4, 5.87, 0, mv);
  ventana('frente', 6.3, 7.85, 4.75, 5.95, 0, {...mv, nx: 3});
  ventana('frente', 8.6, 9.2, 4.78, 6.0, 0, mv);
  pano('frente', 8.64, 9.16, 5.72, 5.77, -0.07, 'liso', MARR);
  ventana('frente', 10.0, 12.55, 4.8, 6.02, 0, {...mv, nx: 4});
  ventana('frente', 13.1, 13.8, 5.55, 6.02, 0, mv);
  ventana('frente', 14.8, 16.85, 4.85, 6.05, 0, {...mv, vidrio: 0xb9c2c0, nx: 4});
  // downpipes and conduit
  caja(8.13, 8.23, 3.55, 6.2, -0.1, 0, 'metal', 0x8d99a5);
  caja(9.72, 9.82, 3.55, 6.2, -0.1, 0, 'metal', 0x8d99a5);
  caja(15.6, 15.65, 4.7, 6.2, -0.1, 0, 'metal', 0x6d6660);
  caja(19.18, 19.28, 3.55, 6.2, -0.1, 0, 'metal', 0x35527c);

  // upper signs
  caja(9.85, 13.05, 3.62, 4.72, -0.12, 0, 'liso', 0xe0cf3a);
  aviso('frente', 10.75, 13.0, 4.22, 4.68, -0.14, 'BICICLETAS', {fondo: 0xe0cf3a, tinta: 0x15150f});
  aviso('frente', 11.1, 12.7, 3.82, 4.22, -0.14, 'KASINI', {fondo: 0xe0cf3a, tinta: 0x15150f});
  aviso('frente', 9.95, 12.95, 3.66, 3.8, -0.14, 'SERVICIO TECNICO ESPECIALIZADO', {fondo: 0xe0cf3a, tinta: 0x15150f});
  disco(10.13, 4.08, 0.18, 0.18, -0.135, 0x15150f);
  disco(10.13, 4.08, 0.12, 0.12, -0.14, 0xe0cf3a);
  disco(10.58, 4.08, 0.18, 0.18, -0.135, 0x15150f);
  disco(10.58, 4.08, 0.12, 0.12, -0.14, 0xe0cf3a);
  cuad([10.13, 4.1, -0.145], [10.2, 4.05, -0.145], [10.55, 4.42, -0.145], [10.42, 4.5, -0.145], 'liso', 0x15150f);
  aviso('frente', 15.7, 17.1, 4.27, 4.76, -0.03, 'Multi', {fondo: AZUL, tinta: 0xc23a2c});
  aviso('frente', 16.45, 18.6, 3.68, 4.3, -0.04, 'Biker', {fondo: AZUL, tinta: 0xc23a2c});
  aviso('frente', 8.3, 9.65, 3.62, 4.05, -0.02, 'BESK', {fondo: AZUL, tinta: 0x15203a});

  // ground floor: piers and closed stretches (wall plane z = 0.4), bays recessed to z = 1.6
  const muro = (a, b, y0, y1, c) => caja(a, b, y0, y1, 0.4, 1.6, 'liso', c);
  muro(0.5, 1.4, 0, 3.55, 0x2f4a34);
  muro(1.4, 4.4, 2.75, 3.55, 0x26382c);
  muro(4.4, 7.95, 0, 3.55, 0x2d5a58);
  muro(7.95, 8.6, 0, 3.55, AZUL);
  muro(8.6, 9.6, 0, 1.5, 0x6e675e);
  muro(9.6, 9.95, 0, 3.55, AZUL);
  muro(9.95, 12.9, 2.95, 3.55, 0x2a2c30);
  muro(12.9, 15.95, 0, 3.55, NEGRO);
  muro(15.95, 18.9, 2.6, 3.55, NEGRO);
  muro(18.9, 19.3, 0, 3.55, AZUL);
  pano('frente', 1.4, 4.4, 0, 2.75, 1.58, 'liso', 0x24282a);
  pano('frente', 9.95, 12.9, 0, 2.95, 1.58, 'liso', OSC);
  pano('frente', 15.95, 18.9, 0, 2.6, 1.58, 'liso', OSC);

  // jungle / jacuzzi mural
  for (let i = 0; i < 9; i++){
    const x = 0.6 + i * 0.43, h = 2.85 + (i % 3) * 0.12;
    cuad([x, h, 0.385], [x + 0.2, h - 0.12, 0.385], [x + 0.42, h + 0.32, 0.385], [x + 0.16, h + 0.16, 0.385], 'liso', i % 2 ? 0x4f8a45 : 0x3a6d3c);
  }
  for (let i = 0; i < 6; i++){
    const y = 0.2 + i * 0.42;
    cuad([0.55, y, 0.385], [0.85, y + 0.05, 0.385], [1.35, y + 0.45, 0.385], [0.8, y + 0.32, 0.385], 'liso', i % 2 ? 0x5d9a4c : 0x42763e);
    cuad([4.45, y, 0.385], [4.7, y + 0.05, 0.385], [5.05, y + 0.45, 0.385], [4.65, y + 0.35, 0.385], 'liso', i % 2 ? 0x42763e : 0x5d9a4c);
  }
  cuad([4.6, 2.75, 0.387], [7.9, 2.35, 0.387], [7.9, 3.2, 0.387], [4.6, 3.45, 0.387], 'liso', 0x7a4c33);
  disco(6.1, 1.55, 1.15, 0.72, 0.38, 0x9fb4b4);
  disco(6.1, 1.65, 0.92, 0.5, 0.375, 0x3f7f8c);
  aviso('frente', 6.4, 7.85, 2.75, 3.2, 0.37, 'Multijacuzzis', {fondo: 0x20393c, tinta: 0x8cc6cf});
  // showroom goods wall in the recessed bay
  caja(1.7, 2.6, 0, 2.0, 1.35, 1.6, 'liso', 0xc9cbc8);
  caja(2.8, 3.9, 0, 1.6, 1.4, 1.6, 'liso', 0x8f9694);

  // door with stairs
  pano('frente', 8.6, 9.6, 1.5, 3.55, 1.0, 'liso', 0x4a2622);
  caja(8.6, 9.6, 1.5, 3.55, 1.0, 1.6, 'liso', 0x4a2622);
  for (let i = 0; i < 2; i++){
    for (let j = 0; j < 3; j++){
      pano('frente', 8.7 + i * 0.43, 9.05 + i * 0.43, 1.62 + j * 0.62, 2.12 + j * 0.62, 0.985, 'liso', 0x5e332c);
    }
  }
  for (let i = 0; i < 6; i++){
    caja(8.35, 9.6, i * 0.25, (i + 1) * 0.25, -1.1 + i * 0.25, 0.4, 'concreto', i % 2 ? 0x7b7368 : 0x857d71);
  }
  for (let i = 0; i < 5; i++){
    const z = -1.0 + i * 0.25, y = (i + 1) * 0.25;
    caja(8.37, 8.41, y, y + 0.95, z, z + 0.04, 'metal', NEGRO);
  }
  cuad([8.39, 1.15, -1.0], [8.39, 1.21, -1.0], [8.39, 2.22, 0.04], [8.39, 2.14, 0.04], 'metal', NEGRO);

  // vertical TALLER sign on the pier
  aviso('frente', 7.98, 8.33, 2.75, 3.3, 0.38, 'TALLER', {fondo: 0x15150f, tinta: 0xe6d233});

  // Kasini workshop: awning, black gate
  cuad([9.75, 3.5, 0], [14.4, 3.5, 0], [14.4, 3.28, -0.75], [9.75, 3.28, -0.75], 'liso', 0x9a958a);
  caja(9.75, 14.4, 3.18, 3.3, -0.78, -0.73, 'metal', 0x6f6b64);
  aviso('frente', 10.2, 12.8, 3.02, 3.2, 0.38, 'BICICLETAS - REPUESTOS', {fondo: 0x2a5f8c, tinta: 0xe8e8e8});
  aviso('frente', 12.95, 14.3, 2.85, 3.12, 0.37, 'MECANICA', {fondo: 0xb5301f, tinta: 0xf0c53a});
  for (let i = 0; i < 2; i++){
    pano('frente', 12.98 + i * 0.7, 13.62 + i * 0.7, 0.08, 2.7, 0.385, 'metal', 0x2c2d31);
    pano('frente', 12.98 + i * 0.7, 13.62 + i * 0.7, 1.35, 1.42, 0.375, 'metal', 0x101012);
  }
  // green graphic, grille and phone number
  cuad([14.4, 0.1, 0.385], [14.62, 0.1, 0.385], [14.5, 1.4, 0.385], [14.4, 1.4, 0.385], 'liso', 0x4f9a36);
  cuad([14.4, 1.4, 0.385], [14.5, 1.4, 0.385], [14.62, 2.6, 0.385], [14.4, 2.6, 0.385], 'liso', 0x4f9a36);
  pano('frente', 14.65, 15.85, 0.5, 2.55, 0.385, 'vidrio', 0x3a4046);
  for (let i = 0; i < 7; i++) pano('frente', 14.65 + i * 0.195, 14.69 + i * 0.195, 0.5, 2.55, 0.37, 'metal', 0xb9bcbc);
  for (let i = 0; i < 9; i++) pano('frente', 14.65, 15.86, 0.5 + i * 0.25, 0.53 + i * 0.25, 0.365, 'metal', 0xb9bcbc);
  aviso('frente', 14.45, 15.9, 2.75, 3.25, 0.37, '3134679994', {fondo: NEGRO, tinta: 0xe8e8e8});

  // Multi Biker: blue awning, signs, glass display cases
  cuad([15.9, 3.52, 0], [19.3, 3.52, 0], [19.3, 3.12, -0.95], [15.9, 3.12, -0.95], 'liso', 0x2f66c0);
  cuad([15.9, 3.12, -0.95], [19.3, 3.12, -0.95], [19.3, 2.95, -0.95], [15.9, 2.95, -0.95], 'liso', 0x2858aa);
  cuad([15.9, 3.52, 0], [15.9, 3.12, -0.95], [15.9, 2.95, -0.95], [15.9, 3.3, 0], 'liso', 0x2858aa);
  cuad([19.3, 3.52, 0], [19.3, 3.12, -0.95], [19.3, 2.95, -0.95], [19.3, 3.3, 0], 'liso', 0x2858aa);
  caja(15.95, 17.1, 2.6, 3.0, 0.3, 0.4, 'liso', OSC);
  aviso('frente', 15.97, 17.08, 2.63, 2.97, 0.28, 'COMANIA', {fondo: 0x240808, tinta: 0xff3a30});
  aviso('frente', 17.3, 18.85, 2.65, 3.05, 0.38, 'LUJOS CASCOS MALETEROS', {fondo: NEGRO, tinta: 0xe8e8e8});
  caja(16.2, 17.3, 0, 1.1, 1.0, 1.6, 'vidrio', 0x7f9296);
  caja(17.7, 18.7, 0, 1.3, 0.8, 1.6, 'vidrio', 0x7f9296);
  for (let i = 0; i < 4; i++) pano('frente', 16.0, 18.85, 1.45 + i * 0.28, 1.5 + i * 0.28, 1.56, 'metal', 0x4a4f63);

  // left side (corner street): yellow ground floor, gate, graffiti
  pano('izq', 1.6, 5.7, 0, 3.55, 0.485, 'liso', AMA);
  pano('izq', 0.4, 1.6, 0, 3.55, 0.485, 'liso', 0x3d4a3a);
  pano('izq', 5.35, 5.7, 0, 3.55, 0.475, 'liso', 0x3f7a45);
  pano('izq', 3.75, 5.05, 0, 2.6, 0.47, 'metal', 0xa9adab);
  for (let i = 0; i < 7; i++) pano('izq', 3.85 + i * 0.18, 3.89 + i * 0.18, 0.02, 2.58, 0.46, 'metal', 0x858a89);
  aviso('izq', 1.2, 3.55, 0.45, 1.9, 0.465, 'MEXT', {fondo: 0xc4c4bd, tinta: 0x17171a});
  ventana('izq', 0.1, 1.5, 4.75, 5.9, 0.2, {...mv, nx: 3, saliente: 0.05});
  ventana('izq', 3.6, 4.9, 4.75, 5.9, 0.2, {...mv, nx: 3, saliente: 0.03});

  // ================= 2. BRICK BUILDING (x 19.3 - 29.5) =================
  const F = 1.16, G = 1.45;
  caja(19.3, 29.5, 0, 3.0, 2.3, 3.2, 'ladrillo', LADR);
  caja(19.3, 29.5, 3.0, 8.7, F, 3.2, 'ladrillo', LAD);
  cuad([19.3, 2.99, F], [29.5, 2.99, F], [29.5, 2.99, 2.3], [19.3, 2.99, 2.3], 'concreto', 0x8a8579);
  // concrete slabs, intermediate band and cornice
  caja(19.3, 26.1, 3.0, 3.4, F - 0.05, F, 'concreto', 0x99948a);
  caja(19.3, 29.5, 5.92, 6.3, F - 0.06, F, 'concreto', CON);
  caja(19.3, 29.5, 8.55, 9.0, F - 0.38, 1.4, 'concreto', 0xa39c88);
  cuad([19.3, 8.54, F - 0.38], [29.5, 8.54, F - 0.38], [29.5, 8.54, F], [19.3, 8.54, F], 'concreto', 0x7d786b);
  techo(19.3, 29.5, 1.4, 3.2, 8.72, 'concreto', 0x8b877e);
  caja(19.3, 29.5, 8.7, 8.86, 3.08, 3.2, 'concreto', 0x99948a);
  caja(19.3, 19.42, 8.7, 8.86, 1.4, 3.08, 'concreto', 0x99948a);
  caja(29.38, 29.5, 8.7, 8.86, 1.4, 3.08, 'concreto', 0x99948a);

  // windows with brick sills
  const vb = (a, b, y0, y1, nx) => {
    ventana('frente', a, b, y0, y1, F, {vidrio: 0x66717a, marco: 0x4b4d48, grosor: 0.07, nx: nx});
    caja(a - 0.06, b + 0.06, y0 - 0.14, y0, F - 0.12, F, 'ladrillo', 0xa35f41);
    pano('frente', b - (b - a) * 0.36, b - 0.08, y0 + 0.08, y1 - 0.08, F - 0.05, 'vidrio', CORT);
  };
  vb(20.1, 21.55, 6.72, 8.25, 3);
  vb(22.2, 23.65, 6.72, 8.25, 3);
  vb(24.15, 25.75, 6.72, 8.25, 3);
  vb(26.85, 28.35, 6.72, 8.25, 3);
  vb(20.1, 21.55, 4.33, 5.85, 3);
  vb(22.2, 23.65, 4.33, 5.85, 3);
  vb(24.5, 25.4, 4.33, 5.85, 2);

  // horizontal sign: Pintuco + Drywall
  caja(20.3, 24.1, 3.12, 4.08, F - 0.2, F, 'liso', NAVY);
  aviso('frente', 20.4, 22.05, 3.42, 3.98, F - 0.22, 'Pintuco', {fondo: NAVY, tinta: 0xffffff});
  aviso('frente', 20.5, 22.0, 3.22, 3.4, F - 0.22, 'el color de la calidad', {fondo: NAVY, tinta: 0xdadcf0});
  pano('frente', 20.3, 24.1, 3.12, 3.18, F - 0.215, 'liso', 0xf0cc2e);
  pano('frente', 22.3, 24.05, 3.22, 4.02, F - 0.21, 'liso', 0xe9ecec);
  aviso('frente', 22.35, 23.95, 3.64, 4.0, F - 0.22, 'DRYWALL', {fondo: 0xe9ecec, tinta: 0x15171c});
  aviso('frente', 22.35, 23.45, 3.3, 3.6, F - 0.22, 'Superboard', {fondo: 0x2f6d4e, tinta: 0xffffff});
  mamut(23.78, 3.48, 0.32, F - 0.225);
  aviso('frente', 24.3, 26.0, 3.5, 4.1, F - 0.02, 'SKUNK', {fondo: LAD, tinta: 0x6b6f96});

  // large two-part sign: Pintuco / Ferreteria Mamut
  caja(26.1, 29.5, 3.0, 5.9, F - 0.18, F, 'liso', NAVY);
  pano('frente', 27.85, 29.48, 3.35, 5.86, F - 0.19, 'liso', 0xdfe1e2);
  pano('frente', 26.1, 29.5, 3.0, 3.3, F - 0.19, 'liso', 0xf0cc2e);
  aviso('frente', 26.2, 27.75, 4.3, 4.85, F - 0.2, 'Pintuco', {fondo: NAVY, tinta: 0xffffff});
  aviso('frente', 26.25, 27.7, 4.08, 4.27, F - 0.2, 'el color de la calidad', {fondo: NAVY, tinta: 0xdadcf0});
  const tonos = [0xe9c52d, 0xe5762a, 0xc92f4b, 0x4a8fd0];
  for (let i = 0; i < 4; i++){
    const y = 4.9 + i * 0.07;
    cuad([26.3, y, F - 0.2], [27.2, y + 0.07, F - 0.2], [27.2, y + 0.14, F - 0.2], [26.3, y + 0.07, F - 0.2], 'liso', tonos[i]);
    cuad([27.2, y + 0.07, F - 0.2], [27.75, y - 0.18, F - 0.2], [27.75, y - 0.11, F - 0.2], [27.2, y + 0.14, F - 0.2], 'liso', tonos[i]);
  }
  mamut(28.75, 5.32, 0.72, F - 0.2);
  aviso('frente', 27.95, 29.4, 4.4, 4.78, F - 0.2, 'Ferreteria', {fondo: 0xdfe1e2, tinta: 0x23264f});
  aviso('frente', 27.95, 29.4, 3.95, 4.38, F - 0.2, 'MAMUT', {fondo: 0xdfe1e2, tinta: 0xc4262e});
  aviso('frente', 27.95, 29.4, 3.62, 3.82, F - 0.2, 'el proveedor del constructor', {fondo: 0xdfe1e2, tinta: 0x23264f});

  // ground floor
  caja(19.3, 20.1, 0, 3.0, G, 2.3, 'concreto', 0x8f8c86);
  caja(20.1, 23.6, 0, 3.0, G, 2.3, 'ladrillo', LADR);
  caja(23.6, 26.0, 0, 3.0, G, 2.3, 'ladrillo', LADR);
  caja(26.0, 29.2, 2.7, 3.0, G, 2.3, 'liso', 0xd9ae2c);
  caja(29.2, 29.5, 0, 3.0, G, 2.3, 'liso', BLA);
  pano('frente', 26.0, 29.2, 0, 2.7, 2.28, 'liso', 0x23211f);
  caja(19.4, 26.0, 0, 0.12, 0.75, G, 'concreto', 0xb3aa98);
  // yellow gridded shop windows and blue door
  ventana('frente', 20.15, 21.7, 0.95, 2.85, G, {vidrio: 0x39434a, marco: AMA, nx: 6, ny: 6});
  ventana('frente', 21.8, 22.6, 0.95, 2.85, G, {vidrio: 0x39434a, marco: AMA, nx: 3, ny: 6});
  ventana('frente', 22.7, 23.55, 0.95, 2.85, G, {vidrio: 0x39434a, marco: AMA, nx: 3, ny: 6});
  pano('frente', 21.8, 22.6, 0.12, 0.93, G - 0.02, 'liso', 0x24428f);
  // black metal door
  caja(24.6, 25.55, 0.12, 2.6, G - 0.05, G, 'metal', 0x25262a);
  for (let i = 0; i < 4; i++) pano('frente', 24.68 + i * 0.21, 24.84 + i * 0.21, 0.3, 2.45, G - 0.06, 'metal', 0x3a3c41);
  aviso('frente', 23.75, 24.4, 1.7, 2.2, G - 0.02, 'MAMUT', {fondo: LADR, tinta: 0x23264f});
  // hardware store bay: yellow frame and shelves
  caja(26.0, 26.12, 0, 2.7, G - 0.04, G + 0.1, 'metal', AMA);
  for (let i = 0; i < 4; i++){
    caja(26.2, 27.3, 0.4 + i * 0.55, 0.46 + i * 0.55, 1.95, 2.3, 'metal', 0xb99a3a);
    for (let j = 0; j < 4; j++){
      caja(26.25 + j * 0.26, 26.45 + j * 0.26, 0.46 + i * 0.55, 0.76 + i * 0.55, 2.0, 2.3, 'liso', (i + j) % 3 === 0 ? 0x2f58b0 : ((i + j) % 3 === 1 ? 0xd8d8d2 : 0xc98a2b));
    }
  }
  caja(27.5, 28.0, 0, 1.5, 1.9, 2.3, 'liso', 0xb9b6b0);
  caja(28.1, 28.6, 0, 1.6, 1.9, 2.3, 'liso', 0x9d8f86);

  // party walls: concrete columns and beams, sides and back
  pano('der', F, 1.42, 3.4, 8.55, 29.51, 'concreto', 0x9c9485);
  pano('der', 2.35, 2.57, 3.4, 8.7, 29.51, 'concreto', 0x9c9485);
  pano('der', F, 3.2, 5.92, 6.2, 29.515, 'concreto', 0x9c9485);
  pano('izq', F, 1.36, 6.3, 8.55, 19.29, 'concreto', 0x9c9485);
  pano('izq', 2.35, 2.57, 6.3, 8.7, 19.29, 'concreto', 0x9c9485);
  for (let i = 0; i < 4; i++) pano('fondo', 19.6 + i * 3.2, 19.85 + i * 3.2, 0, 8.7, 3.21, 'concreto', 0x9c9485);
  pano('fondo', 19.6, 29.5, 5.92, 6.2, 3.215, 'concreto', 0x9c9485);
  pano('fondo', 19.6, 29.5, 2.95, 3.2, 3.215, 'concreto', 0x9c9485);
  // satellite dish on the cornice
  caja(28.0, 28.05, 9.0, 9.25, 1.1, 1.15, 'metal', 0x8c8f90);
  disco(28.02, 9.25, 0.28, 0.18, 1.08, 0xc9cbca);

  // ================= 3. INDUSTRIAS CRUZ (x 29.5 - 36.4) =================
  const C = 1.33;
  caja(29.5, 36.4, 0, 3.4, 2.5, 3.7, 'liso', 0xd4d4cf);
  const mc = (a, b, y0, y1) => caja(a, b, y0, y1, C, 2.5, 'liso', 0xdcdcd8);
  mc(29.5, 30.6, 0, 3.4);
  mc(32.75, 33.3, 0, 3.4);
  mc(36.1, 36.4, 0, 3.4);
  mc(30.6, 32.75, 2.45, 3.4);
  mc(33.3, 36.1, 2.45, 3.4);
  pano('frente', 30.6, 32.75, 0, 2.45, 2.48, 'liso', 0x24272a);
  pano('frente', 33.3, 36.1, 0, 2.45, 2.48, 'liso', 0x1c1d20);
  pano('frente', 32.75, 33.3, 0, 1.2, C - 0.01, 'liso', ROJO);
  pano('frente', 36.1, 36.4, 0, 1.2, C - 0.01, 'liso', ROJO);
  pano('frente', 30.45, 30.6, 0, 1.2, C - 0.01, 'liso', ROJO);
  // rolled shutters
  const vanos = [[30.6, 32.75], [33.3, 36.1]];
  for (let k = 0; k < 2; k++){
    const a = vanos[k][0], b = vanos[k][1];
    for (let i = 0; i < 4; i++) pano('frente', a, b, 2.62 + i * 0.09, 2.68 + i * 0.09, C - 0.015, 'metal', 0xb4b7b6);
    caja(a, b, 2.32, 2.54, C - 0.05, C + 0.05, 'metal', ROJO);
  }
  // cabinets and glass display inside the bays
  caja(30.8, 31.5, 0, 1.8, 2.1, 2.5, 'metal', 0x7f8f95);
  caja(31.65, 32.3, 0, 1.9, 2.1, 2.5, 'metal', 0x8d9ba0);
  caja(34.6, 35.5, 0, 1.4, 1.9, 2.5, 'vidrio', 0x8fa0a4);
  caja(35.6, 36.08, 0, 1.9, 1.7, 2.5, 'liso', 0x2c4fa8);
  // clay-tile canopy with brackets
  cuad([29.6, 3.32, C], [37.5, 3.32, C], [37.5, 2.98, 0.45], [29.6, 2.98, 0.45], 'liso', 0x8e4334);
  for (let i = 0; i < 32; i++){
    const x = 29.65 + i * 0.245;
    cuad([x, 3.36, C], [x + 0.12, 3.36, C], [x + 0.12, 3.02, 0.43], [x, 3.02, 0.43], 'liso', i % 3 ? 0xa9553f : 0xb8674d);
  }
  caja(29.6, 37.5, 2.91, 2.99, 0.45, 0.51, 'metal', 0x4a2a26);
  for (let i = 0; i < 4; i++){
    const x = 29.9 + i * 2.1;
    cuad([x, 2.5, C], [x, 2.6, C], [x, 2.98, 0.48], [x, 2.9, 0.48], 'metal', 0x33292a);
    caja(x - 0.02, x + 0.02, 2.88, 2.94, 0.48, C, 'metal', 0x33292a);
  }
  // main sign
  caja(29.55, 36.0, 3.38, 4.95, C, C + 0.14, 'liso', 0xd6d9d9);
  const zs = C - 0.01;
  cuad([29.75, 3.55, zs], [33.0, 3.55, zs], [33.35, 4.78, zs], [30.1, 4.78, zs], 'liso', ROJO);
  cuad([29.81, 3.6, zs - 0.006], [32.96, 3.6, zs - 0.006], [33.28, 4.73, zs - 0.006], [30.14, 4.73, zs - 0.006], 'liso', 0xd6d9d9);
  aviso('frente', 30.75, 32.6, 4.3, 4.62, zs - 0.012, 'INDUSTRIAS', {fondo: 0xd6d9d9, tinta: ROJO});
  aviso('frente', 30.2, 32.85, 3.66, 4.28, zs - 0.012, 'CRUZ JJ', {fondo: 0xd6d9d9, tinta: 0xc4202a});
  aviso('frente', 33.5, 35.85, 4.22, 4.62, zs, 'TEL 526 4672', {fondo: 0xd6d9d9, tinta: 0x3a3c40});
  aviso('frente', 33.2, 35.9, 3.7, 4.1, zs, 'CEL 315 210 1738', {fondo: 0xd6d9d9, tinta: 0x3a3c40});
  // roof and raw brick rear wall
  techo(29.5, 36.4, 1.47, 3.5, 3.42, 'metal', 0x82817c);
  for (let i = 0; i < 13; i++) techo(29.7 + i * 0.52, 29.82 + i * 0.52, 1.47, 3.5, 3.44, 'metal', 0x696863);
  caja(29.5, 39.4, 3.4, 5.2, 3.5, 3.7, 'ladrillo', 0xb58a5e);
  for (let i = 0; i < 4; i++) pano('frente', 30.4 + i * 2.8, 30.62 + i * 2.8, 3.42, 5.2, 3.49, 'concreto', 0x9c9485);

  // ================= 4. EL NORTE (x 36.4 - 39.4) =================
  const N = 1.4;
  caja(36.4, 39.4, 0, 4.5, N, 3.7, 'liso', 0xd9a92b);
  techo(36.4, 39.4, N, 3.5, 4.52, 'metal', 0x7d7b75);
  pano('frente', 36.4, 39.4, 0, 0.3, N - 0.01, 'liso', 0xc4951f);
  // sign box
  caja(36.5, 39.4, 3.5, 4.5, N - 0.35, N, 'liso', 0xc9b52c);
  pano('frente', 36.55, 39.35, 3.72, 4.45, N - 0.36, 'liso', 0x1d1c17);
  aviso('frente', 36.6, 37.95, 4.18, 4.42, N - 0.37, 'CAMPO DE TEJO', {fondo: 0x1d1c17, tinta: 0xe9d23a});
  aviso('frente', 36.6, 38.0, 3.76, 4.16, N - 0.37, 'EL NORTE', {fondo: 0x1d1c17, tinta: 0xf2e04a});
  disco(38.4, 4.16, 0.42, 0.24, N - 0.37, 0xe9e9e4);
  aviso('frente', 38.1, 38.7, 4.05, 4.27, N - 0.38, '$2.300', {fondo: 0xe9e9e4, tinta: 0x17171a});
  cuad([38.8, 3.8, N - 0.37], [39.1, 3.76, N - 0.37], [39.3, 4.36, N - 0.37], [39.0, 4.4, N - 0.37], 'liso', 0xc67a25);
  // green doorway and barred gate
  caja(36.55, 37.6, 0, 2.3, N - 0.04, N, 'metal', 0x1f4a2c);
  pano('frente', 36.7, 37.55, 0, 2.2, N - 0.05, 'liso', 0x121a15);
  pano('frente', 37.7, 38.7, 0.35, 2.3, N - 0.015, 'liso', 0x2a2719);
  for (let i = 0; i < 9; i++) caja(37.7 + i * 0.12, 37.73 + i * 0.12, 0.3, 2.35, N - 0.05, N, 'metal', 0xc9a02a);
  caja(37.68, 38.72, 2.3, 2.36, N - 0.06, N, 'metal', 0xc9a02a);
  caja(37.68, 38.72, 0.3, 0.36, N - 0.06, N, 'metal', 0xc9a02a);
  // card suits
  const zc = N - 0.07;
  cuad([37.05, 2.38, zc + 0.05], [37.28, 2.64, zc + 0.05], [37.05, 2.9, zc + 0.05], [36.82, 2.64, zc + 0.05], 'liso', NEGRO);
  disco(38.05, 2.72, 0.2, 0.17, zc + 0.05, NEGRO);
  disco(38.38, 2.72, 0.2, 0.17, zc + 0.05, NEGRO);
  cuad([37.87, 2.78, zc + 0.045], [38.56, 2.78, zc + 0.045], [38.24, 3.2, zc + 0.045], [38.19, 3.2, zc + 0.045], 'liso', NEGRO);
  pano('frente', 38.17, 38.27, 2.4, 2.75, zc + 0.045, 'liso', NEGRO);
  disco(38.04, 1.3, 0.19, 0.18, zc, NEGRO);
  disco(38.4, 1.3, 0.19, 0.18, zc, NEGRO);
  disco(38.22, 1.58, 0.19, 0.18, zc - 0.005, NEGRO);
  pano('frente', 38.17, 38.27, 0.95, 1.45, zc - 0.005, 'liso', NEGRO);
  aviso('frente', 38.78, 39.36, 1.9, 2.4, N - 0.02, 'SUR', {fondo: 0xd9a92b, tinta: 0x3a5fb5});

  // ================= REAR FACADES =================
  const vf = {vidrio: VID, marco: 0x6b665e, nx: 2};
  for (let i = 0; i < 5; i++) ventana('fondo', 1.8 + i * 3.6, 3.1 + i * 3.6, 4.6, 5.7, 5.7, {...vf, saliente: 0.03});
  pano('fondo', 0.5, 19.3, 0, 3.4, 5.705, 'concreto', 0x9b968c);
}
