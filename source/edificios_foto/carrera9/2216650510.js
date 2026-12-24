export const medidas = { ancho: 5.0, fondo: 14.5, alto: 11.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9d9a92, GRISC = 0xb9b7b0, OSC = 0x7d7a73, AZUL = 0x2f7fc0, AZULO = 0x27689f;
  const BLANCO = 0xe4e6e6, CORTINA = 0x5e4a40, NEGRO = 0x23262b, MARCO = 0xb4b2ab, HIERRO = 0x2b2826;
  const XI = 0.7;   // side wall plane of the front part and ground floor
  const XB = 0.1;   // side plane of the overhanging upper floors
  const ZF = -0.5;  // front plane of the upper floors
  const ZB = 3.9;   // start of the side overhang
  const ZE = 14.4;  // back wall

  // ---------- Massing ----------
  caja(XI, 5, 0, 3.1, 0, ZE, 'concreto', GRISC);
  caja(XI, 5, 3.1, 9.2, ZF, 6.2, 'concreto', GRIS);
  caja(XB, 5, 3.1, 8.8, 6.2, ZE, 'concreto', GRISC);
  caja(XB, XI, 3.1, 9.2, ZB, 6.2, 'concreto', GRISC);

  // ---------- Front parapet and terrace ----------
  techo(XI, 5, ZF, 6.2, 9.21, 'concreto', OSC);
  caja(XI, 5, 9.2, 10.0, ZF, ZF + 0.18, 'concreto', GRIS);
  caja(XI, XI + 0.18, 9.2, 10.0, ZF + 0.18, ZB, 'concreto', GRIS);
  caja(4.82, 5, 9.2, 10.0, ZF + 0.18, 6.2, 'concreto', GRIS);
  caja(XI + 0.18, 4.82, 9.2, 9.75, 6.02, 6.2, 'concreto', GRISC);
  caja(XB, XI + 0.18, 9.2, 9.5, ZB, ZB + 0.15, 'concreto', GRIS);
  caja(XB, XB + 0.15, 9.2, 9.5, ZB + 0.15, 6.2, 'concreto', GRIS);
  // ledge above the third floor windows
  caja(XI - 0.1, 5, 8.78, 8.92, ZF - 0.14, ZF, 'concreto', OSC);
  caja(XI - 0.1, XI, 8.78, 8.92, ZF, ZB, 'concreto', OSC);

  // ---------- Sloped rear roof ----------
  inclinado(XB, 5, 9.5, 6.2, 8.85, 14.45, 'metal', 0x8b8a86);
  cuad([XB, 8.8, 6.2], [XB, 9.5, 6.2], [XB, 8.85, ZE], [XB, 8.8, ZE], 'concreto', GRISC);
  cuad([5, 8.8, 6.2], [5, 9.5, 6.2], [5, 8.85, ZE], [5, 8.8, ZE], 'concreto', GRISC);
  cuad([XB, 9.5, 6.2], [5, 9.5, 6.2], [5, 9.2, 6.2], [XB, 9.2, 6.2], 'concreto', GRISC);
  cuad([0.03, 9.38, 6.2], [0.03, 9.52, 6.2], [0.03, 8.87, 14.45], [0.03, 8.73, 14.45], 'liso', 0xd8d8d4);
  cuad([0.03, 9.52, 6.2], [XB, 9.52, 6.2], [XB, 8.87, 14.45], [0.03, 8.87, 14.45], 'liso', 0xd8d8d4);

  // ---------- Main facade: blue ground floor ----------
  pano('frente', XI, 5, 0, 3.1, -0.015, 'liso', AZUL);
  pano('izq', 0, 0.45, 0, 3.1, XI - 0.015, 'liso', AZUL);
  caja(XI - 0.12, 5, 3.0, 4.25, -0.68, ZF, 'liso', AZUL);
  caja(XI - 0.12, 5, 3.0, 3.1, ZF, 0, 'liso', AZULO);
  caja(XI - 0.12, XI, 3.1, 4.25, ZF, 0.45, 'liso', AZUL);
  caja(XI - 0.12, 5, 4.25, 4.33, -0.74, ZF, 'liso', 0x4b94cc);
  pano('frente', XI, 5, 0, 0.18, -0.025, 'concreto', OSC);

  // white folding garage doors
  const d0 = 1.12, d1 = 4.3;
  caja(d0 - 0.07, d1 + 0.07, 0.03, 2.85, -0.06, 0, 'metal', 0xc3c7c8);
  rejilla(d0, d1, 0.08, 2.78, 4, 1, (a0, a1, y0, y1) => {
    caja(a0 + 0.015, a1 - 0.015, y0, y1, -0.1, -0.06, 'metal', BLANCO);
    // vertical ribs
    for (let k = 1; k < 5; k++) {
      const x = a0 + (a1 - a0) * k / 5;
      pano('frente', x - 0.01, x + 0.01, y0 + 0.05, 1.9, -0.106, 'liso', 0xb6bbbd);
    }
    // small barred lights in the upper part
    rejilla(a0 + 0.1, a1 - 0.1, 2.02, 2.62, 2, 2, (b0, b1, v0, v1) => {
      pano('frente', b0 + 0.02, b1 - 0.02, v0 + 0.02, v1 - 0.02, -0.108, 'vidrio', 0x8d989d);
      const m = (b0 + b1) / 2;
      pano('frente', m - 0.012, m + 0.012, v0 + 0.02, v1 - 0.02, -0.114, 'metal', BLANCO);
    });
  });
  caja(2.74, 2.78, 1.0, 1.25, -0.14, -0.1, 'metal', 0x55595b);

  // street name plate
  aviso('frente', 0.68, 1.22, 3.12, 3.42, -0.7, 'Carrera 5', {fondo: 0x23614a, tinta: 0xffffff});

  // ---------- Main facade: upper windows ----------
  // second floor: wide dark window, five panes
  ventana('frente', 0.8, 4.05, 4.36, 6.05, ZF, {vidrio: NEGRO, marco: 0x4a4a4a, grosor: 0.06, nx: 5, ny: 1});
  // third floor: brown curtains, pale mullions
  ventana('frente', 0.8, 3.9, 7.1, 8.65, ZF, {vidrio: CORTINA, marco: MARCO, grosor: 0.06, nx: 5, ny: 1});
  caja(XI, 4.05, 6.98, 7.08, ZF - 0.08, ZF, 'concreto', OSC);
  // slab line and weather stains
  pano('frente', XI, 5, 6.12, 6.2, ZF - 0.01, 'concreto', OSC);
  pano('frente', 4.2, 4.55, 7.2, 8.7, ZF - 0.01, 'concreto', 0x918e86);
  // floodlight at the corner
  caja(0.95, 1.2, 6.3, 6.55, ZF - 0.2, ZF, 'metal', 0x222222);
  // lamp arm on the right
  caja(3.98, 4.02, 8.7, 8.74, ZF - 0.55, ZF, 'metal', 0xaaaaaa);
  caja(3.9, 4.1, 8.64, 8.71, ZF - 0.75, ZF - 0.5, 'metal', 0xd5d5d5);

  // ---------- Left side: front part ----------
  ventana('izq', 2.15, 3.6, 7.0, 8.4, XI, {vidrio: CORTINA, marco: MARCO, nx: 3, ny: 1});
  ventana('izq', 2.15, 3.6, 4.3, 5.85, XI, {vidrio: NEGRO, marco: 0x55524d, nx: 3, ny: 1});
  pano('izq', ZF, ZB, 6.12, 6.2, XI - 0.01, 'concreto', OSC);

  // ---------- Left side: projecting bay with corner glazing ----------
  const pisos = [[4.2, 5.8, 0x5b3a2c], [6.95, 8.4, CORTINA]];
  for (const [y0, y1, v] of pisos) {
    ventana('izq', ZB + 0.06, 6.5, y0, y1, XB, {vidrio: v, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 4, ny: 1});
    ventana('frente', XB + 0.04, XI - 0.03, y0, y1, ZB, {vidrio: v, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 1, ny: 1});
    // rear windows
    ventana('izq', 8.1, 9.7, y0 + 0.05, y1 - 0.05, XB, {vidrio: NEGRO, marco: 0x6a625a, saliente: 0.05, nx: 3, ny: 1});
    ventana('izq', 11.9, 13.2, y0 + 0.05, y1 - 0.05, XB, {vidrio: NEGRO, marco: 0x6a625a, saliente: 0.05, nx: 2, ny: 1});
    caja(XB - 0.07, XB, y0 - 0.1, y0 - 0.01, ZB, 6.6, 'concreto', OSC);
    caja(XB - 0.07, XB, y0 - 0.06, y0 + 0.03, 8.0, 9.8, 'concreto', OSC);
    caja(XB - 0.07, XB, y0 - 0.06, y0 + 0.03, 11.8, 13.3, 'concreto', OSC);
  }
  pano('izq', ZB, ZE, 6.12, 6.2, XB - 0.01, 'concreto', OSC);
  pano('izq', ZB, ZE, 3.1, 3.35, XB - 0.01, 'concreto', GRIS);

  // ---------- Left side: ground floor ----------
  pano('izq', 0.45, ZE, 0, 0.5, XI - 0.012, 'concreto', OSC);
  const rejas = [[0.8, 2.3, 1.2, 2.6], [2.8, 5.3, 0.9, 2.7]];
  for (const [a, b, y0, y1] of rejas) {
    ventana('izq', a, b, y0, y1, XI, {vidrio: NEGRO, marco: HIERRO, grosor: 0.06, nx: 2, ny: 1});
    const n = Math.round((b - a) / 0.16);
    for (let i = 1; i < n; i++) {
      const z = a + (b - a) * i / n;
      caja(XI - 0.1, XI - 0.04, y0, y1, z - 0.012, z + 0.012, 'metal', HIERRO);
    }
    caja(XI - 0.11, XI - 0.04, (y0 + y1) / 2 - 0.02, (y0 + y1) / 2 + 0.02, a, b, 'metal', HIERRO);
  }
  // entrance doors on the side street
  const puertas = [[6.3, 7.3, 0x4a2f25], [8.2, 10.5, 0x54382d], [11.6, 12.6, 0x3d3531]];
  for (const [a, b, c] of puertas) {
    caja(XI - 0.05, XI, 0.02, 2.5, a - 0.07, b + 0.07, 'metal', 0x6b625b);
    caja(XI - 0.08, XI - 0.05, 0.05, 2.43, a, b, 'metal', c);
    const n = Math.max(2, Math.round((b - a) / 0.5));
    for (let i = 1; i < n; i++) {
      const z = a + (b - a) * i / n;
      pano('izq', z - 0.012, z + 0.012, 0.05, 2.43, XI - 0.085, 'liso', 0x201a17);
    }
  }

  // ---------- Back ----------
  for (const y of [4.25, 7.0]) {
    ventana('fondo', 0.8, 2.2, y, y + 1.3, ZE, {vidrio: NEGRO, marco: 0x77736c, nx: 2, ny: 1});
    ventana('fondo', 3.1, 4.3, y, y + 1.3, ZE, {vidrio: NEGRO, marco: 0x77736c, nx: 2, ny: 1});
  }
  pano('fondo', XB, 5, 6.12, 6.2, ZE + 0.01, 'concreto', OSC);

  // ---------- Rooftop: antenna, red cloth, dish ----------
  caja(3.0, 3.05, 9.2, 11.5, 0.3, 0.35, 'metal', 0x8a8a8a);
  caja(2.1, 4.3, 11.42, 11.46, 0.31, 0.34, 'metal', 0x8a8a8a);
  for (let i = 0; i < 6; i++) {
    const x = 2.2 + i * 0.4;
    caja(x, x + 0.02, 11.3, 11.58, 0.31, 0.34, 'metal', 0x9a9a9a);
  }
  caja(4.2, 4.24, 9.2, 11.44, 0.31, 0.35, 'metal', 0x8a8a8a);
  cuad([3.0, 10.75, 0.32], [3.0, 9.8, 0.32], [2.35, 9.7, 0.2], [2.6, 10.3, 0.25], 'liso', 0xc92a2e);
  // satellite dish on the side parapet
  caja(XI + 0.05, XI + 0.1, 9.9, 10.35, 3.3, 3.35, 'metal', 0x555555);
  cuad([0.5, 10.2, 3.1], [1.0, 10.2, 3.1], [1.0, 10.65, 3.35], [0.5, 10.65, 3.35], 'metal', 0x4a4d50);
}
