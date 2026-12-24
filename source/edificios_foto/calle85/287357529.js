export const medidas = { ancho: 20.8, fondo: 13.2, alto: 12 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb06a4c, BLUE = 0x2b3f86, NAVY = 0x14357f, CONC = 0x8f8570;
  const DARK = 0x2b2e31, GLASS = 0x6f7d82, PALE = 0xa9beb7, GREY = 0x9da1a4;
  const WHITE = 0xd6d1c2, FRAME = 0x1d1f22, ALU = 0xb9bdbf;

  // ---------- Main volumes ----------
  caja(0.7, 20.4, 0, 2.45, 0.8, 9.6, 'ladrillo', BRICK);
  caja(0.6, 20.4, 2.45, 7.5, 0.55, 9.6, 'liso', DARK);
  caja(0.8, 20.4, 0, 10.8, 9.6, 13.2, 'liso', GREY);
  techo(0.45, 20.35, 0.35, 9.6, 7.53, 'concreto', 0x77756f);
  pano('der', 0.9, 9.6, 0, 7.5, 20.405, 'concreto', 0xa39d90);
  // soffits over the recessed ground floor
  cuad([0.1, 2.46, -0.25], [20.4, 2.46, -0.25], [20.4, 2.46, 0.85], [0.1, 2.46, 0.85], 'liso', 0x55585a);
  cuad([0.1, 2.46, 0.8], [0.75, 2.46, 0.8], [0.75, 2.46, 9.6], [0.1, 2.46, 9.6], 'liso', 0x55585a);

  // ---------- Upper floor: solid panels in front of the glazing plane ----------
  caja(0.25, 2.2, 2.45, 7.5, 0.2, 1.8, 'liso', BLUE);
  caja(4.85, 6.8, 2.45, 7.12, 0.2, 0.6, 'ladrillo', BRICK);
  caja(6.8, 7.1, 2.45, 7.5, 0.2, 0.6, 'ladrillo', BRICK);
  caja(10.9, 11.2, 2.45, 7.5, 0.2, 0.6, 'ladrillo', BRICK);
  caja(11.2, 13.25, 2.45, 7.12, 0.2, 0.6, 'ladrillo', BRICK);
  caja(15.85, 19.9, 2.45, 7.12, 0.2, 0.6, 'ladrillo', BRICK);
  // left side
  caja(0.25, 0.65, 2.45, 7.12, 4.2, 6.7, 'ladrillo', BRICK);
  caja(0.25, 0.65, 2.45, 7.5, 9.3, 9.6, 'ladrillo', BRICK);

  // dark clerestory strips under the cornice
  ventana('frente', 4.85, 6.8, 7.14, 7.5, 0.5, {vidrio: 0x3a4247, marco: FRAME, grosor: 0.04, nx: 2});
  ventana('frente', 11.2, 13.25, 7.14, 7.5, 0.5, {vidrio: 0x3a4247, marco: FRAME, grosor: 0.04, nx: 2});
  ventana('frente', 15.85, 19.9, 7.14, 7.5, 0.5, {vidrio: 0x3a4247, marco: FRAME, grosor: 0.04, nx: 4});
  ventana('izq', 4.2, 6.7, 7.14, 7.5, 0.55, {vidrio: 0x3a4247, marco: FRAME, grosor: 0.04, nx: 3});

  // tall gridded windows
  const wins = [['frente', 2.2, 4.85, 0.55], ['frente', 13.25, 15.85, 0.55],
                ['izq', 1.8, 4.2, 0.6], ['izq', 6.7, 9.3, 0.6]];
  for (const [c, a, b, p] of wins) {
    ventana(c, a, b, 3.2, 7.2, p, {vidrio: GLASS, marco: FRAME, grosor: 0.08, nx: 3, ny: 4});
    ventana(c, a, b, 7.2, 7.5, p, {vidrio: 0x3a4247, marco: FRAME, grosor: 0.05, nx: 3});
    baranda(c, a, b, 3.2, p - 0.12, {alto: 0.32, color: FRAME, cada: 0.45});
  }

  // ---------- Central arched bay ----------
  const cx = 9.0, cy = 7.95, ri = 1.9, ro = 2.2, N = 18;
  ventana('frente', 7.1, 10.9, 3.2, 7.95, 0.5, {vidrio: GLASS, marco: FRAME, grosor: 0.09});
  for (const x of [7.5, 9.0, 10.5]) caja(x - 0.035, x + 0.035, 3.2, 7.95, 0.41, 0.52, 'metal', FRAME);
  for (const y of [3.55, 4.5, 5.45, 6.4, 7.25]) caja(7.1, 10.9, y - 0.03, y + 0.03, 0.42, 0.52, 'metal', FRAME);
  caja(7.1, 10.9, 7.88, 8.0, 0.4, 0.55, 'metal', FRAME);
  // arch jambs, level with the cornice
  caja(6.8, 7.1, 7.5, 7.95, 0, 0.6, 'concreto', CONC);
  caja(10.9, 11.2, 7.5, 7.95, 0, 0.6, 'concreto', CONC);
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
    const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    const P = (r, c, s, z) => [cx + r * c, cy + r * s, z];
    // glass
    cuad([cx + ri * c0, cy - 0.02, 0.5], [cx + ri * c1, cy - 0.02, 0.5],
         P(ri, c1, s1, 0.5), P(ri, c0, s0, 0.5), 'vidrio', GLASS);
    // concrete ring: face, soffit, top
    cuad(P(ri, c0, s0, 0), P(ri, c1, s1, 0), P(ro, c1, s1, 0), P(ro, c0, s0, 0), 'concreto', CONC);
    cuad(P(ri, c0, s0, 0), P(ri, c1, s1, 0), P(ri, c1, s1, 0.6), P(ri, c0, s0, 0.6), 'concreto', 0x7d7462);
    cuad(P(ro, c0, s0, 0), P(ro, c1, s1, 0), P(ro, c1, s1, 0.6), P(ro, c0, s0, 0.6), 'concreto', CONC);
    // back of the ring and barrel vault
    cuad(P(ri, c0, s0, 0.6), P(ri, c1, s1, 0.6), P(ro, c1, s1, 0.6), P(ro, c0, s0, 0.6), 'concreto', CONC);
    cuad(P(2.08, c0, s0, 0.55), P(2.08, c1, s1, 0.55), P(2.08, c1, s1, 9.62), P(2.08, c0, s0, 9.62), 'metal', 0x54585b);
  }
  caja(cx - 2.08, cx + 2.08, 7.5, 7.95, 0.6, 9.6, 'liso', 0x54585b);
  // mullions in the arch
  for (const x of [7.95, 9.0, 10.05]) {
    const h = Math.sqrt(ri * ri - (x - cx) * (x - cx));
    caja(x - 0.03, x + 0.03, 7.95, cy + h - 0.01, 0.42, 0.51, 'metal', FRAME);
  }

  // ---------- Concrete cornice / parapet ----------
  caja(0.1, 6.8, 7.5, 8.25, 0, 0.4, 'concreto', CONC);
  caja(11.2, 19.9, 7.5, 8.25, 0, 0.4, 'concreto', CONC);
  caja(0.1, 0.5, 7.5, 8.25, 0.4, 9.6, 'concreto', CONC);
  caja(20.1, 20.4, 7.5, 8.25, 0.6, 9.6, 'concreto', CONC);
  cuad([0.1, 7.5, 0], [6.8, 7.5, 0], [6.8, 7.5, 0.56], [0.1, 7.5, 0.56], 'concreto', 0x6f6757);
  cuad([11.2, 7.5, 0], [19.9, 7.5, 0], [19.9, 7.5, 0.56], [11.2, 7.5, 0.56], 'concreto', 0x6f6757);
  cuad([0.1, 7.5, 0.4], [0.62, 7.5, 0.4], [0.62, 7.5, 9.6], [0.1, 7.5, 9.6], 'concreto', 0x6f6757);
  // thin metal flashing on top
  caja(0.1, 6.8, 8.25, 8.3, 0, 0.42, 'liso', 0x6b6455);
  caja(11.2, 19.9, 8.25, 8.3, 0, 0.42, 'liso', 0x6b6455);
  caja(0.1, 0.52, 8.25, 8.3, 0.42, 9.6, 'liso', 0x6b6455);

  // white brick pier on the right end
  caja(19.9, 20.4, 0, 8.4, 0.0, 0.85, 'ladrillo', WHITE);

  // ---------- Blue BBVA band ----------
  caja(0.1, 19.9, 2.45, 3.2, -0.25, 0.6, 'liso', NAVY);
  caja(0.1, 0.65, 2.45, 3.2, 0.6, 9.6, 'liso', NAVY);
  for (const x of [1.65, 6.5, 11.6, 16.75])
    aviso('frente', x, x + 1.45, 2.55, 3.1, -0.27, 'BBVA', {fondo: NAVY, tinta: 0xffffff});
  for (const z of [2.2, 7.9])
    aviso('izq', z, z + 1.45, 2.55, 3.1, 0.08, 'BBVA', {fondo: NAVY, tinta: 0xffffff});

  // ---------- Ground floor, main street ----------
  const piers = [[0.5, 0.9], [6.6, 7.0], [10.8, 11.2], [19.5, 19.9]];
  for (const [a, b] of piers) caja(a, b, 0, 2.45, 0.5, 0.85, 'ladrillo', 0xa05a40);
  caja(0.9, 3.2, 0, 0.12, 0.65, 0.85, 'concreto', 0x77736b);
  caja(5.0, 19.5, 0, 0.12, 0.65, 0.85, 'concreto', 0x77736b);
  ventana('frente', 0.9, 3.2, 0.12, 2.45, 0.8, {vidrio: PALE, marco: ALU});
  // entrance: glass double doors
  caja(3.2, 5.0, 2.15, 2.45, 0.6, 0.85, 'metal', ALU);
  ventana('frente', 3.2, 4.1, 0.02, 2.15, 0.8, {vidrio: 0x3f4c55, marco: ALU, grosor: 0.09});
  ventana('frente', 4.1, 5.0, 0.02, 2.15, 0.8, {vidrio: 0x3f4c55, marco: ALU, grosor: 0.09});
  caja(3.93, 3.97, 0.7, 1.6, 0.68, 0.8, 'metal', 0xd5d8da);
  caja(4.23, 4.27, 0.7, 1.6, 0.68, 0.8, 'metal', 0xd5d8da);
  ventana('frente', 5.0, 6.6, 0.12, 2.45, 0.8, {vidrio: 0x5d6a6d, marco: ALU});
  ventana('frente', 7.0, 10.8, 0.12, 2.45, 0.8, {vidrio: 0x74827f, marco: ALU, nx: 2});
  // frosted strips on the darker panes
  for (const y of [0.75, 1.5]) {
    pano('frente', 5.08, 6.52, y, y + 0.22, 0.77, 'liso', 0xa3aeab);
    pano('frente', 7.08, 8.82, y, y + 0.22, 0.77, 'liso', 0xa3aeab);
    pano('frente', 8.98, 10.72, y, y + 0.22, 0.77, 'liso', 0xa3aeab);
  }
  ventana('frente', 11.2, 13.6, 0.12, 2.45, 0.8, {vidrio: PALE, marco: ALU});
  // blue service door with small gridded pane
  caja(13.6, 14.8, 0, 2.45, 0.68, 0.85, 'metal', 0x24387a);
  ventana('frente', 13.85, 14.6, 1.45, 2.15, 0.68, {vidrio: 0xb9b79c, marco: 0x1b2a5c, grosor: 0.04, saliente: 0.03, nx: 4, ny: 3});
  ventana('frente', 14.8, 16.9, 0.12, 2.45, 0.8, {vidrio: PALE, marco: ALU});
  ventana('frente', 16.9, 19.5, 0.12, 2.15, 0.8, {vidrio: PALE, marco: ALU});
  ventana('frente', 16.9, 19.5, 2.15, 2.45, 0.8, {vidrio: 0x3a4247, marco: ALU, grosor: 0.04, nx: 3});

  // ---------- Ground floor, left side ----------
  caja(0.5, 0.75, 0, 2.45, 0.85, 1.15, 'ladrillo', 0xa05a40);
  caja(0.5, 0.75, 0, 2.45, 4.6, 5.2, 'ladrillo', 0xa05a40);
  caja(0.5, 0.75, 0, 2.45, 8.2, 9.6, 'ladrillo', 0xa05a40);
  ventana('izq', 1.15, 4.6, 0.12, 2.45, 0.7, {vidrio: PALE, marco: ALU, nx: 2});
  ventana('izq', 5.2, 8.2, 0.12, 2.45, 0.7, {vidrio: 0x48545a, marco: ALU, nx: 3});
  // small dark plate on the upper brick panel
  caja(0.17, 0.27, 4.2, 4.6, 5.2, 5.8, 'liso', 0x17181a);

  // ---------- Rear grey volume ----------
  for (let i = 1; i < 6; i++) {
    const x = 0.8 + i * 3.27;
    caja(x - 0.02, x + 0.02, 7.5, 10.8, 9.57, 9.62, 'liso', 0x85898c);
  }
  caja(0.8, 20.4, 10.72, 10.8, 9.54, 9.62, 'metal', 0x7f8386);
  techo(0.9, 20.3, 9.7, 13.1, 10.81, 'concreto', 0x7c7d7b);
  rejilla(1.6, 19.6, 0.4, 10.0, 5, 3, (a0, a1, y0, y1, i, j) => {
    if (j > 0) ventana('fondo', a0 + 0.4, a1 - 0.4, y0 + 0.8, y1 - 0.7, 13.13, {vidrio: 0x5f6c72, marco: 0x4a4d50, saliente: 0.05, nx: 2});
  });
  pano('fondo', 9.6, 11.4, 0, 2.3, 13.17, 'metal', 0x565a5d);

  // ---------- Rooftop equipment ----------
  caja(1.6, 2.8, 7.5, 8.9, 3.0, 4.0, 'metal', 0xaeb0ae);
  caja(5.2, 6.4, 7.5, 8.8, 3.2, 4.6, 'liso', 0x4b4742);
  caja(12.4, 13.4, 7.5, 9.3, 4.6, 5.6, 'metal', 0x8b8f91);
  caja(12.5, 13.3, 8.45, 9.2, 4.55, 4.62, 'metal', 0x33373a);
  caja(16.8, 18.1, 7.5, 9.0, 3.6, 4.6, 'metal', 0xc0c2bf);
  caja(16.95, 17.95, 8.4, 8.85, 3.55, 3.62, 'liso', 0x3a3b3b);
  // satellite dishes on posts
  for (const [x, z, r] of [[3.5, 2.2, 0.65], [4.5, 2.6, 0.5]]) {
    const y = 8.75;
    caja(x - 0.05, x + 0.05, 7.5, y, z - 0.05, z + 0.05, 'metal', 0x55585a);
    for (let k = 0; k < 10; k++) {
      const a = k * Math.PI / 5, b = (k + 1) * Math.PI / 5, m = (a + b) / 2;
      const q = (t, s) => [x + s * Math.cos(t), y + s * 0.8 * Math.sin(t), z - 0.06 - (s / r) * 0.15 + s * 0.45 * Math.sin(t)];
      cuad([x, y, z - 0.05], q(a, r), q(m, r), q(b, r), 'metal', 0x3d4043);
    }
  }
  // antenna mast
  caja(6.55, 6.62, 7.5, 12, 4.0, 4.07, 'metal', 0x4a4c4e);
}
