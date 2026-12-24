export const medidas = { ancho: 19.9, fondo: 33.7, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e4de, W2 = 0xd8d6cf, B = 0x8f4a38, BR = 0x4a3b36, MK = 0x2b2726;
  const PL = 0x54423e, SL = 0xb9aea2, RF = 0x85878a;
  const H = 14.1, P = 2.6, N = 5;
  const sill = i => 1.6 + i * P;

  // ---------- Main volumes: front block, connecting core, rear block ----------
  caja(0.1, 19.8, 0, H, 0.9, 10.5, 'concreto', W);
  caja(5.1, 14.8, 0, H, 10.5, 24, 'concreto', W2);
  caja(0.1, 19.8, 0, H, 24, 33.6, 'concreto', W);

  // ---------- Left bay: brick bands and corner windows ----------
  caja(0.2, 2.0, 0, H, 0.42, 0.9, 'concreto', W);
  caja(0.05, 2.05, 0, 1.6, 0.15, 0.95, 'ladrillo', B);
  for (let i = 0; i < N; i++) {
    const y = sill(i);
    if (i > 0) caja(0.05, 2.05, y - 1.2, y, 0.15, 0.95, 'ladrillo', B);
    caja(0.03, 2.07, y, y + 0.06, 0.12, 0.95, 'concreto', SL);
    ventana('frente', 0.3, 1.95, y + 0.06, y + 1.4, 0.42,
      {vidrio: i < 2 ? 0x77705f : 0x59646a, marco: MK, nx: 2});
    ventana('izq', 0.45, 0.88, y + 0.06, y + 1.4, 0.2, {vidrio: 0x59646a, marco: MK});
  }
  caja(0.05, 2.05, 13.4, 14.2, 0.2, 0.95, 'concreto', W);

  // ---------- White pillar ----------
  caja(2.0, 3.3, 0, 14.25, 0.4, 0.95, 'concreto', W);
  caja(1.98, 3.32, 0, 1.45, 0.36, 0.9, 'liso', PL);
  // address lettering and green street plates
  caja(2.2, 3.1, 2.98, 3.06, 0.38, 0.4, 'liso', 0x3a3836);
  caja(2.2, 3.1, 2.82, 2.9, 0.38, 0.4, 'liso', 0x3a3836);
  caja(2.5, 2.85, 3.15, 3.35, 0.37, 0.4, 'liso', 0x2f7a4c);
  caja(0.2, 0.5, 3.1, 3.28, 0.13, 0.15, 'liso', 0x2f7a4c);

  // ---------- Windows behind vertical grilles ----------
  for (let i = 0; i < N; i++) {
    const y = sill(i);
    ventana('frente', 3.6, 4.7, y + 0.1, y + 1.3, 0.9, {vidrio: 0x3f4548, marco: MK, nx: 2});
    ventana('frente', 4.9, 6.0, y + 0.1, y + 1.3, 0.9, {vidrio: 0x3f4548, marco: MK, nx: 2});
    caja(3.45, 6.15, y + 0.2, y + 0.26, 0.68, 0.9, 'metal', BR);
    caja(3.45, 6.15, y + 1.12, y + 1.18, 0.68, 0.9, 'metal', BR);
    for (let k = 0; k < 17; k++) {
      const x = 3.45 + k * 0.1645;
      caja(x, x + 0.07, y - 0.03, y + 1.42, 0.62, 0.7, 'metal', BR);
    }
    if (i < 3) caja(5.3, 5.55, y + 1.75, y + 1.95, 0.84, 0.9, 'metal', 0x77736d);
  }

  // ---------- Central glazed bay ----------
  caja(6.5, 13.0, 0, 14.0, 0, 0.9, 'liso', 0x3a3331);
  const gl = [0x7d6e50, 0x8d8468, 0x747267, 0x4f5a5f, 0x3c464b];
  const gr = [0x4b2b33, 0x858171, 0x5a5650, 0x737674, 0x434d52];
  for (let i = 0; i < N; i++) {
    const y0 = 1.15 + i * P, y1 = y0 + 2.0;
    ventana('frente', 6.55, 9.35, y0, y1, 0, {vidrio: gl[i], marco: MK, nx: i === 0 ? 4 : 2});
    ventana('frente', 9.4, 10.0, y0, y1, 0, {vidrio: 0x353b3e, marco: MK, nx: 2});
    ventana('frente', 10.05, 12.95, y0, y1, 0, {vidrio: gr[i], marco: MK, nx: i === 0 ? 4 : 2});
    ventana('izq', 0.06, 0.88, y0, y1, 6.5, {vidrio: gl[i], marco: MK});
    ventana('der', 0.06, 0.88, y0, y1, 13.0, {vidrio: gr[i], marco: MK});
    if (i > 0) {
      // low safety rail in front of the glass
      caja(6.55, 12.95, y0 + 0.5, y0 + 0.54, -0.08, 0, 'metal', MK);
      // brick slab band with pale edges
      caja(6.38, 13.12, y0 - 0.6, y0, -0.16, 0.9, 'ladrillo', B);
      caja(6.35, 13.15, y0 - 0.66, y0 - 0.58, -0.2, 0.9, 'concreto', SL);
      caja(6.35, 13.15, y0 - 0.05, y0 + 0.02, -0.19, 0.9, 'concreto', SL);
    }
  }
  caja(6.38, 13.12, 13.55, 14.35, -0.14, 0.95, 'concreto', W);

  // ---------- Right recess and projecting right bay ----------
  caja(15.1, 17.9, 0, H, 0.2, 0.9, 'concreto', W);
  caja(17.9, 19.8, 0, 14.2, 0.5, 0.95, 'concreto', W);
  for (let i = 0; i < N; i++) {
    const y = sill(i);
    const v = i === 0 ? 0x4b3440 : (i < 4 ? 0x8f918b : 0x687278);
    if (i > 0) {
      caja(13.0, 15.1, y - 1.2, y, 0.68, 0.95, 'ladrillo', B);
      caja(15.0, 17.98, y - 1.2, y, 0, 0.95, 'ladrillo', B);
    }
    caja(13.0, 15.0, y, y + 0.06, 0.65, 0.95, 'concreto', SL);
    caja(14.97, 18.0, y, y + 0.06, -0.03, 0.95, 'concreto', SL);
    ventana('frente', 13.1, 15.0, y + 0.06, y + 1.4, 0.9, {vidrio: v, marco: MK, nx: 2});
    ventana('frente', 15.2, 17.82, y + 0.06, y + 1.4, 0.2, {vidrio: v, marco: MK, nx: 3});
    ventana('izq', 0.24, 0.88, y + 0.06, y + 1.4, 15.1, {vidrio: 0x4a5256, marco: MK});
  }
  caja(15.0, 17.98, 13.4, 14.2, 0.05, 0.95, 'concreto', W);
  caja(13.0, 15.0, 13.4, 14.2, 0.75, 0.95, 'concreto', W);

  // ---------- Base, planter and brick plinth ----------
  caja(3.3, 17.0, 0, 1.0, -0.7, 0.9, 'liso', PL);
  caja(3.25, 17.05, 1.0, 1.1, -0.76, 0.9, 'concreto', 0x6b5650);
  caja(17.0, 19.85, 0, 1.5, -0.05, 0.95, 'ladrillo', B);
  caja(15.0, 17.0, 1.05, 1.6, 0, 0.95, 'ladrillo', B);
  pano('frente', 5.3, 7.4, 0.12, 0.4, -0.715, 'liso', 0x1d1a1a);
  pano('frente', 7.7, 9.9, 0.12, 0.4, -0.715, 'liso', 0x1d1a1a);
  for (let k = 0; k < 9; k++) {
    const h = 1.3 + (k * 7 % 4) * 0.06;
    caja(3.5 + k * 0.31, 3.76 + k * 0.31, 1.08, h, -0.5, -0.12, 'liso', k % 2 ? 0x667542 : 0x7f8a50);
    if (k < 7) caja(13.3 + k * 0.31, 13.56 + k * 0.31, 1.08, h, -0.5, -0.12, 'liso', k % 2 ? 0x7f8a50 : 0x667542);
  }

  // Parapet floodlights
  const lamps = [[1.2, 0.2], [4.8, 0.9], [9.7, -0.14], [14.0, 0.75], [16.5, 0.05]];
  for (const [x, z] of lamps) caja(x, x + 0.22, 13.72, 13.86, z - 0.3, z + 0.02, 'metal', 0x3a3533);

  // ---------- Parapets ----------
  caja(3.3, 6.4, H, 14.2, 0.9, 1.15, 'concreto', W);
  for (const [a, b] of [[0.9, 10.5], [24, 33.6]]) {
    caja(0.1, 0.3, H, 14.3, a, b, 'concreto', W);
    caja(19.6, 19.8, H, 14.3, a, b, 'concreto', W);
  }
  caja(0.1, 19.8, H, 14.3, 33.4, 33.6, 'concreto', W);
  caja(5.1, 5.3, H, 14.4, 10.5, 24, 'concreto', W2);
  caja(14.6, 14.8, H, 14.4, 10.5, 24, 'concreto', W2);
  techo(5.3, 14.6, 10.5, 24, H + 0.02, 'concreto', 0x8c8a85);

  // ---------- Low corrugated pitched roofs ----------
  const gable = (z0, z1) => {
    const m = (z0 + z1) / 2, r = 15.4, xa = 0.3, xb = 19.6;
    inclinado(xa, xb, H, z0, r, m, 'metal', RF);
    inclinado(xa, xb, r, m, H, z1, 'metal', RF);
    for (const x of [xa, xb])
      cuad([x, H, z0], [x, r, m], [x, H, z1], [x, H, m], 'concreto', W2);
    for (let k = 0; k <= 32; k++) {
      const x = xa + 0.05 + k * 0.595;
      cuad([x, H + 0.03, z0], [x + 0.1, H + 0.03, z0], [x + 0.1, r + 0.03, m], [x, r + 0.03, m], 'metal', 0x6d6f72);
    }
    caja(xa, xb, r - 0.05, r + 0.06, m - 0.12, m + 0.12, 'metal', 0x737578);
  };
  gable(1.5, 10.4);
  gable(24.1, 33.3);

  // ---------- Bronze-framed glazed roof enclosures ----------
  const pergola = (x0, x1) => {
    const z0 = 1.3, z1 = 4.3, yt = 15.3;
    caja(x0, x1, H, yt - 0.1, z0, z1, 'vidrio', 0x5d6260);
    caja(x0 - 0.05, x1 + 0.05, yt - 0.1, yt, z0 - 0.05, z1 + 0.05, 'metal', BR);
    techo(x0 + 0.1, x1 - 0.1, z0 + 0.1, z1 - 0.1, yt + 0.01, 'vidrio', 0x70706a);
    for (let k = 0; k <= 5; k++) {
      const x = x0 + (x1 - x0 - 0.06) * k / 5;
      caja(x, x + 0.06, H, yt, z0 - 0.05, z0 + 0.03, 'metal', BR);
      caja(x, x + 0.06, yt - 0.02, yt + 0.05, z0, z1, 'metal', BR);
    }
    for (let k = 0; k <= 3; k++) {
      const z = z0 + (z1 - z0 - 0.06) * k / 3;
      caja(x0 - 0.05, x0 + 0.02, H, yt, z, z + 0.06, 'metal', BR);
      caja(x1 - 0.02, x1 + 0.05, H, yt, z, z + 0.06, 'metal', BR);
    }
    caja(x0, x1, 14.6, 14.65, z0 - 0.04, z0 + 0.02, 'metal', BR);
  };
  pergola(3.4, 6.5);
  pergola(13.5, 16.6);

  // ---------- White sculptural chimney ----------
  caja(8.3, 10.3, H, 15.5, 4.0, 5.1, 'concreto', W);
  caja(9.75, 10.3, 15.5, 16.6, 4.0, 5.1, 'concreto', W);
  caja(8.3, 8.6, 15.5, 15.95, 4.0, 5.1, 'concreto', W);
  for (const z of [4.0, 5.1])
    cuad([8.6, 15.5, z], [9.75, 15.5, z], [9.75, 16.1, z], [8.6, 15.7, z], 'concreto', W2);
  cuad([8.6, 15.7, 4.0], [9.75, 16.1, 4.0], [9.75, 16.1, 5.1], [8.6, 15.7, 5.1], 'concreto', W2);

  // ---------- Sides, light courts and back ----------
  for (let i = 0; i < N; i++) {
    const y = sill(i);
    const o = {vidrio: 0x566065, marco: MK};
    const o2 = {vidrio: 0x626b6d, marco: MK, nx: 2};
    // small openings in the mostly blank side walls
    for (const z of [5.5, 28.5]) {
      ventana('izq', z, z + 0.8, y + 0.2, y + 1.2, 0.1, o);
      ventana('der', z, z + 0.8, y + 0.2, y + 1.2, 19.8, o);
    }
    // courts
    for (const z of [12, 16.3, 20.6]) {
      ventana('izq', z, z + 1.8, y, y + 1.4, 5.1, o2);
      ventana('der', z, z + 1.8, y, y + 1.4, 14.8, o2);
    }
    for (const x of [1.5, 16.4]) {
      ventana('fondo', x, x + 1.9, y, y + 1.4, 10.5, o2);
      ventana('frente', x, x + 1.9, y, y + 1.4, 24, o2);
    }
    // rear facade
    if (i > 0) {
      caja(0.6, 4.4, y - 1.2, y, 33.5, 33.67, 'ladrillo', B);
      caja(15.5, 19.3, y - 1.2, y, 33.5, 33.67, 'ladrillo', B);
      caja(6.5, 13.4, y - 1.05, y - 0.45, 33.5, 33.67, 'ladrillo', B);
    }
    ventana('fondo', 0.8, 4.2, y, y + 1.4, 33.6, {vidrio: 0x626b6d, marco: MK, nx: 3});
    ventana('fondo', 15.7, 19.1, y, y + 1.4, 33.6, {vidrio: 0x626b6d, marco: MK, nx: 3});
    ventana('fondo', 6.6, 9.9, y - 0.4, y + 1.4, 33.6, {vidrio: 0x4f5a5f, marco: MK, nx: 3});
    ventana('fondo', 10.0, 13.3, y - 0.4, y + 1.4, 33.6, {vidrio: 0x4f5a5f, marco: MK, nx: 3});
  }
  caja(0.1, 19.8, 0, 0.9, 33.55, 33.67, 'liso', PL);
}
