export const medidas = { ancho: 10.3, fondo: 16.3, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TERRA = 0xb9674c, SALMON = 0xd98f72, CONC = 0x99917f, BEIGE = 0xb5aa96;
  const LADO = 0xaaa08f, NEGRO = 0x1c1d1f, VID = 0x27313a, PISO = 0x85807a;
  const W = 10.1, F = 0.3, H = 13.6;

  // ---------- Main volumes (following the light well of the lot) ----------
  caja(0, W, 0, 2.75, 0.6, 10.4, 'concreto', BEIGE);
  caja(0, W, 2.75, H, F, 10.4, 'concreto', LADO);
  caja(0, 7.6, 0, H, 10.4, 12.05, 'concreto', LADO);
  caja(0, 10.25, 0, H, 12.05, 16.1, 'concreto', LADO);

  // ---------- Ground floor: plinth, piers, lintel ----------
  caja(0, 6.95, 0, 0.4, 0.3, 0.6, 'concreto', 0xa39a88);
  caja(6.95, 9.4, 0, 0.12, 0.3, 0.6, 'concreto', 0x9a9284);
  caja(9.4, W, 0, 0.4, 0.3, 0.6, 'concreto', 0xa39a88);
  for (const [a, b] of [[0, 0.65], [3.35, 4.0], [6.55, 6.95], [9.4, W]])
    caja(a, b, 0.4, 2.75, 0.3, 0.6, 'concreto', BEIGE);
  for (const [a, b] of [[0.65, 3.35], [4.0, 6.55], [6.95, 9.4]])
    caja(a, b, 2.5, 2.75, 0.3, 0.6, 'concreto', BEIGE);

  // Shopfronts
  ventana('frente', 0.65, 3.35, 0.4, 2.5, 0.6, {vidrio: 0x74483b, marco: NEGRO, grosor: 0.07});
  ventana('frente', 4.0, 6.55, 0.4, 2.5, 0.6, {vidrio: 0x70443a, marco: NEGRO, grosor: 0.07});
  caja(4.07, 6.48, 2.02, 2.07, 0.54, 0.6, 'metal', NEGRO);
  caja(5.2, 5.25, 2.07, 2.43, 0.54, 0.6, 'metal', NEGRO);
  // Frosted glass entrance
  ventana('frente', 6.95, 9.4, 0.12, 2.5, 0.6, {vidrio: 0x8fb0b0, marco: 0x3b4143, grosor: 0.06});
  caja(7.84, 7.87, 0.18, 2.44, 0.55, 0.6, 'metal', 0x6f8587);
  caja(8.68, 8.71, 0.18, 2.44, 0.55, 0.6, 'metal', 0x6f8587);
  caja(8.0, 8.04, 0.9, 1.5, 0.5, 0.6, 'metal', 0xc4c8c8);

  // White line drawings on the shop windows
  const linea = (pts) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / l * 0.012, ny = dx / l * 0.012, z = 0.56;
      cuad([x0 - nx, y0 - ny, z], [x1 - nx, y1 - ny, z], [x1 + nx, y1 + ny, z], [x0 + nx, y0 + ny, z], 'liso', 0xd9cfc6);
    }
  };
  const rueda = (cx, cy, r) => {
    const p = [];
    for (let i = 0; i <= 10; i++) p.push([cx + r * Math.cos(i * Math.PI / 5), cy + r * Math.sin(i * Math.PI / 5)]);
    linea(p);
  };
  linea([[1.0, 1.25], [1.05, 1.6], [1.4, 1.7], [1.75, 2.05], [2.45, 2.05], [2.8, 1.7], [3.05, 1.6], [3.05, 1.25], [1.0, 1.25]]);
  linea([[1.4, 1.7], [2.8, 1.7]]);
  rueda(1.45, 1.2, 0.2);
  rueda(2.6, 1.2, 0.2);
  rueda(5.35, 1.45, 0.24);
  rueda(6.1, 1.45, 0.24);
  linea([[5.35, 1.45], [5.55, 1.8], [5.95, 1.8], [5.72, 1.45], [5.35, 1.45]]);
  linea([[5.55, 1.8], [5.72, 1.45]]);
  linea([[6.1, 1.45], [5.93, 1.92], [6.05, 1.95]]);

  // ---------- Terracotta band and side strips ----------
  caja(0, W, 2.75, 3.75, -0.08, F, 'liso', TERRA);
  caja(0, 0.22, 3.75, 8.2, -0.08, F, 'liso', TERRA);
  caja(9.68, W, 3.75, 8.2, -0.08, F, 'liso', TERRA);

  // ---------- Concrete spandrels ----------
  caja(0.22, 9.68, 5.5, 6.75, 0, F, 'concreto', CONC);
  caja(0, W, 8.2, 9.45, 0, F, 'concreto', CONC);
  caja(0, 0.3, 9.45, 10.9, 0, F, 'concreto', CONC);
  caja(9.6, W, 9.45, 10.9, 0, F, 'concreto', CONC);

  // ---------- Ribbon windows ----------
  const cinta = (a0, a1, y0, y1, grupos, n, vidrio) => {
    const paso = (a1 - a0) / grupos;
    for (let g = 0; g < grupos; g++) {
      const a = a0 + g * paso;
      ventana('frente', a, a + paso, y0, y1, F, {vidrio, marco: NEGRO, grosor: 0.06, nx: n, ny: 1});
      if (g > 0) caja(a - 0.08, a + 0.08, y0, y1, 0.18, F, 'metal', NEGRO);
    }
  };
  cinta(0.22, 9.68, 3.75, 5.5, 3, 4, 0x1d242b);
  cinta(0.22, 9.68, 6.75, 8.2, 3, 4, VID);
  cinta(0.3, 9.6, 9.45, 10.9, 2, 4, 0x46535d);

  // ---------- Fifth floor: salmon wall with one square window ----------
  caja(0, 7.2, 10.9, 14, 0, F, 'liso', SALMON);
  caja(9.5, W, 10.9, 14, 0, F, 'liso', SALMON);
  caja(7.2, 9.5, 10.9, 11.9, 0, F, 'liso', SALMON);
  caja(7.2, 9.5, 13.55, 14, 0, F, 'liso', SALMON);
  ventana('frente', 7.2, 9.5, 11.9, 13.55, F, {vidrio: 0x53677a, marco: 0x3a3632, grosor: 0.06, nx: 2, ny: 2});
  // Slightly raised panel left of the window
  caja(0.5, 6.6, 11.35, 13.6, -0.04, 0, 'liso', 0xdc9577);

  // ---------- Parapets, coping and roof ----------
  caja(0, W, 14, 14.2, -0.1, 0.35, 'concreto', 0xa8a090);
  techo(0.2, W - 0.2, F, 10.4, H + 0.02, 'concreto', PISO);
  techo(0.2, 7.4, 10.4, 12.05, H + 0.02, 'concreto', PISO);
  techo(0.2, 10.05, 12.05, 15.9, H + 0.02, 'concreto', PISO);
  caja(0, 0.2, H, 14.05, F, 16.1, 'concreto', LADO);
  caja(W - 0.2, W, H, 14.05, F, 10.4, 'concreto', LADO);
  caja(7.6, W - 0.2, H, 14.05, 10.2, 10.4, 'concreto', LADO);
  caja(7.4, 7.6, H, 14.05, 10.2, 12.25, 'concreto', LADO);
  caja(7.6, 10.25, H, 14.05, 12.05, 12.25, 'concreto', LADO);
  caja(10.05, 10.25, H, 14.05, 12.25, 16.1, 'concreto', LADO);
  caja(0.2, 10.05, H, 14.05, 15.9, 16.1, 'concreto', LADO);

  // Dark beams over the front coping, tied by a rear beam on posts
  for (let i = 0; i < 6; i++) {
    const x = 0.6 + i * 1.75;
    caja(x, x + 0.1, 14.2, 14.38, -0.4, 1.9, 'metal', 0x37332f);
    caja(x, x + 0.1, H, 14.2, 1.75, 1.85, 'metal', 0x37332f);
  }
  caja(0.6, 9.45, 14.38, 14.46, 0.35, 0.45, 'metal', 0x37332f);
  caja(0.6, 9.45, 14.38, 14.46, 1.6, 1.7, 'metal', 0x37332f);

  // Set-back rooftop volume with dark eaves
  caja(5.6, 8.8, H, 16.4, 3.4, 8.2, 'liso', TERRA);
  caja(5.35, 9.05, 16.4, 16.6, 3.1, 8.45, 'concreto', 0x4a433e);
  ventana('frente', 6.2, 8.2, 14.7, 15.9, 3.4, {vidrio: VID, marco: NEGRO, nx: 3});
  pano('izq', 5.0, 5.9, H + 0.02, 15.7, 5.58, 'metal', 0x5b5650);
  // Water tank base and tank
  caja(1.6, 3.4, H, 14.0, 12.6, 14.4, 'concreto', 0x8d877d);
  caja(1.8, 3.2, 14.0, 15.1, 12.8, 14.2, 'liso', 0x55595c);

  // ---------- Back facade ----------
  rejilla(0.5, 9.75, 2.9, 13.4, 4, 4, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16.1, {vidrio: 0x3a4750, marco: 0x3a3a3a, nx: 2});
  }, {margenX: 0.3, margenY: 0.6});
  for (let i = 1; i < 5; i++) {
    const y = 2.72 * i;
    pano('fondo', 0, 10.25, y - 0.1, y + 0.1, 16.12, 'concreto', 0x8b8375);
  }
  ventana('fondo', 1.0, 3.6, 0.9, 2.3, 16.1, {vidrio: 0x3a4750, marco: 0x3a3a3a, nx: 3});
  pano('fondo', 6.2, 7.3, 0, 2.2, 16.12, 'metal', 0x4c4f50);

  // ---------- Light well windows ----------
  for (let i = 0; i < 5; i++) {
    const y = 0.95 + i * 2.72;
    ventana('der', 10.75, 11.7, y, y + 1.2, 7.6, {vidrio: 0x3a4750, marco: 0x3a3a3a});
  }

  // ---------- Party walls: faint slab lines ----------
  for (let i = 1; i < 5; i++) {
    const y = 2.75 * i;
    pano('izq', F, 16.1, y - 0.08, y + 0.08, -0.01, 'concreto', 0x91897b);
    pano('der', F, 10.4, y - 0.08, y + 0.08, W + 0.01, 'concreto', 0x91897b);
  }
}
