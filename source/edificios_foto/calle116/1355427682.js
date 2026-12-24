export const medidas = { ancho: 11.8, fondo: 24.4, alto: 9.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdcdcd8, BL2 = 0xcfd0cc, VID = 0x4c585c, VOSC = 0x2b3538;
  const REJA = 0xa9b8b0, COP = 0x5d534c, MURO = 0xd2d2cd;
  const XL = 0.1, XR = 11.8, ZF = 1.4, ZB = 24.4;
  const GX = 0.4, GZ = 1.66;            // recessed glass planes
  const Y1 = 2.95, Y1b = 3.3, Y2 = 5.78, Y2b = 5.94, Y3 = 8.0, YT = 9.35;

  // ---- core volume and roof ----
  caja(GX + 0.02, XR - 0.02, 0, 8.85, GZ + 0.02, ZB - 0.02, 'concreto', MURO);
  techo(GX, XR - 0.2, GZ, ZB - 0.2, 8.88, 'metal', 0xc3c7c8);
  for (let z = 3; z < 24; z += 1.5) caja(GX, XR - 0.2, 8.84, 8.95, z, z + 0.06, 'metal', 0xb2b7b8);
  for (let i = 0; i < 3; i++) {
    const z = 6.2 + i * 6;
    caja(4.6, 7.4, 8.84, 9.12, z, z + 1.1, 'liso', BL2);
    techo(4.7, 7.3, z + 0.1, z + 1.0, 9.14, 'vidrio', 0x8fa3aa);
  }
  caja(9.2, 10.6, 8.84, 9.3, 20.6, 22, 'metal', 0xa9adad);

  // ---- main facade: frame ----
  const xa = 0.5, xb = 11.2, W = xb - xa;
  const cor = [0, 0.185, 0.37, 0.615, 0.795, 1].map(t => xa + t * W);
  caja(XL, xa, 0, Y3, ZF, 1.8, 'liso', BL);
  caja(xb, XR, 0, Y3, ZF, 1.8, 'liso', BL);
  caja(XL, XR, Y3, YT, ZF, 1.8, 'concreto', BL);
  caja(XL, XR, YT, 9.45, ZF, 1.85, 'metal', COP);
  caja(xa, xb, Y1, Y1b, ZF + 0.03, 1.8, 'liso', BL);
  caja(xa, xb, Y2, Y2b, ZF + 0.06, 1.8, 'liso', BL);
  caja(xa, xb, 0, 0.08, ZF + 0.05, 1.8, 'concreto', 0xa3a29c);
  // subtle fascia joints
  for (let i = 1; i < 5; i++) pano('frente', cor[i] - 0.012, cor[i] + 0.012, Y3 + 0.04, YT, ZF - 0.006, 'liso', 0xb9bab6);

  // glass, bay by bay
  for (let i = 0; i < 5; i++) {
    const a = cor[i], b = cor[i + 1];
    pano('frente', a, b, 0.08, Y1, GZ, 'vidrio', VOSC);
    pano('frente', a, b, Y1b, Y2, GZ, 'vidrio', VID);
    pano('frente', a, b, Y2b, Y3, GZ, 'vidrio', 0x66747a);
  }
  // mullions
  for (let i = 1; i < 5; i++) {
    caja(cor[i] - 0.05, cor[i] + 0.05, Y1b, Y3, ZF + 0.08, 1.7, 'liso', BL);
    caja(cor[i] - 0.06, cor[i] + 0.06, 0, Y1, ZF + 0.02, 1.7, 'liso', BL);
  }
  // railings seen against the glass
  for (const y of [6.3, 6.5, 6.72, 3.55, 3.78, 4.02])
    caja(xa, xb, y, y + 0.03, GZ - 0.035, GZ + 0.02, 'metal', 0xb9c0c0);

  // ---- ground floor grilles ----
  for (let i = 0; i < 5; i++) {
    const a = cor[i] + 0.06, b = cor[i + 1] - 0.06;
    const n = Math.round((b - a) / 0.135);
    for (let k = 0; k <= n; k++) {
      const x = a + 0.015 + (b - a - 0.03) * k / n;
      caja(x - 0.014, x + 0.014, 0.08, Y1, ZF + 0.1, ZF + 0.13, 'metal', REJA);
    }
    for (const y of [0.1, 0.95, 1.9, 2.82])
      caja(a, b, y, y + 0.06, ZF + 0.09, ZF + 0.14, 'metal', REJA);
  }
  // pedestrian door in the fourth bay
  const dx = (cor[3] + cor[4]) / 2;
  caja(dx - 0.04, dx + 0.04, 0.05, Y1, ZF + 0.07, 1.7, 'metal', BL2);
  caja(dx + 0.08, dx + 0.2, 1.0, 1.25, ZF + 0.06, ZF + 0.14, 'metal', 0x50575a);
  // small notices on the grille
  pano('frente', cor[3] - 0.38, cor[3] - 0.12, 2.45, 2.72, ZF + 0.08, 'liso', 0xd8c25a);
  pano('frente', xa + 0.1, xa + 0.38, 2.4, 2.68, ZF + 0.08, 'liso', 0xeeeeea);

  // ---- banners, behind the mullions ----
  const ZA = GZ - 0.06, bx = 9.15, FB = 0xd3d9d7;
  caja(xa, bx, 4.15, Y2, ZA + 0.01, GZ + 0.02, 'liso', FB);
  aviso('frente', xa, bx, 5.14, Y2, ZA, 'SE ARRIENDA', {fondo: FB, tinta: 0xb8323a});
  aviso('frente', xa, bx, 4.88, 5.14, ZA, '815 MT2 CON ASCENSOR VEHICULAR', {fondo: FB, tinta: 0xa83a40});
  aviso('frente', xa, bx, 4.15, 4.88, ZA, '3134193383', {fondo: FB, tinta: 0x3b4a4a});
  caja(4.55, 7.05, Y1b, 4.15, ZF + 0.07, GZ + 0.02, 'liso', 0x202326);
  aviso('frente', 4.55, 7.05, 3.74, 4.15, ZF + 0.06, '¡Nos trasladamos!', {fondo: 0x202326, tinta: 0xf2f2f2});
  aviso('frente', 4.55, 7.05, Y1b, 3.74, ZF + 0.06, 'Cl. 170 #67 - 42', {fondo: 0x202326, tinta: 0xf2f2f2});
  caja(7.3, 8.25, Y1b, 4.1, GZ - 0.05, GZ + 0.02, 'liso', 0x33383b);
  pano('frente', 7.4, 8.15, 3.42, 3.7, GZ - 0.06, 'liso', 0xa8343a);

  // ---- left side: exposed white frame, glass and diagonal braces ----
  caja(XL, 0.5, Y3, YT, 1.8, ZB, 'concreto', BL);
  caja(XL, 0.55, YT, 9.45, 1.85, ZB, 'metal', COP);
  caja(XL, 0.5, Y2 - 0.08, Y2b + 0.08, 1.8, ZB, 'liso', BL);
  caja(XL, 0.5, Y1, Y1b + 0.05, 1.8, ZB, 'liso', BL);
  caja(XL + 0.1, 0.5, 0, 0.2, 1.8, ZB, 'concreto', 0xa3a29c);
  const nb = 5, z0 = 1.8, pz = (ZB - z0) / nb;
  for (let i = 0; i < nb; i++) {
    const a = z0 + i * pz, b = a + pz;
    caja(XL, 0.5, 0, Y3, b - 0.28, b, 'liso', BL);
    const e = b - 0.28;
    pano('izq', a, e, Y1b + 0.05, Y2 - 0.08, GX, 'vidrio', VID);
    pano('izq', a, e, Y2b + 0.08, Y3, GX, 'vidrio', 0x66747a);
    for (let k = 1; k < 3; k++) {
      const m = a + (e - a) * k / 3;
      caja(GX - 0.07, 0.45, Y1b, Y3, m - 0.03, m + 0.03, 'liso', BL);
    }
    for (const y of [3.75, 4.1, 6.4, 6.75])
      caja(GX - 0.04, 0.45, y, y + 0.03, a, e, 'metal', 0xb9c0c0);
    // alternating brace across the middle storey
    const s = i % 2 === 0;
    const za = s ? a : e - 0.24, zc = s ? e - 0.24 : a;
    for (const x of [XL + 0.05, XL + 0.2])
      cuad([x, Y1b, za], [x, Y1b, za + 0.24], [x, Y2, zc + 0.24], [x, Y2, zc], 'liso', BL);
    cuad([XL + 0.05, Y1b, za], [XL + 0.2, Y1b, za], [XL + 0.2, Y2, zc], [XL + 0.05, Y2, zc], 'liso', BL2);
    cuad([XL + 0.05, Y1b, za + 0.24], [XL + 0.2, Y1b, za + 0.24], [XL + 0.2, Y2, zc + 0.24], [XL + 0.05, Y2, zc + 0.24], 'liso', BL2);
    // ground floor: grilles near the street, blank wall behind
    if (i < 3) {
      pano('izq', a, e, 0.2, Y1, GX, 'vidrio', 0x43504e);
      const n = 26;
      for (let k = 0; k <= n; k++) {
        const z = a + 0.02 + (e - a - 0.04) * k / n;
        caja(0.26, 0.29, 0.18, Y1, z - 0.014, z + 0.014, 'metal', REJA);
      }
      for (const y of [0.22, 1.5, 2.85]) caja(0.25, 0.3, y, y + 0.06, a, e, 'metal', REJA);
    } else {
      pano('izq', a, e, 0.2, Y1, GX, 'concreto', MURO);
      ventana('izq', a + 0.7, e - 0.7, 1.7, 2.6, GX - 0.01, {vidrio: VID, marco: BL, nx: 3});
    }
  }

  // ---- right side: blank party wall ----
  caja(XR - 0.25, XR, 0, YT, 1.8, ZB, 'concreto', MURO);
  caja(XR - 0.28, XR, YT, 9.45, 1.85, ZB, 'metal', COP);

  // ---- back ----
  caja(XL, XR, 8.0, YT, ZB - 0.25, ZB, 'concreto', MURO);
  caja(0.5, XR - 0.25, YT, 9.45, ZB - 0.28, ZB, 'metal', COP);
  for (const [ya, yb] of [[3.95, 5.4], [6.5, 7.7]])
    rejilla(0.9, 11.3, ya, yb, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB - 0.07, {vidrio: VID, marco: BL, nx: 2});
    }, {margenX: 0.3, margenY: 0});
  caja(4.6, 7.4, 0, 2.7, ZB - 0.1, ZB - 0.01, 'metal', 0x8f9895);
  for (let k = 1; k < 9; k++) pano('fondo', 4.65, 7.35, k * 0.3, k * 0.3 + 0.03, ZB - 0.004, 'metal', 0x747d7a);
}
