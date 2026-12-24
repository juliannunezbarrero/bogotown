export const medidas = { ancho: 13.9, fondo: 57.0, alto: 43.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc9ccd0, GRIS = 0xa3a8ae, REJ = 0xb4b9bf, OSC = 0x343d46;
  const VF = 0x4a7a92, VF2 = 0x3a667d, VL = 0x22384a, VL2 = 0x1b2d3c, VC = 0x55788c;
  const CREMA = 0xc4c0b4, NEGRO = 0x20262b;
  const PB = 4.2, H = 3.2, R = 13.45, ZF = 22.5;
  const XT = 4.5, YT = PB + 4 * H, TOP = PB + 11 * H;
  const X0 = 0.5, BAY = (R - 0.05 - X0) / 9;

  // ---------- Main volumes ----------
  caja(0, R, PB, YT, 0, ZF, 'liso', BLANCO);
  caja(XT, R, YT, TOP, 0, ZF, 'liso', BLANCO);
  // ground floor, set back under the upper storeys
  caja(4.7, 12.7, 0, PB, 1.0, 56.6, 'liso', 0x4a5157);
  caja(0.1, 4.7, 0, PB, 8, 56.6, 'concreto', 0xa9aaa8);
  caja(0.1, 1.2, 0, PB, 0.7, 8, 'liso', 0xa4abb4);
  techo(0.1, 4.7, ZF, 56.6, PB + 0.02, 'concreto', 0x85878a);

  // ---------- Garage ----------
  pano('frente', 1.2, 4.7, 0, PB, 7.97, 'liso', 0x3a3c3e);
  pano('frente', 1.2, 2.7, 0, PB, 7.94, 'liso', 0xd2d1ca);
  pano('frente', 1.2, 4.7, 0, 0.55, 7.91, 'liso', 0x1d1d1d);
  pano('frente', 1.2, 4.7, 0.55, 0.85, 7.91, 'liso', 0xd99a22);
  pano('der', 1.0, 8, 0, PB, 1.22, 'liso', 0xd2d1ca);
  pano('der', 1.0, 8, 0, 0.55, 1.24, 'liso', 0x1d1d1d);
  pano('der', 1.0, 8, 0.55, 0.85, 1.24, 'liso', 0xd99a22);
  pano('izq', 1.0, 8, 0, PB, 4.68, 'liso', 0x686b6d);
  caja(4.5, 4.8, 0, PB, 0.75, 1.05, 'metal', 0xd5d8da);

  // ---------- Shopfront ----------
  ventana('frente', 4.85, 6.95, 0.15, PB - 0.05, 0.98, {vidrio: 0x20343f, marco: 0xb9bec2, nx: 2, ny: 1});
  caja(6.92, 7.06, 0, PB, 0.8, 1.0, 'metal', 0xc3c7ca);
  caja(9.88, 10.02, 0, PB, 0.8, 1.0, 'metal', 0xc3c7ca);
  ventana('frente', 7.06, 7.8, 0.1, 3.05, 0.98, {vidrio: 0x2b3a40, marco: 0x8e9599});
  ventana('frente', 7.8, 9.2, 0.05, 3.05, 0.98, {vidrio: 0x171c1e, marco: 0x8e9599, nx: 2, ny: 1});
  ventana('frente', 9.2, 9.88, 0.1, 3.05, 0.98, {vidrio: 0x2b3a40, marco: 0x8e9599});
  caja(7.06, 9.88, 3.05, PB, 0.86, 1.0, 'liso', 0x20303a);
  aviso('frente', 7.15, 9.8, 3.2, 4.05, 0.83, "DUNKIN'", {fondo: 0x20303a, tinta: 0xff5a2a});
  ventana('frente', 10.02, 12.65, 0.15, PB - 0.05, 0.98, {vidrio: 0x20343f, marco: 0xb9bec2, nx: 2, ny: 1});
  aviso('frente', 11.6, 12.45, 3.2, 3.8, 0.9, 'AC 100 N° 13-95', {fondo: 0x20262b, tinta: 0xf0f0f0});

  // ---------- Ground floor, right side ----------
  pano('der', 1.05, 56.5, 0.15, PB - 0.05, 12.72, 'vidrio', 0x1f303a);
  for (let i = 0; i <= 37; i++) {
    const z = 1.05 + i * 1.49;
    if (z > 18.4 && z < 21.6) continue;
    caja(12.7, 12.84, 0, PB, z, z + 0.12, 'metal', 0xbcc1c5);
  }
  caja(12.7, 12.8, 0, 0.2, 1, 56.6, 'liso', NEGRO);
  caja(12.7, 12.78, 3.1, 4.05, 2.6, 6.2, 'liso', 0x20303a);
  aviso('der', 2.7, 6.1, 3.15, 4.0, 12.81, "DUNKIN'", {fondo: 0x20303a, tinta: 0xff5a2a});
  // lobby entrance with white canopy
  caja(12.7, 13.75, 3.05, 3.4, 18.5, 21.5, 'metal', 0xe0e2e3);
  caja(12.7, 13.6, 0, 3.05, 18.6, 18.75, 'metal', 0xd0d3d5);
  caja(12.7, 13.6, 0, 3.05, 21.25, 21.4, 'metal', 0xd0d3d5);
  ventana('der', 18.75, 21.25, 0.05, 3.05, 13.35, {vidrio: 0x38505b, marco: 0xd0d3d5, nx: 3, ny: 1});
  caja(12.7, 13.35, 0, 3.05, 18.75, 21.25, 'liso', 0x38464e);

  // ---------- Glazed storeys ----------
  for (let f = 0; f < 11; f++) {
    const y = PB + f * H, torre = f >= 4;
    const x0 = torre ? X0 + 3 * BAY : X0;
    const x1 = R - 0.05, n0 = torre ? 3 : 0;
    // front
    if (f === 4) {
      caja(XT, R, y, y + 0.8, -0.1, 0, 'liso', 0xd3d5d8);
    } else {
      caja(x0, R, y, y + 0.1, -0.1, 0, 'metal', BLANCO);
      pano('frente', x0, x1, y + 0.1, y + 0.78, -0.02, 'vidrio', VF2);
    }
    caja(x0, x1, y + 0.78, y + 1.06, -0.08, 0, 'metal', REJ);
    pano('frente', x0, x1, y + 1.06, y + H, -0.02, 'vidrio', VF);
    pano('frente', x0, x1, y + 1.66, y + 1.7, -0.04, 'metal', OSC);
    for (let i = n0; i < 9; i++) {
      const a = X0 + i * BAY;
      for (let k = 0; k < 3; k++)
        pano('frente', a + 0.1, a + BAY - 0.1, y + 0.835 + k * 0.065, y + 0.865 + k * 0.065, -0.09, 'liso', 0x636b73);
    }
    // right side
    caja(R, R + 0.1, y, y + 0.1, 0, ZF, 'metal', BLANCO);
    pano('der', 0.05, 16, y + 0.1, y + 0.78, R + 0.02, 'vidrio', VL2);
    pano('der', 16, ZF, y + 0.1, y + 0.78, R + 0.02, 'vidrio', VC);
    caja(R, R + 0.08, y + 0.78, y + 1.06, 0.05, ZF, 'metal', REJ);
    pano('der', 0.05, ZF, y + 0.9, y + 0.94, R + 0.09, 'liso', 0x737b83);
    pano('der', 0.05, 16, y + 1.06, y + H, R + 0.02, 'vidrio', VL);
    pano('der', 16, ZF, y + 1.06, y + H, R + 0.02, 'vidrio', VC);
    pano('der', 0.05, ZF, y + 1.66, y + 1.7, R + 0.04, 'metal', OSC);
    // horizontal sunshades turning the corner
    for (let k = 0; k < 4; k++) {
      const yl = y + 2.42 + k * 0.2;
      const c = k === 3 ? 0x59636d : 0x7d8790;
      caja(x0 - 0.05, 13.9, yl, yl + 0.07, -0.45, 0, 'metal', c);
      caja(R, 13.9, yl, yl + 0.07, 0, 16, 'metal', c);
    }
  }
  // continuous vertical mullions
  for (let i = 0; i <= 9; i++) {
    const x = X0 + i * BAY;
    caja(x - 0.025, x + 0.025, PB + 0.1, i >= 3 ? TOP : YT, -0.05, 0, 'metal', OSC);
  }
  for (let i = 0; i <= 15; i++) {
    const z = 0.03 + i * 1.494;
    caja(R, R + 0.05, PB + 0.1, TOP, z, z + 0.05, 'metal', i === 0 ? BLANCO : OSC);
  }
  // pale panelled edge and lower fascia
  caja(0, X0 - 0.03, PB, YT, -0.1, 0, 'liso', BLANCO);
  caja(XT, X0 + 3 * BAY - 0.03, YT, TOP, -0.1, 0, 'liso', BLANCO);
  caja(0, R + 0.1, PB - 0.16, PB + 0.1, -0.12, 0.1, 'metal', BLANCO);
  caja(R - 0.1, R + 0.12, PB - 0.16, PB + 0.1, 0, ZF, 'metal', BLANCO);
  for (let k = 1; k < 22; k++) {
    const y = PB + k * 1.6;
    if (y < YT) {
      pano('frente', 0, X0 - 0.03, y, y + 0.025, -0.11, 'liso', 0x858b91);
      pano('izq', 0, ZF, y, y + 0.025, -0.0 + 0, 'liso', 0x9a9fa4);
    } else {
      pano('frente', XT, X0 + 3 * BAY - 0.03, y, y + 0.025, -0.11, 'liso', 0x858b91);
      pano('izq', 0, ZF, y, y + 0.025, XT - 0.01, 'liso', 0x9a9fa4);
    }
  }

  // ---------- Terrace on the left shoulder ----------
  techo(0, XT, 0, ZF, YT + 0.02, 'concreto', 0x8f8d88);
  caja(0, XT, YT, YT + 0.75, -0.1, 0.15, 'liso', 0xd3d5d8);
  caja(0, 0.2, YT, YT + 0.75, 0.15, ZF, 'liso', BLANCO);
  caja(0, XT, YT + 0.75, YT + 0.83, -0.14, 0.2, 'metal', 0x3c4247);
  caja(0, XT, YT, YT + 0.75, ZF - 0.2, ZF, 'liso', BLANCO);
  baranda('frente', 0.05, XT, YT + 0.83, 0.05, {alto: 0.75, color: 0x757d83, vidrio: 0xa9bcc4});
  baranda('izq', 0.1, ZF, YT + 0.75, 0.1, {alto: 0.8, color: 0x757d83, vidrio: 0xa9bcc4});
  caja(2.7, 4.3, YT, YT + 0.95, 0.4, 1.1, 'concreto', 0x77746d);

  // ---------- Front tower roof ----------
  techo(XT, R, 0, ZF, TOP + 0.02, 'concreto', 0x85878a);
  caja(XT, R + 0.1, TOP, TOP + 0.6, -0.12, 0.2, 'metal', 0x9298a0);
  caja(R - 0.2, R + 0.1, TOP, TOP + 0.6, 0.2, ZF, 'metal', 0x9298a0);
  caja(XT, XT + 0.2, TOP, TOP + 0.6, 0.2, ZF, 'liso', BLANCO);
  caja(XT + 0.2, R - 0.2, TOP, TOP + 0.55, 0.2, 0.9, 'liso', 0x55514a);
  caja(R - 0.9, R - 0.2, TOP, TOP + 0.55, 0.9, 15, 'liso', 0x55514a);
  caja(6.2, 11.6, TOP, TOP + 2.5, 17.5, ZF, 'liso', 0x7c838a);
  baranda('der', 15, ZF, TOP + 0.6, R - 0.05, {alto: 0.8, color: 0x6c7379, cada: 0.6});
  // spiky planting along the parapet
  const hoja = (x, z, k, y, h) => {
    const d = ((k * 7) % 5 - 2) * 0.13, e = ((k * 3) % 5 - 2) * 0.1;
    const c = k % 3 ? 0x5b6844 : 0x7c7350;
    cuad([x - 0.05, y, z], [x + 0.05, y, z], [x + d + 0.02, y + h, z + e], [x + d - 0.02, y + h, z + e], 'liso', c);
    cuad([x, y, z - 0.05], [x, y, z + 0.05], [x - d, y + h * 0.8, z - e + 0.02], [x - d, y + h * 0.8, z - e - 0.02], 'liso', c);
  };
  for (let k = 0; k < 34; k++) hoja(XT + 0.6 + k * 0.235, 0.55, k, TOP + 0.5, 0.65 + (k * 5 % 7) * 0.09);
  for (let k = 0; k < 48; k++) hoja(R - 0.55, 1 + k * 0.285, k, TOP + 0.5, 0.65 + (k * 5 % 7) * 0.09);
  for (let k = 0; k < 12; k++) hoja(2.9 + k * 0.11, 0.75, k, YT + 0.9, 0.6 + (k * 5 % 7) * 0.08);

  // ---------- Rear volume with balconies ----------
  const ZB = 56.6, XB = 12.3, HB = 2.95, TB = PB + 13 * HB;
  caja(XT, XB, PB, TB, ZF, ZB, 'liso', CREMA);
  // tall pier separating both volumes, and closing wall at the back
  caja(XB - 0.3, 13.75, PB - 0.16, 43.1, ZF - 0.1, ZF + 1.2, 'liso', GRIS);
  caja(XB, R, PB, TB, ZB - 0.35, ZB, 'liso', BLANCO);
  for (let k = 1; k < 25; k++)
    pano('der', ZF - 0.1, ZF + 1.2, PB + k * 1.55, PB + k * 1.55 + 0.025, 13.76, 'liso', 0x7e848a);
  const zb0 = ZF + 1.2, zb1 = ZB - 0.35, paso = (zb1 - zb0) / 6;
  for (let f = 0; f < 13; f++) {
    const y = PB + f * HB;
    caja(XB, R, y - 0.05, y + 0.18, zb0, zb1, 'liso', 0xb5b7b8);
    caja(R - 0.15, R + 0.05, y - 0.15, y + 0.72, zb0, zb1, 'liso', 0xc6c8c9);
    baranda('der', zb0, zb1, y + 0.72, R - 0.05, {alto: 0.5, color: 0xaeb6ba, vidrio: 0x9db4b9});
    for (let i = 0; i < 6; i++) {
      const a = zb0 + i * paso;
      ventana('der', a + 0.75, a + paso - 0.45, y + 0.2, y + 2.6, XB, {vidrio: 0x27343b, marco: 0x50585d, nx: 3, ny: 1});
      if (i === 3) caja(XB, R - 0.15, y + 0.18, y + HB - 0.05, a - 0.08, a + 0.08, 'liso', CREMA);
    }
    // left side of the rear volume (inferred)
    pano('izq', ZF, ZB, y, y + 0.22, XT - 0.02, 'liso', GRIS);
    for (let i = 0; i < 5; i++) {
      const a = ZF + 2 + i * 6.5;
      ventana('izq', a, a + 3, y + 0.95, y + 2.5, XT, {vidrio: 0x3b515c, marco: 0x6a7278, nx: 2, ny: 1});
    }
    // back (inferred)
    pano('fondo', XT, R, y, y + 0.22, ZB + 0.02, 'liso', GRIS);
    for (let i = 0; i < 3; i++) {
      const a = XT + 0.6 + i * 2.75;
      ventana('fondo', a, a + 2.1, y + 0.8, y + 2.5, ZB, {vidrio: 0x3b515c, marco: 0x6a7278, nx: 2, ny: 1});
    }
  }
  // ground floor openings at the back
  ventana('fondo', 5.4, 8.4, 0.3, 3.2, 56.6, {vidrio: 0x2a3a43, marco: 0x6a7278, nx: 3, ny: 1});
  ventana('fondo', 9.2, 12.2, 0.3, 3.2, 56.6, {vidrio: 0x2a3a43, marco: 0x6a7278, nx: 3, ny: 1});
  // roof slab with cornice, parapet
  caja(XT, 13.7, TB, TB + 0.35, ZF, 57, 'liso', 0xb9bcbe);
  techo(XT + 0.2, 13.5, ZF + 0.2, 56.8, TB + 0.37, 'concreto', 0x85878a);
  caja(XT, 13.7, TB + 0.35, 43.3, ZF, ZF + 0.2, 'liso', GRIS);
  caja(XT, 13.7, TB + 0.35, 43.3, 56.8, 57, 'liso', GRIS);
  caja(XT, XT + 0.2, TB + 0.35, 43.3, ZF + 0.2, 56.8, 'liso', GRIS);
  caja(13.5, 13.7, TB + 0.35, 43.3, ZF + 0.2, 56.8, 'liso', GRIS);
  caja(6.5, 10.5, TB + 0.35, 43.4, 34, 40, 'liso', 0x8d9296);
}
