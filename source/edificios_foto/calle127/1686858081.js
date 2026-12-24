export const medidas = { ancho: 20.6, fondo: 18.6, alto: 17.5 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa87557, BR2 = 0x9c6a4e, BR3 = 0x8f6048;
  const NEGRO = 0x222427, ROOF = 0x85817a;
  const FH = 2.8, S0 = 0.9, S1 = 2.45;
  const XL = 3, XR = 17.8;          // ribbon-window volume
  const ZL = 2.5, ZR = 8.6;         // set-back of left and right wings
  const X0 = 0.1, X1 = 20.5, ZB = 18.5, ZB2 = 16;
  const ROOFY = 14.0, PAR = 14.9;
  const RET = 1.4, G = 0.15;        // glazed corner return, glass recess

  // ---------- main volumes ----------
  // body behind the ribbon windows
  caja(XL, XR, 0, ROOFY, RET, ZB2, 'ladrillo', BR);
  // left wing, set back
  caja(X0, XL, 0, ROOFY, ZL, ZB2, 'ladrillo', BR2);
  // right rear wing
  caja(XR, X1, 0, ROOFY, ZR, ZB, 'ladrillo', BR2);
  // rear body
  caja(6, XR, 0, ROOFY, ZB2, ZB, 'ladrillo', BR2);

  // brick bands of the front volume
  caja(XL, XR, 0, S0, 0, RET, 'ladrillo', BR);
  for (let k = 0; k < 5; k++) {
    const a = k * FH + S1;
    const b = k < 4 ? (k + 1) * FH + S0 : ROOFY;
    caja(XL, XR, a, b, 0, RET, 'ladrillo', BR);
  }

  // diagonal security lattice, clipped to its pane
  function celosia(a0, a1, y0, y1, z, paso) {
    const w = a1 - a0, h = y1 - y0, t = 0.018, col = 0xc9cac4;
    for (let c = paso; c < w + h - 0.05; c += paso) {
      const u0 = Math.max(0, c - h), u1 = Math.min(w, c);
      const v0 = c - u0, v1 = c - u1;
      cuad([a0 + u0, y0 + v0 - t, z], [a0 + u1, y0 + v1 - t, z],
           [a0 + u1, y0 + v1 + t, z], [a0 + u0, y0 + v0 + t, z], 'liso', col);
      cuad([a1 - u0, y0 + v0 - t, z], [a1 - u1, y0 + v1 - t, z],
           [a1 - u1, y0 + v1 + t, z], [a1 - u0, y0 + v0 + t, z], 'liso', col);
    }
  }

  // ---------- ribbon windows ----------
  const vidIzq = [0x4a5254, 0x465054, 0x3e484c, 0x59656a, 0x7d898d];
  const vidDer = [0x687072, 0x4c5759, 0xc3c7c6, 0x465154, 0x8f9b9f];
  for (let k = 0; k < 5; k++) {
    const y0 = k * FH + S0, y1 = k * FH + S1;
    // recessed core behind the glass
    caja(XL + 0.15, XR - G, y0, y1, G, RET, 'liso', NEGRO);
    // left pair of panes
    ventana('frente', XL + 0.15, 8.6, y0, y1, G, {vidrio: vidIzq[k], marco: NEGRO, nx: 2, ny: 1});
    // black vertical panel
    caja(8.6, 9.15, y0, y1, 0.04, G + 0.05, 'metal', 0x17191b);
    pano('frente', 9.15, 9.22, y0, y1, 0.05, 'metal', 0xb9bcba);
    // right-hand long window
    ventana('frente', 9.2, XR - G, y0, y1, G, {vidrio: vidDer[k], marco: NEGRO, nx: 4, ny: 1});
    // glazed corner return
    ventana('der', G, RET, y0, y1, XR - G, {vidrio: vidDer[k], marco: NEGRO, nx: 1, ny: 1});
    // dark sill and head trims
    caja(XL, XR, y0 - 0.05, y0, -0.03, 0.02, 'metal', 0x34332f);
    caja(XL, XR, y1, y1 + 0.05, -0.03, 0.02, 'metal', 0x34332f);
    if (k < 2) {
      celosia(XL + 0.22, 5.83, y0 + 0.05, y1 - 0.05, 0.07, 0.29);
      celosia(5.92, 8.53, y0 + 0.05, y1 - 0.05, 0.07, 0.29);
    }
    if (k === 2) {
      // white horizontal blinds
      for (let i = 1; i < 11; i++) {
        const y = y0 + 0.05 + i * 0.132;
        pano('frente', 9.28, XR - G - 0.08, y, y + 0.03, G - 0.03, 'liso', 0x8f9493);
        pano('der', G + 0.08, RET - 0.08, y, y + 0.03, XR - G + 0.03, 'liso', 0x8f9493);
      }
    }
  }
  // ground floor vertical security bars
  for (let i = 0; i < 44; i++) {
    const x = 9.32 + i * 0.19;
    pano('frente', x, x + 0.035, S0, S1, 0.06, 'metal', 0xc2c4be);
  }
  pano('frente', 9.25, XR - G, 1.2, 1.24, 0.055, 'metal', 0xc2c4be);
  pano('frente', 9.25, XR - G, 2.12, 2.16, 0.055, 'metal', 0xc2c4be);
  // pale panel on the brick band
  caja(3.9, 5.25, 5.52, 6.35, -0.04, 0.02, 'liso', 0xc3aa98);

  // ---------- left wing: one squarish window per floor ----------
  for (let k = 0; k < 5; k++) {
    const y0 = k * FH + 0.95, y1 = k * FH + 2.4;
    ventana('frente', 0.75, 2.35, y0, y1, ZL, {vidrio: 0x434c50, marco: NEGRO, nx: 2, ny: 1});
    if (k < 2) celosia(0.82, 2.28, y0 + 0.05, y1 - 0.05, ZL - 0.08, 0.27);
    ventana('izq', 9.2, 10.2, y0 + 0.2, y1, X0, {vidrio: 0x434c50, marco: NEGRO, nx: 1, ny: 1});
  }

  // ---------- right side: nearly blank brick wall ----------
  for (let k = 0; k < 5; k++) {
    const y = k * FH;
    ventana('der', 4.1, 5.15, y + 1.1, y + 2.2, XR, {vidrio: k % 2 ? 0x566064 : 0x3a4346, marco: NEGRO, nx: 2, ny: 1});
    // little ventilation grilles
    if (k > 0) pano('der', 6.6, 6.85, y + 1.95, y + 2.2, XR + 0.015, 'metal', 0x5b4437);
    // slits beside the inner corner of the rear wing
    ventana('frente', 18.05, 18.5, y + 1.0, y + 2.3, ZR, {vidrio: 0x4a5558, marco: NEGRO, nx: 1, ny: 1});
    // rear wing side
    ventana('der', 12.6, 13.4, y + 1.0, y + 2.3, X1, {vidrio: 0x4a5558, marco: NEGRO, nx: 1, ny: 1});
  }
  // side service door
  caja(XR - 0.02, XR + 0.05, 0, 2.2, 6.9, 7.9, 'metal', 0x2b2c2d);

  // ---------- back ----------
  for (let k = 0; k < 5; k++) {
    const y = k * FH;
    ventana('fondo', 7, 9.6, y + 0.95, y + 2.4, ZB, {vidrio: 0x566064, marco: NEGRO, nx: 3, ny: 1});
    ventana('fondo', 11, 12.2, y + 1.1, y + 2.4, ZB, {vidrio: 0x465054, marco: NEGRO, nx: 2, ny: 1});
    ventana('fondo', 14, 16.6, y + 0.95, y + 2.4, ZB, {vidrio: 0x566064, marco: NEGRO, nx: 3, ny: 1});
    ventana('fondo', 18.4, 19.5, y + 1.1, y + 2.4, ZB, {vidrio: 0x465054, marco: NEGRO, nx: 1, ny: 1});
    ventana('fondo', 1.8, 4.2, y + 0.95, y + 2.4, ZB2, {vidrio: 0x465054, marco: NEGRO, nx: 2, ny: 1});
  }

  // ---------- roof slabs and parapets ----------
  const e = 0.2, ry = ROOFY + 0.02;
  techo(XL, XR, 0, ZB2, ry, 'concreto', ROOF);
  techo(X0, XL, ZL, ZB2, ry, 'concreto', ROOF);
  techo(XR, X1, ZR, ZB, ry, 'concreto', ROOF);
  techo(6, XR, ZB2, ZB, ry, 'concreto', ROOF);
  function pretil(x0, x1, z0, z1, c) {
    caja(x0, x1, ROOFY, PAR, z0, z1, 'ladrillo', c);
    caja(x0, x1, PAR, PAR + 0.04, z0, z1, 'concreto', 0x74665b);
  }
  pretil(14, XR, 0, e, BR);
  pretil(XR - e, XR, e, ZR + e, BR);
  pretil(XR, X1, ZR, ZR + e, BR2);
  pretil(X1 - e, X1, ZR + e, ZB, BR2);
  pretil(6, X1 - e, ZB - e, ZB, BR2);
  pretil(6, 6 + e, ZB2, ZB - e, BR2);
  pretil(X0, 6 + e, ZB2 - e, ZB2, BR2);
  pretil(X0, X0 + e, ZL, ZB2 - e, BR2);
  pretil(X0 + e, XL, ZL, ZL + e, BR2);
  // terrace railing
  baranda('frente', 14.05, XR - 0.1, PAR + 0.03, 0.1, {alto: 0.4, color: 0x2d2f31, cada: 0.9});
  baranda('der', 0.1, ZR, PAR + 0.03, XR - 0.1, {alto: 0.4, color: 0x2d2f31, cada: 0.9});

  // ---------- penthouse ----------
  const PX = 14, PZ = 4.6, W0 = 14.95, W1 = 16.2, PT = 16.85;
  caja(XL, PX, ROOFY, W0, 0, PZ, 'ladrillo', BR);
  caja(XL + 0.12, PX - 0.15, W0, W1, 0.18, PZ, 'liso', NEGRO);
  caja(XL, PX, W1, PT, 0, PZ, 'ladrillo', BR);
  caja(XL, PX, W1 - 0.05, W1, -0.03, 0.1, 'metal', 0x34332f);
  ventana('frente', XL + 0.15, 8.6, W0, W1, 0.18, {vidrio: 0x89969b, marco: NEGRO, nx: 2, ny: 1});
  caja(8.6, 9.15, W0, W1, 0.06, 0.22, 'metal', 0x17191b);
  ventana('frente', 9.15, PX - 0.15, W0, W1, 0.18, {vidrio: 0x93a0a5, marco: NEGRO, nx: 3, ny: 1});
  ventana('der', 0.18, 3.2, W0, W1, PX - 0.15, {vidrio: 0x7e8b90, marco: NEGRO, nx: 2, ny: 1});
  caja(PX - 0.3, PX, W0, W1, 3.2, PZ, 'ladrillo', BR);
  caja(XL, XL + 0.2, W0, W1, 0.3, PZ, 'ladrillo', BR);
  techo(XL, PX, 0, PZ, PT + 0.01, 'concreto', ROOF);

  // taller stair / lift block
  caja(12.6, 15.2, ROOFY, 17.4, 3.6, 6.6, 'ladrillo', BR3);
  techo(12.6, 15.2, 3.6, 6.6, 17.41, 'concreto', ROOF);

  // rear part of the penthouse
  caja(4.5, 16.3, ROOFY, 16.65, PZ, 13, 'ladrillo', BR2);
  techo(4.5, 16.3, PZ, 13, 16.66, 'concreto', ROOF);
  ventana('der', 7.1, 8.9, 15.0, 16.2, 16.3, {vidrio: 0x9aa6aa, marco: NEGRO, nx: 2, ny: 1});
  ventana('der', 10.4, 11.6, 15.0, 16.2, 16.3, {vidrio: 0x6d797d, marco: NEGRO, nx: 1, ny: 1});
  ventana('fondo', 6, 8.6, 14.8, 16.2, 13, {vidrio: 0x6d797d, marco: NEGRO, nx: 3, ny: 1});
  ventana('fondo', 11, 13.6, 14.8, 16.2, 13, {vidrio: 0x6d797d, marco: NEGRO, nx: 3, ny: 1});

  // metal flue near the right edge
  caja(17.15, 17.45, ROOFY, 16.5, 7.7, 8.0, 'metal', 0x3b3b3c);
  caja(17.08, 17.52, 16.5, 16.75, 7.63, 8.07, 'metal', 0x2c2c2d);
}
