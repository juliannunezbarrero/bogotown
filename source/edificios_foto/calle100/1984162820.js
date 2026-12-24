export const medidas = { ancho: 23.3, fondo: 34.0, alto: 44.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e3e1, BL2 = 0xd6d5d3, GR = 0x8d8c8a, OSC = 0x3a3b3d;
  const VID = 0x4a545c, VBAY = 0x5d6a74, MAR = 0x3b332e;
  const N = 13, H = 2.8, Y0 = 3.6, YT = Y0 + N * H; // 40.0
  const XL = 1.4, XR = 15.7, XR1 = 16.7, XR2 = 17.7;
  const Z1 = 9.4, Z2 = 13.4, ZB = 17.3;
  const B0 = 5.2, B1 = 11.9, BZ = -0.6;

  // ---------- Tower ----------
  caja(XL, XR, Y0, YT, 0, ZB, 'liso', BL);
  caja(XR, XR1, Y0, YT, Z1, ZB, 'liso', BL);
  caja(XR1, XR2, Y0, YT, Z2, ZB, 'liso', BL);

  // ---------- Ground floor ----------
  caja(XL, 13.7, 0, Y0, 2.4, ZB, 'liso', BL2);
  caja(XL, B0, 0, Y0, 0, 2.4, 'liso', BL);
  caja(B1, XR, 0, Y0, 0, 2.4, 'liso', BL);
  caja(13.7, XR, 0, Y0, 2.4, 4.4, 'liso', BL);
  // columns under the projecting bay
  caja(7.2, 7.6, 0, Y0, 0.1, 0.5, 'liso', BL);
  caja(9.5, 9.9, 0, Y0, 0.1, 0.5, 'liso', BL);
  // columns on the right side
  caja(15.0, XR, 0, Y0, 8.9, 9.4, 'liso', BL);
  caja(15.9, XR1, 0, Y0, 12.9, 13.4, 'liso', BL);
  caja(16.9, XR2, 0, Y0, 16.8, ZB, 'liso', BL);
  // recessed entrance glazing
  ventana('frente', 5.4, 7.9, 0.1, 3.1, 2.4, {vidrio: 0x3c474d, marco: OSC, nx: 3, ny: 1});
  ventana('frente', 8.1, 9.5, 0.05, 2.6, 2.4, {vidrio: 0x34403f, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 9.7, 11.7, 0.1, 3.1, 2.4, {vidrio: 0x3c474d, marco: OSC, nx: 2, ny: 1});
  // recessed right-hand ground floor
  ventana('der', 4.7, 8.7, 0.1, 3.0, 13.7, {vidrio: 0x2f373a, marco: OSC, nx: 4, ny: 1});
  ventana('der', 9.6, 12.8, 0.1, 3.0, 13.7, {vidrio: 0x2f373a, marco: OSC, nx: 3, ny: 1});
  pano('der', 13.6, 16.7, 0.05, 2.8, 13.75, 'metal', 0x4d4f51);
  // barred window at the front left
  ventana('frente', 2.3, 4.4, 1.3, 2.6, 0, {vidrio: VID, marco: MAR, nx: 2});
  baranda('frente', 2.2, 4.5, 1.25, -0.08, {alto: 1.4, color: 0x4a3c36, cada: 0.2});

  // ---------- Projecting glazed bay ----------
  caja(B0, B1, Y0 - 0.25, Y0 + 0.55, BZ, 0, 'liso', BL);
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H, g0 = y + 0.55, g1 = y + 2.55, gm = g0 + 0.55;
    const top = i === N - 1 ? YT + 0.8 : y + H + 0.55;
    // glass body, slightly behind the white bands
    caja(B0 + 0.1, B1 - 0.1, g0, g1, BZ + 0.12, 0, 'vidrio', VBAY);
    ventana('frente', B0 + 0.1, B1 - 0.1, g0, gm, BZ + 0.12, {vidrio: 0x4b5258, marco: MAR, nx: 5, ny: 1, grosor: 0.06});
    ventana('frente', B0 + 0.1, B1 - 0.1, gm, g1, BZ + 0.12, {vidrio: VBAY, marco: MAR, nx: 5, ny: 1, grosor: 0.06});
    pano('izq', BZ + 0.12, BZ + 0.2, g0, g1, B0 + 0.08, 'metal', MAR);
    pano('der', BZ + 0.12, BZ + 0.2, g0, g1, B1 - 0.08, 'metal', MAR);
    // white slab band
    caja(B0, B1, g1, top, BZ, 0, 'liso', BL);
  }

  // ---------- Windows, floor by floor ----------
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H, a = y + 0.95, b = y + 2.35;
    const v = i % 3 === 1 ? 0x59636a : VID;
    const chica = {vidrio: v, marco: MAR, nx: 2, ny: 1};
    const ancha = {vidrio: i % 4 === 2 ? 0x565f65 : 0x414a50, marco: MAR, nx: 4, ny: 1};
    // front, either side of the bay
    ventana('frente', 2.6, 4.15, a, b, 0, chica);
    ventana('frente', 13.0, 14.5, a, b, 0, chica);
    // right side: blank wall, wide strip, two stepped columns of small windows
    ventana('der', 4.9, 9.1, a, b, XR, ancha);
    ventana('der', 10.6, 12.2, a, b, XR1, chica);
    ventana('der', 14.6, 16.2, a, b, XR2, chica);
    // left side
    ventana('izq', 4.9, 9.1, a, b, XL, ancha);
    ventana('izq', 10.9, 12.4, a, b, XL, chica);
    ventana('izq', 14.5, 16.0, a, b, XL, chica);
    // vents beneath the wide windows
    caja(XR, XR + 0.1, y + 0.4, y + 0.58, 8.2, 8.4, 'metal', GR);
    caja(XL - 0.1, XL, y + 0.4, y + 0.58, 7.0, 7.2, 'metal', GR);
    // back (inferred)
    ventana('fondo', 2.6, 4.1, a, b, ZB, chica);
    ventana('fondo', 6.0, 9.2, a, b, ZB, {vidrio: v, marco: MAR, nx: 3, ny: 1});
    ventana('fondo', 11.0, 14.2, a, b, ZB, {vidrio: v, marco: MAR, nx: 3, ny: 1});
    ventana('fondo', 15.3, 16.7, a, b, ZB, chica);
  }
  // downpipe on the left side
  caja(XL - 0.1, XL, 0.2, YT, 9.6, 9.7, 'metal', BL2);

  // ---------- Roof and parapets ----------
  const P = YT + 0.8, t = 0.2;
  techo(XL + t, XR - t, t, ZB - t, YT + 0.03, 'concreto', 0x9a9894);
  techo(XR - t, XR1 - t, Z1 + t, ZB - t, YT + 0.03, 'concreto', 0x9a9894);
  techo(XR1 - t, XR2 - t, Z2 + t, ZB - t, YT + 0.03, 'concreto', 0x9a9894);
  caja(XL, XR, YT, P, 0, t, 'liso', BL);
  caja(XL, XL + t, YT, P, t, ZB - t, 'liso', BL);
  caja(XL, XR2, YT, P, ZB - t, ZB, 'liso', BL);
  caja(XR - t, XR, YT, P, t, Z1 + t, 'liso', BL);
  caja(XR, XR1, YT, P, Z1, Z1 + t, 'liso', BL);
  caja(XR1 - t, XR1, YT, P, Z1 + t, Z2 + t, 'liso', BL);
  caja(XR1, XR2, YT, P, Z2, Z2 + t, 'liso', BL);
  caja(XR2 - t, XR2, YT, P, Z2 + t, ZB - t, 'liso', BL);
  // lift machine room, tank and antenna
  caja(6.2, 11.2, YT, YT + 2.4, 8.0, 13.0, 'liso', BL2);
  techo(6.1, 11.3, 7.9, 13.1, YT + 2.43, 'concreto', 0x8f8d89);
  pano('frente', 8.2, 9.1, YT + 0.05, YT + 2.05, 7.97, 'metal', 0x6b6d6f);
  caja(12.0, 13.6, YT, YT + 1.3, 10.0, 12.0, 'concreto', 0xa5a39f);
  caja(10.4, 10.48, YT + 2.4, 43.9, 9.0, 9.08, 'metal', GR);
  caja(10.1, 10.78, 43.4, 43.45, 9.0, 9.08, 'metal', GR);

  // ---------- Oblique low volumes following the lot outline ----------
  // vertical wall between plan points p and q ([x, z])
  const muro = (p, q, y0, y1, mat, col) =>
    cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]], mat, col);
  // window on an oblique wall, s0..s1 metres along it from p
  const vano = (p, q, s0, s1, y0, y1) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L;
    const en = (s, o) => [p[0] + ux * s - uz * o, p[1] + uz * s + ux * o];
    const m = (s0 + s1) / 2;
    muro(en(s0 - 0.07, 0.02), en(s1 + 0.07, 0.02), y0 - 0.07, y1 + 0.07, 'metal', MAR);
    muro(en(s0, 0.035), en(m - 0.03, 0.035), y0, y1, 'vidrio', VID);
    muro(en(m + 0.03, 0.035), en(s1, 0.035), y0, y1, 'vidrio', VID);
  };

  // terrace volume against the left side
  const T = [[XL, 9.0], [0.7, 9.0], [0.03, 17.25], [XL, 17.25]];
  const YA = 3.2, BEI = 0xb5ad9c;
  for (let k = 0; k < 3; k++) muro(T[k], T[k + 1], 0, YA, 'concreto', BEI);
  cuad([T[0][0], YA, T[0][1]], [T[1][0], YA, T[1][1]], [T[2][0], YA, T[2][1]], [T[3][0], YA, T[3][1]], 'concreto', 0x989692);

  // low rear volume (inferred)
  const R = [[5.85, ZB], [4.56, 32.85], [18.74, 33.92], [18.84, 33.25], [23.24, 33.34], [22.92, ZB]];
  const YR = 3.6, YP = 4.4;
  caja(5.9, 22.8, 0, 3.5, ZB + 0.1, 32.8, 'liso', BL2);
  for (let k = 0; k < 5; k++) {
    muro(R[k], R[k + 1], 0, YR, 'liso', BL2);
    muro(R[k], R[k + 1], YR, YP, 'liso', BL);
  }
  muro(R[5], [XR2, ZB], 0, YR, 'liso', BL2);
  muro(R[5], [XR2, ZB], YR, YP, 'liso', BL);
  // its roof, in two pieces
  cuad([R[0][0], YR, R[0][1]], [R[1][0], YR, R[1][1]], [R[2][0], YR, R[2][1]], [18.84, YR, ZB], 'concreto', 0x989692);
  cuad([18.84, YR, ZB], [R[3][0], YR, R[3][1]], [R[4][0], YR, R[4][1]], [R[5][0], YR, R[5][1]], 'concreto', 0x989692);
  // its windows
  for (let k = 0; k < 4; k++) {
    const s = 1.7 + k * 3.4;
    vano(R[0], R[1], s, s + 2.0, 1.3, 2.6);
    vano(R[4], R[5], s, s + 2.0, 1.3, 2.6);
  }
  for (let k = 0; k < 3; k++) {
    const s = 2.2 + k * 3.7;
    vano(R[1], R[2], s, s + 2.4, 1.2, 2.6);
  }
  vano(R[3], R[4], 1.0, 3.4, 1.2, 2.6);
  ventana('frente', 19.2, 21.4, 1.3, 2.6, ZB, {vidrio: VID, marco: MAR, nx: 2});
}
