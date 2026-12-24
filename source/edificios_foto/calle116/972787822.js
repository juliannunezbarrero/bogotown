export const medidas = { ancho: 17.0, fondo: 26.7, alto: 22.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa5562f, BRICK2 = 0x8f4727, GREY = 0x8d8c88, GREY2 = 0x7c7d7a;
  const DARK = 0x292c33, FRAME = 0x2d2a29, WHITE = 0xe6e6e4, WOOD = 0x5a3a28;
  const N = 6, S0 = 4.15, P = 2.75, WH = 1.5;
  const sill = i => S0 + P * i;
  const head = i => S0 + P * i + WH;
  const vid = [0x85786a, 0x5d5853, 0x3f4043, 0x37383c, 0x5c5150, 0x45464a];
  const TOP = 20.7;

  // ---------- main volumes ----------
  caja(0.25, 13.0, 4.0, 20.0, 0.4, 2.4, 'liso', 0x3b3a3a);
  caja(0.25, 9.95, 0, 4.0, 0.4, 2.4, 'liso', 0x3b3a3a);
  caja(0.25, 11.8, 0, 20.0, 2.4, 26.3, 'ladrillo', BRICK2);
  techo(0.25, 11.8, 2.4, 26.3, 20.03, 'concreto', 0x77756f);

  // ---------- corner bay (left) and right bay ----------
  for (let i = 0; i < N; i++) {
    const s = sill(i), h = head(i);
    ventana('frente', 0.27, 5.9, s, h, 0.4, {vidrio: vid[i], marco: FRAME, nx: i === 0 ? 4 : 3, ny: 1});
    ventana('izq', 0.42, 2.4, s, h, 0.25, {vidrio: vid[i], marco: FRAME});
    ventana('frente', 10.9, 12.98, s, h, 0.4, {vidrio: vid[(i + 1) % N], marco: FRAME, nx: 2, ny: 1});
    ventana('der', 0.42, 1.85, s, h, 13.0, {vidrio: vid[(i + 1) % N], marco: FRAME});
    if (i < N - 1) {
      caja(0.02, 5.9, h, sill(i + 1), 0.1, 2.4, 'concreto', GREY);
      caja(10.9, 13.2, h, sill(i + 1), 0.1, 1.9, 'concreto', GREY);
    }
  }
  caja(0.02, 5.9, head(5), TOP, 0.1, 2.4, 'concreto', DARK);
  caja(10.9, 13.2, head(5), TOP, 0.1, 1.9, 'concreto', DARK);

  // ---------- brick tower with arched niche ----------
  const tc = 8.4, r1 = 0.95, r2 = 1.13, sy = 18.4;
  caja(5.9, 6.95, 4.1, 20.0, -0.25, 0.4, 'ladrillo', BRICK);
  caja(9.85, 10.9, 4.1, 20.0, -0.25, 0.4, 'ladrillo', BRICK);
  caja(6.95, tc - r2, 4.1, 20.0, -0.12, 0.4, 'concreto', GREY2);
  caja(tc + r2, 9.85, 4.1, 20.0, -0.12, 0.4, 'concreto', GREY2);
  caja(tc - r2, tc - r1, 4.1, sy, -0.2, 0.4, 'ladrillo', BRICK);
  caja(tc + r1, tc + r2, 4.1, sy, -0.2, 0.4, 'ladrillo', BRICK);
  const NA = 16;
  for (let k = 0; k < NA; k++) {
    const a = Math.PI * (1 - k / NA), b = Math.PI * (1 - (k + 1) / NA);
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    cuad([tc + r1 * ca, sy + r1 * sa, -0.2], [tc + r1 * cb, sy + r1 * sb, -0.2],
         [tc + r2 * cb, sy + r2 * sb, -0.2], [tc + r2 * ca, sy + r2 * sa, -0.2], 'ladrillo', BRICK);
    cuad([tc + r1 * ca, sy + r1 * sa, -0.2], [tc + r1 * cb, sy + r1 * sb, -0.2],
         [tc + r1 * cb, sy + r1 * sb, 0.4], [tc + r1 * ca, sy + r1 * sa, 0.4], 'ladrillo', BRICK2);
    cuad([tc + r2 * ca, sy + r2 * sa, -0.2], [tc + r2 * cb, sy + r2 * sb, -0.2],
         [tc + r2 * cb, sy + r2 * sb, -0.1], [tc + r2 * ca, sy + r2 * sa, -0.1], 'ladrillo', BRICK2);
    cuad([tc + r2 * ca, sy + r2 * sa, -0.12], [tc + r2 * cb, sy + r2 * sb, -0.12],
         [tc + r2 * cb, 20.0, -0.12], [tc + r2 * ca, 20.0, -0.12], 'concreto', GREY2);
  }
  for (let i = 0; i < N; i++) {
    ventana('frente', tc - r1, tc + r1, sill(i), head(i), 0.4, {vidrio: vid[(i + 2) % N], marco: FRAME, nx: 2, ny: 1});
    if (i < N - 1) caja(tc - r1, tc + r1, head(i), sill(i + 1), 0.08, 0.4, 'concreto', DARK);
  }
  // stepped brick cornice
  caja(5.82, 10.98, 20.0, 20.3, -0.35, 0.8, 'ladrillo', BRICK);
  caja(5.72, 11.08, 20.3, 20.62, -0.45, 0.8, 'ladrillo', BRICK);
  caja(5.6, 11.2, 20.62, 20.95, -0.58, 0.8, 'ladrillo', BRICK2);

  // ---------- set-back right volume with rounded brick arch ----------
  const cx = 13.9, cy = 17.9, R = 3.0, Rm = 2.4, zf = 1.6, zw = 1.9, zb = 20.4;
  caja(11.8, cx, 0, 20.3, zw, zb, 'concreto', GREY2);
  caja(cx, 16.3, 0, cy, zw, zb, 'concreto', GREY2);
  caja(16.3, 16.9, 0, cy, zf, zb, 'ladrillo', BRICK);
  caja(13.0, cx, 20.3, 20.9, zf, zb, 'ladrillo', BRICK);
  const NC = 14;
  for (let k = 0; k < NC; k++) {
    const a = Math.PI / 2 * (1 - k / NC), b = Math.PI / 2 * (1 - (k + 1) / NC);
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    const ox = cx + R * ca, oy = cy + R * sa, qx = cx + R * cb, qy = cy + R * sb;
    const ix = cx + Rm * ca, iy = cy + Rm * sa, jx = cx + Rm * cb, jy = cy + Rm * sb;
    cuad([ix, iy, zf], [jx, jy, zf], [qx, qy, zf], [ox, oy, zf], 'ladrillo', BRICK);
    cuad([ox, oy, zf], [qx, qy, zf], [qx, qy, zb], [ox, oy, zb], 'ladrillo', BRICK2);
    cuad([ix, iy, zf], [jx, jy, zf], [jx, jy, zw], [ix, iy, zw], 'ladrillo', BRICK2);
    cuad([ix, 17.5, zw], [jx, 17.5, zw], [jx, jy, zw], [ix, iy, zw], 'concreto', GREY2);
    cuad([ox, 17.5, zb], [qx, 17.5, zb], [qx, qy, zb], [ox, oy, zb], 'concreto', GREY2);
  }
  // brick tympanum over the top window
  const tyTop = x => x <= cx ? 20.0 : cy + Math.sqrt(2.1 * 2.1 - (x - cx) * (x - cx));
  for (let k = 0; k < 8; k++) {
    const xa = 13.2 + 2.05 * k / 8, xb = 13.2 + 2.05 * (k + 1) / 8;
    cuad([xa, 19.35, 1.85], [xb, 19.35, 1.85], [xb, tyTop(xb), 1.85], [xa, tyTop(xa), 1.85], 'ladrillo', BRICK);
  }
  caja(13.2, 15.25, 19.3, 19.38, 1.83, 1.95, 'ladrillo', BRICK2);
  for (let i = 0; i < N; i++) {
    const s = sill(i), xr = i === 5 ? 15.45 : 15.7;
    ventana('frente', 13.2, xr, s, i === 5 ? 19.2 : head(i), zw, {vidrio: vid[(i + 3) % N], marco: FRAME, nx: 2, ny: 1});
    caja(13.2, 15.75, s - 0.82, s, 1.66, zw, 'ladrillo', BRICK);
  }

  // ---------- dark band above the ground floor ----------
  caja(0.0, 13.2, 3.25, 4.12, 0.0, 2.4, 'liso', 0x1d1e22);
  caja(13.2, 16.3, 2.95, 3.33, 1.7, 1.95, 'liso', 0x1d1e22);
  pano('frente', 0.25, 1.05, 3.5, 3.9, -0.02, 'liso', 0x1f5a48);
  pano('frente', 0.32, 0.98, 3.73, 3.79, -0.03, 'liso', WHITE);
  pano('frente', 0.32, 0.8, 3.6, 3.65, -0.03, 'liso', WHITE);

  // ---------- shop 1: white frame, purple and teal sign ----------
  caja(0.05, 5.9, 0, 0.55, 0.1, 2.4, 'liso', WHITE);
  caja(0.05, 5.9, 2.55, 3.25, 0.1, 2.4, 'liso', WHITE);
  caja(0.05, 0.3, 0.55, 2.55, 0.1, 0.42, 'liso', WHITE);
  caja(5.7, 5.9, 0.55, 2.55, 0.1, 0.42, 'liso', WHITE);
  caja(0.05, 0.27, 0.55, 2.55, 2.15, 2.4, 'liso', WHITE);
  ventana('frente', 0.3, 5.7, 0.55, 2.55, 0.4, {vidrio: 0x3c4448, marco: 0xd8d8d6, nx: 4, ny: 1});
  ventana('izq', 0.42, 2.15, 0.55, 2.55, 0.25, {vidrio: 0x3c4448, marco: 0x333333, nx: 2, ny: 1});
  pano('frente', 0.3, 2.0, 2.62, 3.2, 0.08, 'liso', 0x4b2a78);
  aviso('frente', 2.0, 5.7, 2.62, 3.2, 0.08, 'WONDERLAND', {fondo: 0x3f9c8f, tinta: 0xf0f0ea});
  pano('frente', 3.75, 4.3, 0.95, 2.35, 0.31, 'liso', 0x43308c);
  for (let k = 0; k < 4; k++)
    pano('frente', 3.83, 4.22, 1.15 + k * 0.3, 1.27 + k * 0.3, 0.3, 'liso', 0xb9a9e0);

  // ---------- shop 2: brown timber front ----------
  caja(5.9, 9.95, 2.65, 3.25, 0.12, 0.45, 'liso', WOOD);
  pano('frente', 6.2, 9.65, 2.8, 3.12, 0.1, 'liso', 0x8a6a4c);
  caja(5.9, 9.95, 0, 0.2, 0.15, 0.45, 'liso', 0x3d2a20);
  const px = [5.9, 7.0, 8.35, 9.75];
  for (const x of px) caja(x, x + 0.2, 0.2, 2.65, 0.14, 0.45, 'liso', WOOD);
  for (let k = 0; k < 3; k++)
    ventana('frente', px[k] + 0.2, px[k + 1], 0.2, 2.65, 0.4, {vidrio: 0x4a3c31, marco: 0x6d4a33, nx: k === 0 ? 1 : 2, ny: k === 0 ? 1 : 3});

  // ---------- arched brick entrance ----------
  caja(9.95, 13.1, 0, 3.3, 1.7, 2.4, 'ladrillo', BRICK2);
  caja(9.95, 10.6, 0, 3.25, 0.1, 1.7, 'ladrillo', BRICK);
  caja(12.4, 13.1, 0, 3.25, 0.1, 1.7, 'ladrillo', BRICK);
  caja(10.6, 12.4, 0, 0.15, 0.25, 1.7, 'concreto', 0x77736c);
  const ec = 11.5, er = 0.9, ey = 2.1, NE = 12;
  for (let k = 0; k < NE; k++) {
    const a = Math.PI * (1 - k / NE), b = Math.PI * (1 - (k + 1) / NE);
    const xa = ec + er * Math.cos(a), ya = ey + er * Math.sin(a);
    const xb = ec + er * Math.cos(b), yb = ey + er * Math.sin(b);
    cuad([xa, ya, 0.1], [xb, yb, 0.1], [xb, 3.25, 0.1], [xa, 3.25, 0.1], 'ladrillo', BRICK);
    cuad([xa, ya, 0.1], [xb, yb, 0.1], [xb, yb, 1.7], [xa, ya, 1.7], 'ladrillo', BRICK2);
  }
  ventana('frente', 10.85, 12.15, 0.15, 2.45, 1.7, {vidrio: 0x23272b, marco: 0x1c1c1c, nx: 2, ny: 1});

  // ---------- garage gate with diagonal slats ----------
  pano('frente', 13.2, 16.3, 0, 2.95, 1.86, 'liso', 0x211a18);
  caja(13.2, 13.4, 0, 2.95, 1.7, 1.95, 'ladrillo', BRICK);
  pano('frente', 13.5, 13.95, 0.7, 2.6, 1.83, 'liso', 0xa9c4bd);
  caja(14.05, 14.15, 0, 2.95, 1.76, 1.95, 'liso', 0x3a2a24);
  caja(15.17, 15.27, 0, 2.95, 1.76, 1.95, 'liso', 0x3a2a24);
  for (let k = 0; k < 7; k++) {
    const y = 0.05 + k * 0.29;
    cuad([14.15, y + 1.0, 1.82], [15.17, y, 1.82], [15.17, y + 0.12, 1.82], [14.15, y + 1.12, 1.82], 'liso', 0x4a342b);
    cuad([15.27, y, 1.82], [16.3, y + 1.0, 1.82], [16.3, y + 1.12, 1.82], [15.27, y + 0.12, 1.82], 'liso', 0x4a342b);
  }

  // ---------- left side: brick piers, windows, concrete spandrels ----------
  const piers = [[2.4, 3.6], [6.6, 7.5], [11.8, 12.7], [17.0, 17.9], [22.0, 22.9], [25.4, 26.3]];
  for (const q of piers) caja(0.0, 0.3, 0, TOP, q[0], q[1], 'ladrillo', BRICK);
  for (let b = 0; b < piers.length - 1; b++) {
    const z0 = piers[b][1], z1 = piers[b + 1][0], m = (z0 + z1) / 2;
    const w = Math.min(1.5, (z1 - z0) / 2 - 0.3);
    for (let i = 0; i < N; i++) {
      ventana('izq', m - w, m + w, sill(i), head(i), 0.25, {vidrio: vid[(i + b) % N], marco: FRAME, nx: 2, ny: 1});
      caja(0.1, 0.3, sill(i) - 0.75, sill(i), z0, z1, 'concreto', GREY);
    }
    ventana('izq', m - w, m + w, 1.3, 2.6, 0.25, {vidrio: 0x3c4044, marco: FRAME, nx: 2, ny: 1});
  }

  // ---------- back ----------
  for (let i = -1; i < N; i++) {
    const y0 = i < 0 ? 1.2 : sill(i), y1 = i < 0 ? 2.6 : head(i), g = vid[(i + 3) % N];
    for (let k = 0; k < 4; k++) {
      const x = 1.0 + k * 2.7;
      ventana('fondo', x, x + 1.9, y0, y1, 26.3, {vidrio: g, marco: FRAME, nx: 2, ny: 1});
    }
    ventana('fondo', 13.1, 15.4, y0, Math.min(y1, 19.2), zb, {vidrio: g, marco: FRAME, nx: 2, ny: 1});
    ventana('der', 22.4, 24.2, y0, y1, 11.8, {vidrio: g, marco: FRAME, nx: 2, ny: 1});
    // right side, small service windows
    if (i >= 0 && i < 5) for (let k = 0; k < 3; k++)
      ventana('der', 5.5 + k * 5, 6.7 + k * 5, y0 + 0.3, y1, 16.9, {vidrio: g, marco: FRAME});
  }

  // ---------- roof ----------
  caja(0.25, 0.45, 20.0, TOP, 2.4, 26.3, 'ladrillo', BRICK2);
  caja(0.25, 11.8, 20.0, TOP, 26.1, 26.3, 'ladrillo', BRICK2);
  caja(11.6, 11.8, 20.0, TOP, 1.9, 26.3, 'ladrillo', BRICK2);
  caja(6.6, 10.4, 20.0, 22.6, 12.5, 17.0, 'ladrillo', BRICK2);
  caja(6.5, 10.5, 22.6, 22.8, 12.4, 17.1, 'concreto', GREY);
  pano('frente', 7.2, 8.1, 20.03, 22.1, 12.48, 'metal', 0x55585a);
  caja(3.0, 4.6, 20.0, 21.2, 16.0, 17.6, 'concreto', GREY);
}
