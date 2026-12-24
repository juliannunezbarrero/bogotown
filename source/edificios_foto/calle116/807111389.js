export const medidas = { ancho: 18, fondo: 26.5, alto: 21.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x99654f, BR2 = 0x7f5140, BR3 = 0x8d5b48, CON = 0x99938a, MAR = 0x37322e;
  const NEG = 0x1c1d1f, CLARO = 0xb9c1c2, GRIS = 0x8d989c, OSC = 0x454d54;
  const R = 0.7;            // recessed wall plane
  const S0 = 4.2, P = 2.6;  // first sill, storey pitch
  const HV = 1.45, HB = 1.15;
  const TOP = 18.9, PAR = 19.3;

  // ---------- main volumes ----------
  caja(0, 17.6, 0, TOP, R, 11.95, 'ladrillo', BR);
  caja(7.65, 17.6, 0, TOP, 11.95, 16.65, 'ladrillo', BR);
  caja(0.25, 17.6, 0, TOP, 16.65, 26.4, 'ladrillo', BR);
  // central bay, flush with the projecting bands
  caja(5.5, 13.1, 3.05, 16.1, 0, R, 'ladrillo', BR);

  // ---------- helpers ----------
  const win = (a0, a1, y0, y1, p, vidrio, divs) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: vidrio, marco: MAR, grosor: 0.06, saliente: 0.05});
    for (const d of divs) {
      const x = a0 + (a1 - a0) * d;
      caja(x - 0.03, x + 0.03, y0 + 0.03, y1 - 0.03, p - 0.05, p, 'metal', MAR);
    }
  };
  const sofito = (x0, x1, y, z0, z1) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'concreto', CON);

  // ---------- projecting brick bands ----------
  for (let i = 0; i < 5; i++) {
    const s = S0 + i * P, b = s - HB;
    const xl = i === 0 ? 0.8 : 1.2;
    caja(xl, 5.5, b, s, 0, R, 'ladrillo', BR);
    caja(13.1, 18, b, s, 0, 1.2, 'ladrillo', BR);
    if (i > 0) {
      sofito(xl, 5.5, b - 0.01, 0, R);
      sofito(13.1, 18, b - 0.01, 0, R);
      sofito(17.6, 18, b - 0.01, R, 1.2);
    }
    // soldier courses at the band edges
    pano('frente', xl, 5.5, s - 0.12, s, -0.012, 'ladrillo', BR2);
    pano('frente', 13.1, 18, s - 0.12, s, -0.012, 'ladrillo', BR2);
    // small drain outlets
    for (const x of [2.1, 4.0, 14.6, 16.4])
      caja(x, x + 0.11, b + 0.68, b + 0.77, -0.07, 0, 'liso', 0x4a332b);
  }
  // full-width top storey, projecting over the blank left strip
  const s5 = S0 + 5 * P;
  caja(0, 18, s5 - HB, PAR, 0, 1.2, 'ladrillo', BR);
  sofito(0, 5.5, s5 - HB - 0.01, 0, R);
  sofito(13.1, 18, s5 - HB - 0.01, 0, R);
  sofito(17.6, 18, s5 - HB - 0.01, R, 1.2);
  // soffit over the shops
  sofito(0.8, 18, 3.04, 0, R);
  sofito(17.6, 18, 3.04, R, 1.2);

  // ---------- main facade windows ----------
  const vIzq = [GRIS, CLARO, OSC, CLARO, 0x7d8783, GRIS];
  const vC1  = [CLARO, 0xc5cbca, OSC, GRIS, CLARO, 0xa9b1b2];
  const vC2  = [0xc5cbca, CLARO, 0xb4bbb8, 0xc0c7c7, CLARO, CLARO];
  const vDer = [0xb0b8b2, CLARO, 0xc0c8c8, CLARO, GRIS, CLARO];
  const dIzq = [[0.15, 0.8], [0.14, 0.82], [0.8], [0.15, 0.84], [0.5], [0.5]];
  const dC1  = [[0.12, 0.87], [0.5, 0.88], [0.12, 0.88], [0.5, 0.87], [0.13, 0.87], [0.14, 0.86]];
  const dC2  = [[0.12, 0.5, 0.86], [0.13, 0.5, 0.86], [0.13, 0.86], [0.13, 0.86], [0.13, 0.87], [0.14, 0.86]];
  const dDer = [[0.07, 0.58, 0.72], [0.06, 0.6], [0.5], [0.08, 0.6, 0.8], [0.5, 0.75], [0.14, 0.5, 0.82]];
  for (let i = 0; i < 6; i++) {
    const s = S0 + i * P, h = s + HV;
    if (i < 5) {
      win(1.35, 2.7, s, h - 0.05, R, vIzq[i], i === 3 || i === 1 ? [0.35] : [0.5]);
      win(2.95, 5.42, s, h - 0.05, R, vIzq[i], dIzq[i]);
      win(13.2, 17.5, s, h - 0.05, R, vDer[i], dDer[i]);
      if (i === 1 || i === 3) caja(1.38, 1.8, s + 0.9, s + 0.95, R - 0.05, R, 'metal', MAR);
    } else {
      win(0.4, 2.85, s, h, 0, vIzq[i], [0.5, 0.85]);
      win(3.05, 5.35, s, h, 0, vIzq[i], [0.15, 0.85]);
      win(13.4, 17.6, s, h, 0, vDer[i], dDer[i]);
    }
    win(5.68, 9.12, s, h, 0, vC1[i], dC1[i]);
    win(9.32, 12.95, s, h, 0, vC2[i], dC2[i]);
    // projecting brick surrounds of the central windows
    caja(5.5, 13.1, s - 0.13, s - 0.01, -0.07, 0, 'ladrillo', BR2);
    caja(5.5, 13.1, h + 0.01, h + 0.12, -0.05, 0, 'ladrillo', BR2);
    caja(5.52, 5.64, s, h, -0.05, 0, 'ladrillo', BR3);
    caja(9.16, 9.28, s, h, -0.05, 0, 'ladrillo', BR3);
    caja(12.99, 13.1, s, h, -0.05, 0, 'ladrillo', BR3);
  }

  // building name on the lower band
  aviso('frente', 16.1, 17.1, 3.88, 4.04, -0.02, 'EDIFICIO', {fondo: BR, tinta: 0x2b211d});
  aviso('frente', 15.6, 17.6, 3.55, 3.84, -0.02, 'LA SIERRA', {fondo: BR, tinta: 0x2b211d});
  aviso('frente', 15.5, 17.8, 3.3, 3.5, -0.02, 'CALLE 118 No. 21-05', {fondo: BR, tinta: 0x2b211d});

  // ---------- ground floor ----------
  const letrero = (a0, a1, y0, y1, txt, fondo, tinta) => {
    caja(a0, a1, y0, y1, 0.56, R, 'liso', fondo);
    aviso('frente', a0, a1, y0, y1, 0.545, txt, {fondo: fondo, tinta: tinta});
  };
  const reja = (a0, a1, y0, y1, n) => {
    for (let k = 0; k <= n; k++) {
      const x = a0 + (a1 - a0 - 0.03) * k / n;
      caja(x, x + 0.03, y0, y1, 0.59, R, 'metal', NEG);
    }
    for (const t of [0.02, 0.5, 0.97]) {
      const y = y0 + (y1 - y0) * t;
      caja(a0, a1, y, y + 0.04, 0.58, R, 'metal', NEG);
    }
  };
  // brick piers
  for (const q of [[0, 0.25], [2.5, 2.75], [5.35, 5.8], [8.6, 8.85], [12.5, 12.95], [17.05, 17.6]])
    caja(q[0], q[1], 0, 3.04, 0.45, R, 'ladrillo', BR3);

  // 1: stationery / courier shop
  letrero(0.27, 2.48, 2.7, 3.02, 'SERVIENTREGA', 0x1f6b43, 0xffffff);
  letrero(0.27, 1.72, 2.3, 2.68, 'PAPELERÍA', 0xd9c53a, 0x25231c);
  ventana('frente', 0.3, 1.7, 0.35, 2.28, R, {vidrio: 0x3c4a45, marco: 0x2c4a3a, nx: 2, ny: 2});
  reja(0.3, 1.7, 0.35, 2.28, 8);
  ventana('frente', 1.78, 2.46, 0.03, 2.65, R, {vidrio: 0x22262a, marco: MAR});

  // 2: variety shop with grille
  letrero(2.77, 4.2, 2.62, 3.02, 'TODO PARA TODO', 0xb3292d, 0xffffff);
  letrero(4.2, 5.33, 2.62, 3.02, 'RECARGAS', 0x24427e, 0xffffff);
  ventana('frente', 2.8, 5.3, 0.3, 2.58, R, {vidrio: 0x46535c, marco: MAR, nx: 3, ny: 2});
  pano('frente', 2.9, 5.2, 1.45, 1.78, 0.635, 'liso', 0x9aa3a8);
  pano('frente', 4.05, 4.6, 0.65, 1.3, 0.63, 'liso', 0xb23a37);
  reja(2.8, 5.3, 0.05, 2.58, 15);

  // 3: central shop with gate
  letrero(5.82, 6.7, 2.68, 3.02, 'VARIEDADES', 0xe6e2da, 0x9c2526);
  letrero(6.7, 8.58, 2.68, 3.02, 'PAPELERÍA', 0xa52a2c, 0xffffff);
  ventana('frente', 5.85, 7.15, 0.3, 2.62, R, {vidrio: 0x353a3e, marco: MAR, nx: 2, ny: 2});
  ventana('frente', 7.22, 8.55, 0.03, 2.62, R, {vidrio: 0x23272b, marco: MAR, nx: 2});
  reja(5.85, 8.55, 0.05, 2.62, 17);

  // 4: Glamour beauty supplies
  letrero(8.87, 12.48, 2.66, 3.02, 'GLAMOUR', 0x2a2523, 0xe9e4da);
  letrero(8.87, 11.3, 2.28, 2.64, 'DISTRIBUIDORA DE BELLEZA', 0xd0418c, 0x2a1020);
  ventana('frente', 8.9, 11.28, 0.35, 2.26, R, {vidrio: 0x7d8682, marco: MAR, nx: 3});
  pano('frente', 8.98, 11.2, 0.42, 0.85, 0.635, 'liso', 0xe8e8e4);
  for (let k = 0; k < 7; k++) {
    const x = 9.12 + k * 0.29;
    pano('frente', x, x + 0.07, 0.5, 0.78, 0.625, 'liso', NEG);
    pano('frente', x + 0.07, x + 0.15, 0.66, 0.76, 0.625, 'liso', NEG);
  }
  reja(8.9, 11.28, 0.9, 2.26, 13);
  caja(11.36, 12.46, 0.05, 2.62, 0.6, R, 'liso', 0x5a2a28);
  pano('frente', 11.44, 12.38, 0.15, 2.52, 0.59, 'liso', 0xb87468);
  pano('frente', 11.74, 12.08, 1.15, 1.95, 0.58, 'liso', 0x9c2a2b);
  pano('frente', 11.76, 11.89, 0.35, 1.15, 0.58, 'liso', 0x7c2325);
  pano('frente', 11.94, 12.07, 0.35, 1.15, 0.58, 'liso', 0x7c2325);
  pano('frente', 11.82, 12.0, 1.97, 2.22, 0.58, 'liso', 0xc89478);

  // 5: hardware shop
  letrero(12.97, 15.5, 2.68, 3.02, 'CERRAJERÍA', 0x2b2a26, 0xe2cc3a);
  letrero(12.97, 13.92, 2.4, 2.66, 'DUPLICADOS', 0xe0c834, 0x23211a);
  letrero(14.0, 15.5, 2.26, 2.66, 'FERRETERÍA', 0xe0c834, 0x23211a);
  ventana('frente', 13.0, 13.9, 0.03, 2.38, R, {vidrio: 0x23272a, marco: MAR});
  ventana('frente', 14.02, 15.48, 0.3, 2.24, R, {vidrio: 0x69736f, marco: MAR, nx: 3, ny: 4});
  reja(14.02, 15.48, 0.3, 2.24, 8);

  // residential entrance gate
  ventana('frente', 15.62, 17.0, 0.03, 2.95, R, {vidrio: 0x2a2f33, marco: NEG, nx: 2});
  reja(15.62, 17.0, 0.03, 2.95, 11);

  // ---------- right side ----------
  const lat = [[2.4, 3.6], [5.0, 7.3], [9.2, 10.4], [12.8, 15.1], [17.4, 18.6], [21.0, 23.4]];
  for (let i = 0; i < 6; i++) {
    const s = S0 + i * P;
    lat.forEach((w, k) => {
      ventana('der', w[0], w[1], s + 0.1, s + 1.35, 17.6,
        {vidrio: (i + k) % 3 === 0 ? CLARO : GRIS, marco: MAR, nx: k % 2 ? 3 : 2});
      caja(17.6, 17.68, s - 0.04, s + 0.09, w[0] - 0.08, w[1] + 0.08, 'ladrillo', BR2);
    });
  }
  pano('der', 1.3, 26.3, 2.95, 3.07, 17.615, 'concreto', CON);
  // garage door and service openings
  caja(17.6, 17.68, 0, 2.5, 8.0, 12.2, 'metal', 0x3a3633);
  for (let k = 1; k < 8; k++)
    pano('der', 8.05, 12.15, k * 0.31, k * 0.31 + 0.03, 17.69, 'metal', 0x5b5550);
  ventana('der', 3.0, 5.2, 1.2, 2.4, 17.6, {vidrio: OSC, marco: MAR, nx: 3});
  ventana('der', 16.0, 18.2, 1.2, 2.4, 17.6, {vidrio: OSC, marco: MAR, nx: 3});

  // ---------- back facade ----------
  const tras = [[0.9, 3.8], [4.7, 7.4], [8.4, 9.6], [10.5, 13.2], [14.1, 17.0]];
  for (let i = 0; i < 6; i++) {
    const s = S0 + i * P;
    for (const w of tras)
      ventana('fondo', w[0], w[1], s, s + HV, 26.4,
        {vidrio: (i % 2) ? GRIS : CLARO, marco: MAR, nx: w[1] - w[0] > 2 ? 3 : 2});
    pano('fondo', 0.25, 17.6, s - 0.15, s - 0.03, 26.415, 'ladrillo', BR2);
  }
  ventana('fondo', 1.5, 5.5, 0.8, 2.5, 26.4, {vidrio: OSC, marco: MAR, nx: 4});
  ventana('fondo', 12.0, 16.0, 0.8, 2.5, 26.4, {vidrio: OSC, marco: MAR, nx: 4});
  caja(8.4, 9.5, 0, 2.2, 26.4, 26.46, 'metal', 0x4a4541);

  // ---------- left light well ----------
  for (let i = 0; i < 6; i++) {
    const s = S0 + i * P;
    ventana('fondo', 1.2, 3.2, s + 0.1, s + 1.35, 11.95, {vidrio: GRIS, marco: MAR, nx: 2});
    ventana('fondo', 4.4, 6.4, s + 0.1, s + 1.35, 11.95, {vidrio: GRIS, marco: MAR, nx: 2});
    ventana('izq', 13.3, 15.3, s + 0.1, s + 1.35, 7.65, {vidrio: CLARO, marco: MAR, nx: 2});
    ventana('frente', 1.4, 3.4, s + 0.1, s + 1.35, 16.65, {vidrio: GRIS, marco: MAR, nx: 2});
    ventana('frente', 4.6, 6.6, s + 0.1, s + 1.35, 16.65, {vidrio: GRIS, marco: MAR, nx: 2});
  }

  // ---------- roof ----------
  const TEJ = 0x77736d;
  techo(0.2, 17.4, 1.2, 11.75, TOP + 0.02, 'concreto', TEJ);
  techo(7.85, 17.4, 11.75, 16.85, TOP + 0.02, 'concreto', TEJ);
  techo(0.45, 17.4, 16.85, 26.2, TOP + 0.02, 'concreto', TEJ);
  // parapets
  caja(0, 0.2, TOP, PAR, 1.2, 11.95, 'ladrillo', BR);
  caja(0.2, 7.65, TOP, PAR, 11.75, 11.95, 'ladrillo', BR);
  caja(7.65, 7.85, TOP, PAR, 11.75, 16.85, 'ladrillo', BR);
  caja(0.25, 7.65, TOP, PAR, 16.65, 16.85, 'ladrillo', BR);
  caja(0.25, 0.45, TOP, PAR, 16.85, 26.4, 'ladrillo', BR);
  caja(0.45, 17.6, TOP, PAR, 26.2, 26.4, 'ladrillo', BR);
  caja(17.4, 17.6, TOP, PAR, 1.2, 26.2, 'ladrillo', BR);
  // dark front coping
  caja(0, 18, PAR, PAR + 0.08, -0.06, 1.25, 'metal', 0x4a4038);

  // stair / lift housing
  caja(8.6, 12.6, TOP, 20.9, 5.2, 9.4, 'ladrillo', BR3);
  caja(8.45, 12.75, 20.9, 21.05, 5.05, 9.55, 'concreto', 0x5a544e);
  ventana('frente', 9.0, 12.2, 19.75, 20.6, 5.2, {vidrio: OSC, marco: MAR, nx: 4});
  // sloped rooflights
  const cuna = (x0, x1) => {
    const z0 = 3.4, z1 = 5.6, yb = 19.15, yt = 20.75;
    inclinado(x0, x1, yb, z0, yt, z1, 'liso', 0x7a5144);
    inclinado(x0 + 0.5, x1 - 0.5, yb + 0.43, z0 + 0.55, yb + 1.23, z0 + 1.65, 'vidrio', GRIS);
    caja(x0, x1, TOP, yt, z1, z1 + 0.2, 'ladrillo', BR3);
    pano('frente', x0, x1, TOP, yb, z0, 'ladrillo', BR3);
    for (const x of [x0, x1])
      cuad([x, TOP, z0], [x, TOP, z1], [x, yt, z1], [x, yb, z0], 'ladrillo', BR3);
  };
  cuna(3.0, 5.0);
  cuna(5.9, 8.0);
  // low dark structure at the left and rear water tank room
  caja(0.5, 2.5, TOP, 20.0, 3.0, 6.5, 'liso', 0x4b4643);
  caja(10.5, 14.5, TOP, 20.8, 18.5, 22.0, 'ladrillo', BR3);
  techo(10.5, 14.5, 18.5, 22.0, 20.82, 'concreto', TEJ);
  // flues
  for (const c of [[4.7, 2.3, 21.0], [11.4, 2.5, 21.5], [12.0, 2.5, 21.2]]) {
    caja(c[0], c[0] + 0.22, TOP, c[2], c[1], c[1] + 0.22, 'metal', 0x4d4a47);
    caja(c[0] - 0.08, c[0] + 0.3, c[2], c[2] + 0.2, c[1] - 0.08, c[1] + 0.3, 'metal', 0x3a3836);
  }
}
