export const medidas = { ancho: 17.8, fondo: 29.0, alto: 19.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x94715b, TAUPE = 0x81776d, DARK = 0x4b4d52, DARK2 = 0x35373b;
  const GLASS = 0x8fa3b0, WHITE = 0xdedfdc, SLAB = 0x918a82, ROOF = 0x77736d, IVY = 0x4c5f33;
  const G = 3.0, F = 2.75, N = 5, H = G + F * N, P = 17.5;
  const Z0 = 0.35, ZR = 1.85, ZB = 27.8, XL = 0.2, XR = 17.0, XR2 = 17.75;

  // ---------- main volumes ----------
  caja(XL, XR, 0, H, ZR, 10, 'ladrillo', BRICK);
  caja(XR, XR2, 0, H, 3.95, 10, 'ladrillo', BRICK);
  caja(2.2, 15.8, 0, H, 10, 15, 'concreto', DARK);
  caja(XL, XR2, 0, H, 15, ZB, 'ladrillo', BRICK);

  // front layer, leaving the balcony bay and the garage recessed
  caja(XL, 6.8, G, P, Z0, ZR, 'concreto', TAUPE);
  caja(10.4, XR, G, P, Z0, ZR, 'concreto', TAUPE);
  // the brick party wall wraps up to the front corner
  pano('izq', Z0 + 0.3, ZR, G, P, XL - 0.02, 'ladrillo', BRICK);
  pano('der', Z0 + 0.3, ZR, G, P, XR + 0.02, 'ladrillo', BRICK);

  // projecting charcoal band
  caja(2.7, 6.8, G - 0.2, P + 0.5, 0.05, Z0 + 0.35, 'liso', DARK);
  pano('frente', 2.95, 3.0, G, P + 0.4, 0.03, 'liso', DARK2);
  pano('frente', 6.2, 6.25, G, P + 0.4, 0.03, 'liso', DARK2);
  for (let i = 1; i <= N; i++) {
    pano('frente', 2.7, 6.8, G + i * F - 0.03, G + i * F + 0.02, 0.03, 'liso', DARK2);
  }

  // ---------- main facade, five upper storeys ----------
  for (let i = 0; i < N; i++) {
    const y = G + i * F;
    ventana('frente', 0.5, 2.35, y + 0.6, y + 2.35, Z0, {vidrio: GLASS, marco: WHITE, grosor: 0.09, nx: 2});
    ventana('frente', 3.55, 5.75, y + 0.5, y + 2.4, 0.05, {vidrio: GLASS, marco: WHITE, grosor: 0.09, nx: 2});
    ventana('frente', 11.2, 13.4, y + 0.6, y + 2.35, Z0, {vidrio: GLASS, marco: WHITE, grosor: 0.09, nx: 2});
    ventana('frente', 14.55, 15.6, y + 0.8, y + 2.25, Z0, {vidrio: GLASS, marco: WHITE, grosor: 0.07});
    // recessed balconies
    caja(6.8, 10.4, y - 0.2, y + 0.08, 0.15, ZR, 'concreto', SLAB);
    pano('frente', 6.8, 10.4, y + 0.08, y + F - 0.2, ZR - 0.02, 'liso', DARK);
    ventana('frente', 7.1, 10.1, y + 0.1, y + 2.35, ZR - 0.03, {vidrio: 0x74868f, marco: WHITE, nx: 3});
    baranda('frente', 6.85, 10.35, y + 0.08, 0.22, {alto: 1.0, color: 0xb9bcbc, vidrio: 0xb7c5ca});
    // floor joints on the plaster sections
    if (i > 0) {
      pano('frente', XL, 2.7, y - 0.03, y + 0.02, Z0 - 0.02, 'liso', 0x655d55);
      pano('frente', 10.4, XR, y - 0.03, y + 0.02, Z0 - 0.02, 'liso', 0x655d55);
    }
  }
  // roof slab closing the balcony bay
  caja(6.8, 10.4, H - 0.2, H + 0.1, 0.15, ZR, 'concreto', DARK);

  // climbing plants at the right end
  for (let i = 0; i < 12; i++) {
    const y = 2.4 + i * 1.24;
    const w = 0.75 + 0.35 * ((i * 7) % 4) / 3;
    caja(XR - w, XR, y, y + 1.26, Z0 - 0.12 - 0.04 * (i % 3), Z0 + 0.05, 'liso', i % 2 ? IVY : 0x586b3b);
  }

  // ---------- ground floor ----------
  const piers = [[XL, 0.8], [6.4, 6.95], [10.4, 10.95], [14.1, XR]];
  for (const q of piers) caja(q[0], q[1], 0, G, Z0, ZR, 'concreto', TAUPE);
  caja(XL, XR, G - 0.25, G, Z0, ZR, 'concreto', SLAB);
  // garage doors
  const puertas = [[0.8, 6.4], [10.95, 14.1]];
  for (const q of puertas) {
    pano('frente', q[0], q[1], 0, G - 0.25, ZR - 0.02, 'metal', DARK2);
    for (let k = 1; k < 9; k++) {
      pano('frente', q[0], q[1], k * 0.3, k * 0.3 + 0.03, ZR - 0.04, 'metal', 0x54575c);
    }
  }
  caja(3.5, 3.7, 0, G - 0.25, ZR - 0.15, ZR, 'metal', DARK);
  // pedestrian entrance
  pano('frente', 6.95, 10.4, 0, G - 0.25, ZR - 0.02, 'liso', 0x6a625b);
  ventana('frente', 7.4, 9.9, 0.05, 2.45, ZR - 0.03, {vidrio: 0x5f707a, marco: DARK2, nx: 3});
  caja(7.0, 10.35, 2.6, 2.75, -0.3, ZR, 'metal', DARK);
  ventana('frente', 14.7, 15.8, 1.0, 2.2, Z0, {vidrio: GLASS, marco: WHITE});

  // ---------- light wells and sides ----------
  for (let i = 0; i <= N; i++) {
    const y = i === 0 ? 0.2 : G + (i - 1) * F;
    ventana('izq', 10.6, 12.2, y + 0.7, y + 2.2, 2.2, {vidrio: 0x74868f, marco: WHITE, nx: 2});
    ventana('izq', 12.9, 14.4, y + 0.7, y + 2.2, 2.2, {vidrio: 0x74868f, marco: WHITE, nx: 2});
    ventana('der', 10.6, 12.2, y + 0.7, y + 2.2, 15.8, {vidrio: 0x74868f, marco: WHITE, nx: 2});
    ventana('der', 12.9, 14.4, y + 0.7, y + 2.2, 15.8, {vidrio: 0x74868f, marco: WHITE, nx: 2});
  }
  // low dark wall closing the left light well
  caja(XL, 0.4, 0, 3.2, 10, 15, 'metal', DARK2);
  caja(XR2 - 0.2, XR2, 0, 3.2, 10, 15, 'ladrillo', BRICK);

  // ---------- rear facade ----------
  for (let i = 0; i < N; i++) {
    const y = G + i * F;
    rejilla(0.8, 17.2, y + 0.65, y + 2.3, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: GLASS, marco: WHITE, nx: 2});
    }, {margenX: 0.6, margenY: 0});
    pano('fondo', XL, XR2, y - 0.1, y + 0.1, ZB + 0.02, 'concreto', SLAB);
  }
  ventana('fondo', 2, 5, 0.1, 2.4, ZB, {vidrio: GLASS, marco: WHITE, nx: 3});
  ventana('fondo', 12, 15, 0.1, 2.4, ZB, {vidrio: GLASS, marco: WHITE, nx: 3});

  // ---------- roof and parapets ----------
  techo(XL, XR, ZR, 10, H + 0.03, 'concreto', ROOF);
  techo(2.2, 15.8, 10, 15, H + 0.03, 'concreto', ROOF);
  techo(XL, XR2, 15, ZB, H + 0.03, 'concreto', ROOF);
  const t = 0.18;
  caja(XL, XL + t, H, P, ZR, 10, 'ladrillo', BRICK);
  caja(XL, XL + t, H, P, 15, ZB, 'ladrillo', BRICK);
  caja(XR2 - t, XR2, H, P, 3.95, 10, 'ladrillo', BRICK);
  caja(XR2 - t, XR2, H, P, 15, ZB, 'ladrillo', BRICK);
  caja(XR - t, XR, H, P, ZR, 3.95, 'ladrillo', BRICK);
  caja(XR - t, XR2, H, P, 3.95, 3.95 + t, 'ladrillo', BRICK);
  caja(XL, XR2, H, P, ZB - t, ZB, 'ladrillo', BRICK);
  caja(XL, 2.2, H, P, 10 - t, 10, 'ladrillo', BRICK);
  caja(XL, 2.2, H, P, 15, 15 + t, 'ladrillo', BRICK);
  caja(15.8, XR2, H, P, 10 - t, 10, 'ladrillo', BRICK);
  caja(15.8, XR2, H, P, 15, 15 + t, 'ladrillo', BRICK);
  caja(2.2, 2.2 + t, H, P, 10, 15, 'concreto', DARK);
  caja(15.8 - t, 15.8, H, P, 10, 15, 'concreto', DARK);
  // metal copings on the visible edges
  caja(XL - 0.03, XL + t + 0.03, P, P + 0.06, Z0, 10, 'concreto', SLAB);
  caja(10.4, XR, P, P + 0.06, Z0 - 0.04, Z0 + 0.25, 'concreto', SLAB);

  // raised charcoal volume above the balconies: stair and lift core
  caja(6.8, 10.6, H, 19.2, 1.2, 6.2, 'liso', DARK);
  caja(6.75, 10.65, 19.2, 19.35, 1.15, 6.25, 'concreto', DARK2);
  ventana('fondo', 8, 9, H + 0.1, H + 2.1, 6.2, {vidrio: 0x5f707a, marco: DARK2});
  // service volume and vents
  caja(6.5, 11, H, H + 1.8, 17, 21, 'concreto', SLAB);
  caja(3, 3.6, H, H + 0.8, 7, 7.6, 'metal', 0xa5a7a8);
  caja(13.5, 14.1, H, H + 0.8, 7, 7.6, 'metal', 0xa5a7a8);
  caja(13.5, 14.3, H, H + 0.7, 22, 22.8, 'metal', 0xa5a7a8);
}
