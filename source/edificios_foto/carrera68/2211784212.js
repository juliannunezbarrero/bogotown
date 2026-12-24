export const medidas = { ancho: 31.1, fondo: 59.9, alto: 12.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const XL = 0.75, XR = 12.4, XM = 24.1, XD = 30.95, XS = 31.04;
  const ZF = 14.92, ZR = 16.5, ZB = 57.4;
  const EAVE = 8.1, RIDGE = 11.5, TOP = 11.8, AH = 7.8, AL = 6.7, ATOP = 8.4;
  const PX0 = 17.8, PX1 = 23.0, PY = 5.5;
  const SCR = 0x5d5a64, SCR2 = 0x64616a, SCR3 = 0x575560, SEAM = 0x44434b, LAT = 0x66676b;
  const RUST = 0x735a4c, RUST2 = 0x85593a;
  const CONC = 0x918c82, GREY = 0x9b9ea6, WHITE = 0xb9bcc0, BLUE = 0x2f4f7d, ROOF = 0xb2b6b8, DARK = 0x26272b;

  // gable line helpers
  const gy = x => x <= XR ? EAVE + (x - XL) / (XR - XL) * (RIDGE - EAVE)
                          : EAVE + (XM - x) / (XM - XR) * (RIDGE - EAVE);
  const gl = y => y <= EAVE ? XL : XL + (y - EAVE) / (RIDGE - EAVE) * (XR - XL);
  const gr = y => y <= EAVE ? XM : XM - (y - EAVE) / (RIDGE - EAVE) * (XM - XR);
  const ay = x => AH + (x - XM) / (XS - XM) * (AL - AH);

  // ---------- main hall volumes ----------
  caja(XL, XM, 0, EAVE, ZR, ZB, 'concreto', CONC);
  caja(XM, XD, 0, AL, ZR, ZB, 'concreto', WHITE);
  // front zone, leaving the big portal recessed
  const front = (z0, z1, mat, c) => {
    caja(XL, PX0, 0, EAVE, z0, z1, mat, c);
    caja(PX0, PX1, PY, EAVE, z0, z1, mat, c);
    caja(PX1, XM, 0, EAVE, z0, z1, mat, c);
  };
  front(ZF, 15.2, 'liso', SCR);
  front(15.2, ZR, 'concreto', CONC);
  caja(XM, XS, 0, AL, ZF, 15.2, 'liso', SCR);
  caja(XM, XD, 0, AL, 15.2, ZR, 'concreto', WHITE);

  // gables, front and back
  const gable = (z, mat, c, c2) => {
    cuad([XL, EAVE - 0.1, z], [XR, EAVE - 0.1, z], [XR, RIDGE, z], [XL, EAVE, z], mat, c);
    cuad([XR, EAVE - 0.1, z], [XM, EAVE - 0.1, z], [XM, EAVE, z], [XR, RIDGE, z], mat, c);
    cuad([XM, AL - 0.1, z], [XS, AL - 0.1, z], [XS, AL, z], [XM, AH, z], mat, c2);
  };
  gable(ZF, 'liso', SCR, SCR);
  gable(ZB, 'concreto', CONC, WHITE);

  // ---------- roofs ----------
  cuad([XL - 0.1, EAVE, ZF], [XR, RIDGE, ZF], [XR, RIDGE, ZB], [XL - 0.1, EAVE, ZB], 'metal', ROOF);
  cuad([XR, RIDGE, ZF], [XM, EAVE, ZF], [XM, EAVE, ZB], [XR, RIDGE, ZB], 'metal', ROOF);
  cuad([XM, AH, ZF], [XS, AL, ZF], [XS, AL, ZB], [XM, AH, ZB], 'metal', ROOF);
  caja(XR - 0.25, XR + 0.25, RIDGE - 0.1, RIDGE + 0.08, 15.1, ZB, 'metal', 0x9da1a4);
  // translucent roof sheets
  for (let i = 0; i < 7; i++) {
    const z = 19 + i * 5.4;
    cuad([3, gy(3) + 0.04, z], [10.5, gy(10.5) + 0.04, z], [10.5, gy(10.5) + 0.04, z + 1], [3, gy(3) + 0.04, z + 1], 'liso', 0xd3d8d6);
    cuad([14.3, gy(14.3) + 0.04, z], [21.8, gy(21.8) + 0.04, z], [21.8, gy(21.8) + 0.04, z + 1], [14.3, gy(14.3) + 0.04, z + 1], 'liso', 0xd3d8d6);
  }

  // ---------- perforated steel screen: panels on the solid part ----------
  const RH = 1.17, CW = (XM - XL) / 10;
  for (let j = 0; j < 8; j++) {
    const y1 = TOP - j * RH, y0 = y1 - RH;
    for (let i = 0; i < 10; i++) {
      const a = XL + i * CW, b = a + CW;
      if (Math.min(gy(a), gy(b)) < y1) continue;
      if (y0 < PY && b > PX0 && a < PX1) continue;
      const k = (i * 7 + j * 5 + i * j) % 6;
      let c = k < 2 ? SCR2 : (k === 3 ? SCR3 : SCR);
      if ((i === 8 && j === 3) || (i === 0 && j === 4) || (i === 1 && j === 6) || (i === 6 && j === 2)) c = 0x67595a;
      pano('frente', a, b, y0, y1, ZF - 0.01, 'liso', c);
    }
  }
  // rust stains
  const rust = [[22.3, 22.8, 7.2, 8.45, RUST2], [22.8, 24.05, 7.2, 8.05, RUST2], [19.9, 21.2, 7.2, 8.3, RUST],
    [0.9, 1.45, 7.15, 8.05, RUST], [2.4, 3.1, 7.15, 8.05, RUST], [16.6, 17.0, 8.3, 9.5, RUST],
    [3.1, 5.6, 5.4, 5.9, RUST], [14.9, 15.2, 8.0, 9.9, RUST]];
  for (const r of rust) pano('frente', r[0], r[1], r[2], r[3], ZF - 0.02, 'liso', r[4]);

  // fine perforation rows
  for (let y = 3.4; y < 11.3; y += 0.234) {
    const l = gl(y + 0.05), r = gr(y + 0.05);
    if (r - l < 0.3) continue;
    if (y < PY) {
      pano('frente', l, PX0, y, y + 0.05, ZF - 0.025, 'liso', 0x514f58);
      pano('frente', PX1, r, y, y + 0.05, ZF - 0.025, 'liso', 0x514f58);
    } else pano('frente', l, r, y, y + 0.05, ZF - 0.025, 'liso', 0x514f58);
    if (y < AL - 0.1) pano('frente', XM, XS, y, y + 0.05, ZF - 0.025, 'liso', 0x514f58);
  }

  // ---------- see-through lattice above the gables ----------
  const P = 0.234, W = 0.135, ZL = ZF + 0.02;
  const strip = (a, b, y0, y1, z, c) => {
    if (b - a > 0.05) cuad([a, y0, z], [b, y0, z], [b, y1, z], [a, y1, z], 'liso', c);
  };
  for (let y = EAVE; y < TOP - 0.05; y += P) {
    const t = Math.min(y + W, TOP);
    if (y >= RIDGE) strip(XL, XM, y, t, ZL, LAT);
    else {
      strip(XL, gl(y) + 0.1, y, t, ZL, LAT);
      strip(gr(y) - 0.1, XM, y, t, ZL, LAT);
    }
  }
  for (let x = XL; x < XM - 0.05; x += P) {
    const b = Math.min(x + W, XM);
    const rusty = x > 22.2 && x < 22.8;
    cuad([x, gy(x) - 0.05, ZL + 0.01], [b, gy(b) - 0.05, ZL + 0.01], [b, TOP, ZL + 0.01], [x, TOP, ZL + 0.01], 'liso', rusty ? RUST2 : LAT);
  }
  for (let y = AL; y < ATOP - 0.05; y += P) {
    const t = Math.min(y + W, ATOP);
    const a = y >= AH ? XM : XM + (AH - y) / (AH - AL) * (XS - XM) - 0.1;
    strip(Math.max(XM, a), XS, y, t, ZL, LAT);
  }
  for (let x = XM; x < XS - 0.05; x += P) {
    const b = Math.min(x + W, XS);
    cuad([x, ay(x) - 0.05, ZL + 0.01], [b, ay(b) - 0.05, ZL + 0.01], [b, ATOP, ZL + 0.01], [x, ATOP, ZL + 0.01], 'liso', LAT);
  }

  // panel seams and screen frame
  for (let i = 0; i <= 10; i++) {
    const x = Math.min(Math.max(XL + i * CW, XL + 0.03), XM - 0.03);
    const y0 = (x > PX0 && x < PX1) ? PY : 0;
    caja(x - 0.025, x + 0.025, y0, TOP, ZF - 0.05, ZF + 0.08, 'metal', SEAM);
  }
  for (let j = 0; j < 8; j++) {
    const y = TOP - j * RH;
    if (y - 0.05 < PY) {
      caja(XL, PX0, y - 0.05, y, ZF - 0.045, ZF + 0.07, 'metal', SEAM);
      caja(PX1, XM, y - 0.05, y, ZF - 0.045, ZF + 0.07, 'metal', SEAM);
    } else caja(XL, XM, y - 0.05, y, ZF - 0.045, ZF + 0.07, 'metal', SEAM);
  }
  for (let i = 1; i <= 3; i++) {
    const x = XM + i * (XS - XM) / 3 - 0.03;
    caja(x - 0.025, x + 0.025, 0, ATOP, ZF - 0.05, ZF + 0.08, 'metal', SEAM);
  }
  for (let j = 0; j < 5; j++) {
    const y = ATOP - j * RH;
    caja(XM, XS, y - 0.05, y, ZF - 0.045, ZF + 0.07, 'metal', SEAM);
  }
  // mast on the ridge
  caja(XR - 0.04, XR + 0.04, RIDGE - 0.1, 12.4, ZF - 0.02, ZF + 0.06, 'metal', 0x3a3a3e);

  // ---------- portal ----------
  pano('frente', PX0, PX1, 0, PY, ZR - 0.02, 'liso', DARK);
  ventana('frente', PX0 + 0.1, PX0 + 2.1, 3.3, PY - 0.1, ZR - 0.03, {vidrio: 0x2b3238, marco: 0x55565a, nx: 4, ny: 3});
  ventana('frente', PX0 + 2.2, PX1 - 0.1, 4.2, PY - 0.1, ZR - 0.03, {vidrio: 0x22282d, marco: 0x3b3c40, nx: 4, ny: 1});
  for (let i = 0; i < 4; i++) {
    const a = PX0 + 0.1 + i * 1.25;
    caja(a, a + 1.2, 0, i < 2 ? 3.2 : 4.1, ZR - 0.1, ZR, 'metal', 0x3a3b40);
  }
  caja(PX0 - 0.08, PX0, 0, PY, ZF - 0.06, ZF + 0.1, 'metal', SEAM);
  caja(PX1, PX1 + 0.08, 0, PY, ZF - 0.06, ZF + 0.1, 'metal', SEAM);
  caja(PX0 - 0.08, PX1 + 0.08, PY, PY + 0.1, ZF - 0.06, ZF + 0.1, 'metal', SEAM);

  // ---------- left side: blank block wall with blue eave ----------
  for (let i = 0; i < 9; i++) {
    const z = 15.3 + i * 5.2;
    caja(XL - 0.06, XL + 0.05, 0, EAVE - 0.1, z, z + 0.35, 'concreto', 0x857f75);
  }
  caja(XL - 0.05, XL + 0.05, 4.0, 4.2, 15.2, ZB, 'concreto', 0x857f75);
  caja(XL - 0.12, XL + 0.12, EAVE - 0.12, EAVE + 0.12, 15.2, ZB, 'metal', BLUE);

  // ---------- right side: pale wall, dark clerestory, blue eave ----------
  pano('der', 15.2, ZB, 0, 3.3, XD + 0.01, 'liso', GREY);
  pano('der', 15.2, ZB, 4.8, 6.5, XD + 0.01, 'liso', 0x34373c);
  const bay = (ZB - 15.4) / 12;
  for (let i = 0; i < 12; i++) {
    const a = 15.4 + i * bay;
    ventana('der', a + 0.12, a + bay - 0.12, 4.95, 6.4, XD + 0.015, {vidrio: 0x2f3a42, marco: 0x4a4d52, saliente: 0.04, nx: 4, ny: 2});
    caja(XD - 0.05, XD + 0.07, 3.3, 6.5, a - 0.1, a + 0.1, 'liso', 0xa7aaae);
  }
  caja(XD - 0.05, XD + 0.06, 4.7, 4.82, 15.2, ZB, 'liso', 0xc8cacc);
  caja(XD - 0.1, 31.08, 6.5, 6.78, 15.2, ZB, 'metal', BLUE);
  for (const z of [17.2, 20.0, 31.0, 34.0, 45.0, 48.0])
    ventana('der', z, z + 1.4, 2.35, 3.2, XD + 0.015, {vidrio: 0x343b42, marco: 0x5b5e63, nx: 3, ny: 1});

  // ---------- back ----------
  for (let i = 0; i < 5; i++)
    ventana('fondo', 2.2 + i * 4.4, 5 + i * 4.4, 5.4, 6.7, ZB, {vidrio: 0x3a444b, marco: 0x55585c, nx: 4, ny: 1});
  caja(10, 14.6, 0, 4.4, ZB - 0.05, ZB + 0.05, 'metal', 0x55585e);

  // ---------- low front block (behind the street wall) ----------
  caja(3.4, 15.4, 0, 3.3, 7.8, ZF, 'concreto', 0xa3a29f);
  techo(3.4, 15.4, 7.8, ZF, 3.32, 'metal', 0x7f8fa3);
  caja(3.4, 15.4, 3.3, 3.55, 7.8, 8.0, 'liso', 0xb0b2b5);
  caja(3.4, 3.6, 3.3, 3.55, 8.0, ZF, 'liso', 0xb0b2b5);
  caja(15.2, 15.4, 3.3, 3.55, 8.0, ZF, 'liso', 0xb0b2b5);
  for (let i = 0; i < 4; i++) {
    if (i === 2) continue;
    ventana('frente', 4.0 + i * 2.9, 6.2 + i * 2.9, 1.0, 2.5, 7.8, {vidrio: 0x3c4a54, marco: 0x6a6d70, nx: 3, ny: 1});
  }
  caja(10.2, 11.3, 0, 2.3, 7.74, 7.85, 'metal', 0x3b3d42);
  ventana('der', 9.5, 11.5, 1.0, 2.4, 15.4, {vidrio: 0x3c4a54, marco: 0x6a6d70, nx: 2, ny: 1});

  // ---------- right front strip: grey street wall ----------
  const Z0 = 0.25;
  caja(24.15, XD, 0, 2.95, Z0, ZF, 'liso', GREY);
  techo(24.15, XD, Z0, ZF, 2.97, 'concreto', 0x85868a);
  caja(24.15, XD, 2.95, 3.3, Z0, Z0 + 0.18, 'liso', GREY);
  caja(XD - 0.18, XD, 2.95, 3.3, Z0 + 0.18, ZF, 'liso', GREY);
  caja(24.15, 24.33, 2.95, 3.3, Z0 + 0.18, ZF, 'liso', GREY);
  for (let i = 0; i < 6; i++) {
    const z = 0.3 + i * 2.8;
    caja(XD - 0.05, XD + 0.05, 0, 3.3, z, z + 0.22, 'liso', 0x8f929a);
  }
  pano('der', Z0, ZF, 0, 0.35, XD + 0.01, 'liso', 0x7d7f85);
  caja(24.15, 24.6, 0, 3.4, Z0 - 0.06, Z0 + 0.2, 'liso', 0xa9abb1);
  // pedestrian door
  caja(26.0, 27.0, 0, 2.3, Z0 - 0.05, Z0 + 0.05, 'metal', DARK);
  caja(25.93, 27.07, 2.3, 2.38, Z0 - 0.07, Z0 + 0.05, 'metal', 0x6d7077);

  // guard booth
  const b0 = 27.4, b1 = 29.1, bz = -1.1;
  caja(b0, b1, 0, 2.35, bz, Z0 + 0.02, 'liso', 0xdedfdd);
  caja(b0 - 0.08, b1 + 0.08, 2.35, 2.45, bz - 0.1, Z0 + 0.02, 'liso', 0xeceded);
  ventana('frente', b0 + 0.12, b1 - 0.12, 1.35, 2.2, bz, {vidrio: 0x55636b, marco: 0xf0f0ee, nx: 2, ny: 1});
  ventana('der', bz + 0.12, Z0 - 0.12, 1.35, 2.2, b1, {vidrio: 0x55636b, marco: 0xf0f0ee, nx: 2, ny: 1});
  ventana('izq', bz + 0.12, Z0 - 0.12, 1.35, 2.2, b0, {vidrio: 0x55636b, marco: 0xf0f0ee});
  for (let i = 0; i < 6; i++) {
    const y = 0.15 + i * 0.19;
    caja(b0 - 0.02, b1 + 0.02, y, y + 0.04, bz - 0.02, Z0, 'liso', 0xb9bbba);
  }
}
