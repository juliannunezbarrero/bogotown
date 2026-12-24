export const medidas = { ancho: 23.6, fondo: 21.3, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x96543f, BR2 = 0x8a4c3a, MAD = 0x2f211c, BLANCO = 0xc9c9c4, NEGRO = 0x1b1b1d;
  const CLARO = 0x98a3a5, MEDIO = 0x6f7a7d, OSC = 0x353e42, TECHO = 0x6c6a66;

  // ---------- helpers: window with thin pale lintel and sill ----------
  function vf(a0, a1, y0, y1, p, o){
    ventana('frente', a0, a1, y0, y1, p, o);
    caja(a0 - 0.08, a1 + 0.08, y1, y1 + 0.09, p - 0.16, p + 0.02, 'concreto', BLANCO);
    caja(a0 - 0.04, a1 + 0.04, y0 - 0.07, y0, p - 0.1, p + 0.02, 'liso', MAD);
  }
  function vd(a0, a1, y0, y1, p, o){
    ventana('der', a0, a1, y0, y1, p, o);
    caja(p - 0.02, p + 0.14, y1, y1 + 0.09, a0 - 0.08, a1 + 0.08, 'concreto', BLANCO);
    caja(p - 0.02, p + 0.09, y0 - 0.07, y0, a0 - 0.04, a1 + 0.04, 'liso', MAD);
  }

  // ---------- MASSING ----------
  // corner volume
  caja(5.3, 23.1, 0, 3.4, 0.5, 10.5, 'ladrillo', BR2);
  caja(5.3, 23.1, 3.4, 12.05, 0, 10.5, 'ladrillo', BR);
  caja(5.8, 22.7, 12.05, 13.75, 0.3, 10.5, 'ladrillo', BR);
  caja(5.3, 5.8, 12.05, 14.3, 0, 10.5, 'ladrillo', BR);
  caja(22.7, 23.1, 12.05, 14.3, 0, 10.5, 'ladrillo', BR);
  caja(5.8, 22.7, 13.75, 14.0, -0.12, 10.5, 'concreto', BLANCO);
  techo(5.82, 22.68, 0.15, 10.5, 14.02, 'concreto', TECHO);
  // link behind the side notch
  caja(5.3, 18.4, 0, 14.0, 10.5, 13.0, 'ladrillo', BR2);
  techo(5.4, 18.3, 10.5, 13.0, 14.02, 'concreto', TECHO);
  // rear volume
  caja(5.3, 23.1, 0, 14.3, 13.0, 21.2, 'ladrillo', BR);
  techo(5.6, 22.8, 13.3, 20.9, 14.32, 'concreto', TECHO);
  caja(5.3, 23.1, 14.3, 14.6, 13.0, 13.25, 'ladrillo', BR);
  caja(22.85, 23.1, 14.3, 14.6, 13.25, 20.95, 'ladrillo', BR);
  caja(5.3, 23.1, 14.3, 14.6, 20.95, 21.2, 'ladrillo', BR);
  // recessed left wing
  caja(0, 5.3, 0, 13.9, 5.5, 21.2, 'ladrillo', BR2);
  caja(0, 5.3, 13.9, 14.08, 5.32, 21.2, 'concreto', BLANCO);
  techo(0.1, 5.2, 5.6, 21.1, 14.1, 'concreto', TECHO);
  // rooftop brick huts
  caja(14.6, 18.2, 14.0, 15.5, 9.2, 13.6, 'ladrillo', BR2);
  caja(14.5, 18.3, 15.5, 15.6, 9.1, 13.7, 'concreto', 0x8c8882);
  caja(1.2, 4.4, 14.08, 15.4, 8.5, 12, 'ladrillo', BR);
  caja(1.1, 4.5, 15.4, 15.5, 8.4, 12.1, 'concreto', 0x8c8882);

  // ---------- MAIN FACADE: strip windows, 2nd and 5th storeys ----------
  function banda(x0, x1, y0, y1, p, col){
    const m = (x1 - x0) / 4;
    for (let i = 0; i < 4; i++){
      const a = x0 + i * m;
      const g = m * 0.395;
      ventana('frente', a, a + g, y0, y1, p, {vidrio: col, marco: MAD});
      ventana('frente', a + g, a + 2 * g, y0, y1, p, {vidrio: i === 2 ? 0xaaa9a4 : col, marco: MAD});
      ventana('frente', a + 2 * g, a + 2 * g + m * 0.155, y0, y1, p, {vidrio: MEDIO, marco: MAD, grosor: 0.11, saliente: 0.09});
      if (i < 3) caja(a + 2 * g + m * 0.155, a + m, y0, y1, p - 0.05, p + 0.02, 'liso', MAD);
    }
  }
  banda(5.85, 22.8, 4.5, 6.1, 0, 0xa3adae);
  caja(5.75, 22.9, 6.1, 6.22, -0.22, 0.02, 'concreto', BLANCO);
  caja(5.8, 22.85, 4.42, 4.5, -0.12, 0.02, 'liso', MAD);
  banda(5.83, 22.75, 12.17, 13.6, 0.3, CLARO);
  caja(5.8, 22.7, 12.05, 12.14, -0.07, 0.3, 'liso', 0x55443b);

  // 3rd and 4th storeys: four windows each, three lights
  for (let i = 0; i < 4; i++){
    const c = 7.5 + i * 4.35;
    for (let j = 0; j < 2; j++){
      const y = 7.3 + j * 2.65;
      const col = (i + j) % 3 === 0 ? 0x828c8d : (i === 1 && j === 1 ? OSC : MEDIO);
      ventana('frente', c - 1.03, c - 0.47, y, y + 1.27, 0, {vidrio: col, marco: MAD, grosor: 0.09});
      ventana('frente', c - 0.47, c + 1.03, y, y + 1.27, 0, {vidrio: col, marco: MAD, nx: 2, ny: 1});
      caja(c - 1.12, c + 1.12, y + 1.27, y + 1.37, -0.18, 0.02, 'concreto', BLANCO);
      caja(c - 1.07, c + 1.07, y - 0.08, y, -0.1, 0.02, 'liso', MAD);
    }
  }

  // ---------- MAIN FACADE: ground floor shops ----------
  const pil = [[5.3, 5.55], [9.95, 10.15], [14.4, 14.65], [19.4, 19.65]];
  for (const q of pil) caja(q[0], q[1], 0, 3.4, 0, 0.5, 'ladrillo', BR2);
  caja(22.9, 23.1, 0, 3.4, 0, 0.5, 'liso', NEGRO);
  caja(5.3, 23.1, 3.36, 3.46, -0.08, 0.02, 'liso', 0x3a2c27);

  // Shop 1: Todo para Todo / Su Red
  caja(5.55, 9.95, 2.6, 3.36, 0.02, 0.5, 'liso', 0xa3202b);
  aviso('frente', 5.6, 8.5, 2.64, 3.32, 0, 'TODO PARA TODO', {fondo: 0xa8202c, tinta: 0xffffff});
  aviso('frente', 8.5, 9.9, 2.64, 3.32, 0, 'SU RED', {fondo: 0x23407f, tinta: 0xffffff});
  caja(5.55, 9.95, 2.46, 2.6, 0.1, 0.5, 'metal', 0xb9babb);
  ventana('frente', 5.6, 7.75, 0.95, 2.44, 0.5, {vidrio: 0x5b7484, marco: 0xb0b2b2, nx: 3, ny: 1});
  pano('frente', 5.6, 7.75, 0, 0.93, 0.48, 'liso', 0x3e5c86);
  pano('frente', 7.8, 8.0, 0, 2.44, 0.47, 'liso', 0xd8dadb);
  ventana('frente', 8.05, 9.65, 0, 2.44, 0.5, {vidrio: 0x3c3a34, marco: 0x77736a});
  pano('frente', 9.67, 9.94, 0, 2.44, 0.46, 'liso', 0xc6a04c);

  // Shop 2: Taqueria Popular
  caja(10.15, 14.4, 2.55, 3.36, 0.0, 0.5, 'metal', 0x77716c);
  for (let i = 0; i < 17; i++) caja(10.2 + i * 0.247, 10.26 + i * 0.247, 2.57, 3.34, -0.04, 0.0, 'metal', i % 3 ? 0x8d8883 : 0x6b4a3c);
  aviso('frente', 10.75, 14.3, 2.7, 3.06, -0.06, 'TAQUERIA POPULAR', {fondo: 0x4e4541, tinta: 0xf0382c});
  ventana('frente', 10.2, 12.75, 0.85, 2.5, 0.5, {vidrio: 0x24292b, marco: NEGRO, nx: 3, ny: 2});
  caja(10.15, 12.8, 0, 0.84, 0.36, 0.5, 'liso', 0x26201e);
  caja(12.8, 12.98, 0, 2.55, 0.3, 0.5, 'liso', 0xa34e2c);
  ventana('frente', 13.0, 14.2, 0, 2.5, 0.5, {vidrio: 0x1d2020, marco: 0x8b4327});
  caja(14.22, 14.4, 0, 2.55, 0.3, 0.5, 'liso', 0xa34e2c);

  // Shop 3: dark front with white lattice
  caja(14.65, 19.4, 2.6, 3.36, 0.02, 0.5, 'liso', 0x24332d);
  pano('frente', 14.75, 19.3, 2.72, 3.24, 0, 'liso', 0x304a3d);
  ventana('frente', 14.7, 16.6, 0, 2.55, 0.5, {vidrio: 0x2a3130, marco: 0xc4c5c0});
  for (let i = 1; i < 8; i++) caja(14.7 + i * 0.237, 14.73 + i * 0.237, 0.05, 2.5, 0.4, 0.5, 'metal', 0xcfd0cb);
  for (let j = 1; j < 9; j++) caja(14.75, 16.55, j * 0.28, j * 0.28 + 0.03, 0.39, 0.5, 'metal', 0xcfd0cb);
  ventana('frente', 16.7, 19.35, 0.5, 2.55, 0.5, {vidrio: OSC, marco: NEGRO, nx: 3, ny: 1});
  pano('frente', 16.7, 19.35, 0, 0.48, 0.48, 'liso', 0x2a2a2a);

  // Shop 4: corner shop, glazing turns the corner
  caja(19.65, 22.9, 2.75, 3.36, 0.02, 0.5, 'liso', 0xa9b3a8);
  pano('frente', 19.7, 22.85, 2.75, 2.88, 0, 'liso', 0x3b5c48);
  ventana('frente', 19.7, 21.3, 0.4, 2.7, 0.5, {vidrio: 0x46545a, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 21.35, 22.85, 0, 2.7, 0.5, {vidrio: 0x3a474c, marco: NEGRO, nx: 2, ny: 1});
  pano('frente', 19.7, 21.3, 0, 0.38, 0.48, 'liso', 0x3a3633);
  ventana('der', 0.55, 1.85, 0.4, 2.7, 23.1, {vidrio: 0x46545a, marco: NEGRO, nx: 2, ny: 1});
  caja(23.08, 23.4, 3.0, 3.25, 0, 2.05, 'liso', NEGRO);
  caja(23.08, 23.4, 0, 3.0, 1.88, 2.05, 'liso', NEGRO);

  // barber pole on the pier
  caja(5.34, 5.5, 1.3, 2.5, -0.16, 0.02, 'liso', 0xe6e6e6);
  for (let i = 0; i < 4; i++) caja(5.33, 5.51, 1.38 + i * 0.28, 1.5 + i * 0.28, -0.17, 0, 'liso', i % 2 ? 0xb3262c : 0x2a4c94);

  // ---------- LEFT WING: King's Men shop ----------
  caja(0, 5.3, 0, 3.4, 0.35, 5.5, 'liso', 0x232224);
  cuad([0, 3.52, 0.12], [5.3, 3.52, 0.12], [5.3, 4.25, 5.5], [0, 4.25, 5.5], 'metal', 0x2c2d30);
  cuad([0, 3.4, 0.35], [0, 3.4, 5.5], [0, 4.25, 5.5], [0, 3.52, 0.35], 'ladrillo', BR2);
  caja(0, 5.3, 3.3, 3.52, 0.1, 0.4, 'metal', 0x3a3b3e);
  caja(0.05, 5.25, 2.65, 3.25, -0.12, 0.36, 'liso', 0x201f20);
  for (let i = 0; i < 4; i++){
    pano('frente', 0.1 + i * 0.32, 0.26 + i * 0.32, 2.65, 3.25, -0.135, 'liso', 0xd8d2c2);
    pano('frente', 4.05 + i * 0.32, 4.21 + i * 0.32, 2.65, 3.25, -0.135, 'liso', 0xd8d2c2);
  }
  aviso('frente', 1.4, 3.9, 2.67, 3.23, -0.14, "KING'S MEN", {fondo: 0xd8d2c2, tinta: 0x1a1a1a});
  ventana('frente', 0.15, 2.45, 0.25, 2.6, 0.35, {vidrio: 0x17191b, marco: NEGRO, nx: 2, ny: 1});
  ventana('frente', 2.5, 3.5, 0, 2.6, 0.35, {vidrio: 0x24282a, marco: 0x101011, nx: 2, ny: 1});
  ventana('frente', 3.55, 5.15, 0.25, 2.6, 0.35, {vidrio: 0x17191b, marco: NEGRO});
  aviso('frente', 0.3, 1.15, 1.45, 1.95, 0.27, "KING'S MEN", {fondo: 0x17191b, tinta: 0xe8e8e8});
  aviso('frente', 3.7, 5.0, 1.45, 2.0, 0.27, "KING'S MEN", {fondo: 0x17191b, tinta: 0xe8e8e8});
  aviso('frente', 3.95, 4.75, 1.15, 1.4, 0.27, 'BARBER SHOP', {fondo: 0x17191b, tinta: 0xe8e8e8});
  // white barber-chair decal
  pano('frente', 1.5, 2.05, 1.3, 1.95, 0.27, 'liso', 0xb9c4c2);
  pano('frente', 1.35, 2.2, 1.0, 1.25, 0.27, 'liso', 0xb9c4c2);
  pano('frente', 1.7, 1.85, 0.65, 1.0, 0.27, 'liso', 0xb9c4c2);
  pano('frente', 1.45, 2.1, 0.55, 0.65, 0.27, 'liso', 0xb9c4c2);

  // upper storeys of the recessed wing
  ventana('frente', 0.15, 5.15, 5.2, 6.25, 5.5, {vidrio: MEDIO, marco: MAD, nx: 6, ny: 1});
  caja(0.05, 5.25, 6.25, 6.36, 5.32, 5.52, 'concreto', BLANCO);
  for (let i = 0; i <= 24; i++) caja(0.17 + i * 0.205, 0.19 + i * 0.205, 5.2, 6.25, 5.38, 5.4, 'metal', NEGRO);
  caja(0.1, 5.2, 5.16, 5.2, 5.36, 5.52, 'metal', NEGRO);
  caja(0.1, 5.2, 5.7, 5.73, 5.37, 5.5, 'metal', NEGRO);
  for (let j = 0; j < 2; j++){
    vf(1.0, 3.75, 7.5 + j * 2.6, 8.7 + j * 2.6, 5.5, {vidrio: j ? OSC : MEDIO, marco: MAD, nx: 3, ny: 1});
  }
  ventana('frente', 0.15, 5.15, 12.8, 13.65, 5.5, {vidrio: OSC, marco: 0xb5b4ae, nx: 7, ny: 1});

  // side wall over the recess: drainpipe
  caja(5.2, 5.31, 3.7, 14.0, 1.4, 1.51, 'metal', NEGRO);
  caja(5.15, 5.31, 13.8, 14.1, 1.33, 1.58, 'metal', NEGRO);

  // ---------- SIDE STREET: corner volume ----------
  ventana('der', 5.3, 9.5, 12.65, 13.5, 23.1, {vidrio: OSC, marco: BLANCO, grosor: 0.1, nx: 5, ny: 1});
  for (let i = 1; i < 5; i++) caja(23.08, 23.2, 12.65, 13.5, 5.24 + i * 0.84, 5.36 + i * 0.84, 'concreto', BLANCO);
  caja(23.08, 23.26, 13.5, 13.6, 5.2, 9.6, 'concreto', BLANCO);
  caja(23.08, 23.26, 12.55, 12.65, 5.2, 9.6, 'concreto', BLANCO);
  for (let j = 0; j < 2; j++){
    const y = 7.3 + j * 2.65;
    vd(5.3, 6.05, y, y + 1.27, 23.1, {vidrio: OSC, marco: MAD});
    vd(7.4, 9.5, y, y + 1.3, 23.1, {vidrio: j ? CLARO : OSC, marco: MAD, nx: 3, ny: 1});
  }
  vd(7.9, 9.5, 4.9, 5.9, 23.1, {vidrio: CLARO, marco: MAD, nx: 2, ny: 1});
  caja(23.08, 23.2, 0, 13.9, 10.2, 10.31, 'metal', NEGRO);

  // ---------- SIDE NOTCH: residential entrance ----------
  ventana('der', 11.0, 12.5, 0, 2.4, 18.4, {vidrio: 0x23282a, marco: NEGRO, nx: 2, ny: 1});
  caja(18.38, 19.5, 2.55, 2.72, 10.5, 13.0, 'concreto', BLANCO);
  for (let j = 0; j < 4; j++) vd(11.1, 12.4, 4.7 + j * 2.6, 5.9 + j * 2.6, 18.4, {vidrio: MEDIO, marco: MAD, nx: 2, ny: 1});
  // entrance gate closing the notch
  baranda('der', 10.5, 13.0, 0, 23.0, {alto: 2.0, color: NEGRO, cada: 0.2});

  // ---------- SIDE STREET: rear volume with projecting bays ----------
  for (let j = 0; j < 4; j++){
    const y = 4.75 + j * 2.6;
    caja(23.08, 23.45, y - 0.12, y + 1.6, 13.35, 17.0, 'liso', MAD);
    ventana('der', 13.42, 16.93, y, y + 1.5, 23.45, {vidrio: j % 2 ? CLARO : 0x828c8d, marco: MAD, nx: 3, ny: 1});
    ventana('frente', 23.12, 23.43, y, y + 1.5, 13.35, {vidrio: MEDIO, marco: MAD, grosor: 0.04});
    caja(23.08, 23.58, y + 1.6, y + 1.7, 13.25, 17.1, 'concreto', BLANCO);
    caja(23.08, 23.54, y - 0.2, y - 0.12, 13.28, 17.07, 'concreto', 0xa7a39b);
    vd(18.3, 19.7, y + 0.1, y + 1.4, 23.1, {vidrio: j % 2 ? OSC : MEDIO, marco: MAD, nx: 2, ny: 1});
  }
  vd(13.8, 16.5, 1.3, 2.7, 23.1, {vidrio: OSC, marco: MAD, nx: 3, ny: 1});
  ventana('der', 18.2, 19.8, 0, 2.4, 23.1, {vidrio: 0x2a2f30, marco: NEGRO, nx: 2, ny: 1});
  caja(23.08, 23.55, 2.5, 2.64, 18.0, 20.0, 'concreto', BLANCO);

  // ---------- BACK (inferred) ----------
  for (let j = 0; j < 5; j++){
    const y = j === 0 ? 1.1 : 4.7 + (j - 1) * 2.6;
    for (let i = 0; i < 5; i++){
      const c = 2.6 + i * 4.5;
      ventana('fondo', c - 1.0, c + 1.0, y, y + 1.3, 21.2, {vidrio: (i + j) % 2 ? MEDIO : OSC, marco: MAD, nx: 3, ny: 1});
      caja(c - 1.08, c + 1.08, y + 1.3, y + 1.39, 21.18, 21.29, 'concreto', BLANCO);
    }
  }
}
