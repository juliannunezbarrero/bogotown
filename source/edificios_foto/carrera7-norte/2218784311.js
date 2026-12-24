export const medidas = { ancho: 37.5, fondo: 17.1, alto: 19.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb5694a, BRICK2 = 0xa65e42, SALMON = 0xc07a5c, WOOD = 0x6e4229, DOOR = 0x9a5f30;
  const DARK = 0x2b2826, CORN = 0x74503f, STONE = 0xab9b7e, CAP = 0x55565a, ROOF = 0x7c3f33;
  const GLASS = 0x6f8389, GLASSD = 0x3d4a50, GREEN = 0x5f7d76, BRONZE = 0x8b8062, WHITE = 0xe4e4de;
  const B = 2.4, H = 2.8, EAVE = 13.6, TOP = 13.85;

  // point on a wall: a = along, o = distance outwards
  const pt = (c, a, y, p, o) =>
    c === 'frente' ? [a, y, p - o] : c === 'fondo' ? [a, y, p + o] :
    c === 'izq' ? [p - o, y, a] : [p + o, y, a];
  // box attached to a wall
  const box = (c, a0, a1, y0, y1, p, o, mat, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - o, p, mat, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, p, p + o, mat, col);
    else if (c === 'izq') caja(p - o, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + o, y0, y1, a0, a1, mat, col);
  };

  // arched french window with balcony
  function balcon(c, m, f, p, w, bw, dep) {
    const a0 = m - w / 2, a1 = m + w / 2, ys = f + 2.0, rise = 0.32, n = 6;
    ventana(c, a0, a1, f + 0.02, ys, p, {vidrio: GLASS, marco: WOOD, nx: 4, ny: 3});
    const arc = t => ys + 0.04 + rise * (1 - (2 * t - 1) * (2 * t - 1));
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n, u0 = a0 + w * t0, u1 = a0 + w * t1;
      cuad(pt(c, u0, ys, p, 0.03), pt(c, u1, ys, p, 0.03), pt(c, u1, arc(t1), p, 0.03), pt(c, u0, arc(t0), p, 0.03), 'vidrio', GLASS);
      cuad(pt(c, u0, arc(t0) - 0.04, p, 0.06), pt(c, u1, arc(t1) - 0.04, p, 0.06), pt(c, u1, arc(t1) + 0.06, p, 0.06), pt(c, u0, arc(t0) + 0.06, p, 0.06), 'liso', WOOD);
    }
    // wooden lower panels and central door
    box(c, a0 + 0.06, a1 - 0.06, f, f + 0.65, p, 0.07, 'liso', DOOR);
    box(c, m - 0.42, m + 0.42, f, ys, p, 0.09, 'liso', DOOR);
    const q = c === 'frente' || c === 'izq' ? p - 0.09 : p + 0.09;
    ventana(c, m - 0.29, m + 0.29, f + 0.8, ys - 0.12, q, {vidrio: GLASS, marco: DOOR, grosor: 0.05, saliente: 0.03, nx: 2});
    // slab
    const b0 = m - bw / 2, b1 = m + bw / 2;
    box(c, b0, b1, f - 0.3, f, p, dep, 'liso', SALMON);
    box(c, b0 + 0.12, b1 - 0.12, f - 0.42, f - 0.3, p, dep - 0.15, 'liso', 0xa8674c);
    const e = dep - 0.05;
    if (c === 'frente') {
      baranda('frente', b0 + 0.04, b1 - 0.04, f, p - e, {alto: 0.9, color: DARK, cada: 0.25});
      baranda('izq', p - e, p, f, b0 + 0.05, {alto: 0.9, color: DARK, cada: 0.25});
      baranda('der', p - e, p, f, b1 - 0.05, {alto: 0.9, color: DARK, cada: 0.25});
    } else {
      baranda('izq', b0 + 0.04, b1 - 0.04, f, p - e, {alto: 0.9, color: DARK, cada: 0.25});
      baranda('frente', p - e, p, f, b0 + 0.05, {alto: 0.9, color: DARK, cada: 0.25});
      baranda('fondo', p - e, p, f, b1 - 0.05, {alto: 0.9, color: DARK, cada: 0.25});
    }
  }

  // three-part window: gridded sides, plain centre
  function triple(c, m, f, p, w) {
    const y0 = f + 0.9, y1 = f + 2.25, a = m - w / 2, s = w * 0.27;
    ventana(c, a, a + s, y0, y1, p, {vidrio: GLASS, marco: WOOD, grosor: 0.06, nx: 2, ny: 3});
    ventana(c, a + s, a + w - s, y0, y1, p, {vidrio: 0x93a5a8, marco: WOOD, grosor: 0.06});
    ventana(c, a + w - s, a + w, y0, y1, p, {vidrio: GLASS, marco: WOOD, grosor: 0.06, nx: 2, ny: 3});
    box(c, a - 0.08, a + w + 0.08, y0 - 0.12, y0, p, 0.12, 'ladrillo', 0x8d4c35);
  }
  // two-part window: plain left, gridded right
  function doble(c, m, f, p, w) {
    const y0 = f + 0.9, y1 = f + 2.25, a = m - w / 2, s = w * 0.62;
    ventana(c, a, a + s, y0, y1, p, {vidrio: 0x93a5a8, marco: WOOD, grosor: 0.06});
    ventana(c, a + s, a + w, y0, y1, p, {vidrio: GLASS, marco: WOOD, grosor: 0.06, nx: 2, ny: 3});
    box(c, a - 0.08, a + w + 0.08, y0 - 0.12, y0, p, 0.12, 'ladrillo', 0x8d4c35);
  }
  function simple(c, m, f, p, w) {
    ventana(c, m - w / 2, m + w / 2, f + 0.9, f + 2.25, p, {vidrio: GLASS, marco: WOOD, nx: 2});
    box(c, m - w / 2 - 0.06, m + w / 2 + 0.06, f + 0.8, f + 0.9, p, 0.1, 'ladrillo', 0x8d4c35);
  }

  // gabled dormer facing the street
  function buhardilla(m, w, z0, z1, y, h, r) {
    const x0 = m - w / 2, x1 = m + w / 2, ye = y + h, o = 0.25, ya = ye + r;
    caja(x0, x1, y, ye, z0, z1, 'liso', 0x7a4a38);
    ventana('frente', x0 + 0.12, x1 - 0.12, y + 0.2, ye - 0.08, z0, {vidrio: GLASSD, marco: WOOD, nx: 4, ny: 2});
    cuad([x0, ye, z0], [x1, ye, z0], [m + 0.02, ya - 0.05, z0], [m - 0.02, ya - 0.05, z0], 'liso', 0x6a382c);
    const d = r * o / (w / 2);
    for (const s of [-1, 1]) {
      const xe = m + s * (w / 2 + o);
      cuad([xe, ye - d, z0 - o], [m, ya, z0 - o], [m, ya, z1], [xe, ye - d, z1], 'liso', ROOF);
      cuad([xe, ye - d - 0.12, z0 - o], [m, ya - 0.12, z0 - o], [m, ya, z0 - o], [xe, ye - d, z0 - o], 'liso', 0x4e2b24);
    }
  }

  function chimenea(x, z, y1) {
    caja(x - 0.5, x + 0.5, TOP - 0.1, y1 - 0.45, z - 0.45, z + 0.45, 'ladrillo', BRICK2);
    caja(x - 0.6, x + 0.6, y1 - 0.45, y1 - 0.15, z - 0.55, z + 0.55, 'ladrillo', BRICK);
    caja(x - 0.68, x + 0.68, y1 - 0.15, y1, z - 0.63, z + 0.63, 'liso', 0x6d4436);
  }

  // ---------- massing: [x0, x1, zFront, zBack] ----------
  const V = [
    [0.7, 4.5, 9.4, 13.0],
    [4.5, 8.5, 8.8, 14.8],
    [8.5, 12.5, 8.2, 15.2],
    [12.5, 16.2, 7.6, 14.7],
    [21.1, 24.1, 3.4, 15.4],
    [24.1, 31.1, 2.2, 15.8],
    [31.1, 34.4, 1.2, 16.6],
    [34.4, 37.0, 10.8, 16.2]
  ];
  V.forEach((v, i) => {
    const [x0, x1, z0, z1] = v, e = i * 0.006;
    // stone base and coping
    caja(x0, x1, 0, B - 0.12, z0 - 0.35, z1, 'concreto', STONE);
    caja(x0 - 0.04, x1 + 0.04, B - 0.12, B + e, z0 - 0.42, z1 + 0.04, 'liso', CAP);
    // brick body
    caja(x0, x1, B, EAVE, z0, z1, 'ladrillo', BRICK);
    // stepped eaves
    caja(x0 - 0.25, x1 + 0.25, EAVE - 0.22 + e, EAVE + e, z0 - 0.28, z1 + 0.08, 'liso', SALMON);
    caja(x0 - 0.45, x1 + (i === 7 ? 0.4 : 0.45), EAVE + e, TOP + e, z0 - 0.5, z1 + 0.14, 'liso', CORN);
    // terrace railing
    baranda('frente', x0 - 0.35, x1 + (i > 5 ? 0.35 : -0.35), TOP + e, z0 - 0.42, {alto: 0.85, color: DARK, cada: 0.3});
    // railing on the stone base
    baranda('frente', x0 + 0.05, x1 - 0.05, B + e, z0 - 0.33, {alto: 1.0, color: DARK, cada: 0.45});
  });
  // railing returns on the exposed sides
  baranda('izq', 9.0, 13.0, TOP, 0.33, {alto: 0.85, color: DARK, cada: 0.3});
  baranda('izq', 3.0, 6.5, TOP + 0.02, 20.75, {alto: 0.85, color: DARK, cada: 0.3});
  baranda('izq', 1.8, 3.0, TOP + 0.03, 23.75, {alto: 0.85, color: DARK, cada: 0.3});
  baranda('izq', 0.8, 1.8, TOP + 0.036, 30.75, {alto: 0.85, color: DARK, cada: 0.3});
  baranda('der', 0.8, 10.4, TOP + 0.036, 34.75, {alto: 0.85, color: DARK, cada: 0.35});
  baranda('der', 10.4, 16.2, TOP + 0.04, 37.3, {alto: 0.85, color: DARK, cada: 0.35});

  // ---------- main facade, upper storeys ----------
  for (let k = 1; k <= 3; k++) {
    const f = B + H * k;
    triple('frente', 2.6, f, 9.4, 1.7);
    triple('frente', 6.5, f, 8.8, 1.7);
    balcon('frente', 10.5, f, 8.2, 2.0, 2.5, 0.7);
    balcon('frente', 14.4, f, 7.6, 2.0, 2.5, 0.7);
    balcon('frente', 22.65, f, 3.4, 2.0, 2.5, 0.7);
    balcon('frente', 26.0, f, 2.2, 2.0, 2.5, 0.7);
    triple('frente', 29.4, f, 2.2, 1.85);
    doble('frente', 32.65, f, 1.2, 1.4);
    // planters
    if (k !== 2) {
      caja(28.55, 29.3, f + 0.66, f + 0.84, 1.92, 2.2, 'liso', 0x4a3a2c);
      caja(29.55, 30.3, f + 0.66, f + 0.84, 1.92, 2.2, 'liso', 0x4a3a2c);
      caja(28.6, 30.25, f + 0.84, f + 0.93, 1.98, 2.07, 'liso', 0x4d6637);
    }
    if (k === 3) {
      caja(32.0, 33.3, f + 0.64, f + 0.8, 0.92, 1.2, 'liso', 0x4a3a2c);
      caja(32.05, 33.25, f + 0.8, f + 0.9, 0.98, 1.07, 'liso', 0x4d6637);
    }
  }

  // ---------- main facade, ground storey ----------
  simple('frente', 2.6, B, 9.4, 1.5);
  simple('frente', 6.5, B, 8.8, 1.5);
  ventana('frente', 9.5, 11.5, B + 0.5, B + 2.1, 8.2, {vidrio: GLASSD, marco: WOOD, nx: 4, ny: 3});
  // entrance beside the stair tower
  ventana('frente', 12.8, 13.5, B + 0.6, B + 2.1, 7.6, {vidrio: GLASSD, marco: WOOD, nx: 2, ny: 3});
  caja(14.0, 15.8, B, B + 2.2, 7.5, 7.6, 'liso', WOOD);
  ventana('frente', 14.1, 14.88, B + 0.1, B + 2.1, 7.5, {vidrio: GLASSD, marco: DOOR, nx: 2, ny: 3});
  ventana('frente', 14.92, 15.7, B + 0.1, B + 2.1, 7.5, {vidrio: GLASSD, marco: DOOR, nx: 2, ny: 3});
  // right half
  ventana('frente', 21.6, 23.7, B + 0.25, B + 2.0, 3.4, {vidrio: GLASSD, marco: WOOD, nx: 6, ny: 3});
  ventana('frente', 25.0, 27.0, B + 0.25, B + 2.0, 2.2, {vidrio: GLASSD, marco: WOOD, nx: 5, ny: 3});
  ventana('frente', 28.45, 30.35, B + 0.1, B + 2.05, 2.2, {vidrio: GLASSD, marco: WOOD, nx: 4, ny: 3});
  caja(29.0, 29.8, B, B + 1.75, 2.1, 2.2, 'liso', DOOR);
  ventana('frente', 29.1, 29.7, B + 0.7, B + 1.65, 2.1, {vidrio: GLASSD, marco: DOOR, grosor: 0.05, saliente: 0.03, nx: 2, ny: 2});
  ventana('frente', 31.95, 33.35, B + 0.45, B + 2.05, 1.2, {vidrio: GLASSD, marco: WOOD, nx: 3, ny: 2});

  // downpipes
  caja(24.2, 24.3, B, EAVE, 2.1, 2.2, 'metal', 0x5d3b2e);
  caja(30.95, 31.05, B, EAVE, 2.1, 2.2, 'metal', 0x5d3b2e);

  // ---------- glazed stair tower ----------
  const tx0 = 16.2, tx1 = 21.1, tz0 = 6.6, tz1 = 14.6, tm = 18.65, TE = 17.3, TA = 19.0;
  caja(tx0, tx1, 0, B, tz0 - 0.2, tz1, 'concreto', STONE);
  caja(tx0, tx1, B, TE, tz0, tz1, 'ladrillo', BRICK);
  ventana('frente', 16.6, 20.8, B + 0.2, 15.6, tz0, {vidrio: GREEN, marco: BRONZE, grosor: 0.09, nx: 4, ny: 9});
  ventana('frente', 16.55, 18.5, 16.2, 17.0, tz0, {vidrio: GLASSD, marco: WHITE, grosor: 0.05, nx: 6, ny: 3});
  ventana('frente', 18.8, 20.75, 16.2, 17.0, tz0, {vidrio: GLASSD, marco: WHITE, grosor: 0.05, nx: 6, ny: 3});
  ventana('izq', 7.2, 11.2, 16.2, 17.0, tx0, {vidrio: GLASSD, marco: WHITE, grosor: 0.05, nx: 10, ny: 2});
  ventana('der', 7.2, 11.2, 16.2, 17.0, tx1, {vidrio: GLASSD, marco: WHITE, grosor: 0.05, nx: 10, ny: 2});
  for (const z of [tz0, tz1])
    cuad([tx0, TE, z], [tx1, TE, z], [tm + 0.03, TA - 0.05, z], [tm - 0.03, TA - 0.05, z], 'vidrio', 0x86a59b);
  // gable ribs
  for (const x of [17.4, 18.65, 19.9]) {
    const yt = TE + (TA - TE) * (1 - Math.abs(x - tm) / 2.45) - 0.08;
    caja(x - 0.04, x + 0.04, TE, yt, tz0 - 0.06, tz0 + 0.02, 'metal', 0x5c4c40);
  }
  caja(tx0 - 0.05, tx1 + 0.05, TE - 0.1, TE + 0.04, tz0 - 0.1, tz0 + 0.05, 'liso', 0x5a3a2e);
  for (const s of [-1, 1]) {
    const xe = tm + s * 2.95, ye = TE - (TA - TE) * 0.5 / 2.45;
    cuad([xe, ye, tz0 - 0.5], [tm, TA, tz0 - 0.5], [tm, TA, tz1 + 0.1], [xe, ye, tz1 + 0.1], 'metal', 0x4a4b48);
    cuad([xe, ye - 0.16, tz0 - 0.5], [tm, TA - 0.16, tz0 - 0.5], [tm, TA, tz0 - 0.5], [xe, ye, tz0 - 0.5], 'liso', 0x3f302a);
  }

  // ---------- attic storey ----------
  // dark glazed sunroom at the left end
  caja(1.0, 4.5, TOP - 0.05, 16.1, 9.9, 12.7, 'liso', 0x3a3835);
  caja(4.5, 8.3, TOP - 0.05, 16.1, 9.5, 14.4, 'liso', 0x3a3835);
  caja(0.75, 4.6, 16.1, 16.25, 9.65, 12.9, 'metal', 0x45464a);
  caja(4.4, 8.5, 16.1, 16.26, 9.25, 14.6, 'metal', 0x45464a);
  ventana('frente', 1.05, 4.45, TOP + 0.1, 16.05, 9.9, {vidrio: GLASSD, marco: DARK, nx: 4, ny: 2});
  ventana('frente', 4.55, 8.25, TOP + 0.1, 16.05, 9.5, {vidrio: GLASSD, marco: DARK, nx: 4, ny: 2});
  ventana('izq', 9.95, 12.65, TOP + 0.1, 16.05, 1.0, {vidrio: GLASSD, marco: DARK, nx: 4, ny: 2});

  // set-back attic with sloped tiled front
  function atico(x0, x1, z0, z1) {
    const za = z0 + 1.3, zb = z0 + 2.7, y1 = 16.0;
    caja(x0, x1, TOP - 0.05, y1, zb, z1 - 0.7, 'ladrillo', BRICK2);
    caja(x0 - 0.05, x1 + 0.05, y1, y1 + 0.14, zb - 0.05, z1 - 0.5, 'metal', 0x8d9490);
    cuad([x0, TOP, za], [x1, TOP, za], [x1, y1, zb], [x0, y1, zb], 'liso', ROOF);
    for (const x of [x0, x1])
      cuad([x, TOP, za], [x, TOP, zb], [x, y1, zb], [x, y1 - 0.02, zb - 0.02], 'liso', 0x6a382c);
  }
  atico(8.6, 12.5, 8.2, 15.2);
  atico(12.5, 16.2, 7.6, 14.7);
  atico(21.2, 24.1, 3.4, 15.4);
  atico(24.1, 31.1, 2.2, 15.8);
  buhardilla(10.3, 2.3, 9.0, 11.2, TOP, 1.35, 0.7);
  buhardilla(14.5, 2.3, 8.4, 10.6, TOP, 1.35, 0.7);
  buhardilla(22.5, 2.0, 4.2, 6.4, TOP, 1.35, 0.7);
  buhardilla(26.2, 2.5, 3.0, 5.2, TOP, 1.35, 0.75);
  buhardilla(29.4, 2.5, 3.0, 5.2, TOP, 1.35, 0.75);

  // right corner: brick parapet block with little pointed lookout
  caja(31.2, 34.0, TOP - 0.05, 14.95, 1.3, 8.4, 'ladrillo', BRICK);
  caja(31.12, 34.08, 14.95, 15.05, 1.22, 8.4, 'liso', CORN);
  buhardilla(33.0, 1.3, 2.4, 4.4, 15.05, 0.8, 0.8);
  caja(31.2, 34.2, TOP - 0.05, 16.0, 8.4, 15.9, 'ladrillo', BRICK2);
  cuad([31.0, 15.95, 8.1], [34.4, 15.95, 8.1], [34.4, 17.0, 12.1], [31.0, 17.0, 12.1], 'liso', 0x8f3f36);
  cuad([31.0, 15.95, 16.1], [34.4, 15.95, 16.1], [34.4, 17.0, 12.1], [31.0, 17.0, 12.1], 'liso', 0x8f3f36);
  for (const x of [31.2, 34.2])
    cuad([x, 16.0, 8.4], [x, 16.0, 15.9], [x, 16.96, 12.15], [x, 16.96, 12.05], 'ladrillo', BRICK2);
  ventana('der', 9.4, 11.2, 14.4, 15.7, 34.2, {vidrio: GLASSD, marco: WOOD, nx: 3});
  ventana('der', 12.8, 14.6, 14.4, 15.7, 34.2, {vidrio: GLASSD, marco: WOOD, nx: 3});

  // chimneys
  chimenea(12.4, 10.6, 18.0);
  chimenea(24.0, 6.6, 18.2);
  // satellite dish support on the right chimney
  caja(23.75, 24.25, 15.9, 16.0, 5.75, 6.2, 'metal', 0x4b4643);

  // ---------- left end ----------
  for (let k = 1; k <= 3; k++) balcon('izq', 11.2, B + H * k, 0.7, 1.9, 2.4, 0.6);
  simple('izq', 11.2, B, 0.7, 1.5);

  // ---------- right side and rear wing ----------
  for (let k = 0; k <= 3; k++) {
    const f = B + H * k;
    simple('der', 3.6, f, 34.4, 1.4);
    simple('der', 7.6, f, 34.4, 1.4);
    simple('der', 13.5, f, 37.0, 1.7);
    simple('frente', 35.8, f, 10.8, 1.2);
  }

  // ---------- back ----------
  const back = [[2.6, 13.0], [6.5, 14.8], [10.5, 15.2], [14.3, 14.7], [22.6, 15.4], [26.0, 15.8], [29.4, 15.8], [32.75, 16.6], [35.7, 16.2]];
  for (let k = 0; k <= 3; k++)
    for (const [m, z] of back) simple('fondo', m, B + H * k, z, 1.5);
  for (let k = 0; k <= 4; k++)
    ventana('fondo', 17.9, 19.4, B + H * k + 0.9, B + H * k + 2.1, tz1, {vidrio: GREEN, marco: BRONZE, nx: 2});
  for (const [m, z] of [[10.5, 14.5], [14.3, 14.0], [22.6, 14.7], [26.0, 15.1], [29.4, 15.1]])
    ventana('fondo', m - 0.8, m + 0.8, 14.5, 15.7, z, {vidrio: GLASSD, marco: WOOD, nx: 2});
}
