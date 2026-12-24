export const medidas = { ancho: 8.9, fondo: 8.6, alto: 5.5 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const SALMON = 0xe39478, SALMON2 = 0xd98a6e, GRANATE = 0x8a4034, BLANCO = 0xecebea;
  const PANEL = 0xd6d7d9, CREMA = 0xd9d3c4, VID = 0x46525c, GRIS = 0x8d8f8e, TEJA = 0x96523f;
  const LAD = 0xb0694c, REV = 0xa39a8c, OSC = 0x33363a;
  const W = 8.9, D = 8.6, XU = 3.7, H1 = 3.1, H2 = 5.2;

  // ---------- massing ----------
  caja(0, W, 0, H1, 0, D, 'liso', SALMON);
  caja(0, XU, H1, H2, 0, D, 'liso', SALMON);
  // front parapet continuing to the right of the upper floor
  caja(XU, 5.85, H1, 3.75, 0, 0.16, 'liso', SALMON);
  caja(XU, 5.85, 3.75, 3.79, 0, 0.18, 'liso', SALMON2);
  // rear terrace: floor and party parapets
  techo(XU, W, 0.16, D, H1 + 0.02, 'concreto', 0x8b8780);
  caja(W - 0.14, W, H1, 3.5, 0.3, D, 'ladrillo', LAD);
  caja(XU, W - 0.14, H1, 3.6, D - 0.14, D, 'ladrillo', LAD);

  // ---------- upper roof: corrugated sheet with cream fascia ----------
  caja(0, XU + 0.22, H2, 5.3, 0.14, D, 'liso', CREMA);
  techo(0, XU + 0.22, 0.14, D, 5.31, 'metal', GRIS);
  for (let i = 0; i < 19; i++) {
    const x = 0.04 + i * 0.205;
    caja(x, x + 0.08, 5.3, 5.35, 0.14, D, 'metal', i % 5 === 2 ? 0xa3a5a3 : GRIS);
  }
  caja(0, XU, H2, 5.42, 0, 0.14, 'liso', SALMON);
  caja(0, XU + 0.03, 5.42, 5.47, 0, 0.17, 'liso', 0xb9705a);

  // ---------- tiled eave across the whole facade ----------
  const eave = (x0, x1, n, colA, colB) => {
    const yF = 3.05, yB = 3.27, zF = -0.38, zB = 0;
    inclinado(x0, x1, yF, zF, yB, zB, 'liso', colB);
    cuad([x0, yF - 0.05, zF], [x1, yF - 0.05, zF], [x1, yF - 0.05, zB], [x0, yF - 0.05, zB], 'liso', GRANATE);
    pano('frente', x0, x1, yF - 0.05, yF, zF, 'liso', GRANATE);
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + w * 0.1, b = a + w * 0.8, m = (a + b) / 2, h = 0.07;
      cuad([a, yF, zF], [m, yF + h, zF], [m, yB + h, zB], [a, yB, zB], 'liso', colA);
      cuad([m, yF + h, zF], [b, yF, zF], [b, yB, zB], [m, yB + h, zB], 'liso', colB);
      cuad([a, yF, zF], [m, yF + h, zF], [b, yF, zF], [m, yF, zF], 'liso', colB);
    }
    cuad([x0, yF - 0.05, zF], [x0, yF, zF], [x0, yB, zB], [x0, yF - 0.05, zB], 'liso', colB);
    cuad([x1, yF - 0.05, zF], [x1, yF, zF], [x1, yB, zB], [x1, yF - 0.05, zB], 'liso', colB);
  };
  eave(0, 5.75, 34, TEJA, 0x7c4031);
  eave(5.75, W, 19, 0xa3968a, 0x85695c);

  // ---------- maroon skirting ----------
  caja(0, 2.15, 0, 0.13, -0.03, 0.01, 'liso', GRANATE);
  caja(2.95, 5.68, 0, 0.13, -0.03, 0.01, 'liso', GRANATE);

  // ---------- helper: barred window with maroon surround ----------
  const reja = (a0, a1, y0, y1, nx, bars, rows) => {
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.06, y1 + 0.06, -0.03, 0.01, 'liso', GRANATE);
    ventana('frente', a0, a1, y0, y1, -0.035, { vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.05, nx: nx, ny: 1 });
    for (let i = 1; i < bars; i++) {
      const x = a0 + (a1 - a0) * i / bars;
      caja(x - 0.009, x + 0.009, y0, y1, -0.1, -0.035, 'metal', BLANCO);
    }
    for (let j = 1; j <= rows; j++) {
      const y = y0 + (y1 - y0) * j / (rows + 1);
      caja(a0, a1, y - 0.009, y + 0.009, -0.1, -0.035, 'metal', BLANCO);
    }
  };
  // ground floor windows
  reja(0.8, 1.93, 1.0, 2.18, 3, 7, 4);
  reja(3.32, 4.3, 0.93, 2.18, 3, 7, 4);
  // upper window
  caja(0.79, 2.21, 3.67, 4.81, -0.03, 0.01, 'liso', GRANATE);
  ventana('frente', 0.85, 2.15, 3.73, 4.75, -0.035, { vidrio: 0x79756e, marco: BLANCO, grosor: 0.07, saliente: 0.05, nx: 4, ny: 1 });
  for (const x of [1.03, 1.97]) caja(x - 0.012, x + 0.012, 3.73, 4.75, -0.08, -0.035, 'metal', BLANCO);

  // ---------- house door (glazed top, panel below) ----------
  caja(2.15, 2.95, 0, 2.16, -0.03, 0.01, 'liso', GRANATE);
  caja(2.21, 2.89, 0, 2.1, -0.05, 0.01, 'metal', BLANCO);
  ventana('frente', 2.3, 2.8, 0.85, 2.0, -0.055, { vidrio: 0x7b8790, marco: BLANCO, grosor: 0.04, saliente: 0.03, nx: 4, ny: 6 });
  caja(2.3, 2.52, 0.15, 0.72, -0.065, -0.04, 'metal', PANEL);
  caja(2.58, 2.8, 0.15, 0.72, -0.065, -0.04, 'metal', PANEL);
  caja(2.82, 2.86, 0.95, 1.07, -0.09, -0.04, 'metal', OSC);
  // number plate
  caja(2.42, 2.7, 2.24, 2.34, -0.025, 0.01, 'liso', OSC);
  pano('frente', 2.46, 2.54, 2.26, 2.32, -0.03, 'liso', BLANCO);
  pano('frente', 2.58, 2.66, 2.26, 2.32, -0.03, 'liso', BLANCO);

  // ventilation grille under the right window
  caja(3.27, 3.77, 0.17, 0.61, -0.035, 0.01, 'metal', BLANCO);
  rejilla(3.3, 3.74, 0.2, 0.58, 5, 4, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.012, a1 - 0.012, y0 + 0.012, y1 - 0.012, -0.04, 'liso', 0x77736d);
  });
  // meter box at the left end
  caja(0.1, 0.46, 1.15, 1.75, -0.06, 0.01, 'metal', 0xcfcbc2);
  rejilla(0.13, 0.43, 1.19, 1.71, 2, 2, (a0, a1, y0, y1) => {
    pano('frente', a0 + 0.02, a1 - 0.02, y0 + 0.03, y1 - 0.03, -0.065, 'metal', 0x9b9c99);
  });

  // ---------- garage bay: projecting pilasters and lintel ----------
  const pil = (a, b) => {
    caja(a, b, 0, 3.0, -0.12, 0.01, 'liso', SALMON);
    caja(a, b, 0, 0.13, -0.14, 0.01, 'liso', GRANATE);
  };
  pil(5.6, 5.74);
  pil(6.43, 6.63);
  pil(8.68, W);
  caja(5.74, 8.68, 2.82, 3.0, -0.12, 0.01, 'liso', SALMON);
  // maroon edges of the pilasters
  for (const x of [5.72, 6.41, 6.61, 8.66]) caja(x, x + 0.04, 0, 2.82, -0.13, 0.01, 'liso', GRANATE);
  caja(5.74, 8.68, 2.79, 2.83, -0.13, 0.01, 'liso', GRANATE);

  const herraje = (a0, a1, y0, y1, p) => {
    // staggered ornamental bars in front of the dark glass
    const n = 4, m = 4, w = (a1 - a0) / n, h = (y1 - y0) / m;
    for (let i = 1; i < n; i++) caja(a0 + i * w - 0.007, a0 + i * w + 0.007, y0, y1, p - 0.02, p, 'metal', BLANCO);
    for (let i = 0; i < n; i++) for (let j = 1; j < m; j++) {
      const y = y0 + j * h + (i % 2 ? h * 0.35 : -h * 0.1);
      pano('frente', a0 + i * w, a0 + (i + 1) * w, y - 0.008, y + 0.008, p - 0.015, 'metal', BLANCO);
    }
  };

  // pedestrian door with transom
  caja(5.76, 6.41, 0, 2.79, -0.03, 0.01, 'metal', BLANCO);
  ventana('frente', 5.8, 6.37, 2.2, 2.73, -0.035, { vidrio: 0x2f363c, marco: BLANCO, grosor: 0.04, saliente: 0.03, nx: 1, ny: 1 });
  herraje(5.84, 6.33, 2.24, 2.69, -0.04);
  caja(5.79, 6.38, 0.03, 2.12, -0.05, -0.02, 'metal', BLANCO);
  caja(5.87, 6.3, 1.25, 2.0, -0.065, -0.04, 'metal', PANEL);
  caja(5.87, 6.06, 0.15, 1.1, -0.065, -0.04, 'metal', PANEL);
  caja(6.11, 6.3, 0.15, 1.1, -0.065, -0.04, 'metal', PANEL);
  caja(6.32, 6.36, 1.1, 1.24, -0.09, -0.04, 'metal', OSC);

  // three-leaf garage door
  caja(6.65, 8.66, 0, 2.79, -0.03, 0.01, 'metal', BLANCO);
  for (let k = 0; k < 3; k++) {
    const a = 6.68 + k * 0.655, b = a + 0.635;
    caja(a, b, 0.03, 2.76, -0.05, -0.02, 'metal', BLANCO);
    ventana('frente', a + 0.04, b - 0.04, 2.08, 2.71, -0.055, { vidrio: 0x2f363c, marco: BLANCO, grosor: 0.035, saliente: 0.03, nx: 1, ny: 1 });
    herraje(a + 0.075, b - 0.075, 2.12, 2.67, -0.06);
    caja(a + 0.07, b - 0.07, 1.15, 1.95, -0.065, -0.04, 'metal', PANEL);
    caja(a + 0.07, a + 0.295, 0.15, 1.02, -0.065, -0.04, 'metal', PANEL);
    caja(a + 0.34, b - 0.07, 0.15, 1.02, -0.065, -0.04, 'metal', PANEL);
    if (k > 0) pano('frente', a - 0.016, a - 0.004, 0.03, 2.76, -0.052, 'liso', 0x8c8e90);
  }
  caja(7.94, 7.98, 1.05, 1.2, -0.09, -0.04, 'metal', OSC);

  // ---------- wall lanterns on the pilasters ----------
  for (const x of [6.53, 8.79]) {
    caja(x - 0.025, x + 0.025, 2.5, 2.78, -0.15, -0.11, 'metal', BLANCO);
    caja(x - 0.02, x + 0.02, 2.56, 2.6, -0.27, -0.12, 'metal', BLANCO);
    caja(x - 0.05, x + 0.05, 2.6, 2.79, -0.31, -0.21, 'vidrio', 0xdfe3e2);
    caja(x - 0.07, x + 0.07, 2.79, 2.83, -0.33, -0.19, 'metal', BLANCO);
  }
  // floodlight on the upper floor
  caja(3.24, 3.28, 4.8, 4.86, -0.12, 0.01, 'metal', OSC);
  caja(3.16, 3.36, 4.76, 4.9, -0.2, -0.1, 'metal', OSC);

  // ---------- upper right side: long glazed strip under cream fascia ----------
  caja(XU - 0.01, XU + 0.05, 4.92, H2, 0.02, D, 'liso', CREMA);
  caja(XU - 0.01, XU + 0.06, 3.7, 3.76, 0.25, 8.1, 'liso', CREMA);
  for (let k = 0; k < 4; k++) {
    const z0 = 0.3 + k * 1.95;
    ventana('der', z0, z0 + 1.8, 3.77, 4.9, XU + 0.01, { vidrio: 0x5d686f, marco: BLANCO, grosor: 0.07, saliente: 0.05, nx: 4, ny: 1 });
    if (k < 3) caja(XU - 0.01, XU + 0.05, 3.76, 4.92, z0 + 1.81, z0 + 1.94, 'liso', CREMA);
  }
  // terrace access door towards the rear terrace
  caja(5.0, 5.06, H1, 3.75, 0.1, 0.16, 'liso', SALMON2);

  // ---------- back facade (inferred) ----------
  ventana('fondo', 0.8, 2.3, 3.8, 4.8, D, { vidrio: VID, marco: BLANCO, saliente: 0, nx: 3, ny: 1 });
  ventana('fondo', 1.0, 2.2, 1.1, 2.2, D, { vidrio: VID, marco: BLANCO, saliente: 0, nx: 2, ny: 1 });
  ventana('fondo', 5.2, 6.6, 1.1, 2.2, D, { vidrio: VID, marco: BLANCO, saliente: 0, nx: 3, ny: 1 });
}
