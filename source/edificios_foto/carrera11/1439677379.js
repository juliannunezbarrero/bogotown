export const medidas = { ancho: 32.4, fondo: 15.1, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb3a27c, CLARO = 0xc0b18d, JUNTA = 0x85775a, ALETA = 0x9d8f70;
  const REMATE = 0x67625a, VERDE = 0x1f5a49, VERDE2 = 0x194b3d, OSCURO = 0x35322e;
  const VID = 0x27313a, BLANCO = 0xd8d8d2, AZOTEA = 0x77736b;
  const TONOS = [0xb09c70, 0xa8946a, 0xb8a67d, 0x9f8d67, 0xad9b75, 0xbbab86];
  const PISOS = [[4.15, 5.9], [7.0, 8.75], [9.85, 11.6]];
  const ZL = 1.5, XD = 31.6;

  // ---------- Volumes ----------
  // ground floor, set back behind the shopfront piers
  caja(0.05, 9.2, 0, 3.5, ZL + 0.35, 14.4, 'concreto', PIEDRA);
  caja(9.2, 12.6, 0, 3.5, 0.35, 14.4, 'concreto', PIEDRA);
  caja(12.6, 19.8, 0, 3.5, 0.35, 11.7, 'concreto', PIEDRA);
  caja(19.8, 28, 0, 3.5, 0.35, 14.8, 'concreto', PIEDRA);
  // upper floors
  caja(0.05, 9.2, 3.5, 11.9, ZL, 14.4, 'concreto', CLARO);
  caja(9.2, 12.6, 3.5, 12.15, 0, 14.4, 'concreto', CLARO);
  caja(12.6, 19.8, 3.5, 12.15, 0, 11.7, 'concreto', CLARO);
  caja(19.8, 28, 3.5, 12.15, 0, 14.8, 'concreto', CLARO);
  // blind stone corner block
  caja(28, XD, 0, 12.15, ZL, 14.8, 'concreto', CLARO);

  // ---------- Roof ----------
  techo(0.1, 9.2, ZL + 0.1, 14.3, 11.92, 'concreto', AZOTEA);
  techo(9.3, 12.6, 0.1, 14.3, 12.17, 'concreto', AZOTEA);
  techo(12.6, 19.8, 0.1, 11.6, 12.17, 'concreto', AZOTEA);
  techo(19.8, 28, 0.1, 14.7, 12.17, 'concreto', AZOTEA);
  techo(28, XD - 0.1, ZL + 0.1, 14.7, 12.17, 'concreto', AZOTEA);
  const pretil = (x0, x1, z0, z1, y0, y1) => {
    caja(x0, x1, y0, y1, z0, z1, 'concreto', CLARO);
    caja(x0, x1, y1, y1 + 0.07, z0, z1, 'metal', REMATE);
  };
  pretil(0.05, 9.2, ZL, ZL + 0.2, 11.9, 12.2);
  pretil(0.05, 0.25, ZL + 0.2, 14.2, 11.9, 12.2);
  pretil(0.05, 9.2, 14.2, 14.4, 11.9, 12.2);
  pretil(9.2, 28, 0, 0.2, 12.15, 12.5);
  pretil(9.2, 9.4, 0.2, 14.2, 12.15, 12.5);
  pretil(9.2, 12.6, 14.2, 14.4, 12.15, 12.5);
  pretil(12.4, 12.6, 11.7, 14.2, 12.15, 12.5);
  pretil(12.4, 20, 11.5, 11.7, 12.15, 12.5);
  pretil(19.8, 20, 11.7, 14.6, 12.15, 12.5);
  pretil(19.8, XD, 14.6, 14.8, 12.15, 12.5);
  pretil(27.8, 28, 0.2, ZL, 12.15, 12.5);
  pretil(28, XD, ZL, ZL + 0.2, 12.15, 12.5);
  pretil(XD - 0.2, XD, ZL + 0.2, 14.6, 12.15, 12.5);
  // stair head and skylights
  caja(14, 17.2, 12.15, 13.5, 7.2, 10.4, 'concreto', 0xa79a7d);
  techo(13.95, 17.25, 7.15, 10.45, 13.52, 'metal', REMATE);
  pano('frente', 15, 15.9, 12.2, 13.3, 7.18, 'metal', 0x5a5c5c);
  caja(22, 24.4, 12.15, 12.5, 7, 9, 'vidrio', 0x6d7f88);
  caja(4, 5.8, 11.9, 12.4, 8, 10, 'vidrio', 0x6d7f88);
  // TV antennas
  const antena = (x, z, y0, y1) => {
    caja(x - 0.025, x + 0.025, y0, y1, z - 0.025, z + 0.025, 'metal', 0x6a6a6a);
    caja(x - 0.6, x + 0.6, y1 - 0.12, y1 - 0.08, z - 0.02, z + 0.02, 'metal', 0x6a6a6a);
    for (let i = 0; i < 4; i++) {
      const a = x - 0.5 + i * 0.33;
      caja(a - 0.012, a + 0.012, y1 - 0.12, y1 - 0.08, z - 0.25, z + 0.25, 'metal', 0x6a6a6a);
    }
  };
  antena(6.6, 3.2, 11.9, 13.5);
  antena(17.8, 2.2, 12.15, 14.1);
  antena(30.6, 3.2, 12.15, 14.1);

  // ---------- Main facade window bands ----------
  const banda = (x0, n, paso, z, yTop, semilla) => {
    const x1 = x0 + n * paso;
    for (let i = 0; i <= n; i++) {
      const x = x0 + i * paso;
      caja(x - 0.07, x + 0.07, 3.85, yTop, z - 0.14, z, 'concreto', ALETA);
    }
    for (let f = 0; f < 3; f++) {
      const y0 = PISOS[f][0], y1 = PISOS[f][1];
      caja(x0, x1, y0 - 0.1, y0, z - 0.11, z, 'concreto', 0x8f8266);
      caja(x0, x1, y1, y1 + 0.07, z - 0.09, z, 'concreto', 0x8f8266);
      for (let i = 0; i < n; i++) {
        const a = x0 + i * paso + 0.09, b = x0 + (i + 1) * paso - 0.09;
        const k = (i * 3 + f * 5 + semilla) % 4;
        const persiana = semilla === 1 && f === 0 && i < 2;
        ventana('frente', a, b, y0 + 0.02, y1 - 0.02, z,
          {vidrio: persiana ? 0xa9aaa2 : VID, marco: OSCURO, grosor: 0.06, saliente: 0.05, nx: persiana ? 1 : 2});
        if (k < 2 && !persiana) {
          const m = a + (b - a) * (k ? 0.36 : 0.56);
          pano('frente', m, m + 0.07, y0 + 0.08, y1 - 0.08, z - 0.065, 'metal', BLANCO);
        }
      }
    }
  };
  banda(3.8, 3, 1.7, ZL, 11.95, 1);
  banda(9.65, 6, 1.475, 0, 12.2, 2);
  banda(18.9, 6, 1.475, 0, 12.2, 3);

  // letting signs in the top-floor windows
  aviso('frente', 11.3, 15.45, 10.85, 11.5, -0.08, 'SE ARRIENDA', {fondo: 0x47525a, tinta: 0xb5473f});
  aviso('frente', 17.2, 18.3, 10.05, 10.7, -0.08, 'SE ARRIENDA', {fondo: 0x9a9b98, tinta: 0x9b3b35});
  aviso('frente', 5.65, 7.05, 10.1, 11.4, ZL - 0.08, 'SE ARRIENDA', {fondo: 0x55595a, tinta: 0xd9d4cc});
  // open casements
  cuad([7.2, 7.05, ZL - 0.06], [7.2, 8.7, ZL - 0.06], [6.95, 8.7, ZL - 0.55], [6.95, 7.05, ZL - 0.55], 'vidrio', 0x59666d);
  cuad([19.05, 9.9, -0.06], [19.05, 11.55, -0.06], [18.8, 11.55, -0.6], [18.8, 9.9, -0.6], 'vidrio', 0x59666d);

  // rainwater downpipe
  caja(18.65, 18.77, 3.85, 12.3, -0.16, 0, 'metal', 0xc3beb1);

  // stone cladding, open joints over a darker base
  const lajas = (x0, x1, y0, y1, nx, ny, z, saltar) => {
    pano('frente', x0, x1, y0, y1, z - 0.012, 'concreto', JUNTA);
    rejilla(x0, x1, y0, y1, nx, ny, (a0, a1, b0, b1, i, j) => {
      if (saltar && saltar(a0, a1, b0, b1)) return;
      pano('frente', a0, a1, b0, b1, z - 0.026, 'concreto', TONOS[(i * 7 + j * 5 + i * j * 3) % 6]);
    }, {margenX: 0.012, margenY: 0.012});
  };

  // ---------- Stair bay at the left end ----------
  lajas(0.65, 3.7, 3.85, 11.85, 4, 9, ZL);
  caja(0, 0.6, 0, 12.75, ZL - 0.12, ZL + 0.6, 'concreto', ALETA);
  caja(0, 0.66, 12.75, 12.87, ZL - 0.16, ZL + 0.66, 'concreto', REMATE);
  ventana('frente', 0.85, 2.2, 10.65, 11.35, ZL - 0.03, {vidrio: VID, marco: OSCURO, nx: 2});
  ventana('frente', 0.85, 2.2, 7.9, 8.6, ZL - 0.03, {vidrio: VID, marco: OSCURO, nx: 2});
  ventana('frente', 0.8, 2.3, 4.15, 5.9, ZL - 0.03, {vidrio: 0x9c9d94, marco: 0x7c725d});
  caja(0.8, 2.25, 10.55, 10.65, ZL - 0.12, ZL, 'concreto', 0x8f8266);
  caja(0.8, 2.25, 7.8, 7.9, ZL - 0.12, ZL, 'concreto', 0x8f8266);
  // security camera
  caja(2.72, 2.8, 9.3, 9.38, ZL - 0.35, ZL, 'metal', 0xd8d8d4);
  caja(2.66, 2.86, 9.12, 9.3, ZL - 0.5, ZL - 0.15, 'metal', 0xe2e2de);

  // ---------- Blind corner wall ----------
  lajas(28.05, XD, 3.95, 12.1, 6, 9, ZL);
  // extractor duct
  caja(28.1, 28.5, 3.4, 5.1, ZL - 0.45, ZL, 'metal', 0x8b8c88);
  caja(28.02, 28.62, 5.1, 5.3, ZL - 0.55, ZL, 'metal', 0x55554f);

  // ---------- Awnings ----------
  const toldo = (x0, x1, z) => {
    const zf = z - 1.2;
    cuad([x0, 3.82, z], [x1, 3.82, z], [x1, 3.2, zf], [x0, 3.2, zf], 'liso', VERDE);
    cuad([x0, 3.2, zf], [x1, 3.2, zf], [x1, 3.0, zf], [x0, 3.0, zf], 'liso', VERDE2);
    cuad([x0, 3.82, z], [x0, 3.2, zf], [x0, 3.0, zf], [x0, 3.55, z], 'liso', VERDE2);
    cuad([x1, 3.82, z], [x1, 3.2, zf], [x1, 3.0, zf], [x1, 3.55, z], 'liso', VERDE2);
    caja(x0, x1, 3.76, 3.85, z - 0.08, z, 'metal', 0x4a4d49);
  };
  toldo(0.35, 9.1, ZL);
  toldo(9.65, 12.95, 0);
  toldo(13.1, 16.5, 0);
  toldo(16.65, 19.3, 0);
  toldo(19.5, 23.5, 0);
  toldo(23.65, 27.7, 0);

  // ---------- Shopfronts ----------
  const pilar = (x0, x1, z) => caja(x0, x1, 0, 3.5, z, z + 0.35, 'concreto', PIEDRA);
  // lintel behind the signs
  caja(0.6, 9.2, 2.45, 3.5, ZL, ZL + 0.35, 'concreto', PIEDRA);
  caja(9.2, 28, 2.45, 3.5, 0, 0.35, 'concreto', PIEDRA);
  pilar(4.75, 5.05, ZL);
  pilar(8.8, 9.2, ZL);
  [[9.2, 9.65], [12.8, 13.2], [16.4, 16.75], [19.1, 19.7], [23.3, 23.8], [27.5, 28]]
    .forEach(p => pilar(p[0], p[1], 0));

  // display window [a,b] plus door [c,d]
  const local = (a, b, c, d, z, nx, marco, zocalo) => {
    const p = z + 0.35;
    caja(a, b, 0, zocalo, p - 0.15, p, 'concreto', 0x8c8069);
    ventana('frente', a, b, zocalo, 2.45, p, {vidrio: 0x2f3a40, marco, nx, grosor: 0.06});
    ventana('frente', c, d, 0.03, 2.45, p, {vidrio: 0x1d2327, marco, nx: 2, grosor: 0.08});
    caja(d - 0.18, d - 0.14, 0.9, 1.4, p - 0.12, p, 'metal', 0xb9b9b4);
  };
  // DHL
  local(0.65, 3.1, 3.2, 4.7, ZL, 3, 0xb9bab5, 0.3);
  aviso('frente', 0.65, 4.72, 2.48, 3.15, ZL - 0.03, 'DHL', {fondo: 0xf2b01e, tinta: 0xc8102e});
  aviso('frente', 0.9, 1.5, 1.3, 2.0, ZL + 0.26, 'DHL', {fondo: 0xf2c230, tinta: 0xc8102e});
  aviso('frente', 3.35, 3.85, 1.2, 1.9, ZL + 0.24, 'DHL', {fondo: 0xf2c230, tinta: 0xc8102e});
  // restaurant
  local(5.1, 7.3, 7.4, 8.75, ZL, 3, 0x4b3b2c, 0.5);
  aviso('frente', 5.1, 8.75, 2.55, 3.05, ZL - 0.03, 'RESTAURANTE', {fondo: 0x4a4030, tinta: 0xd9c9a0});
  // Retiro Express
  local(9.7, 11.6, 11.7, 12.75, 0, 3, 0x4d5552, 0.45);
  aviso('frente', 9.65, 12.85, 2.78, 3.15, -0.03, 'RETIRO EXPRESS', {fondo: 0x1d4a44, tinta: 0xd8d2ba});
  aviso('frente', 9.65, 12.85, 2.48, 2.78, -0.03, 'LICORES DELICATESSEN', {fondo: 0x1d4a44, tinta: 0xd8d2ba});
  // Farmacenter
  local(13.25, 15.1, 15.2, 16.35, 0, 2, 0xc4c6c4, 0.35);
  aviso('frente', 13.15, 16.45, 2.48, 3.1, -0.03, '+ farmacenter', {fondo: 0x1b4596, tinta: 0xf2f4f6});
  caja(12.88, 13.14, 0.5, 2.1, -0.12, 0, 'liso', 0x1f5aa5);
  ['D', 'R', 'O', 'G', 'A', 'S'].forEach((l, i) =>
    aviso('frente', 12.89, 13.13, 1.84 - i * 0.26, 2.09 - i * 0.26, -0.135, l, {fondo: 0x1f5aa5, tinta: 0xffffff}));
  aviso('frente', 13.4, 14.1, 1.7, 2.35, 0.26, 'FARMACIA', {fondo: 0xe9e9e6, tinta: 0x26457f});
  // entrance to the offices
  ventana('frente', 16.8, 18.1, 0.03, 2.45, 0.35, {vidrio: 0x7f8a8c, marco: 0xa9aba8, grosor: 0.05});
  ventana('frente', 18.15, 19.05, 0.03, 2.45, 0.35, {vidrio: 0x4b5558, marco: 0xa9aba8, grosor: 0.05});
  caja(18.25, 18.29, 0.8, 1.6, 0.22, 0.35, 'metal', 0xc8c8c4);
  // stationery shop
  local(19.75, 22.0, 22.1, 23.25, 0, 4, 0xb4b5b0, 0.45);
  aviso('frente', 19.65, 23.35, 2.8, 3.15, -0.03, 'PAPELERIA', {fondo: 0x1c2f73, tinta: 0xf0d264});
  aviso('frente', 19.65, 23.35, 2.48, 2.8, -0.03, 'Sus Proyectos Ltda', {fondo: 0x1c2f73, tinta: 0xf2f2f2});
  aviso('frente', 20.8, 22.0, 2.05, 2.38, 0.26, 'COPIAS IMPRESIONES', {fondo: 0xf0cc3c, tinta: 0x222222});
  // optician
  local(23.85, 26.2, 26.3, 27.45, 0, 3, 0xd0d1cc, 0.35);
  aviso('frente', 23.75, 27.55, 2.85, 3.15, -0.03, 'LA OPTICA', {fondo: 0xeba52c, tinta: 0x4e5a55});
  aviso('frente', 23.75, 27.55, 2.45, 2.85, -0.03, 'de los niños', {fondo: 0xeba52c, tinta: 0x22302e});

  // ---------- Corner pub: tent awning wrapping both streets ----------
  const XT = 32.3, ZT = -1.4, YB = 2.95;
  cuad([28.05, 3.9, ZL], [XD, 3.9, ZL], [XT, YB, ZT], [28.05, YB, ZT], 'liso', VERDE);
  cuad([XD, 3.9, ZL], [XD, 3.9, 14.6], [XT, YB, 14.6], [XT, YB, ZT], 'liso', VERDE);
  cuad([28.05, YB, ZT], [XT, YB, ZT], [XT, YB - 0.28, ZT], [28.05, YB - 0.28, ZT], 'liso', VERDE2);
  cuad([XT, YB, ZT], [XT, YB, 14.6], [XT, YB - 0.28, 14.6], [XT, YB - 0.28, ZT], 'liso', VERDE2);
  cuad([28.05, 3.9, ZL], [28.05, YB, ZT], [28.05, YB - 0.28, ZT], [28.05, 3.6, ZL], 'liso', VERDE2);
  cuad([XD, 3.9, 14.6], [XT, YB, 14.6], [XT, YB - 0.28, 14.6], [XD, 3.6, 14.6], 'liso', VERDE2);
  aviso('frente', 28.7, 31.9, YB - 0.26, YB - 0.02, ZT - 0.02, 'PUB & CERVECERIA', {fondo: 0x14392f, tinta: 0xe8e6da});
  [[28.1, ZT + 0.03], [XT - 0.1, ZT + 0.03], [XT - 0.1, 4.5], [XT - 0.1, 9.5], [XT - 0.1, 14.45]].forEach(q =>
    caja(q[0], q[0] + 0.07, 0, YB, q[1], q[1] + 0.07, 'metal', 0x2f3431));
  // pub front: service gate, glazing and door
  ventana('frente', 28.1, 28.85, 0.03, 2.4, ZL, {vidrio: 0x1b1d1d, marco: 0x5b5b57, nx: 5, ny: 2, grosor: 0.04});
  ventana('frente', 29.05, 30.4, 0.6, 2.5, ZL, {vidrio: 0x23211d, marco: 0x3b2c20, nx: 2});
  ventana('frente', 30.5, 31.45, 0.03, 2.5, ZL, {vidrio: 0x23211d, marco: 0x3b2c20, nx: 2});
  // pub side
  for (let i = 0; i < 6; i++) {
    const a = 1.9 + i * 2.12;
    ventana('der', a, a + 1.85, i === 2 ? 0.03 : 0.7, 2.5, XD, {vidrio: 0x23211d, marco: 0x3b2c20, nx: 2});
  }
  aviso('der', 7, 8.6, 2.55, 2.95, XD + 0.04, 'CERVEZA', {fondo: 0x101a3a, tinta: 0x5f8cff});

  // ---------- Right side facade: three groups of three windows ----------
  [2.0, 6.35, 10.7].forEach((g, gi) => {
    const paso = 1.07;
    for (let i = 0; i <= 3; i++) {
      const z = g + i * paso;
      caja(XD, XD + 0.13, 3.88, 12.2, z - 0.06, z + 0.06, 'concreto', ALETA);
    }
    for (let f = 0; f < 3; f++) {
      const y0 = PISOS[f][0], y1 = PISOS[f][1];
      caja(XD, XD + 0.11, y0 - 0.1, y0, g, g + 3 * paso, 'concreto', 0x8f8266);
      caja(XD, XD + 0.09, y1, y1 + 0.07, g, g + 3 * paso, 'concreto', 0x8f8266);
      for (let i = 0; i < 3; i++) {
        const a = g + i * paso + 0.08, b = g + (i + 1) * paso - 0.08;
        if (f === 0) {
          ventana('der', a, b, y0 + 0.02, y1 - 0.02, XD, {vidrio: VID, marco: 0xc9c8bf, grosor: 0.045, nx: 3, ny: 5});
        } else {
          ventana('der', a, b, y0 + 0.02, y1 - 0.02, XD, {vidrio: VID, marco: OSCURO, grosor: 0.06, saliente: 0.05});
          if ((i + f + gi) % 3 !== 0) {
            const m = a + (b - a) * 0.45;
            pano('der', m, m + 0.07, y0 + 0.08, y1 - 0.08, XD + 0.065, 'metal', BLANCO);
          }
        }
      }
    }
  });
  // stone joints between the window groups
  [[5.27, 6.28], [9.62, 10.63]].forEach(t => {
    for (let j = 0; j < 9; j++) {
      pano('der', t[0], t[1], 3.96 + j * 0.9, 4.84 + j * 0.9, XD + 0.015, 'concreto', TONOS[(j * 5 + 2) % 6]);
    }
  });

  // ---------- Back (inferred) ----------
  const trasera = (x0, x1, n, z) => {
    for (let f = 0; f < 3; f++) {
      rejilla(x0, x1, PISOS[f][0] + 0.2, PISOS[f][1], n, 1, (a0, a1, b0, b1) => {
        ventana('fondo', a0, a1, b0, b1, z, {vidrio: VID, marco: OSCURO, nx: 2});
      }, {margenX: 0.25, margenY: 0});
      caja(x0, x1, PISOS[f][0] + 0.08, PISOS[f][0] + 0.18, z, z + 0.08, 'concreto', 0x8f8266);
    }
  };
  trasera(1.2, 11.6, 5, 14.4);
  trasera(13.4, 19.0, 3, 11.7);
  trasera(20.8, 30.8, 5, 14.8);
  pano('fondo', 3, 4.1, 0, 2.2, 14.43, 'metal', 0x5d605e);
  pano('fondo', 15.6, 16.8, 0, 2.2, 11.73, 'metal', 0x5d605e);
  pano('fondo', 24.5, 25.6, 0, 2.2, 14.83, 'metal', 0x5d605e);

  // ---------- Left party wall: blank, with floor lines ----------
  [3.6, 6.45, 9.3].forEach(y =>
    pano('izq', 2.2, 14.3, y, y + 0.14, 0.03, 'concreto', ALETA));
}
