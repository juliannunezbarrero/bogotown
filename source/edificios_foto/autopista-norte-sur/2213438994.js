export const medidas = { ancho: 6.0, fondo: 16.9, alto: 12.5 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5f49, ROJO = 0x8a4636, CLARO = 0xa87860, CONC = 0x9b9389;
  const MARCO = 0x2b2826, OSC = 0x1d1b1a, BEIGE = 0x8d8868, AMAR = 0xc79a2c, BLANCO = 0xdedcd4;
  const F = -0.5;   // upper floors plane (cantilevered over the ground floor)
  const R = 0.9;    // recessed shopfront plane
  const X0 = 0.03, X1 = 5.97;

  // ---------- Massing ----------
  caja(X0, X1, 0, 3.0, R, 16.9, 'ladrillo', LAD);
  caja(X0, X1, 3.0, 10.35, F, 16.88, 'ladrillo', LAD);
  caja(X0, X1, 10.35, 12.32, F, 16.88, 'ladrillo', CLARO);
  // lintel and piers of the ground floor
  caja(X0, X1, 2.4, 3.0, 0, R, 'concreto', CONC);
  caja(X0, 0.4, 0, 2.4, 0, R, 'ladrillo', ROJO);
  caja(2.45, 3.15, 0, 2.4, 0, R, 'ladrillo', LAD);
  caja(5.68, X1, 0, 2.4, 0, R, 'ladrillo', ROJO);
  // patterned left pier: pale courses
  for (let i = 0; i < 8; i++) {
    caja(0.06, 0.38, 0.2 + i * 0.27, 0.28 + i * 0.27, -0.03, 0, 'liso', 0xc9b9a6);
  }

  // slab edges, visible on the front and the party walls
  caja(0, 6, 2.98, 3.12, F - 0.05, 16.9, 'concreto', CONC);
  [5.5, 8.0, 10.35].forEach(function (y) {
    caja(0, 6, y - 0.05, y + 0.05, F - 0.03, 16.9, 'concreto', 0x94796a);
  });

  // ---------- Red brick spandrels ----------
  caja(X0, X1, 4.95, 5.4, F - 0.04, F, 'ladrillo', ROJO);
  caja(X0, X1, 5.55, 5.72, F - 0.04, F, 'ladrillo', ROJO);
  caja(X0, X1, 7.42, 7.92, F - 0.04, F, 'ladrillo', ROJO);
  caja(X0, X1, 8.05, 8.22, F - 0.04, F, 'ladrillo', ROJO);
  caja(X0, X1, 9.82, 10.28, F - 0.04, F, 'ladrillo', CLARO);

  // ---------- Main facade windows ----------
  const pisos = [
    { y0: 3.3,  y1: 4.85, a: [0.28, 2.95], b: [3.05, 5.8], va: 0x4a3f3a, vb: 0x493d38, nx: 4 },
    { y0: 5.8,  y1: 7.32, a: [0.28, 2.95], b: [3.05, 5.8], va: 0x57524d, vb: 0x5a544e, nx: 3 },
    { y0: 8.3,  y1: 9.75, a: [0.28, 2.88], b: [3.12, 5.8], va: 0x6b6761, vb: 0x7a746c, nx: 3 },
    { y0: 10.7, y1: 11.95, a: [0.35, 2.7], b: [3.2, 5.75], va: 0x2f353a, vb: 0x2b3136, nx: 3 }
  ];
  pisos.forEach(function (f) {
    ventana('frente', f.a[0], f.a[1], f.y0, f.y1, F, { vidrio: f.va, marco: MARCO, nx: f.nx, ny: 1, grosor: 0.06 });
    ventana('frente', f.b[0], f.b[1], f.y0, f.y1, F, { vidrio: f.vb, marco: MARCO, nx: f.nx, ny: 1, grosor: 0.06 });
    caja(f.a[0] - 0.05, f.b[1] + 0.05, f.y0 - 0.08, f.y0, F - 0.1, F, 'concreto', 0xa3897a);
  });
  // pale post between the fourth-floor windows
  caja(2.94, 3.06, 8.3, 9.75, F - 0.07, F, 'liso', 0xd2d0ca);

  // ---------- Ground floor: D'Cortinas ----------
  pano('frente', 0.4, 2.45, 0, 2.4, R - 0.01, 'liso', OSC);
  ventana('frente', 0.45, 1.6, 0.9, 2.3, R - 0.02, { vidrio: 0x3a3b38, marco: 0x6d6a62, nx: 2, ny: 1 });
  // white display rack
  caja(0.45, 1.6, 0, 0.08, 0.15, 0.6, 'metal', BLANCO);
  caja(0.45, 1.6, 0.98, 1.04, 0.15, 0.6, 'metal', BLANCO);
  caja(0.48, 1.57, 0.08, 0.98, 0.3, 0.58, 'liso', 0x77736c);
  for (let i = 0; i < 7; i++) {
    const x = 0.45 + i * 0.185;
    caja(x, x + 0.04, 0.05, 1.0, 0.15, 0.2, 'metal', BLANCO);
  }
  caja(0.45, 1.6, 0.5, 0.54, 0.15, 0.3, 'metal', BLANCO);
  // curtain samples beside the entrance
  for (let i = 0; i < 3; i++) {
    caja(0.42, 0.5, 1.15, 2.35, 0.15 + i * 0.22, 0.3 + i * 0.22, 'liso', [0xa33a30, 0xd8cdb8, 0x7d3028][i]);
  }
  // dark passage door
  caja(1.68, 1.75, 0, 2.4, R - 0.1, R, 'metal', 0x5d5b52);
  caja(2.38, 2.45, 0, 2.4, R - 0.1, R, 'metal', 0x5d5b52);
  pano('frente', 1.75, 2.38, 0, 2.3, R - 0.03, 'liso', 0x0f0f10);

  // beige metal door between both shops
  caja(2.53, 3.09, 0, 2.3, -0.05, 0, 'metal', BEIGE);
  ventana('frente', 2.6, 3.02, 1.15, 2.1, -0.05, { vidrio: 0x3f4440, marco: BEIGE, nx: 3, ny: 4, grosor: 0.04, saliente: 0.03 });
  pano('frente', 2.6, 3.02, 0.15, 1.0, -0.06, 'metal', 0x7a7557);

  // ---------- Ground floor: Ferreteria Portal Norte ----------
  pano('frente', 3.15, 5.68, 0, 2.4, R - 0.01, 'liso', OSC);
  ventana('frente', 3.2, 4.85, 0.95, 2.35, R - 0.02, { vidrio: 0x34352f, marco: 0x4b4030, nx: 4, ny: 2 });
  // shelves with merchandise
  const merc = [0xb5452f, 0xc9a23a, 0x3f6d8e, 0xb9b5aa, 0x5c7a45, 0x8a8f92];
  for (let j = 0; j < 4; j++) {
    const y = 0.1 + j * 0.52;
    caja(3.2, 4.85, y, y + 0.04, 0.45, R, 'metal', AMAR);
    for (let i = 0; i < 7; i++) {
      const x = 3.24 + i * 0.23;
      caja(x, x + 0.17, y + 0.04, y + 0.22 + ((i * 3 + j) % 4) * 0.05, 0.55, 0.8, 'liso', merc[(i * 5 + j * 2) % 6]);
    }
  }
  // yellow security grille
  for (let i = 0; i < 12; i++) {
    const x = 3.18 + i * 0.15;
    caja(x, x + 0.025, 0, 2.4, 0.2, 0.225, 'metal', i % 4 === 0 ? AMAR : 0x4a4338);
  }
  [0.05, 0.62, 1.2, 1.8, 2.34].forEach(function (y) {
    caja(3.15, 4.86, y, y + 0.04, 0.19, 0.235, 'metal', AMAR);
  });
  // open entrance on the right
  pano('frente', 4.95, 5.62, 0, 2.3, R - 0.03, 'liso', 0x121211);
  caja(4.86, 4.94, 0, 2.4, 0.18, R, 'metal', 0x4a4338);

  // ---------- Signs ----------
  caja(0.2, 2.82, 2.32, 3.0, -0.4, 0, 'metal', 0x3b4a3c);
  aviso('frente', 0.22, 2.8, 2.54, 2.98, -0.41, "D'CORTINAS", { fondo: 0x3c5a45, tinta: 0xeeeade });
  aviso('frente', 0.22, 2.8, 2.34, 2.54, -0.41, 'DE FABRICA', { fondo: 0x3c5a45, tinta: 0xeeeade });

  caja(2.92, 5.95, 2.38, 2.98, -0.4, 0, 'metal', 0x8e2f2c);
  pano('frente', 2.94, 3.92, 2.4, 2.96, -0.41, 'liso', 0x2c4f94);
  // simple tool icons on the blue panel
  cuad([3.02, 2.5, -0.42], [3.07, 2.46, -0.42], [3.23, 2.82, -0.42], [3.18, 2.86, -0.42], 'liso', 0xf0f0ee);
  pano('frente', 3.11, 3.28, 2.79, 2.87, -0.425, 'liso', 0xf0f0ee);
  pano('frente', 3.38, 3.54, 2.6, 2.76, -0.42, 'liso', 0xf0f0ee);
  pano('frente', 3.44, 3.48, 2.47, 2.88, -0.42, 'liso', 0xf0f0ee);
  pano('frente', 3.66, 3.84, 2.58, 2.72, -0.42, 'liso', 0xf0f0ee);
  pano('frente', 3.69, 3.72, 2.72, 2.86, -0.42, 'liso', 0xf0f0ee);
  pano('frente', 3.78, 3.81, 2.72, 2.86, -0.42, 'liso', 0xf0f0ee);
  aviso('frente', 3.92, 5.93, 2.75, 2.96, -0.41, 'FERRETERIA', { fondo: 0xc23a38, tinta: 0xf4e9dc });
  aviso('frente', 3.92, 5.93, 2.4, 2.75, -0.41, 'Portal Norte', { fondo: 0xc23a38, tinta: 0xffffff });

  // ---------- Rear facade ----------
  for (let i = 0; i < 4; i++) {
    const y = 3.95 + i * 2.45;
    ventana('fondo', 0.6, 2.5, y, y + 1.2, 16.88, { vidrio: 0x4a5054, marco: MARCO, nx: 3, ny: 1 });
    ventana('fondo', 3.5, 5.4, y, y + 1.2, 16.88, { vidrio: 0x4a5054, marco: MARCO, nx: 3, ny: 1 });
  }

  // ---------- Roof: thin metal cover with a dark projecting eave ----------
  caja(0, 6, 12.3, 12.42, F - 0.25, 16.9, 'metal', 0x4b4d4e);
  techo(0.05, 5.95, F - 0.2, 16.85, 12.43, 'metal', 0x85898a);
  for (let i = 0; i < 11; i++) {
    const x = 0.25 + i * 0.54;
    caja(x, x + 0.06, 12.42, 12.48, F - 0.2, 16.85, 'metal', 0x7b7f80);
  }
  caja(0, 6, 12.42, 12.5, F - 0.25, F - 0.17, 'metal', 0x4b4d4e);
}
