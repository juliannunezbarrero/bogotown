export const medidas = { ancho: 9.9, fondo: 22.8, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xc9b083, WHITE = 0xe2ddd2, DARK = 0x2e2420, GREEN = 0x4c7a48;
  const RED = 0xb5322a, YEL = 0xe3b52c, BLUE = 0x2b4f8f, GREY = 0xb9b4a9;

  // ---------- Massing ----------
  caja(0, 9.9, 3, 6.2, 0, 17, 'liso', BEIGE);
  caja(0, 9.9, 0, 3, 3, 17, 'liso', WHITE);
  caja(0, 9.9, 0, 3.4, 17, 22.8, 'liso', GREY);
  // party walls
  pano('izq', 0, 17, 3, 6.2, -0.0, 'concreto', GREY);
  pano('der', 0, 17, 3, 6.2, 9.9, 'concreto', GREY);
  // parapets
  caja(0, 9.9, 6.2, 6.7, 0, 0.22, 'liso', BEIGE);
  caja(0, 0.2, 6.2, 6.6, 0.22, 17, 'concreto', GREY);
  caja(9.7, 9.9, 6.2, 6.6, 0.22, 17, 'concreto', GREY);
  caja(0.2, 9.7, 6.2, 6.6, 16.8, 17, 'concreto', GREY);
  caja(0, 9.9, 6.68, 6.76, -0.05, 0.27, 'concreto', 0xa8987a);
  techo(0.2, 9.7, 0.22, 16.8, 6.22, 'concreto', 0x8d8a83);
  techo(0, 9.9, 17, 22.8, 3.42, 'concreto', 0x8a8780);
  // skylight
  caja(2.2, 4.2, 6.2, 6.6, 8, 11, 'metal', 0x9a9c9c);
  techo(2.3, 4.1, 8.1, 10.9, 6.62, 'vidrio', 0x8fa7b0);

  // ---------- Roof water tanks ----------
  caja(5.4, 8.2, 6.2, 7.4, 4.4, 6, 'liso', WHITE);
  const tank = (cx, cz) => {
    const n = 12, y0 = 7.4, y1 = 8.35, r0 = 0.42, r1 = 0.55;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const P = (t, r, y) => [cx + Math.cos(t) * r, y, cz + Math.sin(t) * r];
      cuad(P(a, r0, y0), P(b, r0, y0), P(b, r1, y1), P(a, r1, y1), 'liso', 0x34383b);
      cuad(P(a, r1, y1), P(b, r1, y1), [cx, y1 + 0.1, cz], [cx, y1 + 0.1, cz], 'liso', 0x454a4d);
    }
  };
  tank(6.1, 5.2);
  tank(7.45, 5.2);

  // ---------- Upper facade ----------
  // white band between floors and white upright between the two bays
  caja(0, 9.9, 3.0, 3.72, -0.08, 0, 'liso', WHITE);
  caja(4.72, 5.3, 3.72, 5.62, -0.06, 0, 'liso', WHITE);
  caja(4.84, 4.98, 5.62, 6.68, -0.04, 0, 'liso', WHITE);
  caja(9.45, 9.9, 3.72, 5.62, -0.04, 0, 'liso', WHITE);

  const barredWindow = (a0, a1, nx) => {
    const y0 = 3.8, y1 = 5.52;
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: 0x55646a, marco: 0xe6e4dc, grosor: 0.07, saliente: 0.06, nx: nx, ny: 1});
    caja(a0, a1, y0, y0 + 0.05, -0.13, 0, 'metal', 0xe9e7df);
    caja(a0, a1, y1 - 0.05, y1, -0.13, 0, 'metal', 0xe9e7df);
    caja(a0, a1, 4.92, 4.95, -0.13, -0.05, 'metal', 0xe9e7df);
    const n = Math.round((a1 - a0) / 0.19);
    for (let i = 0; i <= n; i++) {
      const x = a0 + 0.015 + (a1 - a0 - 0.03) * i / n;
      caja(x - 0.014, x + 0.014, y0, y1, -0.13, -0.1, 'metal', 0xe9e7df);
    }
  };
  barredWindow(1.45, 4.65, 4);
  barredWindow(5.35, 9.4, 5);

  // hammocks hung across the window grilles
  const hammock = (a0, a1, top, sag, h, col) => {
    const n = 10, z = -0.15;
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const x0 = a0 + (a1 - a0) * t0, x1 = a0 + (a1 - a0) * t1;
      const s0 = 4 * t0 * (1 - t0), s1 = 4 * t1 * (1 - t1);
      const u0 = top - sag * s0, u1 = top - sag * s1;
      cuad([x0, u0 - 0.03 - h * s0, z], [x1, u1 - 0.03 - h * s1, z], [x1, u1, z], [x0, u0, z], 'liso', col);
    }
  };
  hammock(5.8, 9.0, 5.0, 0.38, 0.5, 0xeee8d8);
  hammock(2.0, 4.4, 4.95, 0.35, 0.28, 0xd8cdbb);

  // ---------- Tropical mural ----------
  const leaf = (x, y, dx, dy, w, col, z) => {
    const l = Math.sqrt(dx * dx + dy * dy), px = -dy / l * w, py = dx / l * w;
    cuad([x, y, z], [x + dx * 0.5 + px, y + dy * 0.5 + py, z], [x + dx, y + dy, z], [x + dx * 0.5 - px, y + dy * 0.5 - py, z], 'liso', col);
  };
  // painted wall at the far left of the upper floor
  pano('frente', 0.02, 1.36, 3.74, 5.6, -0.015, 'liso', 0x39523a);
  for (let i = 0; i < 6; i++) {
    leaf(0.25 + (i % 2) * 0.5, 3.85 + i * 0.27, 0.45, 0.32, 0.1, i % 3 ? 0x6c9a4c : 0x8a5b7a, -0.03);
  }
  // foliage on the left parapet
  for (let i = 0; i < 9; i++) {
    leaf(0.2 + i * 0.27, 5.72, (i % 3 - 1) * 0.28 + 0.08, 0.5 + (i % 2) * 0.24, 0.09, i % 2 ? GREEN : 0x7a9a55, -0.02);
  }
  // toucan / hummingbird
  leaf(2.75, 5.85, 0.6, 0.45, 0.15, 0x25352f, -0.03);
  leaf(3.2, 6.25, 0.6, 0.02, 0.08, 0xd9772b, -0.035);
  leaf(2.95, 6.05, -0.4, 0.45, 0.1, 0x2d7f86, -0.035);
  leaf(3.0, 5.98, 0.2, 0.22, 0.07, RED, -0.04);
  // pale brown leaves on the right parapet
  for (let i = 0; i < 6; i++) {
    leaf(5.5 + i * 0.7, 5.75, 0.55, 0.42 + (i % 2) * 0.25, 0.11, i % 2 ? 0xb39a6a : 0xa99566, -0.02);
  }

  // ---------- Signs ----------
  caja(6.35, 9.75, 3.06, 3.68, -0.16, -0.08, 'liso', DARK);
  aviso('frente', 6.4, 9.7, 3.08, 3.66, -0.18, 'Batán', {fondo: DARK, tinta: 0xf3eee2});
  aviso('frente', 1.0, 3.9, 3.1, 3.64, -0.1, 'Arte', {fondo: WHITE, tinta: 0x3a2d26});

  // ---------- Ground floor ----------
  // ceiling of the recessed shopfronts
  cuad([0, 2.99, 0], [9.9, 2.99, 0], [9.9, 2.99, 3], [0, 2.99, 3], 'liso', 0x8b8375);
  // side walls and piers
  caja(0, 0.55, 0, 3, 0, 3, 'liso', 0x405a3e);
  caja(4.7, 5.1, 0, 3, 0, 3, 'liso', WHITE);
  caja(9.4, 9.9, 0, 3, 0, 3, 'liso', 0xcfc5ad);
  // painted lintel with leaves
  caja(0.55, 4.7, 2.62, 3, 0, 0.6, 'liso', 0x65754f);
  caja(5.1, 9.4, 2.62, 3, 0, 0.3, 'liso', 0x65754f);
  for (let i = 0; i < 15; i++) {
    const x = 0.65 + i * 0.59;
    if (x < 4.2 || x > 5.05) leaf(x, 2.68, 0.45, 0.2, 0.07, i % 2 ? 0x3f7a43 : 0x9cae6a, -0.02);
  }

  // left bay: glazed shopfront between painted columns
  caja(0.55, 4.7, 0, 2.62, 0.55, 3, 'liso', 0x3a332c);
  ventana('frente', 0.6, 2.35, 0.12, 2.6, 0.55, {vidrio: 0x3f4c4c, marco: 0xd8d5ca, nx: 2, ny: 1});
  ventana('frente', 2.68, 4.65, 0.05, 2.6, 0.55, {vidrio: 0x3f4c4c, marco: 0xd8d5ca, nx: 3, ny: 1});
  caja(2.38, 2.65, 0, 2.62, 0.1, 0.55, 'liso', 0x3e6b48);
  for (let i = 0; i < 4; i++) {
    leaf(2.42, 0.3 + i * 0.58, 0.18, 0.4, 0.06, i % 2 ? RED : YEL, 0.08);
    leaf(0.1, 0.25 + i * 0.65, 0.35, 0.5, 0.1, i % 2 ? 0x6fa04e : 0x2f7d88, -0.02);
  }
  // door handles
  caja(3.6, 3.64, 0.95, 1.4, 0.44, 0.55, 'metal', 0xc5c5c0);
  caja(3.72, 3.76, 0.95, 1.4, 0.44, 0.55, 'metal', 0xc5c5c0);

  // red base on the central pier
  caja(4.68, 5.12, 0, 0.45, -0.03, 0.3, 'liso', 0xa5402f);
  pano('frente', 4.72, 4.82, 0.45, 2.6, -0.02, 'liso', RED);

  // right bay: open, recessed craft shop
  pano('frente', 5.1, 9.4, 0, 3, 2.97, 'liso', 0x30241d);
  techo(5.1, 9.4, 0, 3, 0.03, 'concreto', 0x9b8d7a);
  ventana('frente', 5.2, 6.5, 0.1, 2.5, 2.95, {vidrio: 0x3c3a36, marco: 0x5a4636, nx: 2, ny: 1});
  // rolled shutter box
  caja(5.1, 9.4, 2.45, 2.64, 0.1, 0.35, 'metal', 0x6f6a60);
  // merchandise on the back wall
  const goods = [RED, YEL, 0xc87838, BLUE, 0xd8c6a0, 0x7a4a2c];
  rejilla(6.7, 9.3, 0.95, 2.4, 9, 4, (a0, a1, y0, y1, i, j) => {
    caja(a0, a1, y0, y1, 2.82, 2.97, 'liso', goods[(i * 2 + j * 3) % 6]);
  }, {margenX: 0.06, margenY: 0.06});
  // display tables
  caja(6.7, 8.2, 0, 0.75, 1.4, 2.1, 'liso', 0x5d3d28);
  for (let i = 0; i < 6; i++) {
    caja(6.78 + i * 0.23, 6.94 + i * 0.23, 0.75, 0.92, 1.5, 1.95, 'liso', goods[(i * 5 + 1) % 6]);
  }
  caja(5.1, 5.5, 0, 0.8, 0.9, 2.4, 'liso', 0x5d3d28);
  // colourful textile columns by the entrance
  const bands = [RED, 0xe5e0d2, BLUE, RED, YEL, 0x2f7d88, RED, 0xe5e0d2];
  for (let i = 0; i < 8; i++) {
    caja(5.1, 5.32, i * 0.29, (i + 1) * 0.29, 0.25, 0.6, 'liso', bands[i]);
  }
  // yellow poster panel on the right
  caja(8.55, 9.4, 0, 2.3, 0.3, 0.42, 'liso', 0xd9ad2e);
  pano('frente', 8.63, 9.32, 1.5, 2.2, 0.28, 'liso', 0xa8432c);
  pano('frente', 8.63, 9.32, 0.85, 1.4, 0.28, 'liso', 0xf0d87a);
  pano('frente', 8.63, 9.32, 0.15, 0.75, 0.28, 'liso', 0x3b6a4d);
  // plants painted on the right pier
  for (let i = 0; i < 5; i++) {
    leaf(9.6, 0.15 + i * 0.5, i % 2 ? 0.22 : -0.17, 0.48, 0.07, i % 2 ? GREEN : 0x78995a, -0.02);
  }
  // potted plant
  caja(9.15, 9.45, 0, 0.35, -0.32, 0, 'liso', 0xb65435);
  for (let i = 0; i < 7; i++) {
    leaf(9.3, 0.32, (i - 3) * 0.11, 0.75 - Math.abs(i - 3) * 0.1, 0.045, i % 2 ? 0x4d8240 : 0x6d9a50, -0.16);
  }

  // ---------- Colombian flag on a slanted pole ----------
  const fx = 9.55;
  cuad([fx, 4.05, 0], [fx + 0.05, 4.05, 0], [fx + 0.05, 5.15, -1.2], [fx, 5.15, -1.2], 'metal', 0xd8d5cc);
  cuad([fx + 0.02, 4.02, 0], [fx + 0.02, 4.08, 0], [fx + 0.02, 5.18, -1.2], [fx + 0.02, 5.12, -1.2], 'metal', 0xd8d5cc);
  const flag = (d0, d1, col) => {
    const X = fx + 0.025;
    cuad([X, 4.5 - d0, -0.49], [X, 5.12 - d0, -1.17], [X - 0.1, 5.12 - d1, -1.12], [X - 0.1, 4.5 - d1, -0.45], 'liso', col);
  };
  flag(0, 0.45, 0xf0c22e);
  flag(0.45, 0.68, 0x27458f);
  flag(0.68, 0.9, 0xc22f35);

  // ---------- Back ----------
  ventana('fondo', 1.0, 3.6, 4.2, 5.5, 17, {vidrio: 0x5a6a70, marco: 0xd8d5ca, nx: 3});
  ventana('fondo', 6.1, 8.7, 4.2, 5.5, 17, {vidrio: 0x5a6a70, marco: 0xd8d5ca, nx: 3});
  ventana('fondo', 1.2, 3.4, 1.1, 2.4, 22.8, {vidrio: 0x5a6a70, marco: 0xd8d5ca, nx: 2});
  ventana('fondo', 6.6, 8.6, 1.1, 2.4, 22.8, {vidrio: 0x5a6a70, marco: 0xd8d5ca, nx: 2});
  pano('fondo', 4.5, 5.4, 0, 2.2, 22.79, 'metal', 0x6d6a63);
}
