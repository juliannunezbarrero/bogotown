export const medidas = { ancho: 36.6, fondo: 21.3, alto: 41.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 'ladrillo', BR = 0xb0704f, BR2 = 0xa86849, BR3 = 0x9c5f44;
  const GL = 0x7d8b93, GD = 0x3a4146, MK = 0x2e2a28, RAIL = 0x2b2a2a;
  const WOOD = 0x6b3d22, DARK = 0x2a1f1b, CON = 0x9a948a, GREEN = 0x4d6b35;
  const HF = 2.9, B0 = 3.6, N = 12, H = B0 + N * HF;
  const base = k => B0 + k * HF;
  const W = { vidrio: GL, marco: MK };

  // ---------- helpers for oblique parts ----------
  const muro = (p, q, y0, y1, mat, col) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  const en = (p, q, t, d) => {
    // point along p->q displaced d metres outwards (left-hand normal)
    const dx = q[0] - p[0], dz = q[1] - p[1], l = Math.sqrt(dx * dx + dz * dz);
    return [p[0] + dx * t + dz / l * d, p[1] + dz * t - dx / l * d];
  };
  const ventObl = (p, q, t0, t1, y0, y1) => {
    const e = 0.012;
    muro(en(p, q, t0 - e, 0.02), en(p, q, t1 + e, 0.02), y0 - 0.08, y1 + 0.08, 'metal', MK);
    muro(en(p, q, t0, 0.04), en(p, q, t1, 0.04), y0, y1, 'vidrio', GL);
  };
  const barObl = (p, q, y, h, n) => {
    muro(p, q, y + h - 0.05, y + h, 'metal', RAIL);
    for (let i = 0; i <= n; i++) {
      const t = i / n * 0.98;
      muro(en(p, q, t, 0), en(p, q, t + 0.02, 0), y, y + h, 'metal', RAIL);
    }
  };
  const bajo = (x0, x1, z0, z1, y, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], L, col);

  // ---------- massing ----------
  // left oblique wing: tall, almost blank brick walls
  const P1 = [0.5, 5.9], P2 = [6.3, 2.3], P3 = [3.75, 9.2], P4 = [6.3, 9.4];
  const HL = H + 1.5;
  muro(P1, P2, 0, HL, L, BR);
  muro(P3, P1, 0, HL, L, BR2);
  muro(P4, P3, 0, HL, L, BR2);
  muro(P2, P4, H - 0.2, HL, L, BR2);
  cuad([P1[0], HL, P1[1]], [P2[0], HL, P2[1]], [P4[0], HL, P4[1]], [P3[0], HL, P3[1]], 'concreto', CON);

  caja(6.3, 13.4, 0, H, 2.3, 9.4, L, BR);            // window column body
  caja(13.4, 19.3, 0, H, 2.6, 9.4, L, BR);           // balcony column body
  caja(19.3, 27.6, 0, H, 4.6, 12.0, L, BR2);         // recessed centre
  caja(24.8, 27.6, 0, H + 1.6, 2.6, 9.0, L, BR);     // tall blank slab
  caja(27.6, 33.5, 0, H, 3.4, 11.5, L, BR);          // right tower
  caja(33.5, 35.85, 0, base(11) + 1, 3.4, 11.5, L, BR); // lower stepped end
  caja(14.5, 26.9, 0, H - HF, 9.4, 18.0, L, BR2);    // rear wing
  caja(18.5, 26.6, 0, H - HF, 18.0, 19.9, L, BR2);

  // ---------- typical floors ----------
  for (let k = 0; k < N; k++) {
    const b = base(k), top = k === N - 1;

    // small windows of the oblique left face
    ventObl(P1, P2, 0.09, 0.26, b + 0.9, b + 2.3);
    if (!top) ventObl(P3, P1, 0.25, 0.7, b + 0.9, b + 2.3);

    // FRONT, column 1: wide windows between projecting brick bands
    if (!top) {
      caja(6.9, 12.6, b - 0.5, b + 0.75, 1.9, 2.3, L, BR);
      bajo(6.9, 12.6, 1.9, 2.3, b - 0.5, BR3);
      inclinado(6.9, 12.6, b + 0.75, 1.9, b + 0.95, 2.28, L, BR2);
      ventana('frente', 7.2, 11.5, b + 0.95, b + 2.4, 2.28, W);
      ventana('frente', 11.5, 12.4, b + 0.95, b + 2.4, 2.28, W);
    } else {
      caja(6.9, 13.45, b - 0.5, b + 0.6, 1.9, 2.3, L, BR);
      bajo(6.9, 13.45, 1.9, 2.3, b - 0.5, BR3);
      baranda('frente', 6.95, 13.4, b + 0.6, 1.96, { alto: 0.5, color: RAIL, cada: 0.4 });
      ventana('frente', 7.1, 13.1, b + 0.6, b + 2.55, 2.3, { vidrio: GD, marco: MK, nx: 4 });
    }

    // FRONT, column 2: deep balconies with chamfered left end
    const y0 = b - 0.5, y1 = b + 0.5, A = [13.5, 2.6], C = [14.3, 0.8];
    caja(14.3, 19.3, y0, y1, 0.8, 2.6, L, BR);
    bajo(14.3, 19.3, 0.8, 2.6, y0, BR3);
    muro(A, C, y0, y1, L, BR);
    for (const y of [y0, y1])
      cuad([13.5, y, 2.6], [14.3, y, 0.8], [14.3, y, 2.6], [13.9, y, 2.6], L, BR3);
    baranda('frente', 14.3, 19.25, y1, 0.86, { alto: 0.55, color: RAIL, cada: 0.35 });
    barObl(A, C, y1, 0.55, 5);
    barObl([19.24, 0.86], [19.24, 2.6], y1, 0.55, 5);
    ventana('frente', 14.0, 18.3, y1, b + 2.35, 2.6, { vidrio: GD, marco: MK, nx: 3 });
    if (k === 3 || k === 9) caja(14.5, 19.0, y1, y1 + 0.4, 1.0, 1.4, 'liso', GREEN);

    // FRONT, column 3: small pointed balconies in the recess
    const a = [21.3, 4.6], c = [22.2, 2.7], d = [24.8, 3.4];
    muro(a, c, y0, y1, L, BR);
    muro(c, d, y0, y1, L, BR);
    for (const y of [y0, y1])
      cuad([21.3, y, 4.6], [22.2, y, 2.7], [24.8, y, 3.4], [24.8, y, 4.6], L, BR3);
    barObl(a, c, y1, 0.55, 6);
    barObl(c, d, y1, 0.55, 8);
    ventana('frente', 21.6, 24.6, y1, b + 2.35, 4.6, { vidrio: GD, marco: MK, nx: 2 });
    if (k === 2 || k === 6) caja(22.6, 24.5, y1, y1 + 0.45, 3.5, 3.9, 'liso', GREEN);

    // FRONT, right tower: bay window + smaller window, long balconies on some floors
    const xr = top ? 33.4 : 35.6;
    if (k === 5 || k === 7 || k === 9 || top) {
      caja(27.9, xr, y0, y1, 2.55, 3.4, L, BR);
      bajo(27.9, xr, 2.55, 3.4, y0, BR3);
      baranda('frente', 27.95, xr - 0.05, y1, 2.62, { alto: 0.55, color: RAIL, cada: 0.4 });
      ventana('frente', 28.3, 32.4, y1, b + 2.35, 3.4, { vidrio: GD, marco: MK, nx: 3 });
      if (!top) ventana('frente', 33.2, 35.2, y1, b + 2.35, 3.4, W);
    } else {
      caja(27.9, 32.8, y0, b + 0.75, 3.0, 3.4, L, BR);
      bajo(27.9, 32.8, 3.0, 3.4, y0, BR3);
      inclinado(27.9, 32.8, b + 0.75, 3.0, b + 0.95, 3.38, L, BR2);
      ventana('frente', 28.2, 31.7, b + 0.95, b + 2.4, 3.38, W);
      ventana('frente', 31.7, 32.5, b + 0.95, b + 2.4, 3.38, W);
      ventana('frente', 33.2, 35.2, b + 0.95, b + 2.35, 3.4, W);
    }

    if (!top) {
      // RIGHT side: one column of small windows, then blank brick
      ventana('der', 4.2, 5.5, b + 0.95, b + 2.3, 35.85, W);
      // rear of the front bar
      ventana('fondo', 7.6, 11.6, b + 0.95, b + 2.35, 9.4, W);
      ventana('fondo', 29.2, 32.6, b + 0.95, b + 2.35, 11.5, W);
      // rear wing
      ventana('izq', 11.4, 15.8, b + 0.95, b + 2.35, 14.5, W);
      ventana('der', 13.2, 16.6, b + 0.95, b + 2.35, 26.9, W);
      ventana('fondo', 19.3, 22.0, b + 0.95, b + 2.35, 19.9, W);
      ventana('fondo', 23.2, 25.9, b + 0.95, b + 2.35, 19.9, W);
    }
  }

  // ---------- ground floor ----------
  // lobby glazing with planter
  ventana('frente', 6.8, 12.5, 0.85, 3.0, 2.3, { vidrio: 0x23282b, marco: WOOD, nx: 3 });
  caja(6.8, 12.6, 0, 0.5, 1.9, 2.3, L, BR2);
  caja(6.9, 12.5, 0.5, 0.8, 1.97, 2.22, 'liso', GREEN);
  // steps and wooden lattice door
  caja(13.5, 17.5, 0, 0.2, 1.0, 2.6, L, BR3);
  caja(13.5, 17.5, 0.2, 0.4, 1.4, 2.6, L, BR3);
  caja(13.5, 17.5, 0.4, 0.6, 1.8, 2.6, L, BR3);
  pano('frente', 13.6, 16.0, 0.6, 3.05, 2.57, 'liso', WOOD);
  rejilla(13.7, 15.9, 0.75, 2.95, 6, 6, (a0, a1, y0, y1) =>
    pano('frente', a0, a1, y0, y1, 2.55, 'vidrio', 0x3d2a1e), { margenX: 0.06, margenY: 0.06 });
  pano('frente', 16.1, 17.4, 0.6, 3.0, 2.57, 'vidrio', DARK);
  // entrance pier with street number
  caja(17.7, 19.3, 0, B0 - 0.5, 1.0, 2.6, L, BR);
  aviso('frente', 17.95, 19.05, 2.45, 2.8, 0.97, '92-35', { fondo: BR, tinta: 0x3a2a22 });
  // recess: service door and low planter
  pano('frente', 19.6, 21.0, 0, 2.6, 4.57, 'vidrio', DARK);
  pano('frente', 21.8, 23.2, 0, 2.5, 4.57, 'liso', DARK);
  caja(23.3, 24.8, 0, 0.9, 3.3, 4.6, L, BR2);
  caja(23.4, 24.7, 0.9, 1.3, 3.4, 4.5, 'liso', GREEN);
  // garage under the right tower, with planted ledge
  pano('frente', 28.3, 32.4, 0, 2.3, 3.37, 'liso', DARK);
  for (let i = 0; i <= 12; i++)
    pano('frente', 28.3 + i * 0.335, 28.36 + i * 0.335, 0, 2.3, 3.35, 'liso', WOOD);
  caja(27.7, 35.8, 2.35, 2.8, 2.9, 3.4, L, BR2);
  bajo(27.7, 35.8, 2.9, 3.4, 2.35, BR3);
  caja(27.8, 35.7, 2.8, 3.08, 2.95, 3.38, 'liso', GREEN);
  caja(32.6, 35.8, 0, 1.1, 2.7, 3.4, L, BR2);
  // side and rear doors
  pano('der', 4.0, 6.8, 0, 2.5, 35.88, 'liso', DARK);
  pano('fondo', 21.0, 24.0, 0, 2.5, 19.93, 'liso', DARK);
  ventana('izq', 11.4, 15.8, 1.0, 2.6, 14.5, W);

  // ---------- crown and roof ----------
  // dark metal eaves over the penthouse terraces
  const alero = (x0, x1, z0, z1) => {
    caja(x0, x1, H - 0.2, H + 0.12, z0, z1, 'metal', 0x3a3735);
    cuad([x0, H - 0.2, z0], [x1, H - 0.2, z0], [x1, H - 0.2, z1], [x0, H - 0.2, z1], 'liso', BR3);
  };
  alero(6.9, 13.5, 1.95, 2.9);
  alero(13.5, 19.3, 1.0, 2.9);
  alero(27.7, 33.4, 2.65, 3.7);
  alero(21.4, 24.8, 3.5, 4.8);

  // gravel roofs
  techo(6.3, 19.3, 2.9, 9.4, H + 0.03, 'concreto', CON);
  techo(19.3, 27.6, 4.8, 12.0, H + 0.03, 'concreto', CON);
  techo(27.6, 33.5, 3.7, 11.5, H + 0.03, 'concreto', CON);
  techo(14.5, 26.9, 12.0, 18.0, H - HF + 0.03, 'concreto', CON);

  // parapets
  caja(6.3, 19.3, H, H + 0.8, 2.9, 3.1, L, BR);
  caja(6.3, 14.5, H, H + 0.8, 9.2, 9.4, L, BR2);
  caja(19.1, 19.3, H, H + 0.8, 3.1, 4.8, L, BR);
  caja(19.3, 24.8, H, H + 0.8, 4.8, 5.0, L, BR);
  caja(14.5, 14.7, H, H + 0.8, 9.2, 9.4, L, BR2);
  caja(19.3, 27.6, H, H + 0.8, 11.8, 12.0, L, BR2);
  caja(27.6, 33.5, H, H + 0.8, 3.7, 3.9, L, BR);
  caja(27.6, 33.5, H, H + 0.8, 11.3, 11.5, L, BR2);
  caja(33.3, 33.5, H, H + 0.8, 3.9, 11.3, L, BR);
  const R = H - HF;
  caja(14.5, 14.7, R, R + 0.9, 9.4, 18.0, L, BR2);
  caja(26.7, 26.9, R, R + 0.9, 12.0, 18.0, L, BR2);
  caja(14.5, 18.5, R, R + 0.9, 17.8, 18.0, L, BR2);
  caja(18.5, 26.6, R, R + 0.9, 19.7, 19.9, L, BR2);
  caja(18.5, 18.7, R, R + 0.9, 18.0, 19.7, L, BR2);
  caja(26.4, 26.6, R, R + 0.9, 18.0, 19.7, L, BR2);

  // lift and machine rooms
  caja(18.0, 23.5, H, H + 2.8, 6.2, 9.4, L, BR2);
  techo(18.0, 23.5, 6.2, 9.4, H + 2.83, 'concreto', CON);
  ventana('frente', 19.2, 20.2, H + 1.3, H + 2.1, 6.2, { vidrio: GD, marco: MK });
  caja(9.0, 11.5, H, H + 1.7, 5.5, 8.0, L, BR2);
}
