export const medidas = { ancho: 13.4, fondo: 31.7, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa9acae, GRISC = 0xb9bcbd, BLANCO = 0xdcddda, OSC = 0x2b2d30;
  const VID = 0x5d6b70, VIDO = 0x343d42, MARCO = 0xd3d5d4, NEGRO = 0x1d1f22, TECHO = 0x85878a;
  const R = 13.2, B = 31.3;

  // ---------- Main volumes (floors 1 and 2) ----------
  caja(0, 5.8, 0, 2.8, 1.2, B, 'liso', 0x77797b);
  caja(0, 5.8, 2.8, 6.3, 0, B, 'concreto', GRIS);
  caja(5.8, 8.9, 0, 6.1, 2.9, B, 'concreto', GRIS);
  caja(8.9, R, 0, 6.1, 1.75, B, 'concreto', GRIS);
  techo(0, 5.8, 0, B, 6.31, 'concreto', TECHO);
  techo(5.8, R, 2.9, B, 6.11, 'concreto', TECHO);
  // roof parapets
  caja(0, 5.8, 6.3, 6.45, 0, 0.18, 'liso', GRISC);
  caja(0, 0.18, 6.3, 6.5, 0.18, B, 'liso', GRISC);
  caja(8.9, R, 6.1, 6.25, 1.75, 1.93, 'liso', GRISC);
  caja(R - 0.18, R, 6.1, 6.5, 1.93, B, 'liso', GRISC);
  caja(0, R, 6.1, 6.6, B - 0.18, B, 'liso', GRISC);

  // ---------- Second floor, left wing: six-pane ribbon window ----------
  ventana('frente', 0.3, 5.6, 3.65, 5.6, 0, {vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.06, nx: 6, ny: 1});
  caja(0.3, 5.6, 3.93, 3.98, -0.05, 0, 'metal', MARCO);
  caja(0.2, 5.7, 3.55, 3.65, -0.1, 0, 'liso', GRISC);

  // ---------- Balcony ----------
  caja(5.8, 8.9, 2.8, 3.55, 0.25, 2.9, 'concreto', GRIS);
  baranda('frente', 5.8, 8.88, 3.55, 0.3, {alto: 0.9, color: 0x9a9fa1, vidrio: 0x8d979a});
  baranda('der', 0.3, 1.75, 3.55, 8.86, {alto: 0.9, color: 0x9a9fa1, vidrio: 0x8d979a});
  ventana('frente', 5.95, 8.75, 3.6, 5.25, 2.9, {vidrio: VIDO, marco: 0x8b8f91, grosor: 0.07, nx: 4, ny: 1});
  pano('frente', 8.3, 8.62, 4.75, 5.05, 2.82, 'liso', 0xd9a520);
  caja(5.8, 8.9, 5.35, 5.8, 1.9, 2.1, 'concreto', GRIS);
  // blue awning
  inclinado(5.85, 8.95, 5.7, 0.4, 6.25, 2.92, 'liso', 0x2c6fc4);
  cuad([5.85, 5.52, 0.4], [8.95, 5.52, 0.4], [8.95, 5.7, 0.4], [5.85, 5.7, 0.4], 'liso', 0x1f57a5);
  for (const x of [5.88, 8.86]) {
    cuad([x, 5.64, 0.42], [x, 5.7, 0.42], [x, 5.2, 2.9], [x, 5.14, 2.9], 'metal', 0xd0d2d3);
  }

  // ---------- Second floor, right block: four large panes ----------
  rejilla(9.05, 13.1, 3.8, 5.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.75, {vidrio: VID, marco: 0xc3c6c6, grosor: 0.06, saliente: 0.05});
  }, {margenX: 0.06, margenY: 0});
  for (let i = 0; i <= 4; i++) {
    const x = 9.05 + i * 4.05 / 4;
    caja(x - 0.055, x + 0.055, 3.75, 5.4, 1.62, 1.75, 'liso', BLANCO);
  }
  caja(8.9, R, 5.4, 5.5, 1.62, 1.75, 'liso', GRISC);

  // ---------- Sura sign ----------
  caja(8.9, R, 2.8, 3.75, 1.1, 1.75, 'liso', 0x3b4645);
  pano('frente', 8.9, 12.1, 2.85, 3.7, 1.08, 'liso', 0x414d4b);
  aviso('frente', 9.0, 10.3, 3.12, 3.45, 1.06, 'ASESOR AUTORIZADO', {fondo: 0x414d4b, tinta: 0xe4e8e6});
  aviso('frente', 10.8, 12.05, 2.92, 3.64, 1.06, 'sura', {fondo: 0x414d4b, tinta: 0x7fc6c0});
  pano('frente', 12.1, R, 2.85, 3.7, 1.08, 'liso', 0x78bccb);
  aviso('frente', 12.15, 13.15, 2.9, 3.25, 1.06, 'MEDICINA PREPAGADA', {fondo: 0x3f9fc0, tinta: 0xffffff});

  // ---------- Ground floor, left wing (recessed) ----------
  ventana('frente', 0.2, 1.7, 0.05, 2.6, 1.2, {vidrio: VIDO, marco: 0x55585a, nx: 3, ny: 3});
  caja(1.8, 2.0, 0, 2.8, 1.0, 1.2, 'liso', 0x8c8f91);
  ventana('frente', 2.1, 4.6, 0.45, 2.45, 1.2, {vidrio: 0x7d8788, marco: 0xb5b8b8, nx: 4, ny: 2});
  rejilla(2.2, 4.5, 0.55, 2.35, 4, 2, (a0, a1, y0, y1, i, j) => {
    if ((i + j) % 2 === 0) pano('frente', a0, a1, y0, y1, 1.13, 'liso', (i % 2) ? 0xb9bfba : 0xa7b0b0);
  }, {margenX: 0.12, margenY: 0.12});
  ventana('frente', 4.75, 5.6, 0.05, 2.45, 1.2, {vidrio: VIDO, marco: 0x4a4d50, nx: 1, ny: 2});
  caja(5.6, 5.8, 0, 2.8, 0.95, 1.2, 'liso', 0x6b6e70);

  // ---------- Graffiti wall under the balcony ----------
  pano('frente', 5.8, 8.9, 0, 2.8, 2.87, 'liso', NEGRO);
  pano('der', 1.2, 2.9, 0, 2.8, 5.82, 'liso', OSC);
  pano('izq', 1.75, 2.9, 0, 2.8, 8.88, 'liso', OSC);
  aviso('frente', 6.1, 7.6, 1.45, 2.3, 2.84, 'LEBRK', {fondo: NEGRO, tinta: 0xe3e3e3});
  aviso('frente', 7.75, 8.75, 1.75, 2.45, 2.84, 'CHOMPA', {fondo: NEGRO, tinta: 0x6fb2cf});
  aviso('frente', 7.1, 8.2, 0.95, 1.4, 2.84, 'NASK', {fondo: NEGRO, tinta: 0x7a4a94});

  // ---------- Sura shopfront with folding grilles ----------
  pano('frente', 8.9, 11.95, 0, 2.8, 1.73, 'liso', NEGRO);
  const trazo = (xa, ya, xb, yb, z) => cuad([xa, ya - 0.022, z], [xb, yb - 0.022, z], [xb, yb + 0.022, z], [xa, ya + 0.022, z], 'metal', 0xa9adae);
  const bahias = [[9.0, 9.95], [10.05, 10.95], [11.05, 11.85]];
  bahias.forEach((b, k) => {
    ventana('frente', b[0], b[1], 0.1, 2.65, 1.73, {vidrio: 0x2b343b, marco: 0x141618, grosor: 0.07, nx: k === 1 ? 2 : 1, ny: 1});
    const g0 = b[0] + 0.08, g1 = k === 0 ? b[1] - 0.08 : b[0] + (b[1] - b[0]) * 0.48;
    const n = k === 0 ? 2 : 1, w = (g1 - g0) / n, h = 0.3;
    for (let i = 0; i < n; i++) for (let j = 0; j < 8; j++) {
      const xa = g0 + i * w, y = 0.18 + j * h;
      trazo(xa, y, xa + w, y + h, 1.64);
      trazo(xa, y + h, xa + w, y, 1.64);
    }
  });
  caja(8.9, 9.0, 0, 2.8, 1.6, 1.75, 'liso', OSC);
  caja(11.85, 11.95, 0, 2.8, 1.6, 1.75, 'liso', OSC);

  // ---------- Red PagaTodo kiosk ----------
  caja(11.95, R, 0, 2.55, 1.15, 1.75, 'liso', 0xc4262c);
  caja(11.85, R, 2.2, 2.72, 0.95, 1.75, 'liso', 0xd22a30);
  aviso('frente', 11.9, 12.75, 2.26, 2.66, 0.93, 'PAGA TODO', {fondo: 0xd22a30, tinta: 0xffffff});
  pano('frente', 12.78, 13.17, 2.26, 2.66, 0.93, 'liso', 0x2850a0);
  ventana('frente', 12.03, 12.58, 1.2, 2.1, 1.15, {vidrio: 0x59666c, marco: 0xe2e2e0, grosor: 0.05});
  ventana('frente', 12.63, 13.15, 1.2, 2.1, 1.15, {vidrio: 0x59666c, marco: 0xe2e2e0, grosor: 0.05});
  aviso('frente', 12.03, 12.58, 0.25, 1.05, 1.13, 'TODO', {fondo: 0x2850a0, tinta: 0xffffff});
  aviso('frente', 12.63, 13.13, 0.25, 1.05, 1.13, 'PAGA', {fondo: 0xe23a35, tinta: 0xffe25a});

  // ---------- Set-back white third floor ----------
  const Z3 = 19;
  caja(0.1, 4.0, 6.1, 9.3, 3.0, Z3, 'liso', BLANCO);
  caja(4.0, 7.0, 6.1, 9.8, 3.0, Z3, 'liso', BLANCO);
  caja(7.0, R, 6.1, 9.8, 4.2, Z3, 'liso', BLANCO);
  caja(10.5, R, 7.95, 10.1, 3.5, 9, 'liso', 0xd2d4d3);
  // thin eaves
  caja(0, 4.0, 9.3, 9.42, 2.8, Z3, 'liso', 0xc6c8c7);
  caja(3.9, 7.1, 9.8, 9.94, 2.75, Z3, 'liso', 0xc6c8c7);
  caja(7.1, 10.5, 9.8, 9.94, 3.85, Z3, 'liso', 0xc6c8c7);
  caja(10.5, R, 9.8, 9.94, 9, Z3, 'liso', 0xc6c8c7);
  caja(10.4, R, 10.1, 10.22, 3.35, 9.1, 'liso', 0xb3b6b7);
  techo(0.1, 3.9, 3.0, Z3, 9.44, 'concreto', TECHO);
  techo(4.0, 10.4, 4.2, Z3, 9.96, 'concreto', TECHO);
  techo(10.5, R, 3.5, 9, 10.24, 'concreto', TECHO);
  // third-floor front windows
  ventana('frente', 0.35, 3.75, 7.7, 9.05, 3.0, {vidrio: VID, marco: 0x9a9d9e, nx: 4, ny: 1});
  ventana('frente', 4.7, 6.4, 8.15, 9.4, 3.0, {vidrio: VIDO, marco: 0x6d7072, nx: 3, ny: 1});
  baranda('frente', 4.75, 6.35, 8.17, 2.93, {alto: 1.2, color: 0x55585a, cada: 0.2});
  ventana('frente', 7.25, 10.35, 8.0, 9.5, 4.2, {vidrio: VIDO, marco: 0x55504a, nx: 4, ny: 1});
  pano('frente', 7.0, 10.5, 7.3, 7.42, 4.18, 'liso', 0xa5a8a9);
  ventana('frente', 10.9, 13.1, 8.3, 9.65, 3.5, {vidrio: 0x4a5558, marco: 0x55585a, nx: 3, ny: 1});
  // lower barred window under the projecting box
  ventana('frente', 10.6, 13.1, 6.95, 7.8, 4.2, {vidrio: VIDO, marco: 0x8c8f90, nx: 5, ny: 1});
  baranda('frente', 10.6, 13.1, 6.95, 4.12, {alto: 0.82, color: 0xd5d7d6, cada: 0.17});

  // ---------- Roof elements ----------
  caja(5.0, 7.8, 9.8, 10.8, 13.5, 16.5, 'liso', 0xc6c8c7);
  techo(5.0, 7.8, 13.5, 16.5, 10.82, 'concreto', TECHO);
  for (let i = 0; i < 3; i++) {
    const x = 2.2 + i * 3.6;
    caja(x, x + 1.6, 6.1, 6.6, 23, 26, 'metal', 0x8e9294);
    techo(x + 0.1, x + 1.5, 23.1, 25.9, 6.62, 'vidrio', 0x7e8d92);
  }

  // ---------- Rear (inferred) ----------
  rejilla(0.6, 12.6, 7.5, 9.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, Z3, {vidrio: VIDO, marco: 0x8c8f90, nx: 3, ny: 1});
  }, {margenX: 0.35, margenY: 0.1});
  rejilla(0.6, 12.6, 3.7, 5.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, B, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  }, {margenX: 0.35, margenY: 0.1});
  rejilla(0.6, 12.6, 0.9, 2.4, 4, 1, (a0, a1, y0, y1, i) => {
    if (i === 1) {
      pano('fondo', a0 + 0.4, a1 - 0.4, 0, 2.3, B + 0.02, 'metal', 0x5a5d60);
    } else {
      ventana('fondo', a0, a1, y0, y1, B, {vidrio: VIDO, marco: 0x8c8f90, nx: 3, ny: 1});
    }
  }, {margenX: 0.35, margenY: 0.1});
}
