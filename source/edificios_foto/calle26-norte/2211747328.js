export const medidas = { ancho: 35.4, fondo: 78.1, alto: 60.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const H = 59.5, ZB = 11.9, XL = 1.4, XR = 34, W = XR - XL;
  const GX0 = 3.9, GX1 = 31.5, GT = 57.7, CAN = 11;
  const PISO = 3.5, Y0 = 10.9, N = 13;
  const HB = 56.5;
  const CON = 0x9d9b99, CON2 = 0xaaa8a5, JUNTA = 0x858381;
  const BANDA = 0x24262e, LEDGE = 0x15161b, VID = 0x46546a, VOSC = 0x222a35;
  const MARCO = 0x1b1e24, METAL = 0x8d9298;

  // Leaning glass plane: top-left, top-right and bottom-right corners of the facade
  const zf = (x, y) => ZB - ZB * ((x - XL) / W + y / H - 1);
  const diag = (y) => XL + W * (1 - y / H);
  const P = (x, y, off) => [x, y, zf(x, y) - (off || 0)];

  // ---------- FRONT BLOCK: solid massing ----------
  caja(XL, XR, CAN, H, 12, 20.2, 'concreto', CON);
  caja(XL, 20, 0, CAN, 12, 20.2, 'concreto', CON);
  caja(20, GX1, 0, CAN, 17, 20.2, 'liso', 0x3a3b40);
  caja(GX1, XR, 0, CAN, ZB, 20.2, 'concreto', CON);
  caja(XL, GX0, 0, H, ZB, 12.05, 'concreto', CON);
  // recess lining
  cuad([20, 10.95, 11.9], [GX1, 10.95, 11.9], [GX1, 10.95, 17], [20, 10.95, 17], 'liso', 0x25262b);
  pano('der', 12, 17, 0, CAN, 20.02, 'liso', 0x2b2d33);

  // right side of the leaning wedge and its roof
  cuad([XR, H, ZB], [XR, 0, ZB], [XR, H / 2, ZB / 2], [XR, H, 0], 'concreto', CON2);
  cuad([XR, H, 12.05], [XL, H, 12.05], [XL, H, ZB], [XR, H, 0], 'concreto', 0x8a8987);

  // concrete frame lying on the leaning plane
  const yk = H * (1 - (GX0 - XL) / W);
  const xm = (XL + GX0) / 2;
  cuad(P(GX0, H), P(XL, H), P(xm, (H + yk) / 2), P(GX0, yk), 'concreto', CON);
  cuad(P(GX0, H), P(XR, H), P(XR, GT), P(GX0, GT), 'concreto', CON);
  const yr = H * (1 - (GX1 - XL) / W);
  cuad(P(GX1, GT), P(XR, GT), P(XR, 0), P(GX1, yr), 'concreto', CON);
  cuad([GX1, CAN, ZB], [GX1, yr, ZB], P(GX1, (yr + CAN) / 2), P(GX1, CAN), 'concreto', CON);

  // ---------- LEANING CURTAIN WALL ----------
  const cortes = [CAN];
  for (let k = 0; k < N; k++) {
    const y = Y0 + PISO * k;
    if (k > 0) cortes.push(y);
    cortes.push(y + 1.7);
  }
  cortes.push(yk, 56.4, GT);
  cortes.sort((a, b) => a - b);
  for (let i = 0; i < cortes.length - 1; i++) {
    const a = cortes[i], b = cortes[i + 1];
    if (b - a < 0.02) continue;
    const xa = Math.max(GX0, diag(a)), xb = Math.max(GX0, diag(b));
    cuad(P(xb, b), P(GX1, b), P(GX1, a), P(xa, a), 'vidrio', i % 2 ? 0x46505e : 0x3f4957);
    if (i > 0) {
      cuad(P(xa, a + 0.035, 0.05), P(GX1, a + 0.035, 0.05), P(GX1, a - 0.035, 0.05), P(xa, a - 0.035, 0.05), 'metal', 0x20242b);
    }
  }
  const NC = 23, dx = (GX1 - GX0) / NC;
  for (let i = 0; i <= NC; i++) {
    const x = GX0 + dx * i;
    const yb = Math.max(CAN, H * (1 - (x - XL) / W));
    if (GT - yb < 0.3) continue;
    const xa = Math.max(GX0, x - 0.03), xb = Math.min(GX1, x + 0.03);
    cuad(P(xa, GT, 0.05), P(xb, GT, 0.05), P(xb, yb, 0.05), P(xa, yb, 0.05), 'metal', 0x20242b);
  }
  // dark edge along the diagonal fold
  cuad(P(GX0, yk, 0.06), P(GX0 + 0.16, yk, 0.06), P(diag(CAN) + 0.16, CAN, 0.06), P(diag(CAN), CAN, 0.06), 'metal', 0x181a20);
  // opened awning windows [floor, columns]
  const abiertas = [
    [11, [15]], [10, [8, 20]], [9, [4, 6, 8, 12, 14, 16, 18, 20]],
    [8, [7, 9, 13, 18]], [7, [7, 13, 19, 21]], [6, [11, 13, 17, 21]],
    [5, [13, 20]], [4, [14, 18]], [3, [17]], [2, [19]]
  ];
  for (const [k, cols] of abiertas) {
    const y = Y0 + PISO * k + 2.2;
    for (const c of cols) {
      const x0 = GX0 + dx * c + 0.05, x1 = x0 + dx - 0.1;
      if (x0 < diag(y) + 0.3) continue;
      cuad(P(x0, y + 0.6, 0.06), P(x1, y + 0.6, 0.06), P(x1, y, 0.3), P(x0, y, 0.3), 'vidrio', 0x14171d);
      cuad(P(x0, y, 0.3), P(x1, y, 0.3), P(x1, y, 0.0), P(x0, y, 0.0), 'liso', 0x0d0f13);
    }
  }

  // ---------- VERTICAL BANDED FACET ----------
  for (let k = 0; k < N; k++) {
    const y = Y0 + PISO * k;
    const xe = diag(y);
    caja(GX0, xe, y, y + 1.7, 11.55, 12.05, 'liso', BANDA);
    caja(GX0, xe + 0.05, y - 0.12, y + 0.06, 11.4, 12.05, 'metal', LEDGE);
    const xv = diag(y + 1.7);
    if (xv - GX0 > 0.8) {
      ventana('frente', GX0, xv, y + 1.7, y + PISO - 0.12, 11.95,
        {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: Math.max(1, Math.round((xv - GX0) / 1.2)), ny: 1});
      pano('frente', GX0, xv, y + 2.12, y + 2.17, 11.88, 'metal', MARCO);
    }
  }

  // ---------- GLASS BASE ----------
  ventana('frente', GX0, 20, 6.9, 10.75, 11.95, {vidrio: VOSC, marco: MARCO, nx: 13, ny: 2});
  ventana('frente', GX0, 20, 3.4, 6.75, 11.95, {vidrio: VOSC, marco: MARCO, nx: 13, ny: 1});
  ventana('frente', GX0, 20, 0.12, 3.2, 11.95, {vidrio: 0x2f3a45, marco: 0x5b6067, nx: 13, ny: 1});
  caja(GX0, 20, 3.2, 3.4, 11.65, 12.05, 'metal', 0x7b8087);
  caja(GX0, 20, 6.75, 6.9, 11.7, 12.05, 'metal', 0x3a3d44);
  caja(GX0, 20, 0, 0.12, 11.8, 12.05, 'concreto', 0x6d6c6a);
  // double entrance doors on the glazed base
  for (const x of [9.2, 15.4]) {
    ventana('frente', x, x + 2.4, 0.05, 2.6, 11.85, {vidrio: 0x36444f, marco: 0x9aa0a6, nx: 2, ny: 1});
  }

  // ---------- MAIN ENTRANCE: recess, column and canopy ----------
  ventana('frente', 20.2, 31.3, 4.0, 10.7, 16.97, {vidrio: 0x1d232c, marco: MARCO, nx: 8, ny: 3});
  ventana('frente', 20.2, 31.3, 0.05, 3.8, 16.97, {vidrio: 0x34414c, marco: 0x6b7077, nx: 8, ny: 1});
  ventana('frente', 25.8, 29.4, 0.03, 2.7, 16.88, {vidrio: 0x4a5a64, marco: 0xa2a7ac, nx: 4, ny: 1});
  caja(20.2, 31.3, 3.8, 4.0, 16.5, 17.02, 'metal', 0x4a4d54);
  caja(22.4, 24.9, 0, 10.3, 10.6, 13.2, 'concreto', CON2);
  {
    const a = [20, 12.2], b = [24, 4.6], c = [33.9, 0.6], d = [33.9, 12.2];
    const y0 = 10.15, y1 = 11.05;
    const v = (q, y) => [q[0], y, q[1]];
    cuad(v(a, y1), v(b, y1), v(c, y1), v(d, y1), 'metal', 0x6f747b);
    cuad(v(a, y0), v(b, y0), v(c, y0), v(d, y0), 'metal', 0x2c2e35);
    cuad(v(a, y0), v(b, y0), v(b, y1), v(a, y1), 'metal', 0x4a4e56);
    cuad(v(b, y0), v(c, y0), v(c, y1), v(b, y1), 'metal', 0x858b93);
    cuad(v(c, y0), v(d, y0), v(d, y1), v(c, y1), 'metal', 0x858b93);
    // soffit joints
    for (let i = 1; i < 6; i++) {
      const x = 24 + i * 1.65;
      const z = 4.6 - (x - 24) * 4 / 9.9 + 0.1;
      cuad([x - 0.04, y0 - 0.02, z], [x + 0.04, y0 - 0.02, z], [x + 0.04, y0 - 0.02, 11.9], [x - 0.04, y0 - 0.02, 11.9], 'liso', 0x15161a);
    }
  }

  // ---------- STONE JOINTS AND SIDE SLOTS OF THE FRONT BLOCK ----------
  for (let y = 1.75; y < H - 0.5; y += 1.75) {
    pano('izq', ZB, 20.1, y, y + 0.035, XL - 0.015, 'liso', JUNTA);
    pano('der', zf(XR, y) + 0.05, 20.2, y, y + 0.035, XR + 0.015, 'liso', JUNTA);
    pano('frente', XL, GX0, y, y + 0.035, ZB - 0.015, 'liso', JUNTA);
    if (y > CAN + 0.5 && y < GT) {
      cuad(P(GX1, y + 0.035, 0.02), P(XR, y + 0.035, 0.02), P(XR, y, 0.02), P(GX1, y, 0.02), 'liso', JUNTA);
    }
  }
  for (let k = 0; k < N; k++) {
    const y = Y0 + PISO * k + 1.9;
    ventana('izq', 14.6, 18.3, y, y + 1.0, XL - 0.01, {vidrio: 0x1b2028, marco: 0x33363c, nx: 3, ny: 1});
    caja(XL - 0.16, XL + 0.02, y + 1.0, y + 1.1, 14.5, 18.4, 'liso', 0x55555a);
    ventana('der', 15.2, 18.9, y, y + 1.0, XR + 0.01, {vidrio: 0x1b2028, marco: 0x33363c, nx: 3, ny: 1});
    caja(XR - 0.02, XR + 0.16, y + 1.0, y + 1.1, 15.1, 19.0, 'liso', 0x55555a);
  }

  // ---------- LOGO ON THE RIGHT SIDE ----------
  {
    const cz = 7.8, cy = 54.3, px = XR + 0.06;
    const seg = 16;
    const pt = (r, i, oz) => {
      const t = i / seg * Math.PI * 2;
      return [px, cy + r * Math.sin(t), cz + (oz || 0) + r * Math.cos(t)];
    };
    for (let i = 0; i < seg; i++) {
      cuad(pt(2.0, i), pt(2.0, i + 1), pt(1.55, i + 1, 0.12), pt(1.55, i, 0.12), 'liso', i > 3 && i < 12 ? 0x4b4d55 : 0x8b8d94);
    }
    const r = 1.05;
    for (let i = 0; i < 8; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 8, b = a + Math.PI / 8;
      if (i === 0 || i === 7) {
        const s = i === 0 ? b : a, e = i === 0 ? -1 : 1;
        cuad([px, cy + r * Math.sin(s), cz - r * Math.cos(s)], [px, cy + r * Math.sin(s), cz + r * Math.cos(s)],
          [px, cy + e * r, cz + 0.05], [px, cy + e * r, cz - 0.05], 'liso', 0xa5464a);
      } else {
        cuad([px, cy + r * Math.sin(a), cz - r * Math.cos(a)], [px, cy + r * Math.sin(a), cz + r * Math.cos(a)],
          [px, cy + r * Math.sin(b), cz + r * Math.cos(b)], [px, cy + r * Math.sin(b), cz - r * Math.cos(b)], 'liso', 0xa5464a);
      }
    }
    aviso('der', 3.4, 12.6, 50.3, 51.9, XR + 0.05, 'CONTRALORÍA', {fondo: CON2, tinta: 0x26272c});
    aviso('der', 3.6, 12.4, 49.4, 50.2, XR + 0.05, 'GENERAL DE LA REPÚBLICA', {fondo: CON2, tinta: 0x26272c});
  }

  // ---------- REAR BODY WITH HORIZONTAL LOUVRES ----------
  const BX0 = 0.55, BX1 = 34.85, BZ0 = 20.2, BZ1 = 68.7;
  caja(BX0, BX1, 0, 7.2, BZ0, BZ1, 'concreto', CON2);
  caja(BX0, BX1, 7.2, HB, BZ0, BZ1, 'liso', 0x2b2e35);
  for (const s of [0, 1]) {
    const cara = s ? 'der' : 'izq';
    const wall = s ? BX1 : BX0;
    const out = s ? 1 : -1;
    const box = (d, y0, y1, z0, z1, mat, col) => {
      if (s) caja(wall - 0.02, wall + d, y0, y1, z0, z1, mat, col);
      else caja(wall - d, wall + 0.02, y0, y1, z0, z1, mat, col);
    };
    for (let k = 0; k < 14; k++) {
      const y = 7.4 + PISO * k;
      pano(cara, BZ0 + 0.1, BZ1 - 0.1, y + 0.9, y + 3.2, wall + out * 0.04, 'vidrio', 0x3a4656);
      box(0.42, y, y + 0.16, BZ0 + 0.1, BZ1 - 0.1, 'metal', 0x3b3f47);
      box(0.36, y + 1.15, y + 1.25, BZ0 + 0.1, BZ1 - 0.1, 'metal', 0x4a4e57);
      box(0.36, y + 2.3, y + 2.4, BZ0 + 0.1, BZ1 - 0.1, 'metal', 0x4a4e57);
    }
    for (let i = 0; i <= 20; i++) {
      const z = BZ0 + 0.12 + i * (BZ1 - BZ0 - 0.34) / 20;
      box(i % 5 === 0 ? 0.38 : 0.12, 7.2, HB, z, z + 0.1, 'metal', 0x30333a);
    }
    rejilla(BZ0 + 1, BZ1 - 1, 0.6, 7.0, 9, 2, (a0, a1, y0, y1) => {
      ventana(cara, a0, a1, y0, y1, wall + out * 0.01, {vidrio: 0x2b3540, marco: 0x4a4d53, nx: 3, ny: 1});
    }, {margenX: 0.8, margenY: 0.6});
  }

  // ---------- BACK BLOCK WITH CHAMFERED CORNERS ----------
  caja(1.3, 33.9, 0, HB, BZ1, 76.5, 'concreto', CON);
  caja(4.5, 30.7, 0, HB, 76.5, 78.0, 'concreto', CON);
  cuad([1.3, 0, 76.5], [4.5, 0, 78], [4.5, HB, 78], [1.3, HB, 76.5], 'concreto', CON);
  cuad([33.9, 0, 76.5], [30.7, 0, 78], [30.7, HB, 78], [33.9, HB, 76.5], 'concreto', CON);
  cuad([4.5, HB, 76.5], [1.3, HB, 76.5], [2.9, HB, 77.25], [4.5, HB, 78], 'concreto', 0x8a8987);
  cuad([30.7, HB, 76.5], [33.9, HB, 76.5], [32.3, HB, 77.25], [30.7, HB, 78], 'concreto', 0x8a8987);
  for (let k = 0; k < 14; k++) {
    const y = 7.4 + PISO * k;
    ventana('fondo', 6, 29.2, y + 1.0, y + 2.9, 78.0, {vidrio: 0x3a4656, marco: MARCO, nx: 16, ny: 1});
    ventana('izq', 70.6, 74.4, y + 1.4, y + 2.4, 1.29, {vidrio: 0x1b2028, marco: 0x33363c, nx: 3, ny: 1});
    ventana('der', 70.6, 74.4, y + 1.4, y + 2.4, 33.91, {vidrio: 0x1b2028, marco: 0x33363c, nx: 3, ny: 1});
  }
  rejilla(6, 29.2, 0.1, 6.6, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 78.0, {vidrio: 0x2b3540, marco: 0x4a4d53, nx: 2, ny: 2});
  }, {margenX: 0.4, margenY: 0.1});

  // ---------- ROOF ----------
  techo(XL + 0.6, XR - 0.6, 12.4, 19.7, H + 0.02, 'liso', 0x77777a);
  techo(BX0 + 0.5, BX1 - 0.5, BZ0 + 0.5, 77, HB + 0.02 - 0.0, 'liso', 0x747477);
  // rear parapets
  caja(BX0, BX0 + 0.25, HB, HB + 0.7, BZ0, BZ1, 'liso', 0x3b3f47);
  caja(BX1 - 0.25, BX1, HB, HB + 0.7, BZ0, BZ1, 'liso', 0x3b3f47);
  caja(4.5, 30.7, HB, HB + 0.7, 77.7, 78.0, 'concreto', CON);
  // machine room, stair head and equipment
  caja(10, 25, HB, HB + 3.2, 28, 44, 'concreto', 0x8f8e8c);
  caja(12, 20, HB, HB + 2.4, 54, 62, 'liso', 0x7c7f84);
  for (let i = 0; i < 4; i++) {
    caja(11 + i * 3.4, 13.4 + i * 3.4, HB, HB + 1.5, 47, 49.6, 'metal', 0xa0a4a8);
  }
  for (let i = 0; i < 5; i++) {
    pano('frente', 11 + i * 2.7, 13 + i * 2.7, HB + 0.8, HB + 2.6, 27.97, 'metal', 0x5c6066);
  }
  // perimeter rail along the oblique front edge
  {
    const xa = 1.65, xb = 33.8;
    const zr = (x) => 11.9 * (1 - (x - XL) / W) + 0.25;
    const NP = 18;
    for (let i = 0; i <= NP; i++) {
      const x = xa + (xb - xa) * i / NP, z = zr(x);
      caja(x - 0.03, x + 0.03, H, H + 1.1, z - 0.03, z + 0.03, 'metal', METAL);
    }
    for (const h of [0.55, 1.05]) {
      cuad([xa, H + h, zr(xa)], [xb, H + h, zr(xb)], [xb, H + h + 0.08, zr(xb)], [xa, H + h + 0.08, zr(xa)], 'metal', METAL);
    }
    baranda('izq', 12.2, 20, H, 1.65, {alto: 1.1, color: METAL, cada: 1.8});
    baranda('der', 0.6, 20, H, 33.8, {alto: 1.1, color: METAL, cada: 1.8});
    baranda('fondo', 1.65, 33.8, H, 20, {alto: 1.1, color: METAL, cada: 1.8});
  }
}
