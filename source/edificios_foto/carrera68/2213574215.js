export const medidas = { ancho: 9, fondo: 17.9, alto: 11.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x25242c, LINEA = 0x32313b, ORO = 0xb0925a, GRIS = 0x55565a, OSC = 0x36343b;
  const BLANCO = 0xd8d8d4, X0 = 0.03, X1 = 8.97, ZF = 17.8, H = 10.4, YB = 3.1, ZB = 0.35;

  // ---------- Massing ----------
  caja(X0, X1, 0, YB, ZB, ZF, 'concreto', 0x3a3940);
  caja(X0, X1, YB, 10.05, 0.2, ZF, 'concreto', GRIS);
  caja(0, 9, YB, H, 0, 0.25, 'liso', NEGRO);
  // parapets
  caja(X0, 0.23, 10, H, 0.2, ZF, 'concreto', GRIS);
  caja(8.77, X1, 10, H, 0.2, ZF, 'concreto', OSC);
  caja(X0, X1, 10, H, ZF - 0.2, ZF, 'concreto', GRIS);
  caja(0, 9, H, H + 0.05, 0, 0.3, 'metal', 0x3c3b42);
  // roof surface, with ribs and skylights
  techo(0.23, 8.77, 0.25, ZF - 0.2, 10.07, 'metal', 0x85878a);
  for (let i = 1; i < 14; i++) {
    caja(0.23, 8.77, 10.05, 10.11, 0.25 + i * 1.22, 0.31 + i * 1.22, 'metal', 0x74767a);
  }
  for (const z of [5, 10.5]) {
    caja(3.3, 5.7, 10.04, 10.25, z, z + 1.8, 'metal', 0x6a6c70);
    techo(3.4, 5.6, z + 0.1, z + 1.7, 10.27, 'vidrio', 0x9fb0b8);
  }

  // ---------- Front cladding ----------
  for (let y = 3.4; y < 10.3; y += 0.3) {
    pano('frente', 0, 9, y, y + 0.025, -0.008, 'liso', LINEA);
  }
  caja(0, 9, 7.08, 7.13, -0.04, 0.02, 'liso', 0x8f8f92);
  caja(0, 9, 5.5, 5.54, -0.03, 0.02, 'liso', 0x65656b);
  caja(0, 9, YB, YB + 0.08, -0.03, 0.05, 'liso', 0x18171c);

  // ---------- Third floor display windows ----------
  const vitrina = (a, b, tipo) => {
    const y0 = 7.45, y1 = 9.55, w = b - a;
    ventana('frente', a, b, y0, y1, 0, {vidrio: 0x3d4850, marco: ORO, grosor: 0.17, saliente: 0.13});
    // pale uprights at each side
    for (const x of [a + 0.27, a + 0.52, b - 0.57, b - 0.32]) {
      caja(x, x + 0.05, y0 + 0.17, y1 - 0.17, -0.07, 0.02, 'metal', 0xb9bdbe);
    }
    // printed poster
    const p0 = a + 0.62, p1 = b - 0.62, pw = p1 - p0;
    const b0 = y0 + 0.24, b1 = y1 - 0.24, h = b1 - b0;
    pano('frente', p0, p1, b0, b1, -0.06, 'liso', tipo ? 0x2e2a30 : 0x59413c);
    const cajas = [0xb98a55, 0xc9a377, 0x9b6a42, 0xd2c1a6, 0xa24b3c, 0xb08258];
    rejilla(p0 + pw * 0.52, p1 - 0.05, b0 + h * 0.24, b1 - 0.08, 3, 3, (q0, q1, r0, r1, i, j) => {
      pano('frente', q0, q1, r0, r1, -0.075, 'liso', cajas[(i * 2 + j * 3 + tipo) % 6]);
    }, {margenX: 0.03, margenY: 0.03});
    pano('frente', p0, p1, b0, b0 + h * 0.18, -0.08, 'liso', 0xc9c5bd);
    if (tipo) {
      // yellow house logo
      const c = p0 + pw * 0.25, yy = b0 + h * 0.62;
      cuad([c - 0.26, yy + 0.2, -0.085], [c + 0.26, yy + 0.2, -0.085], [c + 0.02, yy + 0.42, -0.085], [c - 0.02, yy + 0.42, -0.085], 'liso', 0xd0a53c);
      pano('frente', c - 0.18, c + 0.18, yy, yy + 0.2, -0.085, 'liso', 0xd0a53c);
      aviso('frente', p0 + 0.05, p0 + pw * 0.48, b0 + h * 0.28, b0 + h * 0.52, -0.085, 'MINI BODEGAS', {fondo: 0x2e2a30, tinta: 0xe2c46a});
    } else {
      aviso('frente', p0 + 0.05, p0 + pw * 0.48, b0 + h * 0.5, b0 + h * 0.8, -0.085, 'MINI BODEGAS', {fondo: 0x59413c, tinta: 0xf0e6d8});
    }
  };
  vitrina(0.42, 4.25, 0);
  vitrina(4.7, 8.52, 1);

  // ---------- Second floor window ----------
  ventana('frente', 4.65, 7.95, 4.02, 5.2, 0, {vidrio: 0x7d7b76, marco: ORO, grosor: 0.12, saliente: 0.1, nx: 4});
  for (let i = 1; i < 20; i++) {
    const x = 4.77 + i * 0.153;
    caja(x - 0.012, x + 0.012, 4.12, 5.1, -0.06, 0.01, 'metal', 0xa59c8a);
  }
  aviso('frente', 5.75, 6.95, 4.12, 5.08, -0.12, 'SE ARRIENDA', {fondo: 0xe8d83c, tinta: 0x6b5a20});
  caja(5.75, 6.95, 4.12, 5.08, -0.11, 0.01, 'liso', 0xe8d83c);
  // small floodlight above the window
  caja(6.5, 6.56, 5.3, 5.36, -0.35, 0.02, 'metal', 0xb5b5b5);
  caja(6.35, 6.71, 5.27, 5.42, -0.5, -0.33, 'metal', 0xd0d0cc);

  // ---------- Projecting MINI BODEGAS sign ----------
  caja(0.22, 0.34, 4.65, 6.05, -1.35, -0.12, 'liso', BLANCO);
  caja(0.25, 0.31, 5.75, 5.81, -0.15, 0.02, 'metal', 0x55555a);
  caja(0.25, 0.31, 4.9, 4.96, -0.15, 0.02, 'metal', 0x55555a);
  for (const [cara, p] of [['izq', 0.205], ['der', 0.355]]) {
    aviso(cara, -1.3, -0.17, 5.5, 5.95, p, 'MINI', {fondo: 0xd8d8d4, tinta: 0x222226});
    aviso(cara, -1.3, -0.17, 5.05, 5.48, p, 'BODEGAS', {fondo: 0xd8d8d4, tinta: 0x222226});
    pano(cara, -1.25, -0.22, 4.75, 4.98, p, 'liso', 0x3a3a40);
  }

  // ---------- Ground floor ----------
  const cortina = (a, b, y1, color, raya) => {
    pano('frente', a, b, 0.05, y1, ZB - 0.02, 'metal', color);
    for (let y = 0.15; y < y1 - 0.05; y += 0.13) {
      pano('frente', a, b, y, y + 0.025, ZB - 0.03, 'metal', raya);
    }
  };
  cortina(0.2, 2.65, 2.95, 0x2d2c33, 0x3e3d45);
  cortina(3.0, 8.5, 2.62, 0x47444b, 0x59565d);
  caja(0, 0.18, 0, YB, 0.05, ZB + 0.05, 'liso', NEGRO);
  caja(8.8, 9, 0, YB, 0.05, ZB + 0.05, 'liso', NEGRO);
  caja(2.68, 2.95, 0, YB, 0.2, ZB + 0.05, 'liso', 0x232228);
  caja(2.9, 2.98, 0, YB, 0.16, ZB, 'metal', 0x9a7f50);
  caja(8.52, 8.62, 0, YB, 0.16, ZB, 'metal', 0x9a7f50);
  caja(1.4, 1.46, 0, 2.95, 0.27, ZB, 'metal', 0x202026);
  caja(0, 9, 0, 0.08, 0.2, ZB + 0.05, 'concreto', 0x77736c);
  // lettering band
  caja(2.98, 8.6, 2.65, YB, 0.14, ZB + 0.02, 'liso', 0x1d1c22);
  const letras = {fondo: 0x1d1c22, tinta: 0xe4e2dc};
  aviso('frente', 3.05, 4.65, 2.73, 3.02, 0.125, 'ZONA DE CARGA', letras);
  aviso('frente', 4.85, 6.6, 2.73, 3.02, 0.125, 'AV CR 68 # 67C-54', letras);
  aviso('frente', 6.75, 8.55, 2.73, 3.02, 0.125, 'ZONA DE DESCARGA', letras);

  // ---------- Graffiti ----------
  const aro = (cx, cy, rx, ry, g, z, col) => {
    const n = 14;
    for (let i = 0; i < n; i++) {
      const t = i * 2 * Math.PI / n, u = (i + 1) * 2 * Math.PI / n;
      cuad([cx + rx * Math.cos(t), cy + ry * Math.sin(t), z],
           [cx + rx * Math.cos(u), cy + ry * Math.sin(u), z],
           [cx + (rx - g) * Math.cos(u), cy + (ry - g) * Math.sin(u), z],
           [cx + (rx - g) * Math.cos(t), cy + (ry - g) * Math.sin(t), z], 'liso', col);
    }
  };
  const trazo = (pts, g, z, col) => {
    for (let i = 0; i + 1 < pts.length; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
      const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      cuad([ax + nx, ay + ny, z], [bx + nx, by + ny, z], [bx - nx, by - ny, z], [ax - nx, ay - ny, z], 'liso', col);
    }
  };
  const VERDE = 0x8a9a55, MORADO = 0x66568a, CLARO = 0xaeb0b4;
  [[4.45, 0.78], [5.65, 0.72], [6.85, 0.78]].forEach(([cx, rx], k) => {
    aro(cx, 1.4, rx, 0.66, 0.12, 0.305, MORADO);
    aro(cx, 1.4, rx - 0.12, 0.54, 0.2, 0.3, VERDE);
    aro(cx + (k - 1) * 0.05, 1.42, 0.3, 0.2, 0.1, 0.295, MORADO);
  });
  trazo([[3.9, 1.35], [4.6, 1.45], [5.2, 1.3], [6.1, 1.48], [7.3, 1.35]], 0.12, 0.29, VERDE);
  const garabato = (x, y, n, paso, alto, col) => {
    const pts = [];
    for (let i = 0; i < n; i++) pts.push([x + i * paso, y + (i % 2 ? alto : 0) + (i % 3) * 0.05]);
    trazo(pts, 0.04, 0.285, col);
  };
  garabato(3.3, 0.35, 24, 0.19, 0.24, CLARO);
  garabato(3.2, 2.1, 7, 0.13, 0.32, CLARO);
  garabato(7.3, 2.05, 8, 0.13, 0.34, 0x8d86a0);
  garabato(0.35, 1.75, 8, 0.12, 0.4, CLARO);
  garabato(1.6, 1.9, 8, 0.12, 0.35, CLARO);
  garabato(0.4, 0.75, 7, 0.12, 0.45, 0x8f9096);
  garabato(1.6, 0.6, 7, 0.13, 0.5, CLARO);

  // ---------- Rooftop floodlights ----------
  for (const x of [1.1, 4.1, 7.1]) {
    caja(x - 0.06, x + 0.06, H, H + 0.12, 0.05, 0.2, 'metal', 0x4a4a4e);
    cuad([x - 0.025, H + 0.05, 0.12], [x + 0.025, H + 0.05, 0.12], [x + 0.025, 10.95, -1.25], [x - 0.025, 10.95, -1.25], 'metal', 0x4a4a4e);
    cuad([x, H + 0.03, 0.12], [x, H + 0.08, 0.12], [x, 10.98, -1.25], [x, 10.93, -1.25], 'metal', 0x4a4a4e);
    caja(x - 0.17, x + 0.17, 10.86, 11.02, -1.46, -1.2, 'metal', 0x6d6e70);
    pano('frente', x - 0.13, x + 0.13, 10.89, 10.99, -1.475, 'liso', 0xd9dad6);
  }

  // ---------- Side party walls ----------
  pano('der', 0.25, ZF, 0, H, 8.98, 'concreto', OSC);
  const manchas = [[1.0, 7.9, 0.5, 1.5], [2.4, 8.2, 0.9, 1.3], [4.2, 7.7, 0.7, 1.5], [6.1, 8.3, 1.2, 0.9], [9.2, 7.8, 0.8, 1.4], [12.5, 8.1, 1.4, 1.1]];
  for (const [z, y, w, h] of manchas) {
    pano('der', z, z + w, y, y + h, 8.988, 'concreto', 0x55525a);
  }
  pano('izq', 0.3, 1.25, 5.2, 10.3, 0.018, 'concreto', 0xb4b4b0);
  for (const y of [3.1, 6.7, 9.95]) {
    pano('izq', 1.25, ZF, y, y + 0.18, 0.015, 'concreto', 0x68696c);
  }

  // ---------- Back facade ----------
  pano('fondo', X0, X1, 0, H, ZF + 0.01, 'concreto', 0x68676a);
  for (const y of [4.1, 7.6]) {
    rejilla(0.7, 8.3, y, y + 1.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZF + 0.01, {vidrio: 0x55636b, marco: 0x8a8a88, saliente: 0.05, nx: 2});
    }, {margenX: 0.35, margenY: 0});
  }
  pano('fondo', 3.9, 5.0, 0, 2.2, ZF + 0.03, 'metal', 0x4c4c52);
}
