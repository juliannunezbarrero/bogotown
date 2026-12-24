export const medidas = { ancho: 19.3, fondo: 34.4, alto: 16.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd6d6d8, BLANCO2 = 0xc6c7ca, NEGRO = 0x101113, VID = 0x2b3a3c, VID2 = 0x3c4e50;
  const ACERO = 0x8f999b, OSC = 0x2a2d30, LOSA = 0xb4c6c2, CUB = 0x8b8b88;
  const XL = 3.7, XR = 19.0, GX0 = 4.0, GX1 = 18.5, GT = 9.35, TOP = 10.1;

  // ---------- Main tall glazed volume ----------
  caja(XL, XR, 0, 9.7, 0.55, 12, 'liso', BLANCO);
  // white portal frame around the glass
  caja(XL, GX0, 0, TOP, 0.1, 0.55, 'liso', BLANCO);
  caja(GX1, XR, 0, TOP, 0.1, 0.55, 'liso', BLANCO);
  caja(GX0, GX1, GT, TOP, 0.1, 0.55, 'liso', BLANCO);
  caja(XL, XR, TOP, TOP + 0.05, 0.1, 0.6, 'metal', 0xb5b8bb);
  // parapets
  caja(XL, XL + 0.2, 9.7, TOP, 0.55, 12, 'liso', BLANCO);
  caja(XR - 0.2, XR, 9.7, TOP, 0.55, 12, 'liso', BLANCO);
  caja(XL + 0.2, XR - 0.2, 9.7, TOP, 11.8, 12, 'liso', BLANCO);
  techo(XL + 0.2, XR - 0.2, 0.6, 11.8, 9.72, 'concreto', CUB);
  // base
  caja(GX0, GX1, 0, 0.16, 0.2, 0.55, 'concreto', 0x55575a);

  // glass curtain wall
  const NB = 6, bw = (GX1 - GX0) / NB, S0 = 5.5, S1 = 5.88;
  for (let i = 0; i < NB; i++) {
    const a = GX0 + i * bw, b = a + bw;
    pano('frente', a, b, 0.16, S0, 0.5, 'vidrio', VID);
    pano('frente', a, b, S1, GT, 0.5, 'vidrio', VID);
    // glass balustrade seen behind the upper glazing
    pano('frente', a, b, S1, 6.9, 0.49, 'vidrio', VID2);
    // secondary fin on the upper floor
    caja(a + bw * 0.62, a + bw * 0.62 + 0.035, S1, GT, 0.46, 0.55, 'metal', 0x7d8a8b);
  }
  // floor slab band
  caja(GX0, GX1, S0, S1, 0.45, 0.55, 'liso', LOSA);
  // balustrade handrail and glass joints
  caja(GX0, GX1, 6.9, 6.94, 0.46, 0.55, 'metal', 0x9aa8a8);
  caja(GX0, GX1, 3.48, 3.51, 0.47, 0.55, 'metal', 0x5b6668);
  caja(GX0, GX1, 8.1, 8.125, 0.47, 0.55, 'metal', 0x5b6668);
  // vertical steel mullions with fittings
  for (let i = 0; i <= NB; i++) {
    const x = Math.min(GX1 - 0.04, Math.max(GX0 + 0.04, GX0 + i * bw));
    caja(x - 0.035, x + 0.035, 0.16, GT, 0.38, 0.55, 'metal', ACERO);
    if (i > 0 && i < NB) {
      for (const y of [1.8, 3.5, 6.92, 8.1]) {
        caja(x - 0.1, x + 0.1, y - 0.03, y + 0.03, 0.35, 0.5, 'metal', 0xb9c0c1);
      }
    }
  }

  // ---------- Double glass entrance door ----------
  const D0 = GX0 + 3 * bw - 0.42, D1 = D0 + 2.2, DM = (D0 + D1) / 2;
  ventana('frente', D0, D1, 0.16, 3.4, 0.42, { vidrio: 0x32423f, marco: OSC, grosor: 0.07, saliente: 0.06, nx: 2, ny: 1 });
  caja(D0, D1, 2.6, 2.67, 0.34, 0.5, 'metal', OSC);
  caja(DM - 0.17, DM - 0.12, 0.9, 1.9, 0.3, 0.46, 'metal', 0xc8cccd);
  caja(DM + 0.12, DM + 0.17, 0.9, 1.9, 0.3, 0.46, 'metal', 0xc8cccd);
  // notices stuck on the glass
  pano('frente', D0 + 0.14, D0 + 0.46, 1.65, 1.98, 0.39, 'liso', 0xe6e8ea);
  pano('frente', D0 + 0.52, D0 + 0.84, 1.65, 1.98, 0.39, 'liso', 0xdfe3e8);
  pano('frente', D0 + 0.18, D0 + 0.8, 1.2, 1.58, 0.39, 'liso', 0xc98a5a);
  pano('frente', 13.85, 14.15, 1.55, 2.1, 0.46, 'liso', 0xe8e9ea);
  pano('frente', 17.75, 18.2, 1.3, 2.0, 0.46, 'liso', 0x4d7484);
  pano('frente', 4.12, 4.3, 2.3, 2.48, 0.46, 'liso', 0xb8382c);

  // address and lettering on the glass
  aviso('frente', 13.25, 16.1, 2.85, 3.15, 0.36, 'CALLE 94 N. 13-73', { fondo: 0x222d2f, tinta: 0xdfe5e6 });
  aviso('frente', 16.6, 17.8, 2.4, 2.8, 0.45, 'mepal', { fondo: 0x222d2f, tinta: 0x7f8b8d });

  // ---------- Projecting MEPAL sign ----------
  const X0 = 5.45, X1 = 8.45, Y0 = 3.6, Y1 = 7.4, ZF = -0.35;
  caja(X0 - 0.17, X1 + 0.06, Y0 + 0.02, 6.65, -0.08, 0.16, 'liso', 0x17181a);
  caja(X0, X1, Y0, Y1, ZF, -0.08, 'liso', NEGRO);
  for (const x of [5.9, 7.9]) for (const y of [4.1, 6.2]) {
    caja(x - 0.05, x + 0.05, y - 0.05, y + 0.05, 0.1, 0.56, 'metal', OSC);
  }
  // logo: ring with a square lower-right corner
  const cx = 6.95, cy = 6.48, R = 0.72, r = 0.42, N = 32, zl = ZF - 0.04;
  const punto = (k, rad) => {
    const t = (k / N) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
    const q = (c > 0 && s < 0) ? rad / Math.max(Math.abs(c), Math.abs(s)) : rad;
    return [cx + c * q, cy + s * q];
  };
  for (let k = 0; k < N; k++) {
    const a = punto(k, R), b = punto(k + 1, R), c = punto(k + 1, r), d = punto(k, r);
    cuad([a[0], a[1], zl], [b[0], b[1], zl], [c[0], c[1], zl], [d[0], d[1], zl], 'liso', 0xf0f0f0);
  }
  // red corner inside the logo
  cuad([cx + r, cy - r, zl], [cx + r, cy + 0.02, zl], [cx + 0.2, cy - 0.24, zl], [cx - 0.08, cy - r, zl], 'liso', 0xd8322a);
  // lettering
  aviso('frente', X0 + 0.1, X1 - 0.1, 4.62, 5.68, ZF - 0.02, 'mepal', { fondo: NEGRO, tinta: 0xf4f4f4 });
  aviso('frente', X0 + 0.35, 7.6, 3.84, 4.36, ZF - 0.02, 'Carvajal', { fondo: NEGRO, tinta: 0xf0f0f0 });
  aviso('frente', 7.25, 7.95, 3.65, 3.79, ZF - 0.02, 'ESPACIOS', { fondo: NEGRO, tinta: 0xc8c8c8 });
  pano('frente', 7.68, 8.1, 3.9, 4.32, ZF - 0.02, 'liso', 0xe8e8e8);
  pano('frente', 7.72, 8.06, 3.94, 4.28, ZF - 0.03, 'liso', NEGRO);
  cuad([7.89, 3.97, ZF - 0.04], [8.03, 4.11, ZF - 0.04], [7.89, 4.25, ZF - 0.04], [7.75, 4.11, ZF - 0.04], 'liso', 0xe8e8e8);
  cuad([7.89, 4.05, ZF - 0.05], [7.95, 4.11, ZF - 0.05], [7.89, 4.17, ZF - 0.05], [7.83, 4.11, ZF - 0.05], 'liso', NEGRO);

  // small camera on the left edge
  caja(XL + 0.02, XL + 0.12, 6.8, 6.9, -0.15, 0.12, 'metal', 0x55585b);

  // ---------- Rear volume ----------
  const BX = 3.2, BZ = 34.2, BH = 8.0, BP = 8.4;
  caja(BX, XR, 0, BH, 12, BZ, 'liso', BLANCO2);
  caja(BX, BX + 0.2, BH, BP, 12, BZ, 'liso', BLANCO2);
  caja(XR - 0.2, XR, BH, BP, 12, BZ, 'liso', BLANCO2);
  caja(BX + 0.2, XR - 0.2, BH, BP, BZ - 0.2, BZ, 'liso', BLANCO2);
  caja(BX, XL, BH, BP, 12, 12.2, 'liso', BLANCO2);
  techo(BX + 0.2, XR - 0.2, 12.2, BZ - 0.2, BH + 0.02, 'concreto', CUB);
  // left windows over the terrace
  for (let i = 0; i < 5; i++) {
    const z = 13.4 + i * 4.1;
    ventana('izq', z, z + 2.4, 5.75, 7.2, BX, { vidrio: 0x2e383c, marco: OSC, nx: 2, ny: 1 });
  }
  // back windows
  rejilla(4.2, 18.4, 0.6, 7.8, 5, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.6, y1 - 0.8, BZ, { vidrio: 0x334045, marco: OSC, nx: 2, ny: 1 });
  }, { margenX: 0.35, margenY: 0.2 });

  // ---------- Low left wing with garage gate ----------
  const LH = 4.4, LZ = 11.05;
  caja(0.02, BX + 0.1, 0, LH, 11.7, BZ, 'liso', BLANCO2);
  caja(0.02, XL, 2.45, LH, LZ, 11.7, 'liso', BLANCO);
  caja(0.02, 0.22, 0, 2.45, LZ, 11.7, 'concreto', 0x9a9a98);
  caja(XL - 0.2, XL, 0, 2.45, LZ, 11.7, 'liso', BLANCO);
  // the frontal block also closes the corner with the main volume
  caja(BX, XL, 0, LH, 11.7, 12.05, 'liso', BLANCO2);
  caja(0.02, XL, 2.45, 2.85, LZ - 0.03, LZ + 0.1, 'concreto', 0xa4a5a5);
  ventana('frente', 0.95, 2.95, 3.3, 3.72, LZ, { vidrio: 0x20282b, marco: OSC, nx: 3, ny: 1, grosor: 0.05 });
  // recessed gate
  pano('frente', 0.22, XL - 0.2, 0, 2.45, 11.66, 'liso', 0x1d1f21);
  caja(0.22, XL - 0.2, 2.1, 2.45, 11.4, 11.7, 'metal', 0x3a3d40);
  for (let i = 0; i <= 18; i++) {
    const x = 0.26 + i * (3.18 / 18);
    caja(x - 0.025, x + 0.025, 0, 2.12, 11.5, 11.56, 'metal', 0xb9bcbe);
  }
  for (const y of [0.08, 1.05, 2.0]) caja(0.22, XL - 0.2, y, y + 0.07, 11.48, 11.7, 'metal', 0xa9acae);
  // terrace
  techo(0.05, BX, 11.1, BZ - 0.05, LH + 0.02, 'concreto', 0x94938f);
  baranda('frente', 0.05, XL - 0.02, LH, LZ + 0.06, { alto: 1.05, color: 0x4a4038, cada: 0.16 });
  baranda('izq', LZ + 0.06, BZ - 0.05, LH, 0.08, { alto: 1.05, color: 0x4a4038, cada: 0.22 });
  baranda('fondo', 0.05, BX, LH, BZ - 0.06, { alto: 1.05, color: 0x4a4038, cada: 0.22 });
  ventana('fondo', 0.8, 2.6, 1.2, 2.6, BZ, { vidrio: 0x334045, marco: OSC, nx: 2, ny: 1 });

  // ---------- Roof equipment ----------
  caja(13.5, 17.2, BH, 10.3, 13, 17, 'liso', BLANCO2);
  caja(13.4, 17.3, 10.3, 10.42, 12.9, 17.1, 'concreto', 0x9c9c99);
  pano('fondo', 14.6, 15.6, BH + 0.02, 10.05, 17.02, 'metal', 0x5b6064);
  for (let i = 0; i < 3; i++) {
    const x = 9 + i * 2.6;
    caja(x, x + 1.6, BH, BH + 1.0, 21, 22.2, 'metal', 0xa7abad);
    techo(x + 0.3, x + 1.3, 21.1, 22.1, BH + 1.02, 'metal', 0x4c5154);
  }
  caja(8, 15, BH, BH + 0.35, 26, 29, 'metal', 0x9da2a4);
  techo(8.12, 14.88, 26.12, 28.88, BH + 0.37, 'vidrio', 0x5b7480);

  // telecom mast
  const mx = 6.5, mz = 18, mb = BH, mt = 16.6, h = 0.24;
  caja(mx - 0.6, mx + 0.6, mb, mb + 0.25, mz - 0.6, mz + 0.6, 'concreto', 0x8a8a88);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    caja(mx + sx * h - 0.03, mx + sx * h + 0.03, mb + 0.2, 15.6, mz + sz * h - 0.03, mz + sz * h + 0.03, 'metal', 0x8c9194);
  }
  for (let i = 0; i < 10; i++) {
    const y = mb + 0.6 + i * 0.75;
    caja(mx - h, mx + h, y, y + 0.04, mz - h - 0.02, mz - h + 0.02, 'metal', 0x8c9194);
    caja(mx - h, mx + h, y, y + 0.04, mz + h - 0.02, mz + h + 0.02, 'metal', 0x8c9194);
    caja(mx - h - 0.02, mx - h + 0.02, y, y + 0.04, mz - h, mz + h, 'metal', 0x8c9194);
    caja(mx + h - 0.02, mx + h + 0.02, y, y + 0.04, mz - h, mz + h, 'metal', 0x8c9194);
  }
  caja(mx - 0.04, mx + 0.04, 14.2, mt, mz - 0.04, mz + 0.04, 'metal', 0x8c9194);
  for (const y of [14.3, 15.3]) {
    caja(mx - 0.9, mx + 0.9, y, y + 0.06, mz - 0.03, mz + 0.03, 'metal', 0x8c9194);
    caja(mx - 0.03, mx + 0.03, y, y + 0.06, mz - 0.9, mz + 0.9, 'metal', 0x8c9194);
  }
  for (const s of [-1, 1]) {
    caja(mx + s * 0.92 - 0.1, mx + s * 0.92 + 0.1, 14.0, 15.8, mz - 0.14, mz + 0.14, 'liso', 0xc9ccce);
    caja(mx - 0.14, mx + 0.14, 14.0, 15.8, mz + s * 0.92 - 0.1, mz + s * 0.92 + 0.1, 'liso', 0xc9ccce);
  }
}
