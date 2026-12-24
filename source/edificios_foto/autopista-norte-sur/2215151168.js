export const medidas = { ancho: 7.8, fondo: 15.3, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.8, D = 15.3;
  const blanco = 0xdcdcd8, blancoSucio = 0xbdbcb6, gris = 0x9b9a94;
  const rojo = 0xb5352c, cortina = 0xa9adb0, cortinaOsc = 0x8b9094;
  const marco = 0xd3d5d3, reja = 0xc9cbc8;

  // ---------- Massing ----------
  caja(0, W, 0, 3.05, 0.3, D, 'liso', blancoSucio);
  caja(0, W, 3.05, 5.85, 0, D, 'liso', blanco);

  // Ground floor piers, leaving the shutters recessed
  caja(0, 0.5, 0, 3.05, 0, 0.3, 'liso', blanco);
  caja(3.5, 3.98, 0, 3.05, -0.04, 0.3, 'liso', rojo);
  caja(7.35, W, 0, 3.05, 0, 0.3, 'liso', blanco);
  caja(0.5, 0.64, 0, 3.05, -0.02, 0.3, 'liso', rojo);
  caja(7.22, 7.35, 0, 3.05, -0.02, 0.3, 'liso', rojo);
  caja(0, 0.5, 0, 0.35, -0.03, 0, 'concreto', gris);
  caja(7.35, W, 0, 0.35, -0.03, 0, 'concreto', gris);

  // ---------- Roller shutters ----------
  const persiana = (a0, a1) => {
    pano('frente', a0, a1, 0, 3.05, 0.28, 'metal', cortina);
    caja(a0, a1, 2.78, 3.05, 0.1, 0.3, 'metal', cortinaOsc);
    for (let y = 0.14; y < 2.75; y += 0.14)
      caja(a0, a1, y, y + 0.025, 0.255, 0.3, 'metal', cortinaOsc);
    caja(a0, a0 + 0.07, 0, 2.78, 0.2, 0.3, 'metal', 0x74797c);
    caja(a1 - 0.07, a1, 0, 2.78, 0.2, 0.3, 'metal', 0x74797c);
    caja(a0, a1, 0, 0.1, 0.22, 0.3, 'metal', 0x6f7376);
    caja((a0 + a1) / 2 - 0.12, (a0 + a1) / 2 + 0.12, 0.1, 0.2, 0.2, 0.3, 'metal', 0x4b4e50);
  };
  persiana(0.64, 3.5);
  persiana(3.98, 7.22);

  // Graffiti strokes lying on the shutters
  const trazo = (x0, y0, x1, y1, g, color) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2, z = 0.248;
    cuad([x0 - nx, y0 - ny, z], [x1 - nx, y1 - ny, z],
         [x1 + nx, y1 + ny, z], [x0 + nx, y0 + ny, z], 'liso', color);
  };
  const linea = (pts, g, color) => {
    for (let i = 0; i < pts.length - 1; i++)
      trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], g, color);
  };
  const negro = 0x34363b;
  linea([[1.0, 1.1], [1.15, 1.8], [1.55, 2.35], [2.0, 2.3], [2.3, 1.75], [2.4, 1.1]], 0.06, negro);
  linea([[1.3, 1.2], [1.6, 1.85], [1.95, 1.2], [1.3, 1.2]], 0.05, negro);
  linea([[0.85, 0.95], [2.6, 0.95]], 0.05, negro);
  linea([[2.45, 2.3], [2.7, 2.6], [2.85, 2.2], [3.1, 2.55], [3.3, 2.25]], 0.05, 0x5a4a9a);
  const lila = 0x7f86bd, celeste = 0x9fc0d2;
  for (let i = 0; i < 5; i++) {
    const x = 4.25 + i * 0.56;
    cuad([x, 1.0, 0.25], [x + 0.44, 0.92, 0.25], [x + 0.48, 1.9, 0.25], [x + 0.05, 2.0, 0.25],
         'liso', i % 2 ? celeste : 0xb9bfd4);
    linea([[x, 1.0], [x + 0.05, 2.0], [x + 0.26, 1.4], [x + 0.48, 1.9], [x + 0.44, 0.92]], 0.08, lila);
  }

  // ---------- Lintel and barber shop sign ----------
  caja(0, W, 3.05, 3.15, -0.06, 0, 'concreto', blancoSucio);
  caja(4.0, 6.35, 3.18, 4.02, -0.2, 0, 'metal', 0x1b1a1b);
  aviso('frente', 4.5, 5.95, 3.27, 3.93, -0.21, 'BARBER SHOP', {fondo: 0x1b1a1b, tinta: 0xe0c08a});
  // Bearded face emblem
  caja(4.13, 4.4, 3.4, 3.86, -0.23, -0.2, 'liso', 0xd9d2c4);
  caja(4.16, 4.37, 3.36, 3.56, -0.25, -0.2, 'liso', 0x5b3527);
  // Barber pole
  caja(6.08, 6.24, 3.3, 3.9, -0.25, -0.2, 'liso', 0xeeeeee);
  for (let i = 0; i < 4; i++) {
    const y = 3.34 + i * 0.13;
    cuad([6.08, y, -0.255], [6.24, y + 0.07, -0.255], [6.24, y + 0.13, -0.255], [6.08, y + 0.06, -0.255],
         'liso', i % 2 ? 0x2f4f9c : 0xc0302b);
  }

  // ---------- Upper floor: continuous window with grilles ----------
  const vx0 = 0.95, vx1 = 6.95, vy0 = 4.2, vyM = 5.2, vy1 = 5.68, n = 8;
  const paso = (vx1 - vx0) / n;
  caja(vx0 - 0.08, vx1 + 0.08, vy0 - 0.09, vy0, -0.12, 0, 'concreto', blancoSucio);
  for (let i = 0; i < n; i++) {
    const a = vx0 + i * paso, b = a + paso;
    ventana('frente', a, b, vy0, vyM, 0, {vidrio: 0x7b8483, marco, grosor: 0.05, saliente: 0.05});
    ventana('frente', a, b, vyM, vy1, 0,
      {vidrio: (i === 0 || i === 4) ? 0xa7aeab : 0x59615f, marco, grosor: 0.05, saliente: 0.05});
    // Diamond security grille
    const zz = -0.065, g = 0.012, m = (a + b) / 2, filas = 2, h = (vyM - vy0) / filas;
    const barra = (x0, y0, x1, y1) =>
      cuad([x0 - g, y0, zz], [x0 + g, y0, zz], [x1 + g, y1, zz], [x1 - g, y1, zz], 'metal', reja);
    for (let j = 0; j < filas; j++) {
      const y = vy0 + j * h;
      barra(a + 0.03, y, m, y + h);
      barra(m, y, b - 0.03, y + h);
      barra(m, y, a + 0.03, y + h);
      barra(b - 0.03, y, m, y + h);
    }
    caja(m - 0.012, m + 0.012, vy0, vyM, -0.07, 0, 'metal', reja);
  }
  for (let i = 0; i <= n; i++) {
    const x = vx0 + i * paso;
    caja(x - 0.025, x + 0.025, vy0, vy1, -0.085, 0, 'metal', marco);
  }
  caja(vx0, vx1, vyM - 0.025, vyM + 0.025, -0.085, 0, 'metal', marco);

  // ---------- Projecting cornice and weathered parapet ----------
  caja(0, W, 5.8, 5.95, -0.38, 0.2, 'concreto', blancoSucio);
  caja(0, W, 5.95, 6.2, -0.3, 0.2, 'concreto', gris);
  caja(0, W, 6.2, 6.25, -0.34, 0.24, 'concreto', 0x7f7e78);
  for (let i = 0; i < 9; i++) {
    const x = 0.35 + i * 0.86;
    pano('frente', x, x + 0.1 + (i % 3) * 0.07, 6.0 - (i % 2) * 0.03, 6.2, -0.305, 'concreto', 0x74736d);
  }

  // Downpipe at the left edge
  caja(0.12, 0.21, 0.1, 5.8, -0.1, 0, 'metal', 0xc4c5c1);
  for (let y = 1; y < 5.8; y += 1.5) caja(0.09, 0.24, y, y + 0.05, -0.11, 0, 'metal', 0x8b8d8b);

  // ---------- Roof ----------
  caja(0, 0.15, 5.85, 6.25, 0.2, D, 'ladrillo', 0x9a6a52);
  caja(W - 0.15, W, 5.85, 6.25, 0.2, D, 'ladrillo', 0x9a6a52);
  caja(0.15, W - 0.15, 5.85, 6.25, D - 0.15, D, 'ladrillo', 0x9a6a52);
  techo(0.15, W - 0.15, 0.2, D - 0.15, 5.86, 'concreto', 0x85837c);
  inclinado(0.15, W - 0.15, 5.88, 0.24, 6.2, 7.6, 'metal', 0x8d8b85);
  inclinado(0.15, W - 0.15, 6.2, 7.6, 5.88, D - 0.15, 'metal', 0x83817b);
  // Sheet ribs
  for (let i = 1; i < 15; i++) {
    const x = 0.15 + i * 0.5;
    inclinado(x - 0.03, x + 0.03, 5.9, 0.24, 6.22, 7.6, 'metal', 0x6f6d68);
    inclinado(x - 0.03, x + 0.03, 6.22, 7.6, 5.9, D - 0.15, 'metal', 0x6f6d68);
  }
  // Small brick roof structure, set back
  caja(0.6, 3.0, 5.85, 6.8, 6, 8.6, 'ladrillo', 0x8f5f49);
  inclinado(0.5, 3.1, 6.82, 5.85, 7.08, 8.75, 'metal', 0x6b4a3d);
  caja(0.6, 3.0, 6.8, 6.84, 6, 8.6, 'concreto', 0x7a6a60);
  caja(0.6, 3.0, 6.84, 7.03, 8.35, 8.6, 'ladrillo', 0x8f5f49);

  // ---------- Party walls ----------
  pano('izq', 0.3, D, 3.15, 5.8, -0.0, 'ladrillo', 0xa06f57);
  pano('der', 0.3, D, 3.15, 5.8, W, 'ladrillo', 0xa06f57);

  // ---------- Back ----------
  rejilla(0.7, 7.1, 4.0, 5.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: 0x66706f, marco, nx: 2, ny: 1});
  }, {margenX: 0.3, margenY: 0});
  ventana('fondo', 4.6, 6.4, 1.1, 2.3, D, {vidrio: 0x66706f, marco, nx: 2, ny: 1});
  caja(1.4, 2.4, 0, 2.2, D - 0.05, D, 'metal', 0x6d7376);
  pano('fondo', 1.4, 2.4, 0, 2.2, D, 'metal', 0x6d7376);
}
