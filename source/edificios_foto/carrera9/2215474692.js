export const medidas = { ancho: 11.2, fondo: 6.0, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8a735d, BLANCO = 0xe6e6e8, BEIGE = 0xb5a78c, NEGRO = 0x1d2228;
  const PUERTA = 0x8d8468, PUERTA2 = 0x7b7359, ACERO = 0x2b3038, LAMINA = 0xb3b0a8;
  const VID = 0x8c979e, OSC = 0x50535a;
  const XL = 0.08, XR = 11.1, XB = 10.85, XT = 10.6, ZF = -0.45, ZB = 5.92, ZW = 1.9;
  const CUMB = 5.3;
  // underside of the gable roof
  const ry = x => x <= CUMB ? 7.6 + (x / CUMB) * 0.77 : 8.37 - ((x - CUMB) / (11.2 - CUMB)) * 0.65;

  // ---------- main volumes ----------
  caja(XL, XB, 0, 3.05, 0, ZB, 'liso', BLANCO);
  caja(XL, XR, 3.2, 5.6, ZF, ZB, 'ladrillo', LAD);
  caja(XL, 11.18, 3.05, 3.2, ZF - 0.07, ZB, 'liso', 0xf0f0ef);
  // underside of the overhang
  cuad([XL, 3.045, ZF - 0.07], [11.18, 3.045, ZF - 0.07], [11.18, 3.045, 0], [XL, 3.045, 0], 'liso', 0xcfcfcd);
  cuad([XB, 3.045, 0], [11.18, 3.045, 0], [11.18, 3.045, ZB], [XB, 3.045, ZB], 'liso', 0xcfcfcd);
  // stained base of the white wall
  pano('frente', XL, XB, 0, 0.14, -0.012, 'concreto', 0xb9b7b2);
  pano('der', 0, ZB, 0, 0.14, XB + 0.012, 'concreto', 0xb9b7b2);

  // third floor: solid brick on the left, set-back white room on the right
  caja(XL, 3.75, 5.6, 7.5, ZF, ZB, 'ladrillo', LAD);
  caja(3.75, XT, 5.6, 7.5, ZW, ZB, 'liso', BLANCO);
  techo(3.75, XR, ZF, ZW, 5.61, 'concreto', 0x9a978f);

  // terrace parapet
  caja(3.75, XR, 5.6, 6.32, ZF, ZF + 0.16, 'ladrillo', LAD);
  caja(XR - 0.16, XR, 5.6, 6.32, ZF + 0.16, ZB, 'ladrillo', LAD);
  caja(3.75, XR + 0.02, 6.32, 6.37, ZF - 0.02, ZF + 0.18, 'concreto', 0x9b8a76);
  caja(XR - 0.18, XR + 0.02, 6.32, 6.37, ZF + 0.18, ZB, 'concreto', 0x9b8a76);

  // concrete slab band
  caja(XL, XR + 0.02, 5.43, 5.57, ZF - 0.025, ZF + 0.02, 'concreto', BEIGE);
  pano('der', ZF, ZB, 5.43, 5.57, XR + 0.015, 'concreto', BEIGE);

  // ---------- gable infill up to the roof ----------
  for (const z of [ZW, ZB]) {
    const c = z === ZW ? BLANCO : OSC;
    cuad([XL, 7.5, z], [CUMB, 7.5, z], [CUMB, ry(CUMB), z], [XL, ry(XL), z], 'liso', c);
    cuad([CUMB, 7.5, z], [XT, 7.5, z], [XT, ry(XT), z], [CUMB, ry(CUMB), z], 'liso', c);
  }
  cuad([XL, 7.5, ZF], [XL, 7.5, ZB], [XL, ry(XL), ZB], [XL, ry(XL), ZF], 'liso', ACERO);
  cuad([XT, 7.5, ZW], [XT, 7.5, ZB], [XT, ry(XT), ZB], [XT, ry(XT), ZW], 'liso', BLANCO);

  // ---------- roof ----------
  const Z0 = -0.8, Z1 = 6.0, G = 0.07;
  const tramos = [[0, CUMB], [CUMB, 11.2]];
  for (const [a, b] of tramos) {
    const ya = ry(a), yb = ry(b);
    cuad([a, ya, Z0], [b, yb, Z0], [b, yb, Z1], [a, ya, Z1], 'metal', 0x9a978f);
    cuad([a, ya + G, Z0], [b, yb + G, Z0], [b, yb + G, Z1], [a, ya + G, Z1], 'metal', LAMINA);
    for (const z of [Z0, Z1])
      cuad([a, ya, z], [b, yb, z], [b, yb + G, z], [a, ya + G, z], 'metal', 0xa19d92);
    // corrugation ribs
    for (let i = 1; i < 17; i++) {
      const z = Z0 + i * 0.4;
      cuad([a, ya + G, z], [b, yb + G, z], [b, yb + G + 0.03, z], [a, ya + G + 0.03, z], 'metal', 0x98958c);
    }
    // sloping steel beams: over the parapet and against the room
    for (const [z0, z1, h] of [[-0.36, -0.24, 0.17], [ZW - 0.12, ZW - 0.01, 0.12]]) {
      for (const z of [z0, z1])
        cuad([a, ya - h, z], [b, yb - h, z], [b, yb, z], [a, ya, z], 'metal', ACERO);
      cuad([a, ya - h, z0], [b, yb - h, z0], [b, yb - h, z1], [a, ya - h, z1], 'metal', ACERO);
    }
  }
  for (const x of [0, 11.2])
    cuad([x, ry(x), Z0], [x, ry(x), Z1], [x, ry(x) + G, Z1], [x, ry(x) + G, Z0], 'metal', 0x8f8b80);
  // ridge cap
  caja(CUMB - 0.14, CUMB + 0.14, ry(CUMB) + 0.03, 8.48, Z0, Z1, 'metal', 0x8d8a83);
  // joists running front to back
  for (const x of [1.3, 2.6, 3.9, 5.15, 5.4, 6.9, 8.9, 11.08]) {
    const y = Math.min(ry(x - 0.04), ry(x + 0.04));
    const zf = x > XT ? ZB : ZW;
    for (const s of [-0.04, 0.04])
      cuad([x + s, y - 0.11, Z0 + 0.04], [x + s, y - 0.11, zf], [x + s, y + 0.01, zf], [x + s, y + 0.01, Z0 + 0.04], 'metal', ACERO);
    cuad([x - 0.04, y - 0.11, Z0 + 0.04], [x + 0.04, y - 0.11, Z0 + 0.04], [x + 0.04, y - 0.11, zf], [x - 0.04, y - 0.11, zf], 'metal', ACERO);
    pano('frente', x - 0.04, x + 0.04, y - 0.11, y + 0.01, Z0 + 0.04, 'metal', ACERO);
  }

  // terrace columns and rust-coloured post
  caja(6.3, 6.65, 5.6, ry(6.65) - 0.1, -0.29, 0.06, 'liso', 0xeeeef0);
  caja(9.75, 10.1, 5.6, ry(10.1) - 0.1, -0.29, 0.06, 'liso', 0xeeeef0);
  caja(10.42, 10.49, 5.6, ry(10.49), 0.3, 0.37, 'metal', 0x8a4a35);
  // terrace door and window
  ventana('frente', 5.35, 6.05, 5.62, 7.3, ZW, {vidrio: 0xb9bec0, marco: 0x7a4a36, grosor: 0.08, ny: 2});

  // ---------- main facade: three large windows ----------
  const vent = [
    [2.3, 4.5, [4.08]],
    [5.2, 7.42, [5.58, 6.92]],
    [8.05, 10.4, [8.43, 9.96]]
  ];
  for (const [a, b, ms] of vent) {
    ventana('frente', a, b, 3.8, 5.4, ZF, {vidrio: VID, marco: NEGRO, grosor: 0.07, saliente: 0.06});
    for (const m of ms) caja(m - 0.03, m + 0.03, 3.85, 5.35, ZF - 0.055, ZF + 0.01, 'metal', NEGRO);
    caja(a - 0.04, b + 0.04, 3.74, 3.8, ZF - 0.05, ZF + 0.01, 'concreto', 0x6f6052);
  }

  // ---------- ground floor: two three-leaf metal gates ----------
  for (const [a, b] of [[0.7, 3.12], [3.95, 6.52]]) {
    const H = 2.6;
    caja(a, b, 0, H, -0.04, 0.02, 'metal', PUERTA);
    caja(a - 0.05, a + 0.05, 0, H + 0.05, -0.09, 0.02, 'metal', PUERTA2);
    caja(b - 0.05, b + 0.05, 0, H + 0.05, -0.09, 0.02, 'metal', PUERTA2);
    caja(a + 0.05, b - 0.05, H - 0.05, H + 0.05, -0.09, 0.02, 'metal', PUERTA2);
    const w = (b - a - 0.1) / 3;
    for (let i = 0; i < 3; i++) {
      const l = a + 0.05 + i * w, r = l + w;
      if (i > 0) caja(l - 0.025, l + 0.025, 0.02, H - 0.05, -0.075, -0.03, 'metal', PUERTA2);
      const g0 = l + 0.12, g1 = r - 0.12;
      pano('frente', g0, g1, 1.18, 2.45, -0.048, 'vidrio', 0x2c3032);
      caja(g0 - 0.03, g1 + 0.03, 1.13, 1.18, -0.075, -0.03, 'metal', PUERTA2);
      caja(g0 - 0.03, g1 + 0.03, 2.45, 2.5, -0.075, -0.03, 'metal', PUERTA2);
      for (let k = 0; k < 5; k++) {
        const x = g0 + (g1 - g0) * (k + 0.5) / 5;
        caja(x - 0.011, x + 0.011, 1.17, 2.46, -0.072, -0.045, 'metal', 0x6d6650);
      }
      caja(g0, g1, 1.42, 1.45, -0.07, -0.045, 'metal', 0x6d6650);
      caja(g0, g1, 2.2, 2.23, -0.07, -0.045, 'metal', 0x6d6650);
      // embossed squares
      rejilla(g0, g1, 0.2, 0.98, 3, 4, (c0, c1, d0, d1) => {
        caja(c0 + 0.02, c1 - 0.02, d0 + 0.02, d1 - 0.02, -0.06, -0.035, 'metal', 0x9b9275);
      });
    }
    caja(a + 0.05 + 2 * w - 0.09, a + 0.05 + 2 * w - 0.05, 1.0, 1.14, -0.1, -0.03, 'metal', 0x3a382f);
  }

  // ---------- right side (side street) ----------
  ventana('der', 0.5, 2.5, 3.8, 5.4, XR, {vidrio: VID, marco: NEGRO, nx: 3});
  ventana('der', 3.4, 5.4, 3.8, 5.4, XR, {vidrio: VID, marco: NEGRO, nx: 3});
  caja(XB - 0.02, XB + 0.05, 0, 2.55, 4.1, 5.4, 'metal', 0x4a4038);
  for (let i = 0; i < 6; i++) {
    const z = 4.2 + i * 0.22;
    caja(XB + 0.04, XB + 0.075, 0.1, 2.45, z - 0.02, z + 0.02, 'metal', 0x342d28);
  }
  ventana('der', 3.2, 4.4, 6.5, 7.2, XT, {vidrio: VID, marco: NEGRO, nx: 2});

  // ---------- left side: brick with two small windows ----------
  pano('izq', 0.3, ZB, 0, 3.05, XL - 0.012, 'ladrillo', 0xa67f60);
  pano('izq', ZF, ZB, 5.43, 5.57, XL - 0.015, 'concreto', BEIGE);
  caja(XL - 0.04, XL + 0.02, 0, 7.5, 5.45, ZB, 'concreto', 0x9a9388);
  ventana('izq', 1.7, 2.7, 4.35, 4.95, XL, {vidrio: 0x4d565c, marco: NEGRO, nx: 2});
  ventana('izq', 1.7, 2.7, 6.45, 6.95, XL, {vidrio: 0x4d565c, marco: NEGRO, nx: 2});

  // ---------- back: dark rendered party wall ----------
  pano('fondo', XL, XB, 0, 3.05, ZB + 0.012, 'concreto', OSC);
  pano('fondo', XL, XR, 3.2, 5.6, ZB + 0.012, 'concreto', OSC);
  pano('fondo', XL, XT, 5.6, 7.5, ZB + 0.012, 'concreto', OSC);
  ventana('fondo', 2.4, 3.4, 4.1, 5.0, ZB + 0.012, {vidrio: 0x59636a, marco: 0xc9c7c0, nx: 2, saliente: 0.05});
  ventana('fondo', 7.2, 8.2, 4.1, 5.0, ZB + 0.012, {vidrio: 0x59636a, marco: 0xc9c7c0, nx: 2, saliente: 0.05});
  ventana('fondo', 4.8, 5.6, 6.3, 7.0, ZB + 0.012, {vidrio: 0x59636a, marco: 0xc9c7c0, saliente: 0.05});
}
