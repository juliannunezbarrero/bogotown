export const medidas = { ancho: 32.2, fondo: 34.2, alto: 30.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8593c, LAD2 = 0x8f4a33, LAD3 = 0xb5674a;
  const NEGRO = 0x1d1f22, MARCO = 0x24262a, OSC = 0x2b3038, MED = 0x474d55, CORT = 0x7d7a72;
  const CONC = 0x9a968d;
  const Y0 = 6.1, G = 7.6, B = 24.1, T = 27.1, A = 30.9, H = 1.5;

  // bar attached to a wall plane, projecting s outwards
  const barra = (cara, a0, a1, y0, y1, p, s, mat, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + s, mat, col);
    else if (cara === 'izq') caja(p - s, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + s, y0, y1, a0, a1, mat, col);
  };
  // curtain wall: alternating vision / spandrel rows
  const muro = (cara, a0, a1, y0, y1, p, nx, ny, fase) => {
    const sg = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const dx = (a1 - a0) / nx, dy = (y1 - y0) / ny;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const vis = (j + fase) % 2 === 0;
      let c = vis ? MED : OSC;
      if (vis && (i * 7 + j * 5 + nx) % 9 < 2) c = CORT;
      pano(cara, a0 + i * dx, a0 + (i + 1) * dx, y0 + j * dy, y0 + (j + 1) * dy, p + sg * 0.02, 'vidrio', c);
    }
    for (let i = 0; i <= nx; i++) {
      const c = Math.min(a1 - 0.04, Math.max(a0 + 0.04, a0 + i * dx));
      barra(cara, c - 0.04, c + 0.04, y0, y1, p, 0.09, 'metal', MARCO);
    }
    for (let j = 0; j <= ny; j++) {
      const c = Math.min(y1 - 0.035, Math.max(y0 + 0.035, y0 + j * dy));
      barra(cara, a0, a1, c - 0.035, c + 0.035, p, 0.06, 'metal', MARCO);
    }
  };

  // ---------- PODIUM ----------
  caja(0.05, 7.5, 0, Y0, 3.6, 33.9, 'ladrillo', LAD);
  caja(7.5, 15.3, 0, Y0, 5.0, 33.9, 'ladrillo', LAD);
  caja(15.3, 31.95, 0, Y0, 3.3, 33.7, 'ladrillo', LAD);
  // terraces
  techo(0.05, 31.95, 27, 33.7, Y0 + 0.03, 'concreto', CONC);
  techo(26.6, 31.95, 3.3, 27, Y0 + 0.03, 'concreto', CONC);
  // brick mass beside the entrance
  caja(7.5, 9.7, 0, Y0, 2.6, 5.0, 'ladrillo', LAD);
  // right podium: band, piers, upper wall
  caja(15.3, 31.95, 2.6, 4.25, 2.8, 3.3, 'ladrillo', LAD3);
  pano('frente', 15.3, 31.95, 2.6, 2.85, 2.78, 'ladrillo', LAD2);
  caja(15.3, 16.9, 0, 2.6, 2.8, 3.3, 'ladrillo', LAD);
  caja(24.0, 24.9, 0, 2.6, 2.8, 3.3, 'ladrillo', LAD);
  caja(30.7, 31.95, 0, 2.6, 2.8, 3.3, 'ladrillo', LAD);
  caja(25.0, 31.95, 4.25, Y0, 2.8, 3.3, 'ladrillo', LAD2);
  caja(26.6, 31.95, Y0, Y0 + 0.12, 2.8, 3.2, 'ladrillo', LAD2);
  caja(31.6, 31.95, Y0, Y0 + 0.12, 3.2, 33.7, 'ladrillo', LAD2);
  // first-floor strip window
  ventana('frente', 15.4, 24.9, 4.27, 6.05, 3.2, {vidrio: 0x3b4146, marco: MARCO, nx: 8, ny: 1});
  caja(15.3, 25.0, 4.25, Y0, 3.2, 3.3, 'metal', NEGRO);
  // shopfronts
  caja(16.9, 17.2, 0, 2.6, 3.0, 3.3, 'liso', 0xc9c7c0);
  ventana('frente', 17.2, 24.0, 0.1, 2.6, 3.3, {vidrio: 0x36403f, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 24.9, 30.7, 0.1, 2.6, 3.3, {vidrio: 0x36403f, marco: MARCO, nx: 2, ny: 1});
  aviso('frente', 16.2, 16.7, 2.2, 2.5, 2.77, 'AV Villas', {fondo: 0xd8d8d4, tinta: 0x33415c});
  // round bank logos on the glass
  const logo = (cx, cy, z) => {
    const n = 10, r0 = 0.2, r1 = 0.25, W = 0xd5dad8;
    for (let k = 0; k < n; k++) {
      const a = k * 2 * Math.PI / n, b = (k + 1) * 2 * Math.PI / n;
      cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), z], [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), z],
           [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), z], [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), z], 'liso', W);
    }
    cuad([cx - 0.13, cy - 0.1, z], [cx - 0.03, cy - 0.12, z], [cx + 0.14, cy + 0.13, z], [cx + 0.07, cy + 0.14, z], 'liso', W);
  };
  for (const x of [18.05, 19.75, 21.45, 23.15, 25.6, 27.0, 28.5, 29.9]) logo(x, 1.35, 3.25);

  // ---------- MAIN ENTRANCE ----------
  ventana('frente', 9.75, 15.25, 0.03, 5.95, 5.0, {vidrio: 0x191a22, marco: 0x15161a, grosor: 0.1, nx: 4, ny: 3});
  for (const x of [11.0, 11.25, 13.7, 13.95]) caja(x, x + 0.05, 0.8, 1.7, 4.88, 5.0, 'metal', 0xc8c8c6);
  // light soffits of the overhangs
  cuad([7.5, Y0 - 0.02, 0.45], [15.3, Y0 - 0.02, 0.45], [15.3, Y0 - 0.02, 5], [7.5, Y0 - 0.02, 5], 'liso', 0xb3aea4);
  cuad([1.0, Y0 - 0.02, 2.6], [7.5, Y0 - 0.02, 2.6], [7.5, Y0 - 0.02, 3.6], [1.0, Y0 - 0.02, 3.6], 'liso', 0xb3aea4);
  caja(11.8, 12.4, 5.85, Y0, 3.4, 3.7, 'metal', NEGRO);

  // ---------- BANK BRANCH (left) ----------
  caja(0.3, 7.45, 2.7, 3.65, 3.42, 3.6, 'liso', 0xc92a2e);
  aviso('frente', 0.4, 4.4, 2.78, 3.57, 3.4, 'Banco AV Villas', {fondo: 0xc92a2e, tinta: 0xffffff});
  ventana('frente', 0.5, 2.9, 0.25, 2.6, 3.6, {vidrio: 0x46545c, marco: 0xa8332f, nx: 2, ny: 1});
  pano('frente', 0.95, 1.95, 0.5, 2.3, 3.53, 'liso', 0x9fb4c0);
  ventana('frente', 3.5, 7.4, 0.05, 2.6, 3.6, {vidrio: 0x353d40, marco: MARCO, nx: 4, ny: 1});
  for (const x of [4.0, 5.0, 6.9]) logo(x, 1.35, 3.54);
  ventana('frente', 3.0, 7.4, 4.1, 5.9, 3.6, {vidrio: 0x30353a, marco: MARCO, nx: 4, ny: 1});
  techo(0.05, 1.0, 3.6, 27, Y0 + 0.03, 'concreto', CONC);
  baranda('izq', 7, 33.5, Y0, 0.15, {alto: 1.3, color: NEGRO, cada: 0.5});

  // ---------- TOWER VOLUMES ----------
  caja(1.0, 7.5, Y0, B, 2.55, 27, 'ladrillo', LAD);
  caja(7.5, 15.3, Y0, G, 0.4, 27, 'ladrillo', LAD);
  caja(7.5, 15.3, G, T, 0.4, 27, 'metal', MARCO);
  caja(15.3, 26.6, Y0, B, 1.15, 27, 'ladrillo', LAD);
  // crown volumes
  caja(1.0, 2.0, B, B + H, 2.55, 27, 'metal', MARCO);
  caja(2.0, 7.5, B, T, 2.55, 27, 'metal', MARCO);
  caja(15.3, 26.6, B, T, 1.15, 27, 'metal', MARCO);

  // front piers
  caja(1.0, 1.5, Y0, B, 2.3, 2.55, 'ladrillo', LAD);
  caja(6.9, 7.5, Y0, B, 2.3, 2.55, 'ladrillo', LAD);
  caja(15.3, 16.6, Y0, B, 0.75, 1.15, 'ladrillo', LAD);
  caja(24.6, 25.8, Y0, B, 0.75, 1.15, 'ladrillo', LAD3);
  // fascias under the glazing
  caja(1.5, 6.9, Y0, G, 2.35, 2.55, 'ladrillo', LAD3);
  caja(16.6, 24.6, Y0, G, 0.9, 1.15, 'ladrillo', LAD3);
  pano('frente', 1.5, 6.9, Y0, Y0 + 0.3, 2.33, 'ladrillo', LAD2);
  pano('frente', 7.5, 15.3, Y0, Y0 + 0.3, 0.38, 'ladrillo', LAD2);
  pano('frente', 16.6, 24.6, Y0, Y0 + 0.3, 0.88, 'ladrillo', LAD2);

  // front curtain walls
  muro('frente', 1.5, 6.9, G, B, 2.55, 5, 11, 0);
  muro('frente', 7.5, 15.3, G, T, 0.4, 5, 13, 0);
  muro('frente', 16.6, 24.6, G, B, 1.15, 5, 11, 0);
  // glazed crown wrapping over the brick piers
  muro('frente', 1.0, 7.5, B, B + H, 2.55, 6, 1, 1);
  muro('frente', 2.0, 7.5, B + H, T, 2.55, 5, 1, 0);
  muro('frente', 15.3, 26.6, B, T, 1.15, 7, 2, 1);
  muro('der', 1.15, 27, B, T, 26.6, 16, 2, 1);
  muro('fondo', 1.0, 26.6, B, B + H, 27, 14, 1, 1);

  // left crown: vertical row plus slanted glass
  muro('izq', 2.55, 27, B, B + H, 1.0, 15, 1, 0);
  const paso = (27 - 2.55) / 15;
  for (let i = 0; i < 15; i++) {
    const z0 = 2.55 + i * paso, z1 = z0 + paso;
    cuad([1.0, B + H, z0], [1.0, B + H, z1], [2.0, T, z1], [2.0, T, z0], 'vidrio', i % 4 === 1 ? MED : OSC);
  }
  for (let i = 0; i <= 15; i++) {
    const z = Math.min(26.95, Math.max(2.6, 2.55 + i * paso));
    cuad([0.97, B + H + 0.03, z - 0.05], [0.97, B + H + 0.03, z + 0.05], [1.97, T + 0.03, z + 0.05], [1.97, T + 0.03, z - 0.05], 'metal', NEGRO);
  }
  for (const z of [2.55, 27])
    cuad([1.0, B + H, z], [2.0, B + H, z], [2.0, T, z], [1.5, B + H + 0.75, z], 'vidrio', OSC);

  // ---------- POINTED GLASS GABLE ----------
  const xa = 7.5, xb = 15.3, xm = 11.4, zf = 0.4, zb = 11, ym = (T + A) / 2;
  for (const z of [zf, zb]) {
    cuad([xa, T, z], [xm, T, z], [xm, A, z], [(xa + xm) / 2, ym, z], 'vidrio', 0x59616a);
    cuad([xb, T, z], [xm, T, z], [xm, A, z], [(xb + xm) / 2, ym, z], 'vidrio', 0x4c545d);
  }
  cuad([xa, T, zf], [xm, A, zf], [xm, A, zb], [xa, T, zb], 'vidrio', 0x454c55);
  cuad([xb, T, zf], [xm, A, zf], [xm, A, zb], [xb, T, zb], 'vidrio', 0x3c434b);
  const alt = x => T + (A - T) * (1 - Math.abs(x - xm) / (xm - xa));
  for (let i = 1; i < 5; i++) {
    const x = xa + i * (xb - xa) / 5;
    caja(x - 0.035, x + 0.035, T, alt(x) - 0.05, zf - 0.06, zf, 'metal', MARCO);
  }
  for (const h of [1.27, 2.54]) {
    const m = (xm - xa) * (1 - h / (A - T));
    caja(xm - m, xm + m, T + h - 0.035, T + h + 0.035, zf - 0.06, zf, 'metal', MARCO);
  }
  for (const s of [-1, 1]) {
    const xe = xm + s * (xm - xa);
    cuad([xe, T, zf - 0.07], [xe - s * 0.18, T, zf - 0.07], [xm, A - 0.17, zf - 0.07], [xm, A, zf - 0.07], 'metal', NEGRO);
    for (let i = 0; i <= 7; i++) {
      const z = zf + 0.05 + i * (zb - zf - 0.1) / 7;
      cuad([xe, T + 0.03, z - 0.04], [xe, T + 0.03, z + 0.04], [xm, A - 0.005, z + 0.04], [xm, A - 0.005, z - 0.04], 'metal', MARCO);
    }
    for (const f of [0.33, 0.67]) {
      const x = xe + (xm - xe) * f, y = T + (A - T) * f + 0.03;
      cuad([x, y, zf], [x, y, zb], [x - s * 0.07, y + 0.07, zb], [x - s * 0.07, y + 0.07, zf], 'metal', MARCO);
    }
  }

  // ---------- ROOF ----------
  techo(2.0, 7.5, 2.55, 27, T + 0.02, 'concreto', 0x85837d);
  techo(7.5, 15.3, zb, 27, T + 0.02, 'concreto', 0x85837d);
  techo(15.3, 26.6, 1.15, 27, T + 0.02, 'concreto', 0x85837d);
  caja(9.2, 14.8, T, T + 2.6, 14, 20, 'ladrillo', LAD2);
  caja(9.0, 15.0, T + 2.6, T + 2.8, 13.8, 20.2, 'concreto', CONC);
  caja(18.5, 21, T, T + 1.3, 15, 18, 'metal', 0x8b8f91);
  caja(5.0, 6.0, T, T + 1.1, 18, 19.5, 'metal', 0x8b8f91);
  caja(15.3, 26.6, T, T + 0.15, 1.15, 1.35, 'metal', MARCO);

  // ---------- LEFT SIDE ----------
  muro('izq', 4.6, 6.6, G, B, 1.0, 1, 11, 0);
  caja(0.65, 1.0, Y0, B, 6.6, 24, 'ladrillo', LAD3);
  caja(0.6, 1.0, B - 0.3, B, 6.6, 24, 'ladrillo', LAD2);
  for (let f = 0; f < 5; f++)
    ventana('izq', 24.6, 26.4, 8.3 + f * 3, 9.8 + f * 3, 1.0, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
  // round brick stair tower at the back
  const cx = 3.2, cz = 29.0, R = 2.1, ht = 26, N = 16;
  for (let k = 0; k < N; k++) {
    const a = k * 2 * Math.PI / N, b = (k + 1) * 2 * Math.PI / N;
    const p = [cx + R * Math.cos(a), cz + R * Math.sin(a)], q = [cx + R * Math.cos(b), cz + R * Math.sin(b)];
    cuad([p[0], Y0, p[1]], [q[0], Y0, q[1]], [q[0], ht, q[1]], [p[0], ht, p[1]], 'ladrillo', LAD);
    if (k % 2 === 0) {
      const c = (k + 2) * 2 * Math.PI / N;
      cuad([cx, ht, cz], [p[0], ht, p[1]], [q[0], ht, q[1]], [cx + R * Math.cos(c), ht, cz + R * Math.sin(c)], 'concreto', CONC);
    }
  }

  // ---------- RIGHT SIDE ----------
  caja(26.6, 26.68, Y0, B, 2.4, 2.55, 'metal', NEGRO);
  for (let f = 0; f < 5; f++) {
    ventana('der', 18, 20, 8.3 + f * 3, 9.8 + f * 3, 26.6, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
    ventana('der', 22.5, 24.5, 8.3 + f * 3, 9.8 + f * 3, 26.6, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1});
  }
  // steel lattice stair tower
  const lx0 = 26.6, lx1 = 29.2, lz0 = 11, lz1 = 15, ly1 = 22.1, ac = 0x4a4d50, nl = 8, dl = (ly1 - Y0) / nl;
  caja(lx0, 27.7, Y0, ly1 - 0.3, lz0 + 0.5, lz1 - 0.5, 'metal', 0x34373a);
  for (const z of [lz0, lz1 - 0.12]) {
    caja(lx1 - 0.12, lx1, Y0, ly1, z, z + 0.12, 'metal', ac);
    caja(lx0, lx0 + 0.12, Y0, ly1, z, z + 0.12, 'metal', ac);
  }
  for (let i = 0; i <= nl; i++) {
    const y = Math.min(ly1 - 0.08, Y0 + i * dl);
    caja(lx0, lx1, y, y + 0.08, lz0, lz1, 'metal', ac);
  }
  for (let i = 0; i < nl; i++) {
    for (let h = 0; h < 2; h++) {
      const y = Y0 + (i + h / 2) * dl, y2 = y + dl / 2, w = 0.07;
      for (const z of [lz0 + 0.03, lz1 - 0.03]) for (let m = 0; m < 2; m++) {
        const u0 = lx0 + m * (lx1 - lx0) / 2, u1 = u0 + (lx1 - lx0) / 2;
        cuad([u0, y, z], [u0 + w, y, z], [u1, y2, z], [u1 - w, y2, z], 'metal', ac);
        cuad([u1 - w, y, z], [u1, y, z], [u0 + w, y2, z], [u0, y2, z], 'metal', ac);
      }
      for (let m = 0; m < 3; m++) {
        const v0 = lz0 + m * (lz1 - lz0) / 3, v1 = v0 + (lz1 - lz0) / 3, x = lx1 - 0.03;
        cuad([x, y, v0], [x, y, v0 + w], [x, y2, v1], [x, y2, v1 - w], 'metal', ac);
        cuad([x, y, v1 - w], [x, y, v1], [x, y2, v0 + w], [x, y2, v0], 'metal', ac);
      }
    }
  }

  // ---------- BACK ----------
  caja(12, 17, Y0, B + 1, 27, 30, 'ladrillo', LAD2);
  techo(12, 17, 27, 30, B + 1.02, 'concreto', CONC);
  for (let f = 0; f < 5; f++) {
    const y = 8.3 + f * 3;
    ventana('fondo', 6.2, 11.2, y, y + 1.6, 27, {vidrio: MED, marco: MARCO, nx: 4, ny: 1});
    ventana('fondo', 18, 25.6, y, y + 1.6, 27, {vidrio: MED, marco: MARCO, nx: 6, ny: 1});
    ventana('fondo', 14, 15, y + 0.4, y + 1.4, 30, {vidrio: OSC, marco: MARCO});
  }
  rejilla(2, 30, 3.6, 5.4, 7, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 33.9, {vidrio: OSC, marco: MARCO, nx: 2, ny: 1}), {margenX: 0.6, margenY: 0.1});
  caja(15.3, 31.9, 0, Y0, 33.7, 33.9, 'ladrillo', LAD);
}
