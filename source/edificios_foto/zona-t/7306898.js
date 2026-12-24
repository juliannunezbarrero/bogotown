export const medidas = { ancho: 10.7, fondo: 29, alto: 8.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TAN = 0xc5a270, TAN2 = 0xb98f58, WOOD = 0x70452b, DARK = 0x2b2725, RUST = 0x5a3524;
  const GREY = 0x85847e, CREAM = 0xe3d6b4, GLASS = 0x26302f, PLANTER = 0xa58662;

  // Flat elliptical sector on a plane facing the street
  function disco(cx, cy, rx, ry, z, color, a0 = 0, a1 = Math.PI * 2, n = 16) {
    const p = i => {
      const a = a0 + (a1 - a0) * i / n;
      return [cx + rx * Math.cos(a), cy + ry * Math.sin(a), z];
    };
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', color);
  }

  // ---------- FRONT VOLUME, with recessed restaurant entrance ----------
  caja(0, 7.15, 0, 7.6, 1.2, 4, 'concreto', TAN);
  caja(0, 1.4, 0, 5.1, 0, 1.2, 'concreto', TAN2);
  caja(6.2, 7.3, 0, 5.1, 0, 1.2, 'concreto', TAN2);
  caja(0, 7.15, 5.1, 7.6, 0, 1.2, 'concreto', TAN);
  caja(1.4, 6.2, 0, 0.45, 0, 1.2, 'concreto', 0x858789);
  // parapet
  caja(0, 7.15, 7.6, 7.95, 0, 0.3, 'concreto', TAN);
  caja(0, 0.3, 7.6, 7.95, 0.3, 4, 'concreto', TAN);
  caja(6.85, 7.15, 7.6, 7.95, 0.3, 4, 'concreto', TAN);
  caja(0.3, 6.85, 7.6, 7.95, 3.7, 4, 'concreto', TAN);
  techo(0.3, 6.85, 0.3, 3.7, 7.62, 'concreto', 0x77736b);
  // projecting upper pilasters
  caja(0, 1.1, 5.1, 8.2, -0.22, 0.9, 'concreto', 0xcba877);
  caja(6.05, 7.15, 5.1, 8.25, -0.22, 0.9, 'concreto', 0xcba877);

  // ---------- DISCREPANTE SHOP (right bay) ----------
  caja(7.15, 10.7, 0, 7.7, 0.12, 4, 'concreto', GREY);
  caja(7.15, 10.7, 7.7, 8, 0.12, 0.35, 'concreto', GREY);
  caja(10.45, 10.7, 7.7, 8, 0.35, 4, 'concreto', GREY);
  techo(7.15, 10.45, 0.35, 4, 7.72, 'concreto', 0x74736e);
  caja(7.3, 10.7, 0, 0.42, -0.02, 0.12, 'concreto', 0x77736c);
  ventana('frente', 7.35, 10.45, 0.42, 5.15, 0.12, {vidrio: GLASS, marco: 0x3a2920, grosor: 0.1, saliente: 0.1, nx: 2, ny: 1});
  caja(10.45, 10.7, 0, 5.3, -0.06, 0.12, 'metal', 0x46301f);
  caja(7.15, 10.7, 5.15, 5.42, -0.15, 0.12, 'metal', 0x46301f);
  aviso('frente', 7.65, 10.15, 3.6, 4.1, 0, 'discrepante', {fondo: 0x26302f, tinta: 0xf4f2ec});
  caja(7.65, 10.15, 3.6, 4.1, 0.01, 0.12, 'liso', 0x26302f);

  // outlined red heart, mounted on the glass
  const heart = (t, s) => [
    8.9 + s * 16 * Math.pow(Math.sin(t), 3),
    4.52 + s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)),
    0.01
  ];
  for (let i = 0; i < 24; i++) {
    const t0 = i / 24 * Math.PI * 2, t1 = (i + 1) / 24 * Math.PI * 2;
    cuad(heart(t0, 0.024), heart(t1, 0.024), heart(t1, 0.019), heart(t0, 0.019), 'liso', 0xd84a3c);
  }
  caja(8.87, 8.93, 4.08, 4.2, 0.01, 0.12, 'metal', 0xd84a3c);

  // mural above the shop
  disco(8.45, 7.45, 0.62, 0.43, 0.105, 0x354b70);
  disco(9.05, 7.5, 0.6, 0.4, 0.1, 0x46658c);
  disco(9.75, 7.15, 0.5, 0.52, 0.095, 0xc57958);
  disco(9.2, 6.95, 0.48, 0.45, 0.09, 0xd49a50);
  disco(9.95, 7.6, 0.4, 0.25, 0.085, 0x5e80a0);
  disco(8.05, 5.75, 0.88, 1.12, 0.105, 0x242326, 0, Math.PI);
  disco(8.0, 5.75, 0.76, 0.98, 0.1, 0xd9828a, 0, Math.PI);
  disco(7.95, 5.75, 0.6, 0.77, 0.095, 0xf0e5d6, 0, Math.PI);
  disco(7.92, 5.75, 0.46, 0.59, 0.09, 0x292529, 0, Math.PI);
  disco(7.92, 5.75, 0.34, 0.33, 0.085, 0xc64f47, 0, Math.PI);
  disco(8.85, 6.35, 0.3, 0.35, 0.1, 0x29282b);
  for (let i = 0; i < 6; i++) {
    disco(9.2 + i * 0.21, 5.8 + (i % 3) * 0.17, 0.09, 0.09, 0.1, i % 2 ? 0xc99643 : 0x302d2b, 0, Math.PI * 2, 8);
  }

  // round blade sign
  caja(10.48, 10.54, 2.95, 3.01, -0.5, -0.06, 'metal', DARK);
  caja(10.25, 10.6, 2.6, 2.96, -0.53, -0.47, 'metal', 0x5b5650);
  disco(10.42, 2.78, 0.26, 0.29, -0.54, 0xd8d3c8);

  // ---------- ENTRANCE: dark timber screen and fanlights ----------
  caja(1.4, 6.2, 3.55, 5.1, 1.05, 1.2, 'liso', 0x30333a);
  rejilla(1.45, 6.15, 0.45, 3.5, 4, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 1.2, {vidrio: 0x171c1c, marco: 0x3d2a20, grosor: 0.08, nx: i === 0 || i === 3 ? 2 : 1, ny: 1});
  }, {margenX: 0.03, margenY: 0.02});
  for (let k = 0; k < 4; k++) {
    const cx = 1.98 + k * 1.21, cy = 3.88;
    disco(cx, cy, 0.54, 0.6, 1.04, 0x171719, 0, Math.PI, 12);
    for (let i = 0; i < 7; i++) {
      const a = (i + 0.5) * Math.PI / 7, d = 0.17;
      const q = (r, b) => [cx + r * Math.cos(b), cy + r * 1.08 * Math.sin(b), 1.03];
      cuad(q(0.17, a - d), q(0.47, a - d), q(0.47, a + d), q(0.17, a + d), 'liso', CREAM);
    }
    disco(cx, cy, 0.12, 0.12, 1.02, CREAM, 0, Math.PI, 8);
    caja(cx - 0.56, cx + 0.56, 3.8, 3.88, 0.99, 1.06, 'liso', 0x49413b);
    pano('frente', cx - 0.5, cx + 0.5, 4.62, 4.98, 1.04, 'liso', 0x414650);
  }
  for (let k = 0; k <= 4; k++) {
    const x = 1.4 + k * 1.18;
    caja(x, x + 0.08, 3.55, 5.1, 0.98, 1.06, 'liso', 0x24262a);
  }

  // pier details
  caja(6.4, 7.12, 4.2, 4.75, -0.04, 0, 'liso', 0xc9b99b);
  caja(6.7, 6.9, 2.5, 2.72, -0.16, 0, 'metal', 0x9b4f2d);
  caja(6.75, 6.85, 2.3, 2.5, -0.1, 0, 'metal', 0x9b4f2d);

  // ---------- GYROS & KEBAB SIGN ----------
  aviso('frente', 2.45, 4.75, 6.65, 7.03, -0.025, 'GYROS & KEBAB', {fondo: TAN, tinta: 0xb65b25});
  aviso('frente', 2.85, 4.35, 6.46, 6.62, -0.025, 'LEBANESE CUISINE', {fondo: TAN, tinta: 0x7b3b2c});
  const MAR = 0x74302f, zc = -0.025;
  const poly = (a, b, c, d) => cuad([...a, zc], [...b, zc], [...c, zc], [...d, zc], 'liso', MAR);
  poly([3.48, 7.25], [4.02, 7.25], [4.05, 7.4], [3.45, 7.39]);
  poly([3.58, 7.39], [3.73, 7.54], [3.8, 7.54], [3.94, 7.39]);
  poly([3.46, 7.39], [3.5, 7.29], [3.31, 7.33], [3.29, 7.4]);
  poly([3.29, 7.34], [3.35, 7.35], [3.32, 7.55], [3.26, 7.55]);
  poly([3.32, 7.55], [3.32, 7.49], [3.15, 7.47], [3.15, 7.51]);
  poly([3.5, 7.27], [3.56, 7.27], [3.51, 7.06], [3.47, 7.06]);
  poly([3.62, 7.27], [3.67, 7.27], [3.69, 7.06], [3.65, 7.06]);
  poly([3.87, 7.27], [3.92, 7.27], [3.87, 7.06], [3.83, 7.06]);
  poly([3.97, 7.3], [4.04, 7.3], [4.1, 7.06], [4.06, 7.06]);
  poly([2.84, 7.06], [3.06, 7.06], [2.99, 7.38], [2.9, 7.38]);
  disco(2.95, 7.43, 0.05, 0.06, zc, MAR, 0, Math.PI * 2, 8);
  // sign spotlights
  for (const x of [2.8, 3.6, 4.4]) {
    caja(x - 0.02, x + 0.02, 7.76, 7.8, -0.38, 0, 'metal', 0x55514c);
    caja(x - 0.08, x + 0.08, 7.65, 7.78, -0.46, -0.3, 'metal', 0xd7d4cc);
  }

  // ---------- TIMBER CANOPY ----------
  inclinado(0, 9.75, 5.48, -1.48, 5.72, -0.22, 'metal', RUST);
  caja(0, 9.75, 5.24, 5.5, -1.5, -1.38, 'liso', WOOD);
  caja(0, 9.75, 5.3, 5.46, -0.24, 0.12, 'liso', WOOD);
  caja(0, 9.75, 5.38, 5.44, -1.4, -0.2, 'liso', 0x9b6b3d);
  for (let i = 0; i <= 13; i++) {
    const x = 0.02 + i * 0.74;
    caja(x, x + 0.08, 5.25, 5.4, -1.4, 0, 'liso', 0x65402a);
  }
  for (const x of [0.05, 9.58]) {
    caja(x, x + 0.13, 0, 5.3, -1.42, -1.29, 'metal', RUST);
  }
  // rolled-down bamboo blind on the left
  caja(0.85, 3.15, 4.45, 5.3, -1.3, -1.25, 'liso', 0x925b32);
  for (let i = 0; i < 9; i++) {
    const y = 4.48 + i * 0.09;
    pano('frente', 0.85, 3.15, y, y + 0.025, -1.31, 'liso', 0x6e4125);
  }

  // ---------- TERRACE, STEPS, PLANTERS ----------
  caja(0, 9.75, 0, 0.45, -0.95, 0, 'concreto', 0x858789);
  caja(3.45, 5.15, 0, 0.15, -1.5, -0.95, 'concreto', 0xb8b6ae);
  caja(3.45, 5.15, 0.15, 0.3, -1.25, -0.95, 'concreto', 0xb8b6ae);
  techo(3.7, 4.9, -0.8, -0.2, 0.46, 'liso', 0x8d6444);
  const planters = [[0.2, 1.75], [1.8, 3.35], [5.25, 6.35], [6.4, 7.95], [8, 9.55]];
  for (const [a, b] of planters) {
    caja(a, b, 0, 0.68, -1.5, -0.97, 'concreto', PLANTER);
    techo(a + 0.05, b - 0.05, -1.45, -1.02, 0.69, 'liso', 0x3f3527);
    // low planting belonging to the terrace planters
    const n = Math.floor((b - a) / 0.2);
    for (let i = 0; i < n; i++) {
      const x = a + 0.18 + i * (b - a - 0.36) / Math.max(1, n - 1);
      const h = 0.42 + ((i * 7) % 5) * 0.09;
      const lean = ((i * 3) % 5 - 2) * 0.055;
      const col = [0x496b32, 0x64833c, 0x365529][i % 3];
      cuad([x, 0.67, -1.2], [x - 0.14 + lean, 0.7 + h * 0.6, -1.34], [x + lean, 0.7 + h, -1.4], [x + 0.14 + lean, 0.7 + h * 0.6, -1.3], 'liso', col);
      cuad([x, 0.67, -1.22], [x + lean, 0.7 + h * 0.5, -1.36], [x - lean, 0.7 + h * 0.85, -1.2], [x - lean, 0.7 + h * 0.5, -1.05], 'liso', col);
    }
  }
  baranda('frente', 0.2, 3.4, 0.45, -0.9, {alto: 1.6, color: WOOD, vidrio: 0x9caaa3});
  baranda('frente', 5.2, 9.6, 0.45, -0.9, {alto: 1.6, color: WOOD, vidrio: 0x9caaa3});
  for (const x of [0.18, 3.32, 5.17, 7.35, 9.55]) {
    caja(x, x + 0.1, 0.4, 2.12, -0.95, -0.84, 'liso', WOOD);
  }
  for (const x of [3.32, 5.17]) caja(x, x + 0.1, 0.4, 2.12, -0.12, 0, 'liso', WOOD);
  disco(5.55, 1.85, 0.13, 0.13, -0.96, 0xe8e5dc, 0, Math.PI * 2, 12);
  caja(5.5, 5.6, 1.8, 1.9, -0.955, -0.85, 'liso', 0xe8e5dc);

  // ---------- LONG REAR HALL ----------
  const zb = 28.85, xm = 5.35, eave = 5.4, ridge = 7.0;
  caja(0, 10.7, 0, eave, 4, zb, 'concreto', 0xb5a58b);
  cuad([0, eave, 4], [0, eave, zb], [xm, ridge, zb], [xm, ridge, 4], 'metal', 0x77716a);
  cuad([10.7, eave, 4], [10.7, eave, zb], [xm, ridge, zb], [xm, ridge, 4], 'metal', 0x77716a);
  cuad([0, eave, zb], [10.7, eave, zb], [xm, ridge, zb], [xm, ridge, zb], 'concreto', 0xb5a58b);
  caja(xm - 0.12, xm + 0.12, ridge - 0.08, ridge + 0.08, 4, zb, 'metal', 0x5e5852);
  // skylights and standing seams follow both roof slopes
  const ry = x => ridge - Math.abs(x - xm) * (ridge - eave) / xm;
  for (let i = 0; i < 5; i++) {
    const z = 6 + i * 4.5;
    for (const [a, b] of [[1.6, 3.9], [6.8, 9.1]]) {
      cuad([a, ry(a) + 0.03, z], [b, ry(b) + 0.03, z], [b, ry(b) + 0.03, z + 1.5], [a, ry(a) + 0.03, z + 1.5], 'vidrio', 0x71858a);
    }
  }
  for (let i = 0; i < 24; i++) {
    const z = 4.6 + i;
    for (const x of [0, 10.7]) {
      cuad([x, eave + 0.02, z], [xm, ridge + 0.02, z], [xm, ridge + 0.02, z + 0.05], [x, eave + 0.02, z + 0.05], 'metal', 0x625d57);
    }
  }
  // inferred rear elevation; both sides remain blank party walls
  for (const x of [1, 7.5]) {
    ventana('fondo', x, x + 2.2, 2.7, 4.3, zb, {vidrio: 0x415257, marco: 0x4d4740, nx: 3, ny: 2});
  }
  caja(4.7, 6, 0, 2.4, zb, zb + 0.06, 'metal', 0x514a42);
}
