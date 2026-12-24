export const medidas = { ancho: 41.3, fondo: 17.2, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9c5a44, LAD2 = 0x8f503c, BEIGE = 0xb7a389, CREMA = 0xe3d0ab, NEGRO = 0x26282c;
  const GRIS = 0x55574f, MARCO = 0xb4bab9, VID = 0x5f7078, PARAP = 0xb09a7b, VERDE = 0x5c7040;
  const P0 = 0.9, S0 = 3.7, S1 = 4.1, H = 2.6, R = 11.9, TOP = 13.1, ZB = 17.05;

  // ---------- plinth, terrace and steps ----------
  const huella = [[0, 15.9, ZB], [15.9, 23.3, 13.1], [23.3, 25.9, 8.9], [25.9, 41.2, ZB]];
  for (const [a, b, z] of huella) caja(a, b, 0, P0, 0, z, 'ladrillo', 0x94694c);
  for (const [a, b] of [[0, 13.4], [15.4, 27.1], [29.2, 41.2]]) {
    caja(a, b, 0, 0.76, -1.45, 0, 'ladrillo', 0xa0704e);
    caja(a, b, 0.76, P0, -1.5, 0, 'ladrillo', 0x7f4a34);
    techo(a, b, -1.2, 0, 0.915, 'ladrillo', 0xa97a5f);
  }
  for (const a of [13.4, 27.1]) {
    const b = a === 13.4 ? 15.4 : 29.2;
    for (let k = 0; k < 5; k++) caja(a, b, 0, 0.18 * (k + 1), -1.5 + 0.3 * k, 0, 'ladrillo', k % 2 ? 0x8a573d : 0x95614a);
  }
  techo(0, 41.2, 0, 1.2, 0.915, 'ladrillo', 0xa97a5f);
  techo(0, 1.2, 1.2, 17, 0.915, 'ladrillo', 0xa97a5f);
  techo(40, 41.2, 1.2, 17, 0.915, 'ladrillo', 0xa97a5f);

  // ---------- recessed ground floor ----------
  caja(1.2, 15.9, P0, S0, 1.2, ZB, 'liso', NEGRO);
  caja(15.9, 23.3, P0, S0, 1.2, 13.1, 'liso', NEGRO);
  caja(23.3, 25.9, P0, S0, 1.2, 8.9, 'liso', NEGRO);
  caja(25.9, 40, P0, S0, 1.2, ZB, 'liso', NEGRO);

  // ---------- projecting slab ----------
  for (const [a, b, z] of huella) {
    caja(a, b, S0, S1 - 0.07, -0.35, z, 'liso', CREMA);
    caja(a, b, S1 - 0.07, S1, -0.35, z, 'liso', 0xc08a5c);
  }

  // ---------- upper volumes ----------
  caja(0.6, 15.9, S1, R, 0.35, 7, 'ladrillo', LAD);
  caja(1.6, 15.9, S1, R, 7, 11.8, 'ladrillo', LAD);
  caja(0.6, 15.9, S1, R, 11.8, ZB, 'ladrillo', LAD);
  caja(15.9, 23.3, S1, R, 0.35, 13.1, 'ladrillo', LAD);
  caja(23.3, 25.9, S1, R, 0.35, 8.9, 'ladrillo', LAD);
  caja(25.9, 40.6, S1, R, 0.35, 7, 'ladrillo', LAD);
  caja(25.9, 39.6, S1, R, 7, 11.8, 'ladrillo', LAD);
  caja(25.9, 40.6, S1, R, 11.8, ZB, 'ladrillo', LAD);
  // roof surface
  techo(0.6, 15.9, 0.35, 16.8, R + 0.02, 'concreto', 0x8b8880);
  techo(15.9, 23.3, 0.35, 12.9, R + 0.02, 'concreto', 0x8b8880);
  techo(23.3, 25.9, 0.35, 8.7, R + 0.02, 'concreto', 0x8b8880);
  techo(25.9, 40.6, 0.35, 16.8, R + 0.02, 'concreto', 0x8b8880);

  // ---------- main facade: brick panels and piers ----------
  const paneles = [[0.25, 3.2], [6.4, 9.1], [32.05, 34.85], [38.05, 40.95]];
  for (const [a, b] of paneles) {
    caja(a, b, S1, TOP, 0, 0.36, 'ladrillo', LAD);
    caja(a, b, TOP, TOP + 0.06, -0.03, 0.39, 'concreto', 0x6f5a4e);
    for (let i = 1; i <= 3; i++) caja(a, b, S1 + H * i - 0.14, S1 + H * i, -0.03, 0.02, 'concreto', BEIGE);
  }
  for (const a of [12.4, 16.95, 23.9, 28.45]) {
    caja(a, a + 0.3, S1, TOP + 0.1, -0.15, 0.36, 'ladrillo', LAD2);
    caja(a - 0.02, a + 0.32, TOP + 0.1, TOP + 0.17, -0.17, 0.38, 'concreto', BEIGE);
    caja(a + 0.03, a + 0.27, S0 + 0.05, S0 + 0.3, -0.45, -0.35, 'liso', 0xe8e6e0);
  }
  // small bathroom windows
  for (let i = 0; i < 3; i++) {
    const f = S1 + H * i;
    ventana('frente', 6.65, 7.7, f + 1.88, f + 2.32, 0, {vidrio: 0x788487, marco: 0xa5a9a5, saliente: 0.08, ny: 2});
    ventana('frente', 33.35, 34.45, f + 1.88, f + 2.32, 0, {vidrio: 0x788487, marco: 0xa5a9a5, saliente: 0.08, ny: 2});
  }

  // ---------- main facade: window bays ----------
  const paño = (a, b, f, cortes, n) => {
    const w = b - a;
    for (let k = 0; k < cortes.length - 1; k++)
      ventana('frente', a + w * cortes[k], a + w * cortes[k + 1], f + 1.1, f + 2.04, 0.35, {vidrio: VID, marco: MARCO, grosor: 0.05});
    ventana('frente', a, b, f + 2.04, f + 2.4, 0.35, {vidrio: 0x6b7a80, marco: MARCO, grosor: 0.045, nx: n});
  };
  const vanos = [
    [3.2, 6.4, 0], [9.1, 12.4, 0], [12.7, 16.95, 1], [17.25, 23.9, 2],
    [24.2, 28.45, 1], [28.75, 32.05, 0], [34.85, 38.05, 0]
  ];
  for (const [a, b, t] of vanos) {
    for (let i = 0; i < 3; i++) {
      const f = S1 + H * i;
      const col = i === 0 ? NEGRO : (t === 0 ? (i === 1 ? 0x4a4c47 : 0x62645b) : (i === 1 ? 0x34363a : 0x42443f));
      caja(a, b, f, f + 1.04, 0.1, 0.36, i === 0 ? 'liso' : 'concreto', col);
      caja(a, b, f + 1.04, f + 1.1, 0.04, 0.36, 'concreto', 0x33352f);
      caja(a, b, f + 2.4, f + 2.6, 0, 0.36, 'concreto', BEIGE);
      if (t === 0) paño(a + 0.03, b - 0.03, f, [0, 0.18, 0.8, 1], 4);
      else if (t === 1) paño(a + 0.03, b - 0.03, f, [0, 0.16, 0.56, 0.84, 1], 5);
      else {
        const m = (a + b) / 2;
        caja(m - 0.1, m + 0.1, f + 1.1, f + 2.4, 0.15, 0.36, 'metal', 0x8d9999);
        paño(a + 0.03, m - 0.1, f, [0, 0.18, 0.42, 0.8, 1], 4);
        paño(m + 0.1, b - 0.03, f, [0, 0.2, 0.44, 0.8, 1], 4);
        // ventilation grilles in the spandrel
        for (const x of [m - 0.05, b - 0.75]) {
          caja(x, x + 0.32, f + 0.42, f + 0.72, 0.06, 0.1, 'liso', 0xa39a80);
          pano('frente', x + 0.05, x + 0.27, f + 0.47, f + 0.67, 0.05, 'liso', 0x55503f);
        }
      }
    }
    // beige roof planter
    caja(a, b, R, 12.85, 0.14, 0.42, 'concreto', PARAP);
    caja(a, b, 12.75, 12.87, 0.06, 0.44, 'concreto', 0xa08c70);
    baranda('frente', a + 0.05, b - 0.05, 12.87, 0.25, {alto: 0.28, color: 0x4a4c4c, cada: 1.1});
    const n = Math.max(3, Math.round((b - a) / 0.9)), w = (b - a - 0.2) / n;
    for (let k = 0; k < n; k++)
      caja(a + 0.1 + w * k, a + 0.1 + w * (k + 1), R, 13.02 + 0.13 * ((k * 2 + 1) % 4), 0.44, 0.9, 'liso', k % 2 ? VERDE : 0x6b7f49);
  }

  // ---------- side facades ----------
  for (const cara of ['izq', 'der']) {
    const L = cara === 'izq';
    const X = d => L ? 0.25 + d : 40.95 - d;
    const cj = (d0, d1, y0, y1, z0, z1, m, c) => caja(Math.min(X(d0), X(d1)), Math.max(X(d0), X(d1)), y0, y1, z0, z1, m, c);
    for (const [z0, z1] of [[0.36, 3.3], [5.3, 7], [11.8, 13.6], [15.4, ZB]]) {
      cj(0, 0.36, S1, TOP, z0, z1, 'ladrillo', LAD);
      cj(-0.03, 0.39, TOP, TOP + 0.06, z0, z1, 'concreto', 0x6f5a4e);
      for (let i = 1; i <= 3; i++) cj(-0.03, 0.02, S1 + H * i - 0.14, S1 + H * i, z0, z1, 'concreto', BEIGE);
    }
    // narrow window bays
    for (const [z0, z1] of [[3.3, 5.3], [13.6, 15.4]]) {
      for (let i = 0; i < 3; i++) {
        const f = S1 + H * i;
        cj(0.1, 0.36, f, f + 1.04, z0, z1, 'concreto', i === 0 ? NEGRO : GRIS);
        cj(0.04, 0.36, f + 1.04, f + 1.1, z0, z1, 'concreto', 0x33352f);
        cj(0, 0.36, f + 2.4, f + 2.6, z0, z1, 'concreto', BEIGE);
        ventana(cara, z0 + 0.03, z1 - 0.03, f + 1.1, f + 2.04, X(0.35), {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 2});
        ventana(cara, z0 + 0.03, z1 - 0.03, f + 2.04, f + 2.4, X(0.35), {vidrio: 0x6b7a80, marco: MARCO, grosor: 0.045, nx: 2});
      }
      cj(0.12, 0.42, R, 12.85, z0, z1, 'concreto', PARAP);
      cj(0.42, 0.85, R, 13.1, z0 + 0.1, z1 - 0.1, 'liso', VERDE);
    }
    // recessed balconies
    for (let i = 0; i < 3; i++) {
      const f = S1 + H * i;
      cj(0, 1.36, f + 2.35, f + 2.6, 7, 11.8, 'concreto', BEIGE);
      cj(0, 0.16, f, f + 0.3, 7, 11.8, 'ladrillo', LAD);
      baranda(cara, 7.03, 11.77, f + 0.3, X(0.08), {alto: 0.75, color: 0x3a3d40, cada: 0.6});
      cj(-0.04, 0.02, f + 0.25, f + 0.68, 7.1, 11.7, 'liso', L && i === 0 ? 0x2c4a94 : 0xaab6bd);
      ventana(cara, 7.3, 11.5, f + 0.1, f + 2.3, X(1.35), {vidrio: 0x4d5b62, marco: L && i === 0 ? 0x2c4a94 : 0x7d8484, nx: 5, ny: 2});
    }
    cj(0.1, 0.42, R, 12.85, 7, 11.8, 'concreto', PARAP);
    cj(0.04, 0.44, 12.75, 12.87, 7, 11.8, 'concreto', 0xa08c70);
    for (let k = 0; k < 5; k++)
      cj(0.44, 0.95, R, 13.05 + 0.12 * ((k * 2 + 1) % 4), 7.1 + 0.92 * k, 7.1 + 0.92 * (k + 1), 'liso', k % 2 ? VERDE : 0x6b7f49);
    // corner lamp
    cj(-0.15, 0, 5.75, 5.95, 1.6, 1.8, 'metal', 0x3a3532);
  }

  // ---------- rear ----------
  caja(0.25, 15.9, R, 12.9, 16.8, ZB, 'ladrillo', LAD);
  caja(25.9, 40.95, R, 12.9, 16.8, ZB, 'ladrillo', LAD);
  caja(15.9, 23.3, R, 12.9, 12.85, 13.1, 'ladrillo', LAD);
  caja(23.3, 25.9, R, 12.9, 8.65, 8.9, 'ladrillo', LAD);
  caja(15.65, 15.9, R, 12.9, 13.1, 16.8, 'ladrillo', LAD);
  caja(25.9, 26.15, R, 12.9, 8.9, 16.8, 'ladrillo', LAD);
  caja(23.05, 23.3, R, 12.9, 8.9, 12.85, 'ladrillo', LAD);
  for (let i = 0; i < 3; i++) {
    const f = S1 + H * i, o = {vidrio: VID, marco: MARCO, nx: 3};
    for (const x of [1.8, 5.4, 9, 12.6, 27.2, 30.8, 34.4, 37.8]) ventana('fondo', x, x + 2.2, f + 1, f + 2.3, ZB, o);
    for (const x of [16.6, 20.2]) ventana('fondo', x, x + 2.2, f + 1, f + 2.3, 13.1, o);
    ventana('fondo', 24, 25.2, f + 1.2, f + 2.2, 8.9, {vidrio: VID, marco: MARCO});
    ventana('der', 14.2, 16, f + 1, f + 2.3, 15.9, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 10.5, 12.3, f + 1, f + 2.3, 25.9, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('izq', 14, 15.8, f + 1, f + 2.3, 25.9, {vidrio: VID, marco: MARCO, nx: 2});
  }
  for (const x of [3, 9, 28, 34]) ventana('fondo', x, x + 2.4, 1.9, 3.2, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  caja(12.8, 13.8, P0, 3, ZB - 0.02, ZB + 0.04, 'metal', 0x6b6f70);

  // ---------- rooftop ----------
  caja(17.6, 22, R, 14.1, 6.5, 10, 'ladrillo', LAD2);
  caja(17.5, 22.1, 14.1, 14.2, 6.4, 10.1, 'concreto', BEIGE);
  caja(18.2, 19.1, R, 13.9, 6.44, 6.5, 'metal', 0x6b6f70);
  for (const x of [10.6, 29.8]) {
    caja(x, x + 0.8, R, 13.8, 3, 3.8, 'liso', 0xc3ad84);
    caja(x - 0.1, x + 0.9, 13.8, 13.92, 2.9, 3.9, 'concreto', 0xa98f68);
  }

  // ---------- ground floor shops, main street ----------
  const F = 1.2;
  const letrero = (a, b, y0, y1, z, txt, fondo, tinta) => {
    caja(a, b, y0, y1, z, F + 0.01, 'liso', fondo);
    if (txt) aviso('frente', a + 0.03, b - 0.03, y0 + 0.03, y1 - 0.03, z - 0.015, txt, {fondo, tinta});
  };
  const reja = (a, b, y0, y1, n, c) => {
    for (let k = 0; k <= n; k++) {
      const x = a + (b - a - 0.04) * k / n;
      caja(x, x + 0.04, y0, y1, F - 0.1, F + 0.01, 'metal', c);
    }
    caja(a, b, y1 - 0.05, y1, F - 0.11, F + 0.01, 'metal', c);
    caja(a, b, y0 + 0.9, y0 + 0.95, F - 0.11, F + 0.01, 'metal', c);
  };
  // Pan Pa' Ya!
  letrero(1.65, 11.35, 3.1, 3.62, 0.85, null, 0xb92f39, 0xffffff);
  aviso('frente', 5, 7.6, 3.14, 3.58, 0.83, "Pan Pa' Ya!", {fondo: 0xb92f39, tinta: 0xffffff});
  aviso('frente', 10.3, 11.3, 3.18, 3.54, 0.83, 'Coca-Cola', {fondo: 0xb92f39, tinta: 0xffffff});
  letrero(1.05, 1.65, 3.08, 3.64, 0.83, 'Pan Pa Ya', 0xe6b53a, 0xb92f39);
  letrero(11.35, 11.95, 3.08, 3.64, 0.83, 'Pan Pa Ya', 0xe6b53a, 0xb92f39);
  ventana('frente', 1.6, 6.35, 1.4, 3.06, F, {vidrio: 0x33393d, marco: 0xb9bcba});
  aviso('frente', 3.2, 4.4, 2.5, 2.92, F - 0.08, 'PIZZA', {fondo: 0x2b2220, tinta: 0xf0e6d8});
  aviso('frente', 4.5, 5.6, 2.2, 2.92, F - 0.08, 'PIZZA 30%', {fondo: 0x2b2220, tinta: 0xf0e6d8});
  ventana('frente', 6.85, 7.75, P0, 3.06, F, {vidrio: 0x2b2f31, marco: 0x8d9290});
  ventana('frente', 7.75, 9.0, P0, 3.06, F, {vidrio: 0x24282a, marco: 0x8d9290, nx: 2});
  ventana('frente', 9.25, 12.75, 2.02, 3.08, F, {vidrio: 0x5b6365, marco: 0xd8d8d2, nx: 2});
  caja(9.25, 12.75, 1.4, 2.02, F - 0.05, F + 0.01, 'liso', 0xd8d8d2);
  rejilla(9.3, 12.7, 1.44, 1.98, 4, 5, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, F - 0.06, 'liso', 0x8c8e8b);
  }, {margenX: 0.05, margenY: 0.025});
  // Radiologia
  letrero(12.85, 13.35, 1.3, 3.1, 0.95, null, 0x2b3f9c, 0xffffff);
  const pal = 'PANORAMICA';
  for (let k = 0; k < 10; k++) aviso('frente', 12.95, 13.25, 2.9 - k * 0.17, 3.06 - k * 0.17, 0.93, pal[k], {fondo: 0x2b3f9c, tinta: 0xffffff});
  ventana('frente', 13.5, 15.6, 1.4, 3.05, F, {vidrio: 0x6f8fae, marco: 0xc9cdcc});
  letrero(13.5, 15.6, 3.05, 3.58, F - 0.08, 'Radiologia Oral Especializada', 0xb9cfdd, 0x23406f);
  caja(13.6, 14.4, 1.65, 2.75, F - 0.09, F, 'liso', 0x1c3558);
  ['PERIAPICAL', 'PANORAMICA', 'TOMOGRAFIA'].forEach((t, k) =>
    aviso('frente', 14.55, 15.45, 2.68 - k * 0.27, 2.88 - k * 0.27, F - 0.08, t, {fondo: 0x2f6fb8, tinta: 0xffffff}));
  ventana('frente', 15.75, 17.2, P0, 3.2, F, {vidrio: 0x3d5266, marco: 0x9da3a3, nx: 2});
  reja(15.75, 16.5, P0, 3.2, 6, 0x9da3a3);
  // Papelandia
  letrero(17.6, 20.6, 3.0, 3.62, F - 0.12, 'PAPELANDIA', 0xd9d531, 0x1f2a22);
  caja(17.6, 20.6, 1.25, 3.0, F - 0.04, F + 0.01, 'liso', 0xe3d92f);
  ventana('frente', 18.05, 20.45, 1.75, 2.98, F - 0.04, {vidrio: 0x4d5653, marco: 0xe3d92f, nx: 4});
  aviso('frente', 18.0, 20.4, 1.38, 1.66, F - 0.06, 'FOTOCOPIAS IMPRESIONES', {fondo: 0xe3d92f, tinta: 0x222222});
  aviso('frente', 19.2, 19.9, 2.1, 2.6, F - 0.12, 'DOMICILIOS', {fondo: 0xe8dc55, tinta: 0x333333});
  // shutters 95-30 / 95-20
  const persiana = (a, b, n) => {
    ventana('frente', a, b, P0, 3.15, F, {vidrio: 0x202427, marco: 0x5a5d5d, nx: 2});
    for (let k = 0; k < 4; k++) caja(a, b, 3.15 + k * 0.12, 3.26 + k * 0.12, F - 0.12 - (k % 2) * 0.02, F + 0.01, 'metal', 0x9b9c98);
    aviso('frente', (a + b) / 2 - 0.25, (a + b) / 2 + 0.25, 3.32, 3.5, F - 0.16, n, {fondo: 0xcac7bb, tinta: 0x222222});
  };
  persiana(20.95, 23.1, '95-30');
  persiana(23.45, 25.2, '95-20');
  letrero(20.65, 20.92, 1.75, 3.05, F - 0.2, 'P', 0xd6dc35, 0x1c3a20);
  letrero(23.12, 23.4, 1.75, 3.05, F - 0.2, 'P', 0xd6dc35, 0x1c3a20);
  // San Basilio
  ventana('frente', 25.55, 28.7, 1.4, 3.55, F, {vidrio: 0x3a4540, marco: 0xd9dad6});
  aviso('frente', 26.1, 27.7, 3.08, 3.5, F - 0.08, 'San Basilio', {fondo: 0x3a2a22, tinta: 0xe8792c});
  caja(26.1, 26.6, 1.02, 1.28, F - 0.04, F + 0.01, 'liso', 0xc6c2b4);
  // La Biela bike shop
  letrero(29.2, 37.7, 3.08, 3.62, 0.9, null, 0x1b1c1f, 0xffffff);
  aviso('frente', 29.6, 31.6, 3.12, 3.58, 0.88, 'SCOTT', {fondo: 0x1b1c1f, tinta: 0xffffff});
  aviso('frente', 32.2, 34.6, 3.12, 3.58, 0.88, 'LA BIELA', {fondo: 0x1b1c1f, tinta: 0xb9e08a});
  aviso('frente', 34.9, 36.3, 3.12, 3.58, 0.88, 'GIANT', {fondo: 0x1b1c1f, tinta: 0xffffff});
  aviso('frente', 36.5, 37.5, 3.12, 3.58, 0.88, 'Liv', {fondo: 0x1b1c1f, tinta: 0xffffff});
  ventana('frente', 29.35, 32.7, 1.4, 3.02, F, {vidrio: 0x353c3f, marco: 0xc9cbc8});
  ventana('frente', 33.0, 34.5, P0, 3.05, F, {vidrio: 0x24292b, marco: 0xb9bcba, nx: 2});
  aviso('frente', 34.55, 34.85, 1.6, 2.7, F - 0.02, '6', {fondo: 0x1b1c1f, tinta: 0xb9e08a});
  ventana('frente', 34.95, 37.5, 1.4, 3.02, F, {vidrio: 0x353c3f, marco: 0xc9cbc8});
  // corner snack shop
  letrero(37.8, 39.3, 3.05, 3.55, F - 0.15, 'AREPAS', 0xe9b526, 0x2c2a6b);
  ventana('frente', 37.8, 39.2, P0, 3.0, F, {vidrio: 0x4a4030, marco: 0x26282c});
  caja(37.85, 39.15, P0 + 0.1, P0 + 0.9, F - 0.09, F, 'liso', 0xd9a828);
  reja(37.8, 39.2, P0, 3.0, 9, 0x1c1d20);
  caja(39.3, 40, P0 + 0.05, 3.55, F - 0.05, F + 0.01, 'liso', 0xe0a02a);
  for (let k = 0; k < 4; k++) {
    pano('frente', 39.35, 39.95, 1.05 + k * 0.61, 1.58 + k * 0.61, F - 0.065, 'liso', k % 2 ? 0xb8652c : 0x8f3f22);
  }

  // ---------- ground floor, right side ----------
  const D = 40;
  caja(D - 0.01, D + 0.15, 3.05, 3.55, 1.3, 4.6, 'liso', 0xe9b526);
  aviso('der', 1.4, 4.5, 3.08, 3.52, D + 0.17, 'AREPAS', {fondo: 0xe9b526, tinta: 0x2c2a6b});
  caja(D - 0.01, D + 0.06, 1.9, 3.0, 1.6, 4.4, 'metal', 0x8e3a30);
  for (let k = 0; k < 6; k++) pano('der', 1.62, 4.38, 1.95 + k * 0.17, 2.03 + k * 0.17, D + 0.075, 'metal', 0x6f2b24);
  caja(D - 0.01, D + 0.3, P0, 1.9, 1.6, 4.4, 'liso', 0xe2b02c);
  aviso('der', 2.1, 3.9, 1.1, 1.75, D + 0.32, 'AREPAS', {fondo: 0x2c2a6b, tinta: 0xffffff});
  ventana('der', 7.2, 9.4, 1.5, 3.2, D, {vidrio: 0x4d5b62, marco: 0x9da3a3, nx: 3});
  ventana('der', 9.9, 11.4, P0, 3.2, D, {vidrio: 0x3a4448, marco: 0x9da3a3, nx: 2});
  ventana('der', 12.8, 16.2, 1.5, 3.2, D, {vidrio: 0x5f7078, marco: MARCO, nx: 4});

  // ---------- ground floor, left side ----------
  const I = 1.2;
  caja(I - 0.2, I + 0.01, 3.1, 3.62, 1.3, 4.6, 'liso', 0xb92f39);
  aviso('izq', 1.5, 4.4, 3.13, 3.59, I - 0.22, "Pan Pa' Ya!", {fondo: 0xb92f39, tinta: 0xffffff});
  ventana('izq', 1.6, 4.5, 1.4, 3.05, I, {vidrio: 0x33393d, marco: 0xb9bcba, nx: 2});
  caja(I - 0.2, I + 0.01, 3.05, 3.62, 5.2, 10.6, 'liso', 0xb3262f);
  aviso('izq', 5.4, 10.4, 3.08, 3.59, I - 0.22, 'CARNES', {fondo: 0xb3262f, tinta: 0xffffff});
  ventana('izq', 5.4, 9.1, 1.4, 3.0, I, {vidrio: 0x3a3f42, marco: 0xc9cbc8, nx: 2});
  aviso('izq', 5.9, 8.6, 1.95, 2.25, I - 0.08, 'Hiperamericana de Carnes', {fondo: 0x2c2c2e, tinta: 0xffffff});
  ventana('izq', 9.3, 10.5, P0, 3.0, I, {vidrio: 0x2b2f31, marco: 0x8d9290});
  caja(I - 0.18, I + 0.01, 3.0, 3.6, 10.9, 13.2, 'liso', 0xc4502e);
  aviso('izq', 11.05, 13.05, 3.08, 3.52, I - 0.2, 'RESTAURANTE', {fondo: 0x7a2018, tinta: 0xffe2a0});
  ventana('izq', 11.1, 13, P0, 2.98, I, {vidrio: 0x2f2a26, marco: 0xc4502e, nx: 2});
  caja(I - 0.12, I + 0.01, 2.95, 3.55, 13.6, 15.6, 'liso', 0x1c1a18);
  aviso('izq', 13.7, 15.5, 3, 3.5, I - 0.14, 'YUMMY', {fondo: 0x1c1a18, tinta: 0xf0b62c});
  ventana('izq', 13.7, 15.5, 1.3, 2.9, I, {vidrio: 0x33393d, marco: 0x5a5d5d, nx: 2});
}
