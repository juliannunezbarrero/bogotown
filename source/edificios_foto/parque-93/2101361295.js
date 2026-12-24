export const medidas = { ancho: 16, fondo: 29.7, alto: 17.9 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const B = 0xb07a5e, B2 = 0x96624a, B3 = 0xa56f55, W = 0xd6d4cb, DK = 0x2a2523;
  const FR = 0x4a3a30, GL = 0x9fb0b5, GD = 0x3d484c, GREEN = 0x4d6b38, ROOF = 0x8a8580;
  const XL = 0.1, XR = 15.7, ZB = 29.4, H0 = 3.3, H = 16.3, HR = 15.8;
  const P = 2.7; // storey pitch
  // horizontal underside, visible from below
  const bajo = (x0, x1, z0, z1, y, m, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], m, c);

  // ---------- GROUND FLOOR ----------
  caja(XL, XR, 0, H0, 4.5, ZB, 'ladrillo', B3);
  caja(XL, 2.1, 0, H0, 1.2, 4.5, 'ladrillo', B);
  caja(5.2, 7.1, 0, H0, 0.05, 4.5, 'ladrillo', B);
  caja(13.6, XR, 0, H0, 1.2, 4.5, 'ladrillo', B);
  caja(12.0, 13.6, 0, H0, 2.6, 4.5, 'ladrillo', B3);
  // soffits of the stepped overhang
  bajo(5.7, 12.5, 0, 4.5, H0, 'concreto', 0x8b7568);
  bajo(1.75, 5.7, 0.6, 4.5, H0, 'concreto', 0x8b7568);
  bajo(XL, 1.75, 1.2, 4.5, H0, 'concreto', 0x8b7568);
  bajo(12.5, XR, 0.75, 4.5, H0, 'concreto', 0x8b7568);

  // left grilled opening and its rounded planter
  pano('frente', 2.1, 5.2, 0, H0, 4.47, 'liso', DK);
  ventana('frente', 2.3, 5.0, 0.9, 3.1, 4.44, {vidrio: GD, marco: DK, nx: 3});
  caja(2.1, 5.2, 0, 0.75, 1.3, 4.5, 'ladrillo', B3);
  baranda('frente', 3.1, 5.2, 0.75, 2.2, {alto: 2.5, color: 0x1e1c1b, cada: 0.16});
  {
    const n = 10, cx = 3.65, r = 1.5, z0 = 1.3, d = 1.1;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      const xa = cx - r * Math.cos(a), za = z0 - d * Math.sin(a);
      const xb = cx - r * Math.cos(b), zb = z0 - d * Math.sin(b);
      cuad([xa, 0, za], [xb, 0, zb], [xb, 0.7, zb], [xa, 0.7, za], 'ladrillo', B2);
      cuad([xa, 0.7, za], [xb, 0.7, zb], [cx, 0.7, z0], [cx, 0.7, z0], 'concreto', 0xa79a80);
    }
  }

  // entrance: steps, dark recessed lobby
  for (let i = 0; i < 5; i++)
    caja(7.1, 10.9, 0, 0.17 * (i + 1), -1.0 + i * 0.38, 4.5, 'ladrillo', i % 2 ? B2 : B3);
  caja(10.9, 12.0, 0, 0.85, 1.0, 4.5, 'ladrillo', B3);
  pano('frente', 7.1, 12.0, 0.85, H0, 4.47, 'liso', DK);
  ventana('frente', 7.3, 11.8, 0.87, 3.1, 4.44, {vidrio: 0x2f393c, marco: 0x1f1b19, nx: 5});
  // planter right of the steps
  caja(10.9, 13.75, 0, 0.95, -0.3, 1.3, 'ladrillo', B);
  caja(10.85, 13.8, 0.95, 1.03, -0.35, 1.3, 'ladrillo', B2);
  caja(11.05, 13.6, 1.03, 1.5, -0.15, 1.1, 'liso', GREEN);
  caja(11.5, 13.1, 1.5, 1.68, 0.05, 0.9, 'liso', 0x5b7a42);
  // address lettering
  aviso('frente', 5.4, 6.95, 2.55, 2.85, 0.03, 'CALLE 93A', {fondo: B, tinta: 0x2b1d18});
  aviso('frente', 5.5, 6.85, 2.22, 2.52, 0.03, 'No 9A-38', {fondo: B, tinta: 0x2b1d18});

  // ---------- MAIN MASSING ----------
  caja(XL, 12.5, H0, HR, 1.2, 11.5, 'ladrillo', B);
  caja(12.5, XR, H0, HR, 2.6, 11.5, 'ladrillo', B);
  caja(1.4, 14.4, H0, HR, 11.5, 20, 'ladrillo', B3);
  caja(XL, XR, H0, HR, 20, ZB, 'ladrillo', B);

  // ---------- CENTRE BAY (most forward) ----------
  const cx0 = 7.2, cx1 = 10.6;
  caja(5.7, 12.5, H0, H, 0.25, 1.4, 'ladrillo', B);
  caja(5.7, cx0, H0, H, 0, 0.25, 'ladrillo', B);
  caja(cx1, 12.5, H0, H, 0, 0.25, 'ladrillo', B);
  caja(cx0, cx1, H0, 4.6, 0, 0.25, 'ladrillo', B);
  for (let i = 0; i < 4; i++) {
    const s = 4.6 + P * i, h = i === 3 ? 14.55 : s + 1.95;
    ventana('frente', cx0, cx1, s, h, 0.2, {vidrio: i === 1 ? 0x8d9696 : GL, marco: FR, nx: i === 3 ? 4 : 2});
    pano('frente', cx0, cx1, s, h, 0.24, 'vidrio', GL);
    if (i < 3) {
      caja(cx0, cx1, h, s + P, 0.05, 0.25, 'concreto', W);
      caja(cx0, cx1, h, h + 0.05, 0.02, 0.25, 'concreto', 0x98958b);
    }
  }
  // arched head
  {
    const n = 16, c = (cx0 + cx1) / 2, r = (cx1 - cx0) / 2, y0 = 14.55, e = 0.95;
    const pt = (i, k) => {
      const a = Math.PI * i / n;
      return [c - (r + k) * Math.cos(a), y0 + (e + k) * Math.sin(a)];
    };
    for (let i = 0; i < n; i++) {
      const a = pt(i, 0), b = pt(i + 1, 0), a2 = pt(i, 0.24), b2 = pt(i + 1, 0.24);
      cuad([a[0], y0, 0.2], [b[0], y0, 0.2], [b[0], b[1], 0.2], [a[0], a[1], 0.2], 'vidrio', 0x59666b);
      cuad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], H, 0], [a[0], H, 0], 'ladrillo', B);
      cuad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], 0.25], [a[0], a[1], 0.25], 'ladrillo', B2);
      cuad([a[0], a[1], -0.015], [b[0], b[1], -0.015], [b2[0], b2[1], -0.015], [a2[0], a2[1], -0.015], 'ladrillo', B2);
    }
    techo(cx0, cx1, 0, 0.25, H, 'ladrillo', B2);
    caja(cx0, cx1, y0 - 0.05, y0 + 0.05, 0.1, 0.25, 'metal', FR);
  }

  // ---------- LEFT BAY with wrap-around corner windows ----------
  {
    const x0 = 1.75, x1 = 5.7, z0 = 0.6;
    let y = H0;
    for (let i = 0; i < 4; i++) {
      const s = 4.95 + P * i, h = s + 1.65;
      caja(x0, x1, y, s, z0, 1.2, 'ladrillo', B);
      caja(x0 - 0.03, x1, s - 0.09, s, z0 - 0.03, 1.2, 'ladrillo', B2);
      caja(x0 + 0.12, x1, s, h, z0 + 0.14, 1.2, 'liso', DK);
      ventana('frente', x0 + 0.12, 5.05, s, h, z0 + 0.13, {vidrio: GL, marco: FR});
      ventana('frente', 5.05, x1 - 0.03, s, h, z0 + 0.13, {vidrio: 0x4b4640, marco: FR, ny: 8, grosor: 0.05});
      ventana('izq', z0 + 0.14, 1.2, s, h, x0 + 0.11, {vidrio: GD, marco: FR, grosor: 0.05});
      bajo(x0, x1, z0, 1.2, h, 'ladrillo', B2);
      y = h;
    }
    caja(x0, x1, y, H, z0, 1.4, 'ladrillo', B);
  }

  // ---------- RIGHT BAY with recessed balconies ----------
  {
    const x0 = 12.5, x1 = 15.05;
    caja(x1, XR, H0, H, 1.2, 2.6, 'ladrillo', B);
    let y = H0;
    for (let i = 0; i < 4; i++) {
      const s = 4.7 + P * i, h = s + 1.85;
      caja(x0, x1, y, s, 0.75, 2.6, 'ladrillo', B);
      // splayed right end of the parapet
      cuad([x1, y, 0.75], [x1 + 0.35, y, 1.2], [x1 + 0.35, s, 1.2], [x1, s, 0.75], 'ladrillo', B3);
      cuad([x1, s, 0.75], [x1 + 0.35, s, 1.2], [x1, s, 1.2], [x1, s, 1.2], 'ladrillo', B2);
      cuad([x1, y, 0.75], [x1 + 0.35, y, 1.2], [x1, y, 1.2], [x1, y, 1.2], 'ladrillo', B2);
      if (i > 0) bajo(x0, x1, 0.75, 2.6, y, 'ladrillo', B2);
      ventana('frente', x0 + 0.1, x1 - 0.1, s, h - 0.1, 2.57, {vidrio: 0x76858a, marco: FR, nx: 3});
      baranda('frente', x0, x1, s, 0.82, {alto: i === 0 ? 0.65 : 0.5, color: 0x1f1f1f, cada: 0.15});
      if (i !== 2) caja(x0 + 0.2, x0 + 1.3, s, s + 0.28, 0.95, 1.25, 'liso', GREEN);
      else caja(x0 + 0.1, x0 + 0.9, s, s + 0.45, 0.95, 1.35, 'liso', GREEN);
      y = h;
    }
    caja(x0, x1, y, H, 1.2, 2.6, 'ladrillo', B);
    bajo(x0, x1, 1.2, 2.6, y, 'ladrillo', B2);
    // security bars on the first balcony
    baranda('frente', x0, x1, 4.7, 1.25, {alto: 1.85, color: 0x2a2a2a, cada: 0.2});
    caja(13.9, 14.7, 4.7, 5.3, 0.95, 1.2, 'liso', GREEN);
  }

  // soldier course along the bottom of the overhang
  caja(5.7, 12.5, H0, H0 + 0.25, -0.02, 0.1, 'ladrillo', B2);
  caja(1.75, 5.7, H0, H0 + 0.25, 0.58, 0.7, 'ladrillo', B2);
  caja(XL, 1.75, H0, H0 + 0.25, 1.18, 1.3, 'ladrillo', B2);
  caja(12.5, 15.05, H0, H0 + 0.25, 0.73, 0.85, 'ladrillo', B2);

  // ---------- SIDE FACADES ----------
  for (let i = 0; i < 4; i++) {
    const f = 4.0 + P * i;
    // left: small square windows, two together and one apart
    for (const z of [3.9, 5.7, 9.0])
      ventana('izq', z, z + 0.85, f + 0.9, f + 1.95, XL, {vidrio: 0x6f7c80, marco: FR});
    // rear part, inferred
    for (const z of [21.5, 25.2]) {
      ventana('izq', z, z + 1.5, f + 0.8, f + 2.0, XL, {vidrio: 0x6f7c80, marco: FR, nx: 2});
      ventana('der', z, z + 1.5, f + 0.8, f + 2.0, XR, {vidrio: 0x6f7c80, marco: FR, nx: 2});
    }
    // side balconies with white parapets, both sides
    const L = [['izq', XL, 1.4, 1], ['der', XR, 14.4, -1]];
    for (const [cara, xo, xi, s] of L) {
      const a = Math.min(xo, xi), b = Math.max(xo, xi);
      const y0 = i === 0 ? H0 : f - 0.25;
      caja(a, b, y0, f, 11.5, 20, 'concreto', W);
      bajo(a, b, 11.5, 20, y0, 'concreto', 0xb9b6ac);
      const e0 = Math.min(xo, xo + s * 0.15), e1 = Math.max(xo, xo + s * 0.15);
      caja(e0, e1, f, f + 0.65, 11.5, 20, 'concreto', W);
      baranda(cara, 11.5, 20, f + 0.65, xo + s * 0.08, {alto: 0.4, color: 0x222222, cada: 0.3});
      ventana(cara, 11.8, 15.4, f + 0.05, f + 2.2, xi, {vidrio: 0x6b7a7e, marco: FR, nx: 3});
      ventana(cara, 16.1, 19.7, f + 0.05, f + 2.2, xi, {vidrio: 0x6b7a7e, marco: FR, nx: 3});
      caja(a, b, f, f + 2.45, 15.65, 15.85, 'ladrillo', B3);
      const g0 = Math.min(xo + s * 0.2, xo + s * 0.5), g1 = Math.max(xo + s * 0.2, xo + s * 0.5);
      caja(g0, g1, f, f + 0.95, 12.2 + i * 0.4, 14.2 + i * 0.3, 'liso', GREEN);
    }
  }
  // roof slab above the side balconies
  for (const [a, b] of [[XL, 1.4], [14.4, XR]]) {
    caja(a, b, 14.75, HR, 11.5, 20, 'ladrillo', B);
    bajo(a, b, 11.5, 20, 14.75, 'concreto', 0xb9b6ac);
  }
  // right side, ground floor: grilled opening and garage door
  ventana('der', 5.2, 7.8, 0.9, 2.9, XR, {vidrio: 0x2f383b, marco: DK, nx: 8});
  ventana('der', 12.0, 16.5, 0.1, 2.7, XR, {vidrio: 0x262c30, marco: DK, nx: 12});
  ventana('izq', 12.5, 16.5, 0.6, 2.7, XL, {vidrio: 0x3d484c, marco: DK, nx: 6});

  // ---------- BACK (inferred) ----------
  rejilla(1.0, 14.8, 4.0, 4.0 + 4 * P, 4, 4, (a0, a1, y0) => {
    ventana('fondo', a0 + 0.55, a1 - 0.55, y0 + 0.75, y0 + 2.15, ZB, {vidrio: 0x74858a, marco: FR, nx: 2});
  });
  ventana('fondo', 2.0, 6.0, 0.2, 2.6, ZB, {vidrio: GD, marco: FR, nx: 4});
  ventana('fondo', 9.8, 13.8, 0.2, 2.6, ZB, {vidrio: GD, marco: FR, nx: 4});

  // ---------- ROOF ----------
  techo(XL + 0.2, XR - 0.2, 1.4, ZB - 0.2, HR + 0.02, 'concreto', ROOF);
  caja(XL, XL + 0.2, HR, H, 1.2, ZB, 'ladrillo', B);
  caja(XR - 0.2, XR, HR, H, 2.6, ZB, 'ladrillo', B);
  caja(XL, XR, HR, H, ZB - 0.2, ZB, 'ladrillo', B);
  caja(XL, 1.75, HR, H, 1.2, 1.4, 'ladrillo', B);
  // dark copings
  const K = 0x74564a, C = H + 0.08;
  caja(5.66, 12.54, H, C, -0.04, 0.3, 'ladrillo', K);
  caja(5.66, 5.9, H, C, 0.3, 1.4, 'ladrillo', K);
  caja(12.3, 12.54, H, C, 0.3, 1.4, 'ladrillo', K);
  caja(1.71, 5.66, H, C, 0.56, 0.85, 'ladrillo', K);
  caja(1.71, 1.95, H, C, 0.85, 1.4, 'ladrillo', K);
  caja(0.06, 1.71, H, C, 1.16, 1.42, 'ladrillo', K);
  caja(12.54, XR + 0.04, H, C, 1.16, 1.42, 'ladrillo', K);
  caja(0.06, 0.32, H, C, 1.42, ZB + 0.04, 'ladrillo', K);
  caja(XR - 0.22, XR + 0.04, H, C, 1.42, ZB + 0.04, 'ladrillo', K);
  caja(0.32, XR - 0.22, H, C, ZB - 0.22, ZB + 0.04, 'ladrillo', K);
  // chimney corbelled out of the right wall
  caja(15.1, 16.0, 15.0, 17.3, 8.2, 9.3, 'ladrillo', B);
  for (let i = 0; i < 4; i++)
    caja(15.5, 15.94 - i * 0.06, 14.85 - i * 0.15, 15.0 - i * 0.15, 8.2, 9.3, 'ladrillo', B2);
  bajo(XR, 16.0, 8.2, 9.3, 15.0, 'ladrillo', B2);
  pano('frente', 15.3, 15.8, 16.8, 17.1, 8.18, 'liso', DK);
  // stair / lift housing, set well back
  caja(6.0, 10.2, HR, 17.8, 13.5, 18.5, 'ladrillo', B3);
  caja(5.9, 10.3, 17.8, 17.9, 13.4, 18.6, 'concreto', 0x8f8a83);
  ventana('frente', 7.4, 8.4, 15.85, 17.5, 13.5, {vidrio: GD, marco: FR});
}
