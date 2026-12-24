export const medidas = { ancho: 43.7, fondo: 17.3, alto: 47.5 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0744f, BAND = 0xbb7f5a, BASE = 0xa9694a, DARK = 0x3a3431, FR = 0x4a403a;
  const GL = 0x6d7c86, GL2 = 0x8b979c, CUR = 0xc9ccc8, GREEN = 0x4f6b35, DOOR = 0x65594b;
  const Y0 = 6.1, FH = 2.75;
  const fl = i => Y0 + FH * i;

  // vertical prism over a plan quad; the walls rise "par" above the cap as a parapet
  function prisma(p, y0, y1, par, mat, col, capCol, soffit){
    for (let i = 0; i < 4; i++){
      const a = p[i], b = p[(i + 1) % 4];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1 + par, b[1]], [a[0], y1 + par, a[1]], mat, col);
    }
    cuad([p[0][0], y1, p[0][1]], [p[1][0], y1, p[1][1]], [p[2][0], y1, p[2][1]], [p[3][0], y1, p[3][1]], capCol === undefined ? 'concreto' : mat, capCol === undefined ? 0x8d8780 : capCol);
    if (soffit) cuad([p[0][0], y0, p[0][1]], [p[1][0], y0, p[1][1]], [p[2][0], y0, p[2][1]], [p[3][0], y0, p[3][1]], 'liso', 0x8a6048);
  }
  // point at distance s along a->b, pushed outward by off
  function pt(a, b, s, off){
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    return [a[0] + dx / L * s + dz / L * off, a[1] + dz / L * s - dx / L * off];
  }
  function largo(a, b){
    const dx = b[0] - a[0], dz = b[1] - a[1];
    return Math.sqrt(dx * dx + dz * dz);
  }
  function Q(a, b, s0, s1, y0, y1, off, mat, col){
    const p = pt(a, b, s0, off), q = pt(a, b, s1, off);
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  }
  // framed window on any wall
  function W(a, b, s0, s1, y0, y1, nx, col){
    const g = 0.08, o = 0.05;
    Q(a, b, s0, s1, y0, y1, 0.02, 'vidrio', col);
    Q(a, b, s0, s1, y0, y0 + g, o, 'metal', FR);
    Q(a, b, s0, s1, y1 - g, y1, o, 'metal', FR);
    Q(a, b, s0, s0 + g, y0, y1, o, 'metal', FR);
    Q(a, b, s1 - g, s1, y0, y1, o, 'metal', FR);
    for (let k = 1; k < nx; k++){
      const m = s0 + (s1 - s0) * k / nx;
      Q(a, b, m - 0.03, m + 0.03, y0, y1, o, 'metal', FR);
    }
  }
  // projecting brick band with top, underside and ends
  function banda(a, b, s0, s1, y0, y1, off, col, mat){
    const m = mat || 'ladrillo';
    const p = pt(a, b, s0, 0), q = pt(a, b, s1, 0), r = pt(a, b, s1, off), s = pt(a, b, s0, off);
    Q(a, b, s0, s1, y0, y1, off, m, col);
    cuad([p[0], y1, p[1]], [q[0], y1, q[1]], [r[0], y1, r[1]], [s[0], y1, s[1]], m, col);
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [r[0], y0, r[1]], [s[0], y0, s[1]], m, col);
    cuad([p[0], y0, p[1]], [s[0], y0, s[1]], [s[0], y1, s[1]], [p[0], y1, p[1]], m, col);
    cuad([q[0], y0, q[1]], [r[0], y0, r[1]], [r[0], y1, r[1]], [q[0], y1, q[1]], m, col);
  }
  // dark shed roof at the crown, high at the street edge
  function alero(a, b, yp){
    const L = largo(a, b), yf = yp + 0.75;
    Q(a, b, 0.1, L - 0.1, yp - 0.02, yf, 0, 'vidrio', GL);
    const p = pt(a, b, 0, 0.5), q = pt(a, b, L, 0.5), r = pt(a, b, L, -3.6), s = pt(a, b, 0, -3.6);
    cuad([p[0], yf + 0.3, p[1]], [q[0], yf + 0.3, q[1]], [r[0], yp, r[1]], [s[0], yp, s[1]], 'metal', 0x4b4845);
    cuad([p[0], yf, p[1]], [q[0], yf, q[1]], [r[0], yp - 0.2, r[1]], [s[0], yp - 0.2, s[1]], 'liso', DARK);
    cuad([p[0], yf, p[1]], [q[0], yf, q[1]], [q[0], yf + 0.3, q[1]], [p[0], yf + 0.3, p[1]], 'metal', DARK);
    cuad([p[0], yf, p[1]], [s[0], yp - 0.2, s[1]], [s[0], yp, s[1]], [p[0], yf + 0.3, p[1]], 'metal', DARK);
    cuad([q[0], yf, q[1]], [r[0], yp - 0.2, r[1]], [r[0], yp, r[1]], [q[0], yf + 0.3, q[1]], 'metal', DARK);
  }
  const tono = (i, k) => {
    const n = (i * 7 + k * 5 + i * k) % 9;
    return n === 0 ? CUR : (n < 4 ? GL2 : GL);
  };

  // ---------- PODIUM, following the lot outline ----------
  const PY = 3.2, PH = 5.9;
  prisma([[0.06, 6.45], [2.6, 6.45], [2.8, 11.75], [0.36, 11.9]], 0, PY, 0, 'ladrillo', BASE);
  prisma([[2.15, 1.45], [5.9, 0.03], [5.9, 17.3], [3.1, 17.3]], 0, PY, 0, 'ladrillo', BASE);
  prisma([[5.9, 0.03], [11.58, 0.12], [11.58, 17.3], [5.9, 17.3]], 0, PY, 0, 'ladrillo', BASE);
  prisma([[11.58, 2.35], [21.1, 5.92], [21.1, 17.3], [11.58, 17.3]], 0, PY, 0, 'ladrillo', BASE);
  prisma([[21.1, 5.92], [25.2, 5.92], [25.2, 17.3], [21.1, 17.3]], 0, PY, 0, 'ladrillo', BASE);
  prisma([[25.2, 7.94], [28.4, 7.88], [28.4, 17.3], [25.2, 17.3]], 0, PY, 0, 'ladrillo', BASE);
  prisma([[28.4, 7.88], [30.3, 7.84], [30.3, 17.3], [28.4, 17.3]], 0, PH, 0, 'ladrillo', BASE);
  prisma([[30.3, 7.84], [39.5, 10.84], [39.5, 17.3], [30.3, 17.3]], 0, PH, 0, 'ladrillo', BASE);
  prisma([[39.5, 10.84], [43.6, 12.84], [43.6, 17.3], [39.5, 17.3]], 0, PH, 0, 'ladrillo', BASE);

  // street garage door
  const g0 = [5.9, 0.03], g1 = [11.58, 0.12];
  Q(g0, g1, 0.9, 5.4, 0, 2.7, 0.02, 'metal', 0x41382f);
  for (let i = 0; i < 22; i++) Q(g0, g1, 0.95 + i * 0.2, 1.08 + i * 0.2, 0.05, 2.45, 0.05, 'metal', DOOR);
  Q(g0, g1, 0.9, 5.4, 2.45, 2.7, 0.06, 'metal', DARK);

  // twin louvres in the oblique garden wall
  const v0 = [11.58, 2.35], v1 = [21.1, 5.92];
  for (let k = 0; k < 2; k++){
    const s = 7.3 + k * 1.4;
    Q(v0, v1, s, s + 1.1, 1.0, 2.7, 0.02, 'metal', 0x4d443a);
    for (let j = 0; j < 9; j++) Q(v0, v1, s + 0.06, s + 1.04, 1.06 + j * 0.18, 1.16 + j * 0.18, 0.05, 'metal', 0x85786a);
  }
  // dark ventilation strip in the upper podium
  const h0 = [30.3, 7.84], h1 = [39.5, 10.84];
  Q(h0, h1, 0.05, 4.8, 5.1, 5.55, 0.02, 'metal', 0x2d2927);
  for (let i = 0; i < 16; i++) Q(h0, h1, 0.15 + i * 0.3, 0.22 + i * 0.3, 5.1, 5.55, 0.05, 'metal', 0x6a5b4f);
  Q([28.4, 7.88], [30.3, 7.84], 0.15, 1.9, 5.1, 5.55, 0.02, 'metal', 0x2d2927);

  // planting in the podium planters
  prisma([[2.75, 1.4], [5.8, 0.2], [5.8, 0.55], [2.75, 1.7]], PY, 3.6, 0, 'liso', GREEN, 0x5d7a3e);
  prisma([[12.2, 2.65], [16.2, 4.15], [16.2, 4.5], [12.2, 2.95]], PY, 3.75, 0, 'liso', GREEN, 0x5d7a3e);
  prisma([[17.4, 4.6], [20.8, 5.88], [20.8, 6.3], [17.4, 5.0]], PY, 4.1, 0, 'liso', GREEN, 0x5d7a3e);
  prisma([[28.6, 8.0], [30.3, 8.0], [30.3, 8.45], [28.6, 8.45]], PH, 6.6, 0, 'liso', GREEN, 0x5d7a3e);
  prisma([[30.3, 8.0], [39.5, 11.0], [39.5, 11.45], [30.3, 8.45]], PH, 6.6, 0, 'liso', GREEN, 0x5d7a3e);

  // ---------- TOWER VOLUMES ----------
  const ZB = 17.1, PAR = 0.8;
  const a0 = [0.4, 6.8], a1 = [2.9, 6.8];
  const b0 = [2.3, 2.0], b1 = [6.0, 0.6], b2 = [11.2, 0.6];
  const c0 = [11.2, 2.72], c1 = [15.6, 4.42];
  const e0 = [17.2, 5.04], e1 = [20.6, 6.36];
  const f0 = [20.6, 6.2], f1 = [25.1, 6.2], f2 = [25.1, 8.5];
  const k0 = [25.1, 8.5], k1 = [30.3, 8.6];
  const m1 = [34.9, 10.1], m2 = [39.5, 11.6], n1 = [43.4, 13.5];

  prisma([a0, a1, [2.9, 11.6], [0.6, 11.6]], PY, fl(11), PAR, 'ladrillo', BR);
  prisma([b0, b1, [6.0, ZB], [3.2, ZB]], PY, fl(13), PAR, 'ladrillo', BR);
  prisma([b1, b2, [11.2, ZB], [6.0, ZB]], Y0 - 0.2, fl(13), PAR, 'ladrillo', BR, undefined, true);
  prisma([[6.0, 1.7], [11.2, 1.7], [11.2, ZB], [6.0, ZB]], PY, Y0 - 0.2, 0, 'ladrillo', 0x8f5c42);
  prisma([c0, c1, [15.6, ZB], [11.2, ZB]], PY, fl(13), PAR, 'ladrillo', BR);
  prisma([[15.6, 7.5], [17.2, 7.5], [17.2, ZB], [15.6, ZB]], PY, fl(13), 1.4, 'ladrillo', 0xa0674a);
  prisma([e0, e1, [20.6, ZB], [17.2, ZB]], PY, fl(13) + 0.6, PAR, 'ladrillo', BR);
  prisma([f0, f1, [25.1, ZB], [20.6, ZB]], PY, fl(12), PAR, 'ladrillo', BR);
  prisma([k0, k1, [30.3, ZB], [25.1, ZB]], PY, fl(12), PAR, 'ladrillo', BR);
  prisma([k1, m1, [34.9, ZB], [30.3, ZB]], PH, fl(12), PAR, 'ladrillo', BR);
  prisma([m1, m2, [39.5, ZB], [34.9, ZB]], PH, fl(11), PAR, 'ladrillo', BR);
  prisma([m2, n1, [43.4, ZB], [39.5, ZB]], PH, fl(11), PAR, 'ladrillo', BR);

  // ---------- LOBBY LEVEL ----------
  W([6.0, 1.7], [11.2, 1.7], 0.3, 4.9, PY + 0.05, 5.7, 5, 0x3c454b);
  W(b0, b1, 0.8, 3.1, 3.9, 5.5, 2, GL);
  W(c0, c1, 1.0, 3.3, 3.8, 5.5, 2, GL);
  W(e0, e1, 0.6, 1.2, 4.0, 5.4, 1, GL);
  W(e0, e1, 2.5, 3.1, 4.0, 5.4, 1, GL);
  // upper garage door with vertical slats
  Q(k0, k1, 0.3, 3.1, PY, 5.6, 0.02, 'metal', 0x41382f);
  for (let i = 0; i < 13; i++) Q(k0, k1, 0.36 + i * 0.21, 0.5 + i * 0.21, PY + 0.05, 5.5, 0.05, 'metal', 0x7a6c5b);

  // ---------- TYPICAL FLOORS ----------
  const LB = largo(b0, b1), LC = largo(c0, c1), LF = 4.5, LS = 2.3;
  const w0 = 0.78, w1 = 2.42;
  const left0 = [3.2, ZB], left1 = b0;
  for (let i = 0; i < 13; i++){
    const y = fl(i);
    // left block: oblique bay and wide bay
    banda(b0, b1, 0, LB, y - 0.2, y + 0.7, 0.18, BAND);
    banda(b1, b2, 0, 5.2, y - 0.2, y + 0.7, 0.25, BAND);
    W(b0, b1, 0.25, LB - 0.55, y + w0, y + w1, 2, tono(i, 1));
    W(b1, b2, 0.25, 4.95, y + w0, y + w1, 3, tono(i, 2));
    W(left0, left1, 11.4, 14.6, y + w0, y + w1, 2, tono(i, 3));

    // third bay, with a terrace on its first and top floors
    if (i === 0 || i === 12){
      banda(c0, c1, 0.3, LC, y - 0.2, y + (i ? 0.7 : 0.1), 0.55, BAND);
      if (i === 0) banda(c0, c1, 0.35, LC - 0.05, y + 0.1, y + 0.95, 0.5, DARK, 'metal');
      W(c0, c1, 0.6, LC - 0.5, y + 0.1, y + 2.5, 3, 0x4b565d);
    } else {
      banda(c0, c1, 0.3, LC, y - 0.2, y + 0.7, 0.15, BAND);
      W(c0, c1, 0.7, LC - 0.45, y + w0, y + w1, 2, tono(i, 4));
    }

    // recessed slot with small balconies
    caja(15.6, 17.2, y - 0.15, y + 0.05, 5.7, 7.5, 'concreto', 0x9a7460);
    caja(15.6, 17.2, y + 0.05, y + (i % 2 ? 0.85 : 0.3), 5.7, 5.85, 'ladrillo', BAND);
    if (i % 2 === 0) baranda('frente', 15.62, 17.18, y + 0.3, 5.78, {alto: 0.6, color: DARK, cada: 0.25});
    W([15.6, 7.5], [17.2, 7.5], 0.2, 1.4, y + 0.1, y + 2.3, 1, 0x4b565d);

    // stair shaft slits
    W(e0, e1, 0.6, 1.15, y + 0.9, y + 2.2, 1, GL);
    W(e0, e1, 2.5, 3.1, y + 0.9, y + 2.2, 1, GL);

    if (i < 12){
      // second projecting bay with its glazed corner
      if (i === 0 || i === 11){
        banda(f0, f1, 0, LF, y - 0.2, y + (i ? 0.7 : 0.1), 0.5, BAND);
        if (i === 0) banda(f0, f1, 0.05, LF - 0.05, y + 0.1, y + 0.95, 0.45, DARK, 'metal');
        W(f0, f1, 0.6, LF - 0.03, y + 0.1, y + 2.5, 3, 0x4b565d);
      } else {
        banda(f0, f1, 0, LF, y - 0.2, y + 0.7, 0.2, BAND);
        W(f0, f1, 0.5, LF - 0.03, y + w0, y + w1, 3, tono(i, 5));
      }
      banda(f1, f2, 0, LS, y - 0.2, y + 0.7, 0.12, BAND);
      W(f1, f2, 0.03, 1.5, y + w0, y + w1, 1, tono(i, 5));

      // set-back bay
      if (i === 0) W(k0, k1, 0.4, 4.7, y + 0.1, y + 2.4, 4, GL);
      else if (i === 11){
        banda(k0, k1, 0.12, 5.2, y - 0.2, y + 0.8, 0.8, BAND);
        W(k0, k1, 0.4, 4.4, y + 0.1, y + 2.5, 3, 0x4b565d);
      } else W(k0, k1, 0.5, 3.1, y + w0, y + w1, 2, tono(i, 6));

      // right oblique wing, first column
      W(k1, m1, 1.2, 3.6, y + (i ? w0 : 0.5), y + w1, 2, tono(i, 7));
    }
    if (i < 11){
      W(m1, m2, 1.3, 3.7, y + (i ? w0 : 0.5), y + w1, 2, tono(i, 8));
      // narrow set-back strip at the far left
      W(a0, a1, 0.35, 1.75, y + w0, y + w1, 1, tono(i, 9));
      W([0.6, 11.6], a0, 1.4, 3.2, y + w0, y + w1, 1, GL);
    }
  }

  // ---------- BACK FACADE ----------
  const back = [
    [4.0, 5.6, 13], [6.7, 8.5, 13], [9.1, 10.8, 13], [12.0, 14.6, 13], [18.2, 19.4, 13],
    [21.4, 24.2, 12], [26.2, 29.0, 12], [31.4, 33.8, 12], [36.0, 38.4, 11]
  ];
  for (let k = 0; k < back.length; k++){
    const c = back[k];
    for (let i = 0; i < c[2]; i++){
      W([43.4, ZB], [3.2, ZB], 43.4 - c[1], 43.4 - c[0], fl(i) + 0.85, fl(i) + 2.35, 2, tono(i, k));
    }
  }

  // ---------- CROWN AND ROOF ----------
  alero(b1, b2, fl(13) + PAR);
  alero([11.4, 2.8], c1, fl(13) + PAR);
  alero(f0, f1, fl(12) + PAR);
  alero([25.3, 8.504], [29.6, 8.587], fl(12) + PAR);
  alero([35.6, 10.328], [38.8, 11.372], fl(11) + PAR);

  // lift and stair penthouse
  const R = fl(13);
  caja(15.9, 20.2, R, R + 3.4, 9.5, 15.0, 'ladrillo', BR);
  caja(15.7, 20.4, R + 3.4, R + 3.6, 9.3, 15.2, 'concreto', 0x7d766f);
  pano('frente', 17.4, 18.4, R + 1.5, R + 3.1, 9.47, 'metal', DARK);
  // chimneys
  caja(12.6, 13.8, R, R + 2.9, 8.0, 9.2, 'ladrillo', BR);
  caja(12.5, 13.9, R + 2.9, R + 3.1, 7.9, 9.3, 'metal', DARK);
  caja(4.2, 5.0, R, R + 2.0, 5.0, 5.8, 'ladrillo', BR);
  caja(4.1, 5.1, R + 2.0, R + 2.2, 4.9, 5.9, 'metal', DARK);
  caja(27.2, 28.8, fl(12), fl(12) + 2.9, 12.0, 13.2, 'ladrillo', BR);
  caja(27.1, 28.9, fl(12) + 2.9, fl(12) + 3.1, 11.9, 13.3, 'metal', DARK);
  // antennas
  caja(17.0, 17.08, R + 3.6, 47.5, 10.5, 10.58, 'metal', 0xb5b5b5);
  caja(18.6, 18.68, R + 3.6, 47.1, 11.2, 11.28, 'metal', 0xb5b5b5);
  caja(18.5, 18.78, 46.2, 47.0, 11.1, 11.38, 'metal', 0xd8d8d6);
  // water tank housing on the right wing
  caja(36.2, 38.6, fl(11), fl(11) + 1.5, 13.8, 16.2, 'concreto', 0x9b938a);
}
