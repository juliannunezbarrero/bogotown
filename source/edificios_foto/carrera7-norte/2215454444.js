export const medidas = { ancho: 7.2, fondo: 18.5, alto: 5.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ZINC = 0x737b82, ZINC2 = 0x626a72, GRIS = 0x74756f, GRIS2 = 0x61625e;
  const MADERA = 0xb58a5c, MADERA2 = 0xa47a4e, VIEJA = 0x6d665b, VIEJA2 = 0x5a544b;
  const OSCURO = 0x26262a, ROSA = 0xb08f9b, LADR = 0xa9684c, NEGRO = 0x2b2e33;

  // Point on a wall plane, displaced outwards by d
  const P = (cara, a, y, p, d) =>
    cara === 'frente' ? [a, y, p - d] :
    cara === 'fondo' ? [a, y, p + d] :
    cara === 'izq' ? [p - d, y, a] : [p + d, y, a];

  // Vertical corrugated sheet
  function chapaV(cara, a0, a1, y0, y1, p, paso, c1, c2) {
    const n = Math.max(1, Math.round((a1 - a0) / paso));
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const a = a0 + i * w, m = a + w / 2, b = a + w;
      cuad(P(cara, a, y0, p, 0.006), P(cara, m, y0, p, 0.04), P(cara, m, y1, p, 0.04), P(cara, a, y1, p, 0.006), 'metal', c1);
      cuad(P(cara, m, y0, p, 0.04), P(cara, b, y0, p, 0.006), P(cara, b, y1, p, 0.006), P(cara, m, y1, p, 0.04), 'metal', c2);
    }
  }
  // Horizontal corrugated sheet
  function chapaH(cara, a0, a1, y0, y1, p, paso, c1, c2) {
    const n = Math.max(1, Math.round((y1 - y0) / paso));
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      const y = y0 + i * h, m = y + h / 2, t = y + h;
      cuad(P(cara, a0, y, p, 0.006), P(cara, a1, y, p, 0.006), P(cara, a1, m, p, 0.04), P(cara, a0, m, p, 0.04), 'metal', c2);
      cuad(P(cara, a0, m, p, 0.04), P(cara, a1, m, p, 0.04), P(cara, a1, t, p, 0.006), P(cara, a0, t, p, 0.006), 'metal', c1);
    }
  }
  // Corrugated sloping roof with a wavy eave
  function tejado(x0, x1, z0, z1, y0, y1, paso, c1, c2) {
    const n = Math.round((x1 - x0) / paso), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, m = a + w / 2, b = a + w;
      cuad([a, y0, z0], [m, y0 + 0.05, z0], [m, y1 + 0.05, z1], [a, y1, z1], 'metal', c1);
      cuad([m, y0 + 0.05, z0], [b, y0, z0], [b, y1, z1], [m, y1 + 0.05, z1], 'metal', c2);
    }
  }

  // ---------- MAIN VOLUMES ----------
  caja(0.35, 3.0, 0, 2.45, 0, 8, 'liso', 0x555b60);
  caja(3.0, 3.8, 0, 2.45, 0.35, 8, 'liso', 0x4b4146);
  caja(0.1, 2.35, 2.53, 4.7, -0.05, 8, 'liso', 0x585954);
  caja(2.35, 3.8, 2.53, 4.7, 1.1, 8, 'liso', 0x3a3532);
  caja(0.1, 3.9, 2.45, 2.53, -0.35, 8, 'liso', 0x5b4c40);
  caja(3.8, 5.3, 0, 4.7, 1.2, 8, 'concreto', 0x5d5a57);
  caja(5.3, 7.2, 0, 2.9, 1.6, 8, 'ladrillo', LADR);
  caja(0.35, 7.2, 0, 3.9, 8, 18.3, 'ladrillo', 0xa06850);

  // ---------- GROUND FLOOR: vertical zinc sheets ----------
  chapaV('frente', 0.42, 1.3, 0.04, 2.43, 0, 0.1, ZINC, ZINC2);
  chapaV('frente', 1.3, 2.15, 0.0, 2.4, -0.012, 0.1, 0x7b838b, 0x69727a);
  chapaV('frente', 2.15, 2.98, 0.03, 2.44, 0, 0.1, 0x6e7780, 0x5e6770);
  caja(1.28, 1.31, 0.03, 2.4, -0.055, 0, 'metal', 0x4c5359);
  caja(2.13, 2.16, 0.03, 2.4, -0.055, 0, 'metal', 0x4c5359);
  // Old timber corner post
  caja(0.22, 0.42, 0, 2.45, -0.06, 0.14, 'liso', VIEJA);

  // ---------- DOOR BAY ----------
  ventana('frente', 3.06, 3.72, 1.2, 2.2, 0.35, {vidrio: 0x2d2b33, marco: 0x3b3438, grosor: 0.05, nx: 2, ny: 2});
  for (let i = 0; i < 5; i++) {
    const x = 3.13 + i * 0.125;
    caja(x, x + 0.015, 1.2, 2.2, 0.28, 0.35, 'metal', NEGRO);
  }
  caja(3.0, 3.8, 0, 0.08, 0, 0.35, 'concreto', 0x77736d);
  for (let i = 0; i < 6; i++) {
    const x = 3.03 + i * 0.12;
    caja(x, x + 0.085, 0.08, 1.12 + (i % 3) * 0.025, 0.05, 0.075, 'liso', i % 2 ? MADERA : 0xa58a68);
  }
  caja(3.0, 3.75, 0.27, 0.34, 0.075, 0.11, 'liso', MADERA2);
  caja(3.0, 3.75, 0.9, 0.97, 0.075, 0.11, 'liso', MADERA2);
  caja(3.72, 3.82, 0, 2.45, -0.04, 0.35, 'liso', ROSA);
  caja(2.98, 3.82, 2.33, 2.45, -0.04, 0.06, 'liso', ROSA);
  caja(2.96, 3.02, 0, 2.45, -0.03, 0.06, 'liso', 0x6e5e60);
  // Mailbox
  caja(3.82, 4.04, 1.35, 1.65, 0.0, 0.12, 'metal', 0xc9cfcd);
  caja(3.86, 4.0, 1.56, 1.58, -0.008, 0.0, 'metal', 0x555b5b);

  // ---------- UPPER FLOOR: horizontal corrugated cladding ----------
  chapaH('frente', 0.1, 2.35, 2.55, 3.28, -0.05, 0.09, GRIS, GRIS2);
  chapaH('frente', 0.1, 2.35, 3.26, 3.98, -0.062, 0.09, 0x6d6e69, 0x595a56);
  chapaH('frente', 0.1, 2.35, 3.96, 4.7, -0.05, 0.09, 0x666762, 0x525350);
  caja(0.2, 0.42, 3.3, 3.62, -0.115, -0.05, 'liso', 0xb9bab5);
  caja(2.31, 2.38, 2.53, 4.7, -0.1, 0.05, 'liso', VIEJA2);

  // ---------- BALCONY ----------
  ventana('frente', 2.45, 3.7, 3.0, 4.5, 1.1, {vidrio: 0x25272d, marco: 0x4b4038, nx: 3, ny: 1});
  for (let i = 0; i < 11; i++) {
    const x = 2.38 + i * 0.13;
    caja(x, x + 0.122, 2.53, 3.5 + ((i * 5) % 4) * 0.015, -0.06, -0.03, 'liso', [MADERA, 0xc0966a, MADERA2][i % 3]);
  }
  caja(2.35, 3.81, 2.72, 2.79, -0.03, 0.01, 'liso', MADERA2);
  caja(2.35, 3.81, 3.32, 3.39, -0.03, 0.01, 'liso', MADERA2);
  caja(3.7, 3.81, 2.53, 4.72, -0.03, 0.08, 'liso', VIEJA);
  // Side of balcony
  for (let i = 0; i < 7; i++) {
    const z = 0.08 + i * 0.146;
    caja(3.77, 3.8, 2.53, 3.5, z, z + 0.135, 'liso', i % 2 ? MADERA : MADERA2);
  }
  // Washing line
  caja(2.35, 3.75, 4.27, 4.285, 0.04, 0.055, 'liso', 0xc8c4b8);
  const ropa = [[2.42, 0.2, 0.36, 0x9ca2b3], [2.65, 0.36, 0.42, 0x8d2447], [3.03, 0.24, 0.27, 0xcab99d], [3.3, 0.18, 0.45, 0x44485a]];
  for (const [x, w, h, c] of ropa) caja(x, x + w, 4.28 - h, 4.28, 0.035, 0.06, 'liso', c);
  // Balcony flower pots
  const macetas = [[2.38, 0.25, 0xb28a54], [2.7, 0.21, 0xd8d6ce], [2.97, 0.2, 0xb39a6c], [3.23, 0.2, 0xd9dad6], [3.55, 0.23, 0xa57961]];
  macetas.forEach(([x, w, c], i) => {
    caja(x + 0.02, x + w - 0.02, 2.53, 2.7, -0.3, -0.12, 'liso', c);
    caja(x, x + w, 2.7, 2.74, -0.32, -0.1, 'liso', c);
    const xm = x + w / 2, t = 2.88 + (i % 2) * 0.05;
    cuad([x - 0.05, t, -0.29], [xm, 2.73, -0.21], [x + w + 0.04, t, -0.13], [xm, t + 0.04, -0.21], 'liso', 0x55703d);
    cuad([x - 0.03, t, -0.12], [xm, 2.73, -0.21], [x + w + 0.05, t - 0.02, -0.31], [xm, t + 0.06, -0.2], 'liso', 0x6d8449);
  });
  caja(3.08, 3.24, 3.12, 3.28, -0.18, -0.06, 'liso', 0x9b5038);
  caja(3.05, 3.27, 3.28, 3.38, -0.2, -0.06, 'liso', 0x5e7040);

  // ---------- PASSAGE WITH BLACK GATE ----------
  caja(5.1, 5.3, 0, 4.72, 0.88, 1.2, 'concreto', 0x89857e);
  caja(3.8, 5.1, 2.5, 2.66, 0.9, 1.2, 'concreto', 0x8e8d89);
  caja(3.8, 3.9, 0, 2.5, 0.92, 1.2, 'metal', NEGRO);
  caja(3.9, 5.1, 0, 1.1, 1.0, 1.2, 'metal', NEGRO);
  caja(3.9, 5.1, 2.1, 2.18, 1.0, 1.2, 'metal', NEGRO);
  pano('frente', 3.9, 5.1, 1.1, 2.1, 1.14, 'vidrio', 0x717780);
  pano('frente', 3.9, 5.1, 2.18, 2.5, 1.14, 'vidrio', 0x30343a);
  for (let i = 0; i <= 10; i++) {
    const x = 3.9 + i * 0.118;
    caja(x, x + 0.018, 1.1, 2.5, 1.03, 1.055, 'metal', 0x1f2226);
  }
  for (let i = 0; i < 4; i++) {
    const x = 3.95 + i * 0.29;
    caja(x, x + 0.23, 0.15, 0.95, 0.975, 1.0, 'metal', 0x363a40);
  }
  caja(4.485, 4.515, 0, 2.18, 0.97, 1.0, 'metal', 0x17191c);
  caja(4.54, 4.62, 1.12, 1.24, 0.96, 1.03, 'metal', 0x8b8d8d);
  ventana('frente', 3.95, 5.02, 2.85, 4.3, 1.2, {vidrio: 0x24282d, marco: 0x45433f, nx: 2, ny: 1});

  // Rusty lattice girder below the roof
  caja(3.8, 5.2, 4.42, 4.45, 0.86, 0.89, 'metal', 0x8b644d);
  caja(3.8, 5.2, 4.18, 4.21, 0.86, 0.89, 'metal', 0x8b644d);
  for (let i = 0; i < 8; i++) {
    const a = 3.8 + i * 0.17, b = a + 0.17;
    const ya = i % 2 ? 4.43 : 4.19, yb = i % 2 ? 4.19 : 4.43;
    cuad([a, ya, 0.875], [a + 0.025, ya, 0.875], [b + 0.025, yb, 0.875], [b, yb, 0.875], 'metal', 0x8b644d);
  }
  // Loose door leaning by the gate
  cuad([4.62, 0, 0.55], [5.16, 0, 0.55], [5.16, 1.95, 0.88], [4.62, 1.95, 0.88], 'liso', 0x77706e);

  // ---------- RIGHT YARD: brick wall, lattice and boards ----------
  caja(5.3, 7.2, 2.78, 2.92, 1.5, 1.6, 'concreto', 0x9b958b);
  caja(5.3, 5.42, 0, 2.8, 1.5, 1.6, 'concreto', 0x8d877e);
  caja(7.06, 7.2, 0, 2.9, 0.9, 1.6, 'liso', 0x9a5555);
  ventana('frente', 5.95, 6.95, 1.55, 2.6, 1.6, {vidrio: 0x3c4247, marco: 0x5a5049, nx: 2, ny: 1});
  for (let i = 0; i < 8; i++) {
    const x = 5.46 + i * 0.215;
    caja(x, x + 0.022, 1.2, 2.78, 1.5, 1.525, 'metal', 0xb8aea0);
  }
  for (let j = 0; j < 7; j++) {
    const y = 1.25 + j * 0.23;
    caja(5.42, 7.06, y, y + 0.022, 1.5, 1.525, 'metal', 0xb8aea0);
  }
  // Rolled mesh hanging on the wall
  caja(5.44, 5.82, 1.65, 2.72, 1.3, 1.5, 'metal', 0x92918a);
  caja(5.5, 5.76, 1.65, 2.72, 1.25, 1.3, 'metal', 0xa3a199);
  const tablas = [
    [5.5, 6.05, 0.95, 0x793b38, 1.1],
    [6.02, 6.3, 1.75, 0xa28e72, 1.0],
    [6.28, 6.68, 1.95, 0x92816c, 0.95],
    [6.62, 7.02, 1.7, 0xaba08e, 1.0],
    [6.2, 6.92, 1.42, 0x5e555b, 0.8]
  ];
  for (const [a, b, h, c, z] of tablas) cuad([a, 0, z], [b, 0, z], [b, h, 1.52], [a, h, 1.52], 'liso', c);
  tejado(5.3, 7.2, 1.2, 8, 2.93, 3.3, 0.19, 0xa8aaa6, 0x92958f);
  cuad([7.19, 2.9, 1.6], [7.19, 2.9, 8], [7.19, 3.3, 8], [7.19, 2.94, 1.6], 'ladrillo', LADR);

  // ---------- LEFT SIDE ----------
  chapaV('izq', 0.14, 8, 0.03, 2.43, 0.35, 0.16, 0x5f656a, 0x50565b);
  pano('izq', -0.03, 2.6, 2.55, 4.68, 0.092, 'liso', OSCURO);
  for (let j = 0; j < 9; j++) {
    const y = 2.56 + j * 0.235;
    if (j === 6) continue;
    caja(0.045, 0.1, y, y + 0.19, -0.04, 2.6, 'liso', j % 2 ? VIEJA : 0x7b7468);
  }
  cuad([0.035, 2.65, 0.1], [0.035, 2.8, 0.1], [0.035, 4.0, 1.4], [0.035, 3.85, 1.4], 'liso', 0x857d70);
  caja(0.03, 0.1, 2.53, 4.7, -0.06, 0.06, 'liso', VIEJA2);
  caja(0.03, 0.1, 2.53, 4.7, 2.54, 2.66, 'liso', VIEJA2);
  chapaH('izq', 2.66, 8, 2.55, 4.68, 0.1, 0.14, 0x6b6c67, 0x595a56);
  ventana('izq', 4.4, 5.5, 3.3, 4.2, 0.06, {vidrio: 0x3b4248, marco: 0x5b5147, nx: 2, ny: 1});

  // ---------- RIGHT SIDE ABOVE YARD ----------
  chapaV('der', 1.2, 8, 3.3, 4.7, 5.3, 0.18, ZINC, ZINC2);

  // ---------- FRONT ROOF ----------
  const yR = z => 4.72 + (z + 0.5) * 0.045;
  tejado(0.0, 5.36, -0.5, 8.1, yR(-0.5), yR(8.1), 0.16, 0x777873, 0x5d5e5b);
  // Roof beams and closing pieces
  caja(0.02, 5.32, 4.65, 4.73, -0.4, -0.32, 'liso', VIEJA2);
  for (let i = 0; i < 6; i++) {
    const x = 0.15 + i * 1.0;
    caja(x, x + 0.07, 4.65, 4.73, -0.46, 1.3, 'liso', VIEJA2);
  }
  cuad([0.11, 4.69, -0.05], [0.11, 4.69, 8], [0.11, yR(8), 8], [0.11, yR(-0.05), -0.05], 'liso', 0x585954);
  cuad([5.29, 4.69, 0.9], [5.29, 4.69, 8], [5.29, yR(8), 8], [5.29, yR(0.9), 0.9], 'liso', ZINC2);
  cuad([0.1, 4.69, 8], [5.3, 4.69, 8], [5.3, yR(8), 8], [0.1, yR(8), 8], 'liso', 0x585954);
  // Patched sheets resting on the roof
  for (const [a, b, z0, z1, c] of [[0.5, 1.4, 0.2, 2.8, 0x8c8d87], [2.7, 3.6, 1.0, 3.9, 0x80634f], [4.0, 4.9, 3.5, 6.2, 0x92989a]])
    inclinado(a, b, yR(z0) + 0.055, z0, yR(z1) + 0.055, z1, 'metal', c);

  // ---------- REAR VOLUME ----------
  caja(0.33, 7.2, 2.4, 2.58, 8.02, 18.34, 'concreto', 0x918b81);
  for (let i = 0; i < 4; i++) {
    const z = 8.05 + i * 3.35;
    caja(0.31, 0.36, 0, 3.9, z, z + 0.2, 'concreto', 0x918b81);
  }
  for (let i = 0; i < 3; i++) {
    const z = 9.2 + i * 3.35;
    ventana('izq', z, z + 1.1, 2.8, 3.65, 0.35, {vidrio: 0x46505a, marco: 0x4a4541, nx: 2});
  }
  rejilla(0.7, 6.9, 2.75, 3.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 18.3, {vidrio: 0x46505a, marco: 0x4a4541, nx: 2});
  }, {margenX: 0.4, margenY: 0.03});
  caja(1.2, 2.1, 0, 2.1, 18.3, 18.36, 'metal', 0x4b5055);
  ventana('fondo', 3.6, 5.2, 1.0, 2.1, 18.3, {vidrio: 0x46505a, marco: 0x4a4541, nx: 3});
  tejado(0.2, 7.2, 8.0, 18.48, 4.18, 3.92, 0.2, 0x858883, 0x6c706d);
  cuad([0.36, 3.89, 8.01], [0.36, 3.89, 18.3], [0.36, 3.93, 18.3], [0.36, 4.18, 8.01], 'ladrillo', 0xa06850);
  cuad([7.19, 3.89, 8.01], [7.19, 3.89, 18.3], [7.19, 3.93, 18.3], [7.19, 4.18, 8.01], 'ladrillo', 0xa06850);
  cuad([0.35, 3.89, 8.01], [7.2, 3.89, 8.01], [7.2, 4.18, 8.01], [0.35, 4.18, 8.01], 'ladrillo', 0xa06850);

  // Black water tank on the rear roof
  caja(5.0, 6.3, 3.9, 4.36, 9.0, 10.3, 'concreto', 0x858078);
  const cx = 5.65, cz = 9.65, N = 12;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const p = (t, r, y) => [cx + Math.cos(t) * r, y, cz + Math.sin(t) * r];
    cuad(p(a, 0.46, 4.36), p(b, 0.46, 4.36), p(b, 0.54, 5.15), p(a, 0.54, 5.15), 'liso', i % 2 ? 0x292c30 : 0x303338);
    cuad(p(a, 0.54, 5.15), p(b, 0.54, 5.15), p(b, 0.15, 5.32), p(a, 0.15, 5.32), 'liso', 0x363a3f);
  }
  techo(cx - 0.15, cx + 0.15, cz - 0.15, cz + 0.15, 5.32, 'liso', 0x363a3f);
}
