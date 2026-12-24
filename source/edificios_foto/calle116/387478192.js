export const medidas = { ancho: 17.1, fondo: 26.2, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe0ded8, W2 = 0xd0cec6, DIRTY = 0xbdb8ab, ROOF = 0x9a9892;
  const NAVY = 0x18213c, BLUE = 0x2e6fd6, GLASS = 0x36424c, FRAME = 0x4a4d50, BASE = 0x55585c;

  // ---------- MAIN VOLUMES ----------
  caja(3.3, 14.0, 0, 7.6, 0.45, 12, 'concreto', W);            // front block
  caja(0.1, 14.0, 0, 7.75, 6.25, 22, 'concreto', W2);          // rear block
  caja(0.1, 17.05, 0, 5.6, 22, 26.15, 'concreto', W2);         // lower rear block
  caja(14.0, 17.05, 0, 3.9, 1.3, 12, 'concreto', W);           // low right annex
  caja(14.0, 17.05, 0, 7.2, 12, 22, 'concreto', W2);           // right rear
  techo(3.6, 13.8, 0.6, 6.2, 7.62, 'concreto', ROOF);
  techo(0.4, 13.8, 6.5, 21.8, 7.77, 'concreto', ROOF);
  techo(0.4, 16.8, 22.2, 25.9, 5.62, 'concreto', ROOF);
  techo(14.1, 16.9, 1.6, 11.9, 3.92, 'concreto', ROOF);
  techo(14.1, 16.8, 12.2, 21.8, 7.22, 'concreto', ROOF);

  // parapets
  caja(3.3, 3.55, 7.5, 8.3, 0.45, 6.5, 'concreto', W);
  caja(0.1, 0.35, 7.7, 8.3, 6.25, 22, 'concreto', W2);
  caja(0.35, 3.3, 7.7, 8.3, 6.25, 6.5, 'concreto', W2);
  caja(0.35, 14.0, 7.7, 8.3, 21.75, 22, 'concreto', W2);
  caja(13.75, 14.0, 7.55, 8.0, 0.7, 21.75, 'concreto', W2);
  caja(14.0, 17.05, 3.85, 4.2, 1.3, 1.5, 'concreto', W);

  // ---------- FRONT FACADE ----------
  // tall corner pier, full height
  caja(3.3, 5.5, 0, 8.3, 0.12, 0.7, 'concreto', W);
  // pilasters and solid panels leaving two recessed window bays
  caja(7.4, 8.0, 0, 6.2, 0.15, 0.5, 'concreto', W);
  caja(8.0, 10.6, 0, 6.2, 0.28, 0.5, 'concreto', W2);
  caja(10.6, 11.2, 0, 6.2, 0.15, 0.5, 'concreto', W);
  caja(13.0, 14.0, 0, 6.2, 0.15, 0.5, 'concreto', W);

  // heavy projecting parapet beam
  caja(4.3, 14.0, 6.05, 7.65, -0.9, 0.6, 'concreto', W);
  // blocks along the top
  caja(5.7, 6.9, 7.55, 8.25, -0.35, 0.8, 'concreto', W);
  caja(10.1, 11.0, 7.55, 8.2, -0.35, 0.8, 'concreto', W);
  caja(11.5, 12.3, 7.55, 8.15, -0.35, 0.8, 'concreto', W);
  caja(12.45, 13.6, 7.55, 8.25, -0.35, 0.8, 'concreto', W);

  // cylindrical tower on the roof
  const cx = 8.7, cz = 2.8, r = 1.7, N = 24, top = 9.4;
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
    const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
    const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
    cuad([xa, 7.5, za], [xb, 7.5, zb], [xb, top, zb], [xa, top, za], 'concreto', W);
    cuad([cx, top, cz], [xa, top, za], [xb, top, zb], [cx, top, cz + 0.01], 'concreto', ROOF);
  }

  // upper windows
  ventana('frente', 5.75, 7.25, 4.85, 6.0, 0.45, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 2});
  ventana('frente', 11.35, 12.85, 4.85, 6.0, 0.45, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 2});

  // ground floor glazing on the raised level
  ventana('frente', 5.65, 7.3, 0.95, 3.85, 0.45, {vidrio: GLASS, marco: 0xd5d6d6, nx: 2, ny: 2});
  ventana('frente', 11.3, 12.9, 0.95, 3.85, 0.45, {vidrio: 0x27323d, marco: FRAME, nx: 2, ny: 2});
  caja(12.05, 12.09, 1.7, 2.3, 0.33, 0.46, 'metal', 0xc8cacc);

  // grey skirting
  caja(7.38, 8.02, 0.85, 1.55, 0.11, 0.3, 'liso', BASE);
  caja(8.02, 10.58, 0.85, 1.55, 0.24, 0.4, 'liso', BASE);
  caja(10.58, 11.22, 0.85, 1.55, 0.11, 0.3, 'liso', BASE);
  caja(12.98, 14.0, 0.85, 1.55, 0.11, 0.3, 'liso', BASE);

  // main sign
  caja(4.5, 13.7, 3.95, 4.95, -0.22, 0.5, 'liso', NAVY);
  aviso('frente', 6.0, 11.7, 4.05, 4.85, -0.25, 'Banco de Occidente', {fondo: NAVY, tinta: 0xffffff});
  cuad([11.75, 3.95, -0.25], [13.7, 3.95, -0.25], [13.7, 4.95, -0.25], [12.5, 4.95, -0.25], 'liso', BLUE);
  // rhombus logo
  const lx = 5.4, ly = 4.45;
  const rombo = (x, y, s, z, c) =>
    cuad([x - s, y, z], [x, y - s, z], [x + s, y, z], [x, y + s, z], 'liso', c);
  rombo(lx, ly, 0.38, -0.24, 0x3d86f0);
  rombo(lx, ly, 0.17, -0.26, NAVY);
  cuad([lx - 0.38, ly - 0.03, -0.27], [lx + 0.38, ly - 0.03, -0.27],
       [lx + 0.38, ly + 0.03, -0.27], [lx - 0.38, ly + 0.03, -0.27], 'liso', NAVY);

  // white planter and entrance steps
  caja(5.0, 10.6, 0, 0.9, -1.3, 0.5, 'concreto', 0xe6e4de);
  techo(5.15, 10.45, -1.15, 0.1, 0.92, 'liso', 0x5f7040);
  for (let i = 0; i < 5; i++) {
    caja(10.6, 14.0, i * 0.18, (i + 1) * 0.18, -1.3 + i * 0.27, 0.5, 'concreto', 0xc9c7c0);
  }

  // white metal grille beside the corner
  caja(3.4, 4.85, 0.95, 1.05, 0.02, 0.14, 'metal', 0xe4e4e0);
  caja(3.4, 4.85, 3.0, 3.1, 0.02, 0.14, 'metal', 0xe4e4e0);
  for (let i = 0; i < 8; i++) {
    const x = 3.4 + i * 0.2;
    caja(x, x + 0.05, 1.0, 3.05, 0.03, 0.14, 'metal', 0xe4e4e0);
  }

  // ---------- RIGHT ANNEX (ATM) ----------
  ventana('frente', 14.9, 16.3, 0.3, 2.65, 1.3, {vidrio: 0x27323d, marco: FRAME, nx: 2, ny: 1});
  caja(14.6, 16.7, 2.8, 3.4, 1.12, 1.35, 'liso', NAVY);
  aviso('frente', 14.7, 16.6, 2.88, 3.32, 1.1, 'Banco de Occidente', {fondo: NAVY, tinta: 0xffffff});
  caja(14.0, 14.8, 0, 0.8, 1.24, 1.35, 'liso', BASE);
  caja(16.4, 17.05, 0, 0.8, 1.24, 1.35, 'liso', BASE);

  // ---------- LEFT SIDE, FRONT BLOCK ----------
  pano('izq', 0.46, 6.2, 0, 1.35, 3.28, 'concreto', DIRTY);
  ventana('izq', 1.2, 1.95, 5.75, 6.15, 3.3, {vidrio: GLASS, marco: FRAME, grosor: 0.05});
  caja(3.05, 3.3, 6.65, 6.9, 1.3, 1.6, 'metal', 0x2b2c2e);
  // glass block window
  ventana('izq', 4.7, 5.9, 5.4, 6.4, 3.3, {vidrio: 0x9fb0ac, marco: 0xc9c9c2, grosor: 0.05, nx: 6, ny: 5});
  // ventilation louvre
  caja(3.24, 3.3, 0.55, 1.1, 0.9, 2.8, 'liso', 0x8d887c);
  for (let i = 0; i < 5; i++) {
    caja(3.2, 3.27, 0.58 + i * 0.1, 0.63 + i * 0.1, 0.95, 2.75, 'liso', 0xb9b4a6);
  }

  // ---------- SETBACK FRONT WALL, REAR BLOCK ----------
  ventana('frente', 0.85, 2.85, 5.1, 6.3, 6.25, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  ventana('frente', 0.85, 2.85, 1.8, 3.0, 6.25, {vidrio: GLASS, marco: FRAME, nx: 3, ny: 1});
  caja(1.75, 2.05, 6.7, 6.95, 6.02, 6.25, 'metal', 0x2b2c2e);

  // ---------- LEFT PARTY WALL: exposed masonry ----------
  const filas = [
    [2.6, 3.3, 12.6], [3.3, 3.9, 12.0], [3.9, 4.5, 11.5],
    [4.5, 5.1, 11.8], [5.1, 5.6, 10.6], [5.6, 6.1, 9.2], [6.1, 6.5, 8.1]
  ];
  filas.forEach((f, i) => {
    caja(0.05, 0.12, f[0], f[1], 6.3, f[2], 'ladrillo', i % 2 ? 0xa89f91 : 0xb2aa9d);
  });
  // remains of plaster over the brick
  caja(0.03, 0.12, 3.6, 5.3, 8.0, 8.8, 'concreto', 0xc6c2b8);
  caja(0.03, 0.12, 2.7, 3.7, 9.8, 11.0, 'concreto', 0xbdb8ad);
  // stained lower wall
  pano('izq', 6.3, 21.9, 0, 2.6, 0.07, 'concreto', DIRTY);
  // downpipe
  caja(0.02, 0.12, 0, 7.9, 17.4, 17.5, 'metal', 0xb5b3ab);

  // ---------- BACK ----------
  rejilla(0.8, 16.4, 0.7, 5.3, 5, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 26.15, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  }, {margenX: 0.6, margenY: 0.5});

  // ---------- ROOF DETAILS ----------
  caja(9.5, 12.5, 7.7, 8.7, 14, 17, 'concreto', W2);
  caja(4.0, 5.4, 7.7, 8.5, 10, 11.2, 'metal', 0xb4b7b8);
  caja(6.2, 7.6, 7.7, 8.5, 10, 11.2, 'metal', 0xb4b7b8);
}
