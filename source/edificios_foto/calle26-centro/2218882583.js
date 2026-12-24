export const medidas = { ancho: 8.0, fondo: 28.7, alto: 19.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8, D = 28.7;
  const ROJO = 0x6e2b2c, ROJO2 = 0x7c3533, LAD = 0xa5663f, LAD2 = 0x965a38;
  const CON = 0xb3aa98, SALVIA = 0x95a294, VID = 0x2a3136, MARCO = 0x3a3431;
  const GRIS = 0x8b8983, ANT = 0xd3d6d6, MET = 0x74787b;

  // ---------- volumes ----------
  caja(0, W, 0, 5.3, 0.25, 6.2, 'liso', ROJO);          // lower body
  caja(0, W, 0, 5.7, 0, 0.25, 'concreto', SALVIA);      // blank mural wall
  techo(0.25, 7.75, 0.25, 3, 5.32, 'concreto', GRIS);   // front terrace
  caja(0.25, 7.75, 5.3, 7.7, 3, 6.2, 'ladrillo', LAD);  // set-back brick storey
  techo(0.25, 7.75, 3.2, 5.9, 7.72, 'concreto', GRIS);
  caja(0.25, 7.75, 7.7, 7.85, 3, 3.18, 'concreto', 0x9a7a62);
  caja(0, W, 0, 12.5, 6.1, D, 'liso', ROJO);            // tall rear block
  caja(0.12, 7.88, 7.7, 12.5, 5.9, 6.12, 'ladrillo', LAD);

  // ---------- party walls with projecting caps ----------
  for (const s of [0, 1]) {
    const a = s ? 7.75 : 0, b = s ? 8 : 0.25;
    caja(a, b, 5.3, 7.4, 1.1, 6.2, 'liso', ROJO);
    caja(a, b, 5.3, 7.4, 0.75, 1.1, 'concreto', CON);
    const c = s ? 7.5 : 0, d = s ? 8 : 0.5;
    caja(c, d, 7.4, 7.8, -0.25, 6.1, 'liso', ROJO2);
    pano(s ? 'izq' : 'der', 1.1, 3, 5.32, 7.4, s ? 7.735 : 0.265, 'concreto', 0xc6bfae);
  }

  // ---------- windows of the set-back storey ----------
  ventana('frente', 0.6, 1.95, 5.5, 6.8, 3, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 2.25, 3.35, 5.5, 6.8, 3, {vidrio: VID, marco: MARCO, nx: 1});
  ventana('frente', 3.85, 5.55, 5.5, 6.8, 3, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 5.85, 7.45, 5.5, 6.8, 3, {vidrio: VID, marco: MARCO, nx: 2});
  caja(0.5, 7.5, 6.85, 6.98, 2.93, 3.02, 'concreto', 0x8a6a50);

  // ---------- upper ribbon window and sale sign ----------
  ventana('frente', 0.5, 7.5, 8.25, 9.45, 5.9, {vidrio: VID, marco: MARCO, nx: 7});
  caja(0.4, 7.6, 8.1, 8.22, 5.8, 5.92, 'concreto', 0x9c8a74);
  caja(0.15, 7.85, 9.85, 12.6, 5.78, 5.92, 'liso', 0xe4e4e2);
  const T = {fondo: 0xe4e4e2, tinta: 0xc02a35};
  aviso('frente', 2.0, 6.0, 11.55, 12.5, 5.76, 'SE VENDE', T);
  aviso('frente', 2.4, 5.6, 10.9, 11.5, 5.76, 'INFORMES', T);
  aviso('frente', 0.35, 7.65, 9.95, 10.85, 5.76, '6017468810 - 6012874072', T);

  // ---------- mural (thin paint layers) ----------
  const q = (x0, y0, x1, y1, x2, y2, x3, y3, z, col) =>
    cuad([x0, y0, z], [x1, y1, z], [x2, y2, z], [x3, y3, z], 'liso', col);
  const disco = (cx, cy, rx, ry, z, col, n) => {
    for (let i = 0; i < n; i++) {
      const t0 = -Math.PI / 2 + Math.PI * i / n, t1 = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const c0 = Math.max(0.01, Math.cos(t0)) * rx, c1 = Math.max(0.01, Math.cos(t1)) * rx;
      const y0 = cy + Math.sin(t0) * ry, y1 = cy + Math.sin(t1) * ry;
      q(cx - c0, y0, cx + c0, y0, cx + c1, y1, cx - c1, y1, z, col);
    }
  };
  // raised part of the wall top
  caja(4.0, 6.0, 5.7, 6.15, 0, 0.25, 'concreto', 0x9aa596);
  q(4.1, 4.7, 5.9, 4.5, 5.9, 5.8, 4.1, 5.95, -0.015, 0xa9b0a0);
  disco(5.4, 5.15, 0.22, 0.22, -0.03, 0x6d7d78, 8);
  q(2.9, 4.9, 4.1, 4.7, 4.1, 5.1, 2.9, 5.3, -0.015, 0x7d8f88);
  // orange sun and figure
  disco(1.55, 4.0, 1.4, 1.55, -0.015, 0xc09a58, 14);
  disco(1.65, 4.05, 0.95, 1.1, -0.03, 0xb9ab82, 12);
  disco(1.75, 4.75, 0.33, 0.4, -0.045, 0xc88d3c, 8);
  q(1.3, 2.4, 2.3, 2.4, 2.05, 4.4, 1.5, 4.4, -0.045, 0xc7a565);
  q(0.4, 2.3, 0.9, 2.3, 1.6, 3.8, 1.35, 4.0, -0.055, 0xb87f35);
  q(2.4, 2.3, 2.65, 2.3, 2.2, 4.1, 2.0, 4.0, -0.055, 0xd8cfae);
  // foliage and pale swirls
  const hojas = [[3.3,3.7,0.45],[4.0,4.2,0.4],[4.9,4.05,0.42],[5.7,4.2,0.5],[6.5,4.4,0.5],[7.3,4.2,0.5],[7.2,5.1,0.4],[6.5,5.2,0.35],[3.4,4.5,0.32],[7.55,3.3,0.35]];
  hojas.forEach((h, i) => {
    disco(h[0], h[1], h[2], h[2] * 0.75, -0.015, i % 2 ? 0x788d86 : 0xadb7a6, 8);
    disco(h[0] + 0.05, h[1] - 0.05, h[2] * 0.55, h[2] * 0.4, -0.03, i % 2 ? 0xa3ae9e : 0x81958b, 6);
  });
  // yellow clouds
  const nubes = [[3.9,2.65,0.55],[4.6,3.0,0.65],[5.4,3.15,0.6],[6.2,2.9,0.6],[6.95,3.05,0.55],[7.3,2.6,0.4]];
  nubes.forEach((n, i) => disco(n[0], n[1], n[2], n[2] * 0.75, -0.04 - i * 0.003, i % 2 ? 0xcaa052 : 0xbd9148, 10));

  // graffiti band
  pano('frente', 0, W, 0, 2.3, -0.065, 'liso', 0x5b343b);
  for (let i = 0; i < 16; i++) {
    const x = i * 0.5, h = 2.05 + 0.2 * ((i * 7) % 5) / 5;
    q(x, 1.85, x + 0.5, 1.8, x + 0.5, h, x, h + 0.12, -0.075, i % 3 ? 0x74454b : 0x8b6a70);
  }
  pano('frente', 0, W, 0, 0.22, -0.075, 'liso', 0x4a3d3b);
  // letter: black outline plus coloured strokes in a unit cell
  const letra = (x, y, w, h, trazos, col) => {
    q(x - 0.08, y - 0.08, x + w + 0.1, y - 0.04, x + w + 0.06, y + h + 0.1, x - 0.1, y + h + 0.06, -0.085, 0x1d1b20);
    for (const t of trazos) pano('frente', x + t[0] * w, x + t[1] * w, y + t[2] * h, y + t[3] * h, -0.1, 'liso', col);
  };
  const E = [[0,0.3,0,1],[0.3,1,0,0.22],[0.3,0.85,0.4,0.6],[0.3,1,0.78,1]];
  const U = [[0,0.3,0,1],[0.7,1,0,1],[0.3,0.7,0,0.25]];
  const A = [[0,0.28,0,0.9],[0.72,1,0,0.9],[0.28,0.72,0.72,1],[0.28,0.72,0.3,0.48]];
  const L = [[0,0.32,0,1],[0.32,1,0,0.25]];
  letra(0.15, 0.5, 0.45, 1.2, L, 0xd2d0d0);
  letra(0.75, 0.5, 0.5, 1.2, A, 0xd2d0d0);
  letra(1.6, 0.4, 0.95, 1.45, E, 0xc9cacb);
  letra(2.75, 0.4, 1.0, 1.45, U, 0xc9cacb);
  letra(4.4, 0.5, 0.65, 1.3, A, 0x4c7fa6);
  letra(5.2, 0.5, 0.6, 1.3, U, 0x4c7fa6);
  letra(6.05, 0.4, 0.85, 1.4, E, 0x6a9dbd);
  letra(7.2, 0.5, 0.55, 1.1, L, 0xb5b0b4);

  // ---------- side walls: blank red, subtle tone change and joints ----------
  for (const s of [0, 1]) {
    const c = s ? 'der' : 'izq', p = s ? 8 : 0, o = s ? 0.012 : -0.012;
    // kept inside the lot: relief is only paint
    pano(c, 11, D, 7.8, 12.5, p + (s ? -0.0 : 0.0) + o * 0, 'liso', ROJO);
  }

  // ---------- rear facade ----------
  rejilla(0.5, 7.5, 0.4, 12.1, 3, 4, (a0, a1, y0, y1, i, j) => {
    if (j === 0 && i === 1) {
      pano('fondo', a0 + 0.4, a1 - 0.4, 0, 2.3, D - 0.0 + 0.0, 'metal', 0x55585a);
    } else {
      ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.4, D - 0.06, {vidrio: VID, marco: MARCO, nx: 2, saliente: 0.06});
    }
  }, {margenX: 0.3, margenY: 0.3});

  // ---------- roof ----------
  techo(0.2, 7.8, 6.3, D - 0.2, 12.52, 'concreto', GRIS);
  caja(0, W, 12.5, 12.7, 5.9, 6.1, 'ladrillo', LAD2);
  caja(0, W, 12.5, 12.7, D - 0.2, D, 'liso', ROJO);
  caja(0, 0.2, 12.5, 12.7, 6.1, D - 0.2, 'liso', ROJO2);
  caja(7.8, W, 12.5, 12.7, 6.1, D - 0.2, 'liso', ROJO2);

  // brick stair core
  caja(2.2, 6.4, 12.5, 14.3, 9.5, 13.5, 'ladrillo', LAD2);
  caja(2.1, 6.5, 14.3, 14.45, 9.4, 13.6, 'concreto', 0x8a7462);
  ventana('frente', 3.4, 5.2, 13.1, 13.9, 9.5, {vidrio: VID, marco: MARCO, nx: 2});
  pano('der', 11, 11.9, 12.55, 14.2, 6.42, 'metal', 0x55585a);

  // antenna frame on the core
  const poste = (x, z, y0, y1, r) => caja(x - r, x + r, y0, y1, z - r, z + r, 'metal', MET);
  const xs = [2.5, 4.3, 6.1], zs = [9.8, 13.2];
  for (const z of zs) {
    for (const x of xs) poste(x, z, 14.4, 16.5, 0.045);
    for (const y of [15.0, 15.9]) caja(2.4, 6.2, y, y + 0.06, z - 0.03, z + 0.03, 'metal', MET);
  }
  for (const x of [2.5, 6.1]) for (const y of [15.0, 15.9])
    caja(x - 0.03, x + 0.03, y, y + 0.06, 9.8, 13.2, 'metal', MET);
  // panel antennas and radio units
  caja(2.33, 2.67, 15.2, 16.8, 9.55, 9.78, 'liso', ANT);
  caja(4.13, 4.47, 14.9, 16.4, 9.55, 9.78, 'liso', ANT);
  caja(5.92, 6.28, 15.2, 17.0, 9.55, 9.78, 'liso', ANT);
  caja(6.12, 6.35, 15.1, 16.8, 13.0, 13.35, 'liso', ANT);
  caja(2.25, 2.48, 15.1, 16.7, 13.0, 13.35, 'liso', ANT);
  caja(3.2, 3.5, 14.95, 15.5, 9.65, 9.85, 'liso', 0xa4a8a9);
  caja(5.1, 5.4, 14.95, 15.5, 9.65, 9.85, 'liso', 0xa4a8a9);
  // whip antennas
  poste(3.0, 10.4, 14.4, 17.2, 0.04);
  poste(3.0, 10.4, 17.2, 19.6, 0.02);
  poste(5.0, 11.6, 14.4, 18.2, 0.025);
  caja(4.9, 5.1, 18.1, 18.25, 11.5, 11.7, 'metal', MET);

  // antennas along the left parapet, towards the back
  [[14.5, 15.6], [17.5, 15.9], [20.5, 15.3]].forEach(([z, h]) => {
    poste(0.4, z, 12.5, h, 0.045);
    caja(0.24, 0.56, h - 1.5, h - 0.05, z - 0.28, z - 0.04, 'liso', ANT);
    caja(0.44, 0.7, 13.1, 13.6, z - 0.12, z + 0.12, 'liso', 0xa4a8a9);
  });
  // equipment cabinets
  caja(5.6, 7.2, 12.5, 13.7, 17, 18.2, 'metal', 0xa7aaa8);
  caja(2.0, 3.4, 12.5, 13.5, 19, 20, 'metal', 0x9a9d9b);
}
