export const medidas = { ancho: 66.9, fondo: 21.5, alto: 45.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa05a43, BRICK2 = 0x8f4e3a, GRIS = 0xa49da0, GRIS2 = 0x8f898c, JUNTA = 0x55525a;
  const VID = 0x3c4f5c, VID2 = 0x4d6570, VID3 = 0x7d9a9c, MARCO = 0x34383b, ROOF = 0x8a8680, VERDE = 0x55663c;
  const F0 = 4.2, H = 3.3, TG = 34.9, RG = 34.0, TB = 41.8, RB = 41.0;
  const X0 = 0.15, XT = 13.6, XR = 61.1, ZF = 6.75, ZB = 21.35, ZM = 11.4;

  // ---------- Brick tower (left) ----------
  const wa = 3.6, wb = 12.4;      // front openings
  const la = 10.2, lb = 17.8;     // left side openings
  const yE = 7.7, yb0 = 31, yb1 = 38.4;
  caja(1.35, XT, 0, RB, ZF + 1.2, ZB, 'ladrillo', BRICK);
  // front shell
  caja(X0, wa, 0, TB, ZF, ZF + 1.2, 'ladrillo', BRICK);
  caja(wb, XT, 0, TB, ZF, ZF + 1.2, 'ladrillo', BRICK);
  caja(wa, wb, yE, yb0, ZF, ZF + 1.2, 'ladrillo', BRICK);
  caja(wa, wb, yb1, TB, ZF, ZF + 1.2, 'ladrillo', BRICK);
  // left shell
  caja(X0, 1.35, 0, TB, ZF + 1.2, la, 'ladrillo', BRICK);
  caja(X0, 1.35, 0, TB, lb, ZB, 'ladrillo', BRICK);
  caja(X0, 1.35, yE, yb0, la, lb, 'ladrillo', BRICK);
  caja(X0, 1.35, yb1, TB, la, lb, 'ladrillo', BRICK);
  // soffits of the recesses
  const sof = (x0, x1, z0, z1, y, c) => cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);
  sof(wa, wb, ZF, ZF + 1.2, yb1, BRICK2);
  sof(wa, wb, ZF, ZF + 1.2, yE, GRIS2);
  sof(X0, 1.35, la, lb, yb1, BRICK2);
  sof(X0, 1.35, la, lb, yE, GRIS2);
  // back parapet
  caja(1.35, XT, RB, TB, ZB - 0.3, ZB, 'ladrillo', BRICK);

  // large double-height recessed windows
  ventana('frente', wa, wb, yb0, yb1, ZF + 1.2, {vidrio: VID2, marco: MARCO, nx: 6, ny: 4, grosor: 0.12});
  ventana('izq', la, lb, yb0, yb1, 1.35, {vidrio: VID2, marco: MARCO, nx: 5, ny: 4, grosor: 0.12});
  caja(wa, wb, yb0, yb0 + 0.6, ZF + 0.45, ZF + 0.85, 'liso', VERDE);
  caja(0.55, 0.95, yb0, yb0 + 0.6, la, lb, 'liso', VERDE);
  baranda('frente', wa, wb, yb0, ZF + 0.2, {alto: 1.0, color: MARCO, cada: 0.6});
  baranda('izq', la, lb, yb0, X0 + 0.2, {alto: 1.0, color: MARCO, cada: 0.6});

  // seven horizontal windows
  for (let k = 1; k <= 7; k++) {
    const f = F0 + H * k;
    ventana('frente', wa, wb, f + 1.0, f + 2.65, ZF, {vidrio: k < 3 ? VID2 : VID, marco: MARCO, nx: 6, grosor: 0.09});
    ventana('izq', la, lb, f + 1.0, f + 2.65, X0, {vidrio: VID, marco: MARCO, nx: 5, grosor: 0.09});
  }

  // double-height shop entrance on the main street
  const zs = ZF + 1.2;
  caja(wa, wa + 0.35, 0, yE, ZF - 0.05, zs, 'concreto', GRIS);
  caja(wa, wb, yE - 0.35, yE, ZF - 0.05, zs, 'concreto', GRIS);
  caja(11.5, XT, 0, yE, ZF - 0.06, zs, 'concreto', GRIS);
  ventana('frente', wa + 0.35, 11.5, 4.5, yE - 0.35, zs, {vidrio: VID2, marco: MARCO, nx: 7, ny: 2});
  caja(wa + 0.35, 11.5, 3.6, 4.4, ZF + 0.1, zs, 'liso', 0xc22a22);
  caja(7.2, 8.6, 3.7, 4.3, ZF + 0.03, ZF + 0.1, 'liso', 0xe2643a);
  ventana('frente', wa + 0.35, 11.5, 0.05, 3.6, zs, {vidrio: 0x27343a, marco: MARCO, nx: 6});
  // side entrance
  ventana('izq', la, lb, 4.4, yE, 1.35, {vidrio: VID2, marco: MARCO, nx: 5, ny: 2});
  ventana('izq', la, lb, 0.05, 4.2, 1.35, {vidrio: 0x2b3a3d, marco: MARCO, nx: 5, ny: 2});
  pano('izq', la, lb, 4.2, 4.4, 1.33, 'liso', GRIS2);

  // logo
  aviso('frente', 2.5, 7.4, 39.5, 41.4, ZF - 0.05, 'Ban', {fondo: BRICK, tinta: 0x2f4a8c});
  aviso('frente', 7.4, 12.3, 39.5, 41.4, ZF - 0.05, '100', {fondo: BRICK, tinta: 0xf0f0ee});

  // ---------- Brick rear slab, oblique front receding to the right ----------
  const zR = 11.2;
  caja(XT, XR, 0, RB, ZM, ZB, 'ladrillo', BRICK);
  const zO = x => ZF + (zR - ZF) * (x - XT) / (XR - XT);
  cuad([XT, 33.8, ZF], [XR, 33.8, zR], [XR, TB, zR], [XT, TB, ZF], 'ladrillo', BRICK);
  cuad([XT, RB, ZF], [XR, RB, zR], [XR, RB, ZM], [XT, RB, ZM], 'concreto', ROOF);
  cuad([XR, 33.8, zR], [XR, 33.8, ZM], [XR, TB, ZM], [XR, TB, zR], 'ladrillo', BRICK);
  techo(XT, XR, ZM, ZB, RB + 0.03, 'concreto', ROOF);
  techo(1.35, XT, ZF + 1.2, ZB - 0.3, RB + 0.03, 'concreto', ROOF);
  caja(XT, XR, RB, TB, ZB - 0.3, ZB, 'ladrillo', BRICK);
  caja(XR - 0.3, XR, RB, TB, ZM, ZB - 0.3, 'ladrillo', BRICK);
  // upper ribbon window beside the tower
  cuad([17, 36.4, zO(17) - 0.05], [27, 36.4, zO(27) - 0.05], [27, 39.2, zO(27) - 0.05], [17, 39.2, zO(17) - 0.05], 'vidrio', VID);
  for (let i = 0; i <= 8; i++) {
    const x = 17 + i * 1.25;
    cuad([x - 0.04, 36.4, zO(x) - 0.09], [x + 0.04, 36.4, zO(x) - 0.09], [x + 0.04, 39.2, zO(x) - 0.09], [x - 0.04, 39.2, zO(x) - 0.09], 'metal', MARCO);
  }

  // ---------- Curved panelled facade ----------
  let pts = [[13.6, 6.35], [23.5, 2.45], [34.9, 0.25], [47.6, 0.45], [XR, 3.75]];
  for (let it = 0; it < 3; it++) {
    const q = [pts[0]];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      if (i > 0) q.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25]);
      if (i < pts.length - 2) q.push([a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
    }
    q.push(pts[pts.length - 1]);
    pts = q;
  }
  const N = 40, BL = 7;
  const acc = [0];
  for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const L = acc[acc.length - 1];
  const nod = [];
  for (let n = 0; n <= N; n++) {
    const s = L * n / N;
    let j = 1;
    while (j < pts.length - 1 && acc[j] < s) j++;
    const t = Math.min(1, (s - acc[j - 1]) / (acc[j] - acc[j - 1]));
    nod.push([pts[j - 1][0] + (pts[j][0] - pts[j - 1][0]) * t, pts[j - 1][1] + (pts[j][1] - pts[j - 1][1]) * t]);
  }
  const nor = nod.map((p, i) => {
    const a = nod[Math.max(0, i - 1)], b = nod[Math.min(N, i + 1)];
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz);
    return [dz / l, -dx / l];
  });
  const P = (i, d, y) => [nod[i][0] + nor[i][0] * d, y, nod[i][1] + nor[i][1] * d];
  const banda = (i, y0, y1, d, m, c) => cuad(P(i, d, y0), P(i + 1, d, y0), P(i + 1, d, y1), P(i, d, y1), m, c);
  const SOL = 3, YB = 4.1;

  for (let i = 0; i < N; i++) {
    const a = nod[i], b = nod[i + 1], zm = Math.max(a[1], b[1]);
    const y0 = i < SOL ? 0 : YB;
    // mass and stone skin
    caja(a[0], b[0], y0, RG, zm + 0.02, ZM, 'concreto', ROOF);
    banda(i, y0, TG, 0, 'liso', (i % 3 === 1) ? 0xa09a9d : GRIS);
    // parapet coping
    cuad(P(i, 0.03, TG), P(i + 1, 0.03, TG), P(i + 1, -0.3, TG), P(i, -0.3, TG), 'liso', GRIS2);
    cuad(P(i, -0.3, RG), P(i + 1, -0.3, RG), P(i + 1, -0.3, TG), P(i, -0.3, TG), 'liso', GRIS2);
    // storeys
    for (let k = 0; k < 9; k++) {
      const f = F0 + H * k, g0 = f + 1.1, g1 = f + 2.85;
      if (i >= BL) {
        const r = (i * 7 + k * 13 + ((i * k) % 5)) % 17;
        const c = k === 8 ? VID3 : (r === 0 ? 0x8fa9ad : (r < 6 ? VID2 : VID));
        banda(i, g0, g1, 0.04, 'vidrio', c);
      } else {
        banda(i, f + 1.95, f + 1.99, 0.06, 'liso', JUNTA);
      }
      banda(i, g0 - 0.03, g0 + 0.03, 0.06, 'liso', JUNTA);
      banda(i, g1 - 0.03, g1 + 0.03, 0.06, 'liso', JUNTA);
      banda(i, f + 0.3, f + 0.34, 0.06, 'liso', JUNTA);
    }
    banda(i, 34.15, 34.19, 0.06, 'liso', JUNTA);
    // recessed ground floor behind the colonnade
    if (i >= SOL) {
      cuad([a[0], YB, a[1]], [b[0], YB, b[1]], [b[0], YB, zm + 3.2], [a[0], YB, zm + 3.2], 'liso', 0x77736f);
      caja(a[0], b[0], 0, YB, zm + 3.05, ZM, 'liso', 0x5b5653);
      caja(a[0], b[0], 0, 0.18, zm + 0.1, zm + 3.05, 'concreto', 0x8d8580);
      caja(a[0], b[0], 0.18, 0.36, zm + 0.45, zm + 3.05, 'concreto', 0x99918b);
      const za = a[1] + 2.95, zb = b[1] + 2.95;
      const w = (y0, y1, d, m, c) => cuad([a[0], y0, za - d], [b[0], y0, zb - d], [b[0], y1, zb - d], [a[0], y1, za - d], m, c);
      if (i >= 37) {
        w(0.3, YB, 0, 'ladrillo', BRICK);
      } else {
        w(0.3, YB, 0, 'vidrio', i % 6 === 4 ? 0x1f2a2c : 0x31443f);
        w(2.75, 2.85, 0.05, 'metal', MARCO);
        w(3.7, YB, 0.05, 'liso', 0x4a4644);
        cuad([a[0] - 0.04, 0.3, za - 0.07], [a[0] + 0.04, 0.3, za - 0.07], [a[0] + 0.04, YB, za - 0.07], [a[0] - 0.04, YB, za - 0.07], 'metal', MARCO);
      }
    } else {
      for (let y = 0.85; y < 4; y += 0.82) banda(i, y, y + 0.04, 0.06, 'liso', JUNTA);
    }
  }
  // return of the solid stone pier into the arcade
  cuad([nod[SOL][0], 0, nod[SOL][1]], [nod[SOL][0], 0, nod[SOL][1] + 1], [nod[SOL][0], YB, nod[SOL][1] + 1], [nod[SOL][0], YB, nod[SOL][1]], 'liso', GRIS);

  // vertical joints / mullions
  for (let i = 0; i <= N; i++) {
    const p = P(i, 0.08, 0), n = nor[i], tx = -n[1] * 0.03, tz = n[0] * 0.03;
    const y0 = i <= SOL ? 0 : YB;
    cuad([p[0] - tx, y0, p[2] - tz], [p[0] + tx, y0, p[2] + tz], [p[0] + tx, TG, p[2] + tz], [p[0] - tx, TG, p[2] - tz], 'liso', JUNTA);
  }

  // round columns
  for (const i of [9, 15, 21, 27, 33, 38]) {
    const c = P(i, -1.15, 0), r = 0.52;
    for (let s = 0; s < 10; s++) {
      const u = s * Math.PI / 5, v = (s + 1) * Math.PI / 5;
      const ax = c[0] + r * Math.cos(u), az = c[2] + r * Math.sin(u);
      const bx = c[0] + r * Math.cos(v), bz = c[2] + r * Math.sin(v);
      cuad([ax, 0.1, az], [bx, 0.1, bz], [bx, YB, bz], [ax, YB, az], 'concreto', 0xa39d9b);
    }
  }

  // ---------- Right side ----------
  const zc = nod[N][1];
  pano('der', zc, ZM, YB, RG, XR + 0.02, 'liso', GRIS);
  caja(XR - 0.3, XR, RG, TG, zc, zR, 'liso', GRIS);
  for (let k = 0; k < 9; k++) {
    const f = F0 + H * k;
    ventana('der', zc + 0.08, 8.6, f + 1.1, f + 2.85, XR + 0.02, {vidrio: k === 8 ? VID3 : VID2, marco: JUNTA, nx: 4});
    pano('der', zc, ZM, f + 0.3, f + 0.34, XR + 0.05, 'liso', JUNTA);
    ventana('der', 13.6, 19, f + 1.1, f + 2.7, XR, {vidrio: VID, marco: MARCO, nx: 4});
  }

  // low rear annex
  caja(XR, 66.3, 0, 3.6, 14, 21.3, 'ladrillo', BRICK2);
  techo(XR, 66.3, 14, 21.3, 3.63, 'concreto', ROOF);
  ventana('frente', 62.2, 65.2, 1.0, 2.8, 14, {vidrio: VID, marco: MARCO, nx: 3});

  // ---------- Back ----------
  for (let k = 0; k < 10; k++) {
    const f = F0 + H * k;
    for (let j = 0; j < 5; j++) {
      const a = 2.6 + j * 11.9;
      ventana('fondo', a, a + 8.6, f + 1.0, f + 2.65, ZB, {vidrio: (j + k) % 4 === 0 ? VID2 : VID, marco: MARCO, nx: 5});
    }
  }
  for (let j = 0; j < 5; j++) {
    const a = 2.6 + j * 11.9;
    ventana('fondo', a, a + 8.6, 0.9, 3.2, ZB, {vidrio: VID, marco: MARCO, nx: 4});
  }

  // ---------- Roof elements ----------
  for (let i = 9; i < 38; i += 4) {
    const p = P(i, -1.1, 0);
    caja(p[0] - 0.8, p[0] + 0.8, RG, 35.2 + (i % 3) * 0.15, p[2] - 0.2, p[2] + 0.5, 'liso', VERDE);
  }
  caja(20, 29, RB, 42.7, 14.5, 19.5, 'ladrillo', BRICK2);
  caja(40, 44, RB, 42.4, 15, 18, 'metal', 0x9a9c9c);
  // antennas
  caja(27.9, 28.05, RB, 45.5, 12.5, 12.65, 'metal', 0x8c8f92);
  caja(28.9, 29.0, RB, 44.4, 12.5, 12.6, 'metal', 0x8c8f92);
  caja(27.9, 29.0, 43.2, 43.3, 12.52, 12.6, 'metal', 0x8c8f92);
  caja(27.8, 28.15, 44.0, 45.4, 12.4, 12.7, 'metal', 0xd5d6d4);
}
