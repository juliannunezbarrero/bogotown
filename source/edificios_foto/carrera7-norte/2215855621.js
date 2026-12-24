export const medidas = { ancho: 8.9, fondo: 17.1, alto: 6.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.9;
  const EAVE = 3.05, RIDGE = 4.4, BACK = 3.4, RUN = 7.5, REC = 2.4;
  const f = x => 4.2 * x / W;            // oblique street line of the lot
  const b = x => 16.9 + 0.2 * x / W;     // back line of the lot
  const roofY = d => EAVE + (RIDGE - EAVE) * d / RUN; // d = distance behind the eave
  const DARK = 0x2b2a2b, STEEL = 0x35322f, WALL = 0x9a948a, BRICK = 0x95604a;

  // vertical panel parallel to the oblique street line
  const obl = (x0, x1, y0, y1, off, mat, col, tilt = 0) => cuad(
    [x0, y0, f(x0) + off - tilt], [x1, y0, f(x1) + off - tilt],
    [x1, y1, f(x1) + off], [x0, y1, f(x0) + off], mat, col);
  // horizontal strip parallel to the street line
  const flat = (x0, x1, y, o0, o1, mat, col) => cuad(
    [x0, y, f(x0) + o0], [x1, y, f(x1) + o0],
    [x1, y, f(x1) + o1], [x0, y, f(x0) + o1], mat, col);
  const beam = (x0, x1, y0, y1, o0, o1, col) => {
    obl(x0, x1, y0, y1, o0, 'metal', col);
    obl(x0, x1, y0, y1, o1, 'metal', col);
    flat(x0, x1, y0, o0, o1, 'metal', col);
    flat(x0, x1, y1, o0, o1, 'metal', col);
  };
  // slanted bar made of two crossed strips
  const bar = (p, q, t, col) => {
    const h = t / 2;
    const vertical = Math.abs(q[1] - p[1]) > Math.abs(q[0] - p[0]) + Math.abs(q[2] - p[2]);
    cuad([p[0] - h, p[1], p[2]], [p[0] + h, p[1], p[2]], [q[0] + h, q[1], q[2]], [q[0] - h, q[1], q[2]], 'metal', col);
    if (vertical) cuad([p[0], p[1], p[2] - h], [p[0], p[1], p[2] + h], [q[0], q[1], q[2] + h], [q[0], q[1], q[2] - h], 'metal', col);
    else cuad([p[0], p[1] - h, p[2]], [p[0], p[1] + h, p[2]], [q[0], q[1] + h, q[2]], [q[0], q[1] - h, q[2]], 'metal', col);
  };

  // ---------- main volume ----------
  caja(0.1, W - 0.1, 0, 3.2, 6.9, 16.75, 'concreto', WALL);
  const wallTop = roofY(REC) - 0.03;
  obl(0, W, 0, wallTop, REC, 'concreto', 0x6d655b);
  for (const [x, col, mat] of [[0, 0xa7a196, 'concreto'], [W, BRICK, 'ladrillo']]) {
    const z0 = f(x) + REC, zr = f(x) + RUN, z1 = b(x);
    cuad([x, 0, z0], [x, 0, zr], [x, RIDGE - 0.03, zr], [x, wallTop, z0], mat, col);
    cuad([x, 0, zr], [x, 0, z1], [x, BACK - 0.03, z1], [x, RIDGE - 0.03, zr], mat, col);
  }
  cuad([0, 0, 16.9], [W, 0, 17.1], [W, BACK - 0.03, 17.1], [0, BACK - 0.03, 16.9], 'ladrillo', BRICK);

  // floor under the canopy
  flat(0, W, 0.07, 0.03, REC, 'concreto', 0x8f8a80);
  obl(0, W, 0, 0.07, 0.03, 'concreto', 0x858077);

  // ---------- corrugated roof ----------
  const n = 72;
  const reds = [0xa84a3d, 0xb25546, 0x9c4438, 0xad5143, 0xa04c40, 0xb85e4e];
  const greys = [0x8f8f8b, 0x9b9a95, 0x85837e];
  for (let i = 0; i < n; i++) {
    const x0 = W * i / n, x1 = W * (i + 1) / n;
    const h0 = i % 2 ? 0.035 : 0, h1 = i % 2 ? 0 : 0.035;
    const sheet = Math.floor(i / 6);
    const mid = 3.7;
    cuad([x0, EAVE + h0, f(x0)], [x1, EAVE + h1, f(x1)],
      [x1, roofY(mid) + h1, f(x1) + mid], [x0, roofY(mid) + h0, f(x0) + mid],
      'metal', reds[sheet % 6]);
    cuad([x0, roofY(mid) + h0, f(x0) + mid], [x1, roofY(mid) + h1, f(x1) + mid],
      [x1, RIDGE + h1, f(x1) + RUN], [x0, RIDGE + h0, f(x0) + RUN],
      'metal', sheet === 7 ? 0xb9b5ac : reds[(sheet * 5 + 2) % 6]);
    cuad([x0, RIDGE + h0, f(x0) + RUN], [x1, RIDGE + h1, f(x1) + RUN],
      [x1, BACK + h1, b(x1)], [x0, BACK + h0, b(x0)],
      'metal', greys[sheet % 3]);
  }
  beam(0, W, RIDGE - 0.02, RIDGE + 0.06, RUN - 0.13, RUN + 0.13, 0x8e453a);

  // ---------- canopy structure ----------
  beam(0, W, EAVE - 0.14, EAVE, 0.03, 0.12, STEEL);
  beam(0.05, W - 0.05, roofY(1.2) - 0.1, roofY(1.2), 1.17, 1.25, STEEL);
  for (let i = 0; i <= 6; i++) {
    const x = 0.12 + (W - 0.24) * i / 6;
    bar([x, EAVE - 0.05, f(x) + 0.1], [x, roofY(REC) - 0.06, f(x) + REC], 0.08, STEEL);
  }
  for (const x of [0.14, W - 0.16]) {
    const z = f(x) + 0.12;
    caja(x - 0.05, x + 0.05, 0, EAVE - 0.02, z - 0.04, z + 0.06, 'metal', STEEL);
    caja(x - 0.1, x + 0.1, 0, 0.1, z - 0.05, z + 0.12, 'metal', 0x54443a);
    const s = x < 4 ? 1 : -1;
    bar([x, 2.35, z], [x + s * 0.6, EAVE - 0.08, f(x + s * 0.6) + 0.08], 0.06, STEEL);
    bar([x, 2.35, z], [x, roofY(0.8) - 0.03, z + 0.7], 0.06, STEEL);
  }

  // ---------- empty sign frame above the eave ----------
  const top = 4.2;
  const fx = [0.1, 4.3, 7.4];
  bar([fx[0], top, f(fx[0]) + 0.08], [fx[2], top, f(fx[2]) + 0.08], 0.075, STEEL);
  for (const x of fx) {
    const z = f(x) + 0.08;
    bar([x, EAVE - 0.05, z], [x, top + 0.03, z], 0.075, STEEL);
    bar([x, top, z], [x, roofY(1.15), f(x) + 1.15], 0.06, STEEL);
  }
  bar([fx[1] + 0.05, top, f(fx[1] + 0.05) + 0.08], [fx[1] + 0.75, EAVE, f(fx[1] + 0.75) + 0.08], 0.055, STEEL);
  bar([fx[0] + 0.05, top, f(fx[0] + 0.05) + 0.08], [fx[0] + 0.75, EAVE, f(fx[0] + 0.75) + 0.08], 0.055, STEEL);

  // ---------- recessed shopfront ----------
  // ochre panel band over the shutters
  obl(0.05, W - 0.05, 2.62, wallTop - 0.02, REC - 0.07, 'liso', 0x8a6733);
  flat(0.05, W - 0.05, 2.62, REC - 0.07, REC, 'liso', 0x4a3820);
  for (let i = 0; i <= 8; i++) {
    const x = 0.08 + (W - 0.22) * i / 8;
    obl(x, x + 0.05, 2.62, wallTop - 0.02, REC - 0.085, 'liso', 0x5a4323);
  }
  // narrow glazed entrance at the left end
  caja(0.12, 1.0, 0, 2.62, 2.42, 3.05, 'liso', 0x6b2b27);
  ventana('frente', 0.2, 0.92, 0.12, 2.5, 2.42, {vidrio: 0x23292c, marco: 0x6b2b27, nx: 1, ny: 3, saliente: 0.04});

  // roll-up shutters with a dark glazed transom
  const bays = [[1.14, 2.62], [2.76, 6.5], [6.64, 8.72]];
  for (const [a, c] of bays) {
    const slats = 20, y0 = 0.1, y1 = 2.2, h = (y1 - y0) / slats;
    for (let i = 0; i < slats; i++) {
      obl(a, c, y0 + i * h, y0 + (i + 1) * h, REC - 0.03, 'metal', i % 2 ? 0x302e2f : 0x272627, 0.035);
    }
    obl(a, c, 0.07, 0.17, REC - 0.08, 'metal', 0x454240);
    beam(a, c, 2.2, 2.27, REC - 0.1, REC, DARK);
    const panes = Math.max(2, Math.round((c - a) / 0.75));
    for (let i = 0; i < panes; i++) {
      const p0 = a + (c - a) * i / panes, p1 = a + (c - a) * (i + 1) / panes;
      obl(p0 + 0.025, p1 - 0.025, 2.28, 2.6, REC - 0.04, 'vidrio', 0x20262a);
    }
  }
  for (const x of [1.0, 2.62, 6.5, 8.72]) {
    obl(x, x + 0.14, 0.05, 2.62, REC - 0.11, 'metal', 0x3a3634);
    for (const e of [x, x + 0.14]) {
      cuad([e, 0.05, f(e) + REC - 0.11], [e, 0.05, f(e) + REC], [e, 2.62, f(e) + REC], [e, 2.62, f(e) + REC - 0.11], 'metal', 0x3a3634);
    }
  }

  // ---------- tall sheet-metal chimney ----------
  const cx0 = 1.3, cx1 = 2.0, cz0 = 6.2, cz1 = 6.9;
  caja(cx0, cx1, 3.1, 6.6, cz0, cz1, 'metal', 0x6a625a);
  for (const y of [4.75, 5.65]) caja(cx0 - 0.02, cx1 + 0.02, y, y + 0.05, cz0 - 0.02, cz1 + 0.02, 'metal', 0x514a44);
  caja(cx0 - 0.03, cx1 + 0.03, 6.52, 6.6, cz0 - 0.03, cz1 + 0.03, 'metal', 0x4c4641);
  caja(cx0 + 0.12, cx1 - 0.12, 6.6, 6.78, cz0 + 0.12, cz1 - 0.12, 'metal', 0x2c2a29);
  caja(cx0 - 0.15, cx1 + 0.15, 6.78, 6.85, cz0 - 0.15, cz1 + 0.15, 'metal', 0x3d3a38);
  caja(cx0 - 0.08, cx1 + 0.08, 4.0, 4.32, cz0 - 0.08, cz1 + 0.08, 'metal', 0x7d4438);

  // ---------- plain back wall: service door and two high windows ----------
  const back = (x0, x1, y0, y1, d, mat, col) => cuad(
    [x0, y0, b(x0) - d], [x1, y0, b(x1) - d], [x1, y1, b(x1) - d], [x0, y1, b(x0) - d], mat, col);
  // slim surrounds stay inside the lot line
  caja(1.2, 2.2, 0, 2.15, 16.7, 16.95, 'metal', 0x4b4f50);
  for (const x of [4.0, 6.4]) {
    caja(x, x + 1.2, 1.75, 2.55, 16.8, b(x) + 0.035, 'metal', 0x5a5650);
    pano('fondo', x + 0.07, x + 1.13, 1.82, 2.48, b(x) + 0.045, 'vidrio', 0x2b3438);
  }
  back(0, W, 0, 0.02, 0.0, 'concreto', 0x807a70);
}
