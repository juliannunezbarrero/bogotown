export const medidas = { ancho: 79.8, fondo: 30.2, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9cb98, BEIGE = 0xdcc6a8, LAD = 0xb0705a, SALMON = 0xbd8066, LOSA = 0xd3bd9a;
  const TEJA = 0x5b5a57, HIERRO = 0x2f221e, VID = 0x46525a, MARCO = 0x2a2523, OSC = 0x1d1c1c;
  const PB = 4.65, PC = 0.8, PD = 78.75;      // wall planes: long wing, corner block, right side
  const Y1 = 4.2, Y5 = 12.2, YA = 14.8, YR = 15.05, YC = 17.05;

  // ---------- helpers (faces 'frente' and 'der') ----------
  const bx = (c, a0, a1, y0, y1, p, out, dentro, m, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - out, p + dentro, m, col);
    else caja(p - dentro, p + out, y0, y1, a0, a1, m, col);
  };
  const pt = (c, a, y, p, d) => c === 'frente' ? [a, y, p - d] : [p + d, y, a];
  const q = (c, p, d, a0, y0, a1, y1, a2, y2, a3, y3, m, col) =>
    cuad(pt(c, a0, y0, p, d), pt(c, a1, y1, p, d), pt(c, a2, y2, p, d), pt(c, a3, y3, p, d), m, col);
  const sal = (c, p, d) => c === 'frente' ? p - d : p + d;

  const win = (c, a0, a1, y0, y1, p, nx, ny) =>
    ventana(c, a0, a1, y0, y1, p, { vidrio: VID, marco: MARCO, nx: nx, ny: ny });
  const chicas = (c, a0, a1, p) => {
    for (let f = 0; f < 3; f++) win(c, a0, a1, 5.35 + 2.5 * f, 6.65 + 2.5 * f, p, 2, 1);
  };
  const grandes = (c, a0, a1, p) => {
    for (let f = 0; f < 3; f++) win(c, a0, a1, 4.75 + 2.5 * f, 6.7 + 2.5 * f, p, 2, 2);
  };
  const pilastra = (c, a0, a1, p) => {
    bx(c, a0, a1, 0, Y5, p, 0.25, 0, 'ladrillo', LAD);
    bx(c, a0, a1, Y5, 17.4, p, 0.45, 1.3, 'ladrillo', LAD);
  };
  const antepecho = (c, a0, a1, y, p) => {
    bx(c, a0, a1, y, y + 0.2, p, 0.75, 0, 'ladrillo', LAD);
    bx(c, a0, a1, y + 0.2, y + 1.45, p, 0.75, -0.5, 'ladrillo', LAD);
  };
  const balcon = (c, a0, a1, y, p) => {
    bx(c, a0, a1, y, y + 0.5, p, 0.7, 0, 'liso', LOSA);
    const n = Math.max(2, Math.round((a1 - a0) / 1.15));
    for (let i = 0; i <= n; i++) {
      const a = a0 + 0.05 + (a1 - a0 - 0.1) * i / n;
      bx(c, a - 0.045, a + 0.045, y + 0.05, y + 1.5, p, 0.78, -0.68, 'metal', HIERRO);
    }
    for (let k = 0; k < 3; k++)
      bx(c, a0, a1, y + 0.75 + k * 0.3, y + 0.79 + k * 0.3, p, 0.74, -0.7, 'metal', HIERRO);
  };
  const arco = (c, a0, a1, p) => {
    const m = (a0 + a1) / 2, r = 1.6, h = 1.2, yb = 15.1, yt = 16.45, N = 8;
    bx(c, a0, a1, 14.6, yb, p, 0.3, 0.1, 'ladrillo', LAD);
    bx(c, a0, m - r, yb, yt, p, 0.3, 0.1, 'ladrillo', LAD);
    bx(c, m + r, a1, yb, yt, p, 0.3, 0.1, 'ladrillo', LAD);
    bx(c, a0, a1, yt, 16.9, p, 0.3, 0.1, 'ladrillo', LAD);
    for (let i = 0; i < N; i++) {
      const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
      const u0 = m + r * Math.cos(t0), v0 = yb + h * Math.sin(t0);
      const u1 = m + r * Math.cos(t1), v1 = yb + h * Math.sin(t1);
      q(c, p, 0.3, u0, v0, u1, v1, u1, yt, u0, yt, 'ladrillo', LAD);
      q(c, p, -0.1, u0, v0, u1, v1, u1, yt, u0, yt, 'ladrillo', LAD);
      cuad(pt(c, u0, v0, p, 0.3), pt(c, u1, v1, p, 0.3), pt(c, u1, v1, p, -0.1), pt(c, u0, v0, p, -0.1), 'ladrillo', LAD);
    }
  };
  const disco = (c, a, y, r, p, d, col) => {
    const s = r * 0.414;
    q(c, p, d, a - r, y - s, a + r, y - s, a + r, y + s, a - r, y + s, 'liso', col);
    q(c, p, d, a - r, y + s, a + r, y + s, a + s, y + r, a - s, y + r, 'liso', col);
    q(c, p, d, a - s, y - r, a + s, y - r, a + r, y - s, a - r, y - s, 'liso', col);
  };
  const anillo = (c, a, y, r0, r1, p) => {
    const N = 16;
    for (let i = 0; i < N; i++) {
      const t0 = 2 * Math.PI * i / N, t1 = 2 * Math.PI * (i + 1) / N;
      const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
      q(c, p, 0.1, a + r0 * c0, y + r0 * s0, a + r1 * c0, y + r1 * s0, a + r1 * c1, y + r1 * s1, a + r0 * c1, y + r0 * s1, 'ladrillo', LAD);
      cuad(pt(c, a + r1 * c0, y + r1 * s0, p, 0), pt(c, a + r1 * c1, y + r1 * s1, p, 0),
           pt(c, a + r1 * c1, y + r1 * s1, p, 0.1), pt(c, a + r1 * c0, y + r1 * s0, p, 0.1), 'ladrillo', LAD);
    }
  };
  const aleta = (c, a, p) =>
    cuad(pt(c, a, 4.4, p, 0), pt(c, a, 7.3, p, 0), pt(c, a, 5.65, p, 0.7), pt(c, a, 4.4, p, 0.7), 'liso', CREMA);

  // ---------- main volumes ----------
  caja(0.35, 60.4, 0, Y5, PB, 16.1, 'liso', CREMA);
  caja(60.4, PD, 0, Y5, PC, 13.7, 'liso', CREMA);
  caja(66, PD, 0, Y5, 13.7, 29.95, 'liso', CREMA);
  // recessed fifth storey
  caja(0.35, 60.4, Y5, YA, 5.9, 16.0, 'liso', CREMA);
  caja(60.4, 77.55, Y5, YA, 2.0, 13.7, 'liso', CREMA);
  caja(66, 77.55, Y5, YA, 13.7, 29.95, 'liso', CREMA);
  // eaves
  caja(0.35, 60.4, YA, YR, 5.3, 16.1, 'liso', LOSA);
  caja(60.4, 78, YA, YR, 1.5, 13.7, 'liso', LOSA);
  caja(66, 78, YA, YR, 13.7, 29.95, 'liso', LOSA);

  // ---------- tiled roofs ----------
  inclinado(0.35, 60.4, YR, 5.3, YC, 10.7, 'concreto', TEJA);
  cuad([0.35, YR, 16.1], [60.4, YR, 16.1], [60.4, YC, 10.7], [0.35, YC, 10.7], 'concreto', TEJA);
  cuad([0.35, YR, 5.3], [0.35, YR, 10.7], [0.35, YR, 16.1], [0.35, YC, 10.7], 'liso', CREMA);
  cuad([60.4, YR, 5.3], [60.4, YR, 10.7], [60.4, YR, 16.1], [60.4, YC, 10.7], 'liso', CREMA);
  cuad([60.4, YR, 1.5], [78, YR, 1.5], [72, YC, 7.6], [60.4, YC, 7.6], 'concreto', TEJA);
  cuad([78, YR, 1.5], [78, YR, 29.95], [72, YC, 29.95], [72, YC, 7.6], 'concreto', TEJA);
  cuad([60.4, YR, 13.7], [66, YR, 13.7], [72, YC, 7.6], [60.4, YC, 7.6], 'concreto', TEJA);
  cuad([66, YR, 13.7], [66, YR, 29.95], [72, YC, 29.95], [72, YC, 7.6], 'concreto', TEJA);
  cuad([60.4, YR, 1.5], [60.4, YR, 7.6], [60.4, YR, 13.7], [60.4, YC, 7.6], 'liso', CREMA);
  cuad([66, YR, 29.95], [72, YR, 29.95], [78, YR, 29.95], [72, YC, 29.95], 'liso', CREMA);
  // ridge caps
  caja(0.35, 60.4, YC - 0.1, YC + 0.06, 10.6, 10.8, 'concreto', 0x4b4947);
  caja(60.4, 72.1, YC - 0.1, YC + 0.06, 7.5, 7.7, 'concreto', 0x4b4947);
  caja(71.9, 72.1, YC - 0.1, YC + 0.06, 7.7, 29.95, 'concreto', 0x4b4947);

  // ---------- long wing: four repeated 15 m modules ----------
  for (let i = 0; i < 4; i++) {
    const c = 'frente', x = 0.4 + 15 * i, p = PB, pp = PB - 0.05;
    bx(c, x + 1.3, x + 7.9, Y1, Y5, p, 0.05, 0, 'liso', BEIGE);
    bx(c, x + 1.3, x + 7.9, 0, Y1, p, 0.05, 0, 'liso', SALMON);
    bx(c, x + 1.3, x + 7.9, 0, 1.8, p, 0.12, 0, 'ladrillo', SALMON);
    pilastra(c, x + 0.3, x + 1.3, p);
    pilastra(c, x + 7.9, x + 8.9, p);
    arco(c, x + 1.3, x + 7.9, p);
    grandes(c, x + 1.5, x + 4.3, pp);
    grandes(c, x + 4.9, x + 7.7, pp);
    win(c, x + 1.5, x + 4.3, 1.95, 3.95, pp, 3, 1);
    win(c, x + 4.9, x + 7.7, 1.95, 3.95, pp, 3, 1);
    disco(c, x + 2.9, 1.0, 0.33, p, 0.15, OSC);
    disco(c, x + 6.3, 1.0, 0.33, p, 0.15, OSC);
    const n = i === 3 ? 2 : 4;
    const cols = [9.3, 10.7, 12.4, 13.8];
    for (let k = 0; k < n; k++) {
      chicas(c, x + cols[k], x + cols[k] + 0.8, p);
      win(c, x + cols[k], x + cols[k] + 0.8, 2.5, 3.9, p, 2, 1);
    }
    // terraces
    balcon(c, x, x + 7.95, Y1, p);
    balcon(c, x, x + 7.95, Y5, p);
    antepecho(c, x + 7.95, x + 15, Y1, p);
    antepecho(c, x + 7.95, x + 15, Y5, p);
    aleta(c, x + 4.6, p);
    aleta(c, x + 12.0, p);
    // fifth storey
    win(c, x + 1.7, x + 4.3, 12.75, 14.5, 5.9, 3, 1);
    win(c, x + 5.1, x + 7.5, 12.75, 14.5, 5.9, 3, 1);
    win(c, x + 9.6, x + 10.6, 13.3, 14.5, 5.9, 1, 1);
    win(c, x + 12.6, x + 13.8, 13.3, 14.5, 5.9, 1, 1);
  }
  // vertical slit where the wing meets the corner block
  pano('frente', 59.5, 60.1, 0.1, 4.15, PB - 0.03, 'liso', 0x3a332d);
  pano('frente', 59.5, 60.1, 5.7, 12.15, PB - 0.03, 'liso', 0x3a332d);

  // ---------- corner block, main street ----------
  {
    const c = 'frente', p = PC, pp = PC - 0.05;
    bx(c, 63.7, 69.2, Y1, Y5, p, 0.05, 0, 'liso', BEIGE);
    bx(c, 63.7, 69.2, 0, Y1, p, 0.05, 0, 'liso', SALMON);
    bx(c, 63.7, 69.2, 0, 1.8, p, 0.12, 0, 'ladrillo', SALMON);
    pilastra(c, 62.7, 63.7, p);
    pilastra(c, 69.2, 70.2, p);
    arco(c, 63.7, 69.2, p);
    const cols = [60.9, 61.85, 67.1, 68.3, 70.4, 73.4];
    for (let k = 0; k < cols.length; k++) {
      const pl = (k === 2 || k === 3) ? pp : p, w = k < 2 ? 0.7 : 0.82;
      chicas(c, cols[k], cols[k] + w, pl);
      win(c, cols[k], cols[k] + w, 2.4, 3.9, pl, 2, 1);
    }
    grandes(c, 63.85, 66.4, pp);
    win(c, 63.85, 66.4, 1.95, 3.95, pp, 5, 3);
    win(c, 61.1, 62.1, 0.6, 1.25, p, 3, 1);
    disco(c, 65.1, 1.0, 0.33, p, 0.15, OSC);
    // utility door in the brick pilaster
    bx(c, 62.9, 63.5, 0, 1.7, p, 0.3, 0, 'metal', 0x6c6a66);
    // brick strips crowned by rings
    bx(c, 71.7, 72.75, 0, 9.3, p, 0.1, 0, 'ladrillo', LAD);
    anillo(c, 72.22, 9.95, 0.36, 0.55, p);
    bx(c, 75.7, 76.85, 0, 10.75, p, 0.1, 0, 'ladrillo', LAD);
    anillo(c, 76.27, 11.45, 0.38, 0.58, p);
    bx(c, 70.2, 71.7, 0, 1.4, p, 0.08, 0, 'ladrillo', SALMON);
    bx(c, 72.75, 75.7, 0, 1.4, p, 0.08, 0, 'ladrillo', SALMON);
    // quarter-curve brick sweep next to the second strip
    for (let i = 0; i < 6; i++) {
      const t0 = Math.PI / 2 * i / 6, t1 = Math.PI / 2 * (i + 1) / 6;
      const u0 = 75.7 - 1.6 * (1 - Math.sin(t0)), u1 = 75.7 - 1.6 * (1 - Math.sin(t1));
      const v0 = 1.4 + 2.4 * (1 - Math.cos(t0)), v1 = 1.4 + 2.4 * (1 - Math.cos(t1));
      q(c, p, 0.08, u0, 1.39, u1, 1.39, u1, v1 + 0.01, u0, v0 + 0.01, 'ladrillo', SALMON);
    }
    // lower terrace
    antepecho(c, 60.4, 61.6, Y1, p);
    balcon(c, 61.6, 70.2, Y1, p);
    balcon(c, 70.6, 76.0, Y1, p);
    bx(c, 70.2, 70.6, Y1, 5.65, p, 0.7, 0, 'ladrillo', LAD);
    antepecho(c, 76.0, 79.5, Y1, p);
    // upper terrace
    antepecho(c, 60.4, 61.8, Y5, p);
    balcon(c, 61.8, 69.9, Y5, p);
    antepecho(c, 69.9, 71.2, Y5, p);
    balcon(c, 71.2, 76.4, Y5, p);
    antepecho(c, 76.4, 79.5, Y5, p);
    // fifth storey
    win(c, 64.3, 66.6, 12.75, 14.5, 2.0, 4, 1);
    win(c, 67.2, 68.0, 12.75, 14.5, 2.0, 2, 1);
    win(c, 68.4, 69.1, 12.75, 14.5, 2.0, 1, 1);
    win(c, 71.2, 72.1, 12.9, 14.5, 2.0, 2, 1);
    win(c, 72.8, 74.6, 12.9, 14.5, 2.0, 3, 1);
    win(c, 75.3, 76.2, 12.9, 14.5, 2.0, 2, 1);
  }

  // ---------- right side street facade ----------
  {
    const c = 'der', p = PD, pp = PD + 0.05;
    const mods = [6.0, 20.0];
    for (let i = 0; i < 2; i++) {
      const z = mods[i];
      bx(c, z + 1, z + 6.7, Y1, Y5, p, 0.05, 0, 'liso', BEIGE);
      bx(c, z + 1, z + 6.7, 0, Y1, p, 0.05, 0, 'liso', SALMON);
      bx(c, z + 1, z + 6.7, 0, 1.8, p, 0.12, 0, 'ladrillo', SALMON);
      pilastra(c, z, z + 1, p);
      pilastra(c, z + 6.7, z + 7.7, p);
      arco(c, z + 1, z + 6.7, p);
      grandes(c, z + 1.2, z + 3.6, pp);
      grandes(c, z + 4.1, z + 6.5, pp);
      win(c, z + 1.2, z + 3.6, 1.95, 3.95, pp, 4, 1);
      win(c, z + 4.1, z + 6.5, 1.95, 3.95, pp, 4, 1);
      disco(c, z + 4.9, 1.0, 0.33, p, 0.15, OSC);
      balcon(c, z, z + 7.7, Y1, p);
      balcon(c, z, z + 7.7, Y5, p);
      aleta(c, z + 3.85, p);
      win(c, z + 1.3, z + 3.6, 12.75, 14.5, 77.55, 3, 1);
      win(c, z + 4.1, z + 6.4, 12.75, 14.5, 77.55, 3, 1);
    }
    // corner flats
    grandes(c, 2.7, 4.5, p);
    chicas(c, 4.95, 5.75, p);
    win(c, 2.7, 4.5, 2.0, 3.95, p, 4, 1);
    win(c, 4.95, 5.75, 2.4, 3.9, p, 2, 1);
    ventana(c, 2.7, 4.5, 0.25, 1.6, p, { vidrio: VID, marco: 0xe4e0d6, nx: 4, ny: 2 });
    bx(c, 4.85, 5.8, 0, 1.75, p, 0.05, 0, 'metal', 0x2b2725);
    ventana(c, 7.3, 9.4, 0.25, 1.5, sal(c, p, 0.12), { vidrio: VID, marco: 0xe4e0d6, nx: 4, ny: 1 });
    bx(c, 11.6, 12.3, 0, 1.7, p, 0.16, 0, 'metal', 0x2b2725);
    // stretch over the entrance
    grandes(c, 14.3, 16.5, p);
    chicas(c, 17.1, 17.9, p);
    chicas(c, 18.6, 19.4, p);
    win(c, 14.3, 16.5, 2.75, 3.95, p, 3, 1);
    win(c, 17.1, 17.9, 2.75, 3.95, p, 1, 1);
    win(c, 18.6, 19.4, 2.75, 3.95, p, 1, 1);
    // garage / pedestrian entrance
    pano(c, 14.1, 19.6, 0, 1.95, p + 0.03, 'liso', OSC);
    bx(c, 13.9, 19.8, 1.95, 2.1, p, 0.2, 0, 'liso', LOSA);
    for (let k = 0; k <= 8; k++) {
      const z = 14.15 + k * 0.67;
      bx(c, z, z + 0.05, 0, 1.95, p, 0.09, 0, 'metal', HIERRO);
    }
    aviso(c, 14.6, 19.0, 2.18, 2.58, p + 0.04, 'CONJUNTO RESIDENCIAL', { fondo: CREMA, tinta: 0x3a322c });
    chicas(c, 28.3, 29.1, p);
    win(c, 28.3, 29.1, 2.4, 3.9, p, 2, 1);
    // brick parapets, wrapping the corner
    const tr = [[0.3, 6.0], [13.7, 20.0], [27.7, 29.95]];
    for (let k = 0; k < 3; k++) {
      antepecho(c, tr[k][0], tr[k][1], Y1, p);
      antepecho(c, tr[k][0], tr[k][1], Y5, p);
    }
    win(c, 3.6, 4.8, 13.3, 14.5, 77.55, 2, 1);
    win(c, 14.6, 16.4, 13.3, 14.5, 77.55, 2, 1);
    win(c, 17.4, 18.6, 13.3, 14.5, 77.55, 2, 1);
  }

  // ---------- rear and courtyard faces (inferred, simple) ----------
  const trasera = (cara, a0, a1, y0, y1, p, s) => {
    pano(cara, a0 - 0.07, a1 + 0.07, y0 - 0.07, y1 + 0.07, p + s * 0.02, 'liso', MARCO);
    pano(cara, a0, a1, y0, y1, p + s * 0.05, 'vidrio', VID);
  };
  const filas = [1.4, 5.2, 7.7, 10.2];
  for (let f = 0; f < 4; f++) {
    const y = filas[f];
    for (let k = 0; k < 16; k++) {
      const x = 1.6 + k * 3.7, w = k % 2 ? 1.0 : 2.0;
      trasera('fondo', x, x + w, y, y + 1.4, 16.1, 1);
    }
    for (let k = 0; k < 4; k++)
      trasera('fondo', 67.3 + k * 2.9, 68.9 + k * 2.9, y, y + 1.4, 29.95, 1);
    for (let k = 0; k < 4; k++)
      trasera('izq', 17.6 + k * 3.1, 19.2 + k * 3.1, y, y + 1.4, 66, -1);
  }
  for (let k = 0; k < 8; k++) trasera('fondo', 2.6 + k * 7.4, 4.4 + k * 7.4, 13.1, 14.4, 16.0, 1);
  for (let k = 0; k < 3; k++) trasera('fondo', 67.6 + k * 3.4, 69.2 + k * 3.4, 13.1, 14.4, 29.95, 1);
}
