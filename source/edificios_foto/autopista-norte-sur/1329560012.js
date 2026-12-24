export const medidas = { ancho: 13.6, fondo: 25.0, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.6, D = 25.0;
  const BL = 0xdadbd9, BL2 = 0xcfd1d0, GR = 0xb4b5b2, AZ = 0x2c3b60, AZ2 = 0x263a66, AZ3 = 0x1c2b4e;
  const H = 7.4, HT = 8.4, XT = 4.7, ZT = 5.5, F = 0.25, B = 2.05;

  // ---------- Massing ----------
  caja(0, W, 0, 6.2, F, D, 'concreto', BL2);          // main warehouse body
  caja(0, XT, 6.2, 7.9, F, ZT, 'concreto', BL);       // taller front-left volume

  // ---------- Front skin with real openings ----------
  const D0 = 0.95, D1 = 2.55, DH = 3.1;    // louvred door
  const S0 = 8.55, S1 = 11.95, SH = 2.75;  // roller shutter
  const G0 = 12.3, G1 = 13.5, GH = 2.9;    // garage door at the right end
  caja(0, D0, 0, DH, 0, F, 'concreto', BL);
  caja(D1, S0, 0, DH, 0, F, 'concreto', BL);
  caja(S0, S1, 0, 0.3, 0, F, 'concreto', GR);
  caja(S0, S1, SH, DH, 0, F, 'concreto', BL);
  caja(S1, G0, 0, DH, 0, F, 'concreto', BL);
  caja(G0, G1, GH, DH, 0, F, 'concreto', BL);
  caja(G1, W, 0, DH, 0, F, 'concreto', BL);
  caja(0, XT, DH, HT, 0, F, 'concreto', BL);
  caja(XT, W, DH, H, 0, F, 'concreto', BL);

  // Blue painted base
  const base = [[0, D0], [D1, S0], [S1, G0], [G1, W]];
  for (const [a, b] of base) caja(a, b, 0, B, -0.02, 0, 'liso', AZ);

  // ---------- Parapets ----------
  caja(0, 0.2, 6.2, H, ZT, D, 'concreto', BL2);
  caja(W - 0.2, W, 6.2, H, F, D, 'concreto', BL2);
  caja(0.2, W - 0.2, 6.2, H, D - 0.2, D, 'concreto', BL2);
  caja(0, 0.2, 7.9, HT, F, ZT, 'concreto', BL);
  caja(XT - 0.2, XT, 7.9, HT, F, ZT, 'concreto', BL);
  caja(0.2, XT - 0.2, 7.9, HT, ZT - 0.2, ZT, 'concreto', BL);
  // Weathered copings
  caja(0, XT, HT, HT + 0.06, 0, F, 'concreto', GR);
  caja(XT, W, H, H + 0.05, 0, F, 'concreto', GR);
  caja(W - 0.2, W, H, H + 0.05, F, D, 'concreto', GR);
  caja(0, 0.2, H, H + 0.05, ZT, D, 'concreto', GR);
  caja(0.2, W - 0.2, H, H + 0.05, D - 0.2, D, 'concreto', GR);

  // ---------- Roofs ----------
  techo(0.2, XT - 0.2, F, ZT - 0.2, 7.92, 'concreto', 0x8f908c);
  const ZR = 12.6, Y0 = 6.25, Y1 = 7.15, ZA = F, ZB = D - 0.2;
  inclinado(0.2, W - 0.2, Y0, ZA, Y1, ZR, 'metal', 0x9a9e9f);
  inclinado(0.2, W - 0.2, Y0, ZB, Y1, ZR, 'metal', 0x9a9e9f);
  // sheet joints
  for (let i = 1; i < 16; i++) {
    const x = 0.2 + i * (W - 0.4) / 16;
    inclinado(x - 0.04, x + 0.04, Y0 + 0.03, ZA, Y1 + 0.03, ZR, 'metal', 0x7f8486);
    inclinado(x - 0.04, x + 0.04, Y0 + 0.03, ZB, Y1 + 0.03, ZR, 'metal', 0x7f8486);
  }
  // translucent roof sheets
  const yr = z => z < ZR ? Y0 + (Y1 - Y0) * (z - ZA) / (ZR - ZA) : Y0 + (Y1 - Y0) * (ZB - z) / (ZB - ZR);
  for (const x of [6.0, 10.1]) {
    inclinado(x, x + 0.7, yr(7) + 0.04, 7, yr(11) + 0.04, 11, 'vidrio', 0xb9c6c8);
    inclinado(x, x + 0.7, yr(18) + 0.04, 18, yr(14) + 0.04, 14, 'vidrio', 0xb9c6c8);
  }
  caja(0.2, W - 0.2, Y1 - 0.06, Y1 + 0.07, ZR - 0.18, ZR + 0.18, 'metal', 0x858a8c);

  // ---------- Left bay: raised blank panel ----------
  caja(0, 0.85, 5.75, 7.9, -0.09, 0, 'concreto', 0xd4d6d5);
  caja(0, 0.88, 5.69, 5.75, -0.1, 0, 'concreto', GR);

  // ---------- Louvred entrance door ----------
  caja(D0, D1, 0, 0.12, 0, F, 'concreto', 0x8d8c87);
  ventana('frente', D0, D1, 0.12, DH, 0.2, {vidrio: 0x1d2735, marco: AZ3, grosor: 0.09, nx: 2, ny: 1});
  for (let i = 0; i < 15; i++) {
    const y = 0.3 + i * 0.18;
    caja(D0 + 0.08, D1 - 0.08, y, y + 0.06, 0.12, 0.2, 'metal', 0x2a3850);
  }
  caja(D0 - 0.07, D0, 0, DH + 0.07, -0.05, 0.05, 'metal', AZ);
  caja(D1, D1 + 0.07, 0, DH + 0.07, -0.05, 0.05, 'metal', AZ);
  caja(D0, D1, DH, DH + 0.07, -0.05, 0.05, 'metal', AZ);

  // ---------- Roller shutter ----------
  caja(S0, S1, 0.3, SH, 0.16, F, 'metal', AZ2);
  for (let i = 0; i < 18; i++) {
    const y = 0.36 + i * 0.13;
    caja(S0 + 0.06, S1 - 0.06, y, y + 0.085, 0.125, 0.16, 'metal', AZ2);
  }
  caja(S0, S0 + 0.07, 0.3, SH, 0.06, 0.16, 'metal', AZ3);
  caja(S1 - 0.07, S1, 0.3, SH, 0.06, 0.16, 'metal', AZ3);
  caja(S0, S1, 0.3, 0.37, 0.08, 0.16, 'metal', AZ3);

  // ---------- Garage door with vertical ribs ----------
  caja(G0, G1, 0, GH, 0.14, F, 'metal', AZ2);
  for (let i = 0; i < 9; i++) {
    const x = G0 + 0.08 + i * 0.123;
    caja(x, x + 0.055, 0.08, GH - 0.08, 0.1, 0.14, 'metal', 0x2d4474);
  }
  caja(G0, G1, GH - 0.07, GH, 0.06, 0.14, 'metal', AZ3);
  caja(G0, G0 + 0.05, 0, GH - 0.07, 0.06, 0.14, 'metal', AZ3);

  // ---------- Concrete step along the wall ----------
  caja(3.1, S1 + 0.15, 0, 0.17, -0.6, 0, 'concreto', 0x9b9a92);
  caja(3.1, S1 + 0.15, 0.17, 0.3, -0.35, 0, 'concreto', 0xa5a49c);

  // ---------- Downpipe, conduit and wall fittings ----------
  caja(2.92, 3.03, 4.75, 8.2, -0.12, 0, 'metal', 0xa3a7a8);
  caja(2.6, 3.03, 8.2, 8.3, -0.12, 0, 'metal', 0xa3a7a8);
  for (const y of [5.4, 6.5, 7.6]) caja(2.88, 3.07, y, y + 0.05, -0.14, 0, 'metal', 0x777c7e);
  caja(2.72, 3.0, 4.55, 4.78, -0.2, 0, 'metal', 0x6e7274);
  caja(2.95, 2.99, B, 4.55, -0.05, 0, 'metal', 0xb0b3b3);
  // lamp over the shutter
  caja(10.12, 10.42, 2.83, 3.1, -0.2, 0, 'metal', 0x25282c);
  caja(10.18, 10.36, 3.1, 3.17, -0.1, 0, 'metal', 0x55595c);
  // small dark boxes on the wall
  caja(8.45, 8.57, 3.75, 3.88, -0.1, 0, 'metal', 0x4a4d50);
  caja(13.3, 13.42, 4.5, 4.95, -0.08, 0, 'metal', 0x8b8f90);
  caja(13.34, 13.38, 4.95, H, -0.04, 0, 'metal', 0x8b8f90);
  // cameras beside the parapet step
  caja(4.85, 4.9, H + 0.05, 7.68, 0.08, 0.13, 'metal', 0xc9cccc);
  caja(4.8, 4.95, 7.62, 7.75, -0.15, 0.15, 'metal', 0xe4e6e6);
  caja(5.3, 5.35, H + 0.05, 7.58, 0.08, 0.13, 'metal', 0xc9cccc);
  caja(5.25, 5.4, 7.52, 7.65, -0.15, 0.15, 'metal', 0xe4e6e6);

  // ---------- Paint weathering ----------
  const st = [[3.7, 0.12, 0.8], [5.6, 0.1, 0.55], [6.7, 0.16, 0.9], [7.9, 0.09, 0.45], [9.3, 0.14, 0.7], [10.8, 0.1, 0.5], [12.4, 0.13, 0.85]];
  for (const [x, w, h] of st) {
    const t = x < XT ? HT : H;
    pano('frente', x, x + w, t - h, t, -0.006, 'concreto', 0xced0ce);
  }
  pano('frente', 6.7, 7.6, B, 2.5, -0.006, 'concreto', 0xcdccc6);

  // ---------- Party walls: shallow structural pilasters ----------
  for (let i = 0; i < 5; i++) {
    const z = 6.2 + i * 4.4;
    pano('izq', z, z + 0.3, 0, H, 0, 'concreto', 0xc3c5c4);
    pano('der', z, z + 0.3, 0, H, W, 'concreto', 0xc3c5c4);
  }

  // ---------- Back (inferred): high windows and service door ----------
  rejilla(0.8, W - 0.8, 4.2, 5.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.3, a1 - 0.3, y0, y1, D - 0.06, {vidrio: 0x4d5e69, marco: 0x5a6064, saliente: 0.05, nx: 3, ny: 1});
    pano('fondo', a0 + 0.36, a1 - 0.36, y0 + 0.06, y1 - 0.06, D, 'vidrio', 0x4d5e69);
  }, {margenX: 0.1, margenY: 0});
  pano('fondo', 6.1, 7.2, 0, 2.3, D, 'metal', AZ2);
}
